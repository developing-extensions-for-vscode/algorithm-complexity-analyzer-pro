const { chaveGemini } = require('../config/chave');
class GeminiService {
    constructor() {
        this.apiKey = chaveGemini();
        this.apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';
        this.streamApiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:streamGenerateContent';
        this.cache = new Map();
        this.maxRetries = 3;
        this.retryDelay = 1000;
        this.rateLimitDelay = 2000;
        this.lastRequestTime = 0;
    }

    async analyzeCodeComplexity(code, language = 'javascript', useCache = true, enableStreaming = false) {
        // Cache key para evitar análises duplicadas
        const cacheKey = this.generateCacheKey(code, language);
        if (useCache && this.cache.has(cacheKey)) {
            return this.cache.get(cacheKey);
        }

        // Rate limiting inteligente
        await this.handleRateLimit();

        // Primeiro, vamos pré-processar o código para detectar estruturas aninhadas
        const codeStructure = this.analyzeCodeStructure(code);

        const prompt = `
Você é um especialista em análise de complexidade de algoritmos. Analise o código ${language} abaixo linha por linha e retorne APENAS um JSON válido.

INSTRUÇÕES ESPECÍFICAS:
1. Analise CADA LINHA de código não vazia (ignore comentários e linhas vazias)
2. Determine a complexidade exata baseada no contexto da linha E sua posição dentro de estruturas aninhadas:

REGRAS DE COMPLEXIDADE POR CONTEXTO:
- Operações simples FORA de loops: O(1)
- Operações simples DENTRO de 1 loop: O(n)
- Operações simples DENTRO de 2 loops aninhados: O(n²)
- Operações simples DENTRO de 3+ loops aninhados: O(n³)

DETECÇÃO DE PADRÕES ESPECÍFICOS:
- for(...), while(...), forEach(...): Base O(n), mas considere aninhamento
- Loops aninhados: O(n²) para 2 níveis, O(n³) para 3 níveis
- Array.find(), indexOf(), includes(): O(n) * contexto de loops
- Binary search, busca em árvore balanceada: O(log n) * contexto
- Array.sort(), mergeSort, quickSort: O(n log n)
- bubbleSort, selectionSort, insertionSort: O(n²)
- Recursão fibonacci sem memoização: O(2^n)
- Recursão com memoização ou iterativa: O(n)
- Fatorial: O(n!)
- Hash operations (Map.get, Object[key], obj.prop): O(1) * contexto
- Array.push(), pop(): O(1) * contexto
- Array.shift(), unshift(): O(n) * contexto
- Array.map(), filter(), reduce(): O(n) * contexto

ESTRUTURA DO CÓDIGO ANALISADO:
${JSON.stringify(codeStructure, null, 2)}

3. IMPORTANTE: Para cada linha, determine:
   - Qual operação está sendo executada
   - Em que nível de aninhamento está (quantos loops a envolvem)
   - Calcule: [complexidade_base] × [fator_de_aninhamento]

4. Exemplos práticos:
   - "let x = 5" fora de loop = O(1)
   - "let x = 5" dentro de 1 for = O(n)
   - "let x = 5" dentro de for aninhado = O(n²)
   - "arr.find(...)" fora de loop = O(n)
   - "arr.find(...)" dentro de 1 for = O(n²)
   - "obj[key]" dentro de for duplo = O(n²)

RETORNE APENAS ESTE JSON:
{
    "lines": [
        {
            "lineNumber": número_da_linha,
            "complexity": "O(complexidade_exata)",
            "explanation": "Explicação clara e específica",
            "category": "Basic|Loops|Search|Sorting|Mathematical|Data Structures|Recursion"
        }
    ],
    "overallComplexity": "complexidade_dominante",
    "finalExplanation": "Explicação da complexidade final considerando a dominância assintótica"
}

CÓDIGO PARA ANÁLISE:
\`\`\`${language}
${code.split('\n').map((line, index) => `${index + 1}: ${line}`).join('\n')}
\`\`\`

LEMBRE-SE: Retorne APENAS o JSON, sem texto adicional. Seja preciso na análise de cada linha.`;

        try {
            let analysisResult;

            if (enableStreaming) {
                analysisResult = await this.callGeminiStreamingAPI(prompt);
            } else {
                analysisResult = await this.callGeminiAPIWithRetry(prompt);
            }

            // Armazenar no cache
            if (useCache && analysisResult) {
                this.cache.set(cacheKey, analysisResult);
                // Limpar cache antigo (máximo 100 itens)
                if (this.cache.size > 100) {
                    const firstKey = this.cache.keys().next().value;
                    this.cache.delete(firstKey);
                }
            }

            return analysisResult;

            // O resultado já foi processado pelos métodos auxiliares
            return analysisResult;

        } catch (error) {
            console.error('Erro ao chamar Gemini API:', error);
            return this.getFallbackAnalysis(code);
        }
    }

    analyzeCodeStructure(code) {
        const lines = code.split('\n');
        const structure = {
            totalLines: lines.length,
            loops: [],
            nestedLevels: [],
            recursiveFunctions: []
        };

        let currentLevel = 0;
        let loopStack = [];

        lines.forEach((line, index) => {
            const trimmed = line.trim();
            const lineNumber = index + 1;

            // Detectar início de loops
            if (/for\s*\(|while\s*\(|\.forEach\s*\(|\.map\s*\(|\.filter\s*\(|\.reduce\s*\(/i.test(trimmed)) {
                currentLevel++;
                loopStack.push({
                    type: this.detectLoopType(trimmed),
                    startLine: lineNumber,
                    level: currentLevel
                });

                structure.loops.push({
                    startLine: lineNumber,
                    level: currentLevel,
                    type: this.detectLoopType(trimmed)
                });
            }

            // Detectar fim de blocos
            if (trimmed.includes('}')) {
                const closingBraces = (trimmed.match(/}/g) || []).length;
                for (let i = 0; i < closingBraces; i++) {
                    if (loopStack.length > 0) {
                        const lastLoop = loopStack.pop();
                        structure.loops.find(l => l.startLine === lastLoop.startLine).endLine = lineNumber;
                    }
                    currentLevel = Math.max(0, currentLevel - 1);
                }
            }

            // Registrar nível de aninhamento para cada linha
            structure.nestedLevels[lineNumber] = currentLevel;

            // Detectar funções recursivas
            const functionMatch = trimmed.match(/function\s+(\w+)|const\s+(\w+)\s*=|let\s+(\w+)\s*=/);
            if (functionMatch) {
                const funcName = functionMatch[1] || functionMatch[2] || functionMatch[3];
                if (funcName && code.includes(funcName + '(')) {
                    structure.recursiveFunctions.push({
                        name: funcName,
                        line: lineNumber
                    });
                }
            }
        });

        return structure;
    }

    detectLoopType(line) {
        if (/for\s*\(/i.test(line)) return 'for';
        if (/while\s*\(/i.test(line)) return 'while';
        if (/\.forEach\s*\(/i.test(line)) return 'forEach';
        if (/\.map\s*\(/i.test(line)) return 'map';
        if (/\.filter\s*\(/i.test(line)) return 'filter';
        if (/\.reduce\s*\(/i.test(line)) return 'reduce';
        return 'unknown';
    }

    validateAndNormalizeResult(result) {
        // Validar e normalizar o resultado do Gemini
        const validComplexities = ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n²)', 'O(n^2)', 'O(n³)', 'O(n^3)', 'O(2^n)', 'O(n!)'];

        if (!result.lines || !Array.isArray(result.lines)) {
            result.lines = [];
        }

        // Normalizar complexidades das linhas
        result.lines = result.lines.map(line => {
            let normalizedComplexity = this.normalizeComplexityString(line.complexity);

            // Garantir que tenha todos os campos
            return {
                lineNumber: line.lineNumber || 1,
                complexity: normalizedComplexity,
                explanation: line.explanation || 'Análise de complexidade',
                category: line.category || 'Basic'
            };
        });

        // Normalizar complexidade final
        if (result.overallComplexity) {
            result.overallComplexity = this.normalizeComplexityString(result.overallComplexity);
        } else {
            result.overallComplexity = this.calculateOverallComplexity(result.lines);
        }

        return result;
    }

    normalizeComplexityString(complexity) {
        if (!complexity || typeof complexity !== 'string') {
            return 'O(1)';
        }

        const validComplexities = ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n²)', 'O(n^2)', 'O(n³)', 'O(n^3)', 'O(2^n)', 'O(n!)'];

        // Se já é válida, retornar
        if (validComplexities.includes(complexity)) {
            return complexity;
        }

        // Normalizar complexidades similares
        const lowerComplexity = complexity.toLowerCase();

        if (lowerComplexity.includes('n!') || lowerComplexity.includes('factorial')) {
            return 'O(n!)';
        } else if (lowerComplexity.includes('2^n') || lowerComplexity.includes('exponential')) {
            return 'O(2^n)';
        } else if (lowerComplexity.includes('n^3') || lowerComplexity.includes('n³') || lowerComplexity.includes('cubic')) {
            return 'O(n³)';
        } else if (lowerComplexity.includes('n^2') || lowerComplexity.includes('n²') || lowerComplexity.includes('quadratic')) {
            return 'O(n²)';
        } else if (lowerComplexity.includes('n log n') || lowerComplexity.includes('nlogn') || lowerComplexity.includes('linearithmic')) {
            return 'O(n log n)';
        } else if (lowerComplexity.includes('log n') || lowerComplexity.includes('logarithmic')) {
            return 'O(log n)';
        } else if (lowerComplexity.includes('n') && !lowerComplexity.includes('log') && !lowerComplexity.includes('^') && !lowerComplexity.includes('²') && !lowerComplexity.includes('³')) {
            return 'O(n)';
        } else {
            return 'O(1)';
        }
    }

    calculateOverallComplexity(lines) {
        const complexityOrder = {
            'O(1)': 1,
            'O(log n)': 2,
            'O(n)': 3,
            'O(n log n)': 4,
            'O(n²)': 5,
            'O(n^2)': 5,
            'O(n³)': 6,
            'O(n^3)': 6,
            'O(2^n)': 7,
            'O(n!)': 8
        };

        if (!lines || lines.length === 0) return 'O(1)';

        const maxComplexity = lines.reduce((max, line) => {
            const current = complexityOrder[line.complexity] || 1;
            const maxValue = complexityOrder[max] || 1;
            return current > maxValue ? line.complexity : max;
        }, 'O(1)');

        return maxComplexity;
    }

    getFallbackAnalysis(code) {
        const codeStructure = this.analyzeCodeStructure(code);
        const lines = code.split('\n');
        const analysis = [];
        let maxComplexity = 'O(1)';

        lines.forEach((line, index) => {
            const trimmed = line.trim();
            const lineNumber = index + 1;

            if (trimmed.length === 0 || trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('#')) {
                return;
            }

            let complexity = 'O(1)';
            let explanation = 'Operação constante';
            let category = 'Basic';

            // Obter nível de aninhamento desta linha
            const nestingLevel = codeStructure.nestedLevels[lineNumber] || 0;

            // Detectar padrões específicos primeiro
            if (/for\s*\(|while\s*\(|\.forEach\s*\(/i.test(trimmed)) {
                if (nestingLevel === 1) {
                    complexity = 'O(n)';
                    explanation = 'Loop simples - complexidade linear';
                } else if (nestingLevel === 2) {
                    complexity = 'O(n²)';
                    explanation = 'Loop aninhado (2 níveis) - complexidade quadrática';
                } else if (nestingLevel >= 3) {
                    complexity = 'O(n³)';
                    explanation = 'Loop triplamente aninhado - complexidade cúbica';
                } else {
                    complexity = 'O(n)';
                    explanation = 'Loop - complexidade linear';
                }
                category = 'Loops';
            }
            // Operações de ordenação
            else if (/\.sort\s*\(|mergeSort|quickSort|heapSort/i.test(trimmed)) {
                complexity = 'O(n log n)';
                explanation = 'Algoritmo de ordenação eficiente';
                category = 'Sorting';
            }
            // Operações de ordenação ineficientes
            else if (/bubbleSort|selectionSort|insertionSort/i.test(trimmed)) {
                complexity = 'O(n²)';
                explanation = 'Algoritmo de ordenação ineficiente';
                category = 'Sorting';
            }
            // Busca linear
            else if (/\.find\s*\(|\.indexOf\s*\(|\.includes\s*\(|search/i.test(trimmed)) {
                const baseComplexity = 'O(n)';
                complexity = this.calculateComplexityWithNesting(baseComplexity, nestingLevel);
                explanation = `Busca linear no array${nestingLevel > 0 ? ` (executada ${this.getNestingDescription(nestingLevel)})` : ''}`;
                category = 'Search';
            }
            // Busca binária
            else if (/binarySearch|binary.*search/i.test(trimmed)) {
                const baseComplexity = 'O(log n)';
                complexity = this.calculateComplexityWithNesting(baseComplexity, nestingLevel);
                explanation = `Busca binária${nestingLevel > 0 ? ` (executada ${this.getNestingDescription(nestingLevel)})` : ''}`;
                category = 'Search';
            }
            // Operações de array
            else if (/\.map\s*\(|\.filter\s*\(|\.reduce\s*\(/i.test(trimmed)) {
                const baseComplexity = 'O(n)';
                complexity = this.calculateComplexityWithNesting(baseComplexity, nestingLevel);
                explanation = `Operação de iteração em array${nestingLevel > 0 ? ` (executada ${this.getNestingDescription(nestingLevel)})` : ''}`;
                category = 'Data Structures';
            }
            // Acesso direto a hash/objeto
            else if (/\[.*\]\s*=|\[.*\]|map\.get|map\.set|\.[\w]+\s*=|\.[\w]+(?!\s*\()/i.test(trimmed)) {
                const baseComplexity = 'O(1)';
                complexity = this.calculateComplexityWithNesting(baseComplexity, nestingLevel);
                explanation = `Acesso direto a estrutura de dados${nestingLevel > 0 ? ` (executada ${this.getNestingDescription(nestingLevel)})` : ''}`;
                category = 'Data Structures';
            }
            // Recursão
            else if (this.detectRecursion(trimmed, code)) {
                const isExponential = /fibonacci|fib\s*\(/i.test(code) && !/memo|cache/i.test(code);
                complexity = isExponential ? 'O(2^n)' : 'O(n)';
                explanation = isExponential ? 'Recursão exponencial' : 'Recursão linear';
                category = 'Recursion';
            }
            // Operações gerais dentro de loops
            else if (nestingLevel > 0) {
                const baseComplexity = 'O(1)';
                complexity = this.calculateComplexityWithNesting(baseComplexity, nestingLevel);
                explanation = `Operação executada ${this.getNestingDescription(nestingLevel)}`;
                category = 'Loops';
            }

            // Adicionar à análise se for significativo
            if (complexity !== 'O(1)' || this.isSignificantLine(trimmed)) {
                analysis.push({
                    lineNumber: lineNumber,
                    complexity,
                    explanation,
                    category
                });

                const complexityOrder = { 'O(1)': 1, 'O(log n)': 2, 'O(n)': 3, 'O(n log n)': 4, 'O(n²)': 5, 'O(n³)': 6, 'O(2^n)': 7, 'O(n!)': 8 };
                if (complexityOrder[complexity] > complexityOrder[maxComplexity]) {
                    maxComplexity = complexity;
                }
            }
        });

        return {
            lines: analysis,
            overallComplexity: maxComplexity,
            finalExplanation: `Complexidade final: ${maxComplexity}. A complexidade dominante determina a performance geral do algoritmo.`
        };
    }

    detectRecursion(line, fullCode) {
        // Detectar se a linha contém uma chamada recursiva
        const functionNameMatch = fullCode.match(/function\s+(\w+)|const\s+(\w+)\s*=|let\s+(\w+)\s*=|var\s+(\w+)\s*=/g);
        if (functionNameMatch) {
            for (const match of functionNameMatch) {
                const nameMatch = match.match(/\w+(?=\s*[=\(])|(?<=function\s+)\w+/);
                if (nameMatch && line.includes(nameMatch[0] + '(')) {
                    return true;
                }
            }
        }
        return false;
    }

    isSignificantLine(line) {
        const significantPatterns = [
            /function\s+\w+|const\s+\w+\s*=.*function|let\s+\w+\s*=.*function/,
            /return\s+/,
            /if\s*\(/,
            /else/,
            /switch|case/,
            /new\s+\w+/,
            /class\s+\w+/,
            /import|require/
        ];
        return significantPatterns.some(pattern => pattern.test(line));
    }

    calculateComplexityWithNesting(baseComplexity, nestingLevel) {
        if (nestingLevel === 0) return baseComplexity;

        const complexityMap = {
            'O(1)': ['O(1)', 'O(n)', 'O(n²)', 'O(n³)'],
            'O(log n)': ['O(log n)', 'O(n log n)', 'O(n² log n)', 'O(n³ log n)'],
            'O(n)': ['O(n)', 'O(n²)', 'O(n³)', 'O(n^4)'],
            'O(n log n)': ['O(n log n)', 'O(n² log n)', 'O(n³ log n)', 'O(n^4 log n)'],
            'O(n²)': ['O(n²)', 'O(n³)', 'O(n^4)', 'O(n^5)']
        };

        const complexities = complexityMap[baseComplexity] || ['O(1)', 'O(n)', 'O(n²)', 'O(n³)'];
        const index = Math.min(nestingLevel, complexities.length - 1);
        return complexities[index];
    }

    getNestingDescription(nestingLevel) {
        switch (nestingLevel) {
            case 1: return 'n vezes (dentro de 1 loop)';
            case 2: return 'n² vezes (dentro de loops aninhados)';
            case 3: return 'n³ vezes (dentro de loops triplamente aninhados)';
            default: return `n^${nestingLevel} vezes (dentro de ${nestingLevel} loops aninhados)`;
        }
    }

    // Novos métodos para melhorar o uso do Gemini AI

    generateCacheKey(code, language) {
        const hash = this.simpleHash(code + language);
        return `${language}_${hash}`;
    }

    simpleHash(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return Math.abs(hash).toString(16);
    }

    async handleRateLimit() {
        const now = Date.now();
        const timeSinceLastRequest = now - this.lastRequestTime;

        if (timeSinceLastRequest < this.rateLimitDelay) {
            const waitTime = this.rateLimitDelay - timeSinceLastRequest;
            await new Promise(resolve => setTimeout(resolve, waitTime));
        }

        this.lastRequestTime = Date.now();
    }

    async callGeminiAPIWithRetry(prompt, retryCount = 0) {
        try {
            const response = await fetch(`${this.apiUrl}?key=${this.apiKey}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: prompt
                        }]
                    }],
                    generationConfig: {
                        temperature: 0.1,
                        topK: 1,
                        topP: 0.8,
                        maxOutputTokens: 8192,
                        candidateCount: 1
                    }
                }),
                timeout: 45000
            });

            if (!response.ok) {
                if (response.status === 429 && retryCount < this.maxRetries) {
                    const backoffDelay = this.retryDelay * Math.pow(2, retryCount);
                    await new Promise(resolve => setTimeout(resolve, backoffDelay));
                    return this.callGeminiAPIWithRetry(prompt, retryCount + 1);
                }
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            const responseText = data.candidates[0].content.parts[0].text;

            return this.parseAndValidateResponse(responseText);

        } catch (error) {
            if (retryCount < this.maxRetries && (
                error.name === 'TypeError' ||
                error.message.includes('timeout') ||
                error.message.includes('network')
            )) {
                const backoffDelay = this.retryDelay * Math.pow(2, retryCount);
                await new Promise(resolve => setTimeout(resolve, backoffDelay));
                return this.callGeminiAPIWithRetry(prompt, retryCount + 1);
            }
            throw error;
        }
    }

    async callGeminiStreamingAPI(prompt) {
        try {
            const response = await fetch(`${this.streamApiUrl}?key=${this.apiKey}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: prompt
                        }]
                    }],
                    generationConfig: {
                        temperature: 0.1,
                        topK: 1,
                        topP: 0.8,
                        maxOutputTokens: 8192
                    }
                })
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let fullResponse = '';

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                const chunk = decoder.decode(value);
                const lines = chunk.split('\n').filter(line => line.trim());

                for (const line of lines) {
                    if (line.startsWith('data: ')) {
                        try {
                            const data = JSON.parse(line.slice(6));
                            if (data.candidates && data.candidates[0] && data.candidates[0].content) {
                                fullResponse += data.candidates[0].content.parts[0].text;
                            }
                        } catch (e) {
                            // Ignorar chunks inválidos
                        }
                    }
                }
            }

            return this.parseAndValidateResponse(fullResponse);

        } catch (error) {
            throw error;
        }
    }

    parseAndValidateResponse(responseText) {
        let cleanResponse = responseText.trim();

        // Remover possíveis prefixos/sufixos de markdown
        cleanResponse = cleanResponse.replace(/^```json\s*/, '').replace(/\s*```$/, '');
        cleanResponse = cleanResponse.replace(/^```\s*/, '').replace(/\s*```$/, '');

        // Encontrar o JSON
        const jsonMatch = cleanResponse.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
            console.warn('JSON não encontrado na resposta:', responseText);
            throw new Error('Resposta inválida do Gemini - JSON não encontrado');
        }

        try {
            const analysisResult = JSON.parse(jsonMatch[0]);
            return this.validateAndNormalizeResult(analysisResult);
        } catch (parseError) {
            console.warn('Erro ao fazer parse do JSON:', parseError, 'JSON:', jsonMatch[0]);
            throw new Error('JSON inválido retornado pelo Gemini');
        }
    }

    async analyzeProjectComplexity(files) {
        const projectAnalysis = {
            totalFiles: files.length,
            overallComplexity: 'O(1)',
            fileAnalyses: [],
            hotspots: [],
            recommendations: [],
            technicalDebt: 0
        };

        const analysisPromises = files.map(async (file) => {
            try {
                const analysis = await this.analyzeCodeComplexity(file.content, file.language, true);
                analysis.fileName = file.name;
                analysis.filePath = file.path;
                return analysis;
            } catch (error) {
                console.warn(`Erro ao analisar arquivo ${file.name}:`, error);
                return this.getFallbackAnalysis(file.content);
            }
        });

        try {
            projectAnalysis.fileAnalyses = await Promise.all(analysisPromises);

            // Calcular complexidade geral do projeto
            const complexityOrder = {
                'O(1)': 1, 'O(log n)': 2, 'O(n)': 3, 'O(n log n)': 4,
                'O(n²)': 5, 'O(n³)': 6, 'O(2^n)': 7, 'O(n!)': 8
            };

            let maxComplexity = 'O(1)';
            let maxComplexityValue = 1;

            projectAnalysis.fileAnalyses.forEach(analysis => {
                const value = complexityOrder[analysis.overallComplexity] || 1;
                if (value > maxComplexityValue) {
                    maxComplexity = analysis.overallComplexity;
                    maxComplexityValue = value;
                }
            });

            projectAnalysis.overallComplexity = maxComplexity;

            // Identificar hotspots (arquivos com alta complexidade)
            projectAnalysis.hotspots = projectAnalysis.fileAnalyses
                .filter(analysis => complexityOrder[analysis.overallComplexity] >= 5)
                .sort((a, b) => complexityOrder[b.overallComplexity] - complexityOrder[a.overallComplexity]);

            // Gerar recomendações gerais
            if (projectAnalysis.hotspots.length > 0) {
                projectAnalysis.recommendations.push('Considere refatorar arquivos com alta complexidade');
                projectAnalysis.recommendations.push('Implemente testes unitários para algoritmos complexos');
            }

            if (projectAnalysis.fileAnalyses.some(a => a.overallComplexity.includes('n²'))) {
                projectAnalysis.recommendations.push('Otimize algoritmos quadráticos para melhor performance');
            }

            return projectAnalysis;

        } catch (error) {
            console.error('Erro na análise do projeto:', error);
            return projectAnalysis;
        }
    }

    async generateOptimizedCode(code, language, targetComplexity) {
        const optimizationPrompt = `
        Você é um especialista em otimização de algoritmos. Otimize o código abaixo para atingir complexidade ${targetComplexity}.

        CÓDIGO ATUAL:
        \`\`\`${language}
        ${code}
        \`\`\`

        INSTRUÇÕES:
        1. Mantenha a funcionalidade original
        2. Otimize para complexidade ${targetComplexity}
        3. Use estruturas de dados adequadas
        4. Adicione comentários explicando as otimizações
        5. Sugira testes para validar a funcionalidade

        RETORNE APENAS JSON:
        {
            "optimizedCode": "código otimizado aqui",
            "originalComplexity": "complexidade anterior",
            "newComplexity": "${targetComplexity}",
            "optimizations": ["lista de otimizações aplicadas"],
            "explanation": "explicação das mudanças principais",
            "testSuggestions": ["sugestões de testes"]
        }
        `;

        try {
            const response = await this.callGeminiAPIWithRetry(optimizationPrompt);
            return response;
        } catch (error) {
            console.error('Erro ao otimizar código:', error);
            return {
                optimizedCode: code,
                originalComplexity: 'Desconhecida',
                newComplexity: targetComplexity,
                optimizations: ['Otimização automática indisponível'],
                explanation: 'Não foi possível otimizar automaticamente',
                testSuggestions: ['Teste manual recomendado']
            };
        }
    }

    clearCache() {
        this.cache.clear();
    }

    getCacheStats() {
        return {
            size: this.cache.size,
            keys: Array.from(this.cache.keys())
        };
    }
}

module.exports = GeminiService;