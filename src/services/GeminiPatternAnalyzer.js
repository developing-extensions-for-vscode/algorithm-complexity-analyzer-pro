const { chaveGemini } = require('../config/chave');
const https = require('https');

class GeminiPatternAnalyzer {
    constructor() {
        this.apiKey = chaveGemini();
        this.apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';
    }

    async analyzeAlgorithmPatterns(code, language, locale = 'pt') {
        try {
            const prompt = this.buildPatternAnalysisPrompt(code, language, locale);
            const response = await this.callGeminiAPI(prompt);

            if (response && response.candidates && response.candidates[0]) {
                const analysisText = response.candidates[0].content.parts[0].text;
                return this.parsePatternAnalysis(analysisText, code, locale);
            }

            return this.getFallbackPatterns(code, language, locale);
        } catch (error) {
            console.error('Erro na análise de padrões com Gemini:', error);
            return this.getFallbackPatterns(code, language, locale);
        }
    }

    buildPatternAnalysisPrompt(code, language, locale) {
        const isPortuguese = locale === 'pt';

        if (isPortuguese) {
            return `
Você é um especialista em padrões algorítmicos e design patterns. Analise o seguinte código ${language} e identifique TODOS os padrões algorítmicos presentes.

CÓDIGO PARA ANÁLISE:
\`\`\`${language}
${code}
\`\`\`

Retorne um JSON estruturado com esta estrutura EXATA:

{
  "overallAnalysis": {
    "primaryPattern": "padrão principal detectado",
    "algorithmCategory": "categoria do algoritmo (busca, ordenação, grafos, etc.)",
    "designParadigm": "paradigma de design (iterativo, recursivo, dividir-conquistar, etc.)",
    "complexityClass": "classe de complexidade principal",
    "codeStyle": "estilo de código (imperativo, funcional, orientado a objetos)",
    "qualityScore": número_de_1_a_10,
    "maintainabilityScore": número_de_1_a_10
  },
  "detectedPatterns": [
    {
      "name": "nome do padrão",
      "type": "algorithmico|design|anti-pattern|otimização",
      "confidence": número_de_0_a_100,
      "lineStart": número_linha_inicio,
      "lineEnd": número_linha_fim,
      "codeSnippet": "trecho de código relevante",
      "description": "descrição detalhada do padrão",
      "complexity": "complexidade algorítmica",
      "advantages": ["vantagem1", "vantagem2"],
      "disadvantages": ["desvantagem1", "desvantagem2"],
      "useCases": ["caso_uso1", "caso_uso2"],
      "alternatives": ["alternativa1", "alternativa2"]
    }
  ],
  "algorithmicPatterns": [
    {
      "pattern": "nome do padrão algorítmico",
      "category": "busca|ordenação|grafos|programação_dinâmica|força_bruta|dividir_conquistar|greedy",
      "confidence": número_de_0_a_100,
      "implementation": "como está implementado",
      "complexity": "complexidade específica",
      "optimization": "sugestão de otimização",
      "codeLocation": [número_linhas],
      "explanation": "explicação técnica detalhada"
    }
  ],
  "designPatterns": [
    {
      "pattern": "nome do design pattern",
      "type": "criacional|estrutural|comportamental",
      "confidence": número_de_0_a_100,
      "purpose": "propósito do pattern",
      "implementation": "como está implementado",
      "benefits": ["benefício1", "benefício2"],
      "drawbacks": ["limitação1", "limitação2"]
    }
  ],
  "antiPatterns": [
    {
      "name": "nome do anti-pattern",
      "severity": "baixa|média|alta|crítica",
      "description": "descrição do problema",
      "impact": "impacto na performance/manutenção",
      "solution": "solução recomendada",
      "refactoringSteps": ["passo1", "passo2"],
      "codeExample": "exemplo de código melhorado"
    }
  ],
  "optimizationOpportunities": [
    {
      "type": "performance|legibilidade|manutenibilidade",
      "current": "situação atual",
      "suggested": "melhoria sugerida",
      "complexity": "nova complexidade esperada",
      "effort": "esforço necessário (baixo|médio|alto)",
      "impact": "impacto esperado (%)",
      "implementation": "como implementar"
    }
  ],
  "dataFlowPatterns": [
    {
      "pattern": "nome do padrão de fluxo",
      "description": "como os dados fluem",
      "efficiency": "eficiência do fluxo",
      "bottlenecks": ["gargalo1", "gargalo2"],
      "improvements": ["melhoria1", "melhoria2"]
    }
  ],
  "recommendations": [
    {
      "priority": "alta|média|baixa",
      "category": "performance|legibilidade|manutenibilidade|segurança",
      "recommendation": "recomendação específica",
      "rationale": "justificativa técnica",
      "implementation": "como implementar",
      "estimatedBenefit": "benefício estimado"
    }
  ]
}

INSTRUÇÕES IMPORTANTES:
- Analise APENAS o código fornecido, não use exemplos genéricos
- Seja específico sobre as linhas onde cada padrão aparece
- Identifique padrões reais presentes no código
- Calcule métricas baseadas no código real
- Forneça alternativas práticas e implementáveis
- Use terminologia técnica precisa em português
- Responda APENAS com o JSON, sem texto adicional
            `;
        } else {
            return `
You are an expert in algorithmic patterns and design patterns. Analyze the following ${language} code and identify ALL algorithmic patterns present.

CODE TO ANALYZE:
\`\`\`${language}
${code}
\`\`\`

Return a structured JSON with this EXACT structure:

{
  "overallAnalysis": {
    "primaryPattern": "main pattern detected",
    "algorithmCategory": "algorithm category (search, sorting, graphs, etc.)",
    "designParadigm": "design paradigm (iterative, recursive, divide-conquer, etc.)",
    "complexityClass": "main complexity class",
    "codeStyle": "code style (imperative, functional, object-oriented)",
    "qualityScore": number_1_to_10,
    "maintainabilityScore": number_1_to_10
  },
  "detectedPatterns": [
    {
      "name": "pattern name",
      "type": "algorithmic|design|anti-pattern|optimization",
      "confidence": number_0_to_100,
      "lineStart": start_line_number,
      "lineEnd": end_line_number,
      "codeSnippet": "relevant code snippet",
      "description": "detailed pattern description",
      "complexity": "algorithmic complexity",
      "advantages": ["advantage1", "advantage2"],
      "disadvantages": ["disadvantage1", "disadvantage2"],
      "useCases": ["use_case1", "use_case2"],
      "alternatives": ["alternative1", "alternative2"]
    }
  ],
  "algorithmicPatterns": [
    {
      "pattern": "algorithmic pattern name",
      "category": "search|sorting|graphs|dynamic_programming|brute_force|divide_conquer|greedy",
      "confidence": number_0_to_100,
      "implementation": "how it's implemented",
      "complexity": "specific complexity",
      "optimization": "optimization suggestion",
      "codeLocation": [line_numbers],
      "explanation": "detailed technical explanation"
    }
  ],
  "designPatterns": [
    {
      "pattern": "design pattern name",
      "type": "creational|structural|behavioral",
      "confidence": number_0_to_100,
      "purpose": "pattern purpose",
      "implementation": "how it's implemented",
      "benefits": ["benefit1", "benefit2"],
      "drawbacks": ["limitation1", "limitation2"]
    }
  ],
  "antiPatterns": [
    {
      "name": "anti-pattern name",
      "severity": "low|medium|high|critical",
      "description": "problem description",
      "impact": "performance/maintenance impact",
      "solution": "recommended solution",
      "refactoringSteps": ["step1", "step2"],
      "codeExample": "improved code example"
    }
  ],
  "optimizationOpportunities": [
    {
      "type": "performance|readability|maintainability",
      "current": "current situation",
      "suggested": "suggested improvement",
      "complexity": "expected new complexity",
      "effort": "required effort (low|medium|high)",
      "impact": "expected impact (%)",
      "implementation": "how to implement"
    }
  ],
  "dataFlowPatterns": [
    {
      "pattern": "flow pattern name",
      "description": "how data flows",
      "efficiency": "flow efficiency",
      "bottlenecks": ["bottleneck1", "bottleneck2"],
      "improvements": ["improvement1", "improvement2"]
    }
  ],
  "recommendations": [
    {
      "priority": "high|medium|low",
      "category": "performance|readability|maintainability|security",
      "recommendation": "specific recommendation",
      "rationale": "technical rationale",
      "implementation": "how to implement",
      "estimatedBenefit": "estimated benefit"
    }
  ]
}

IMPORTANT INSTRUCTIONS:
- Analyze ONLY the provided code, don't use generic examples
- Be specific about lines where each pattern appears
- Identify real patterns present in the code
- Calculate metrics based on actual code
- Provide practical and implementable alternatives
- Use precise technical terminology
- Respond ONLY with JSON, no additional text
            `;
        }
    }

    async callGeminiAPI(prompt) {
        const requestData = {
            contents: [{
                parts: [{ text: prompt }]
            }],
            generationConfig: {
                temperature: 0.1,
                topK: 1,
                topP: 0.8,
                maxOutputTokens: 8192
            }
        };

        return new Promise((resolve, reject) => {
            const data = JSON.stringify(requestData);
            const url = new URL(`${this.apiUrl}?key=${this.apiKey}`);

            const options = {
                hostname: url.hostname,
                port: 443,
                path: url.pathname + url.search,
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Content-Length': data.length
                },
                timeout: 45000
            };

            const req = https.request(options, (res) => {
                let body = '';
                res.on('data', (chunk) => body += chunk);
                res.on('end', () => {
                    try {
                        const response = JSON.parse(body);
                        resolve(response);
                    } catch (error) {
                        reject(new Error(`Erro ao parsear resposta da API: ${error.message}`));
                    }
                });
            });

            req.on('timeout', () => {
                req.destroy();
                reject(new Error('Timeout na requisição para Gemini API'));
            });

            req.on('error', (error) => {
                reject(new Error(`Erro na requisição: ${error.message}`));
            });

            req.write(data);
            req.end();
        });
    }

    parsePatternAnalysis(analysisText, code, locale) {
        try {
            const jsonMatch = analysisText.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                const jsonData = JSON.parse(jsonMatch[0]);
                return {
                    ...jsonData,
                    source: 'gemini-ai',
                    locale,
                    timestamp: new Date().toISOString(),
                    originalCode: code
                };
            }
        } catch (error) {
            console.error('Erro ao parsear análise de padrões:', error);
        }

        return this.extractBasicPatterns(analysisText, code, locale);
    }

    extractBasicPatterns(text, code, locale) {
        const isPortuguese = locale === 'pt';
        const lines = code.split('\n');

        // Análise básica do código
        const patterns = this.detectBasicPatterns(code, locale);
        const antiPatterns = this.detectAntiPatterns(code, locale);
        const optimizations = this.suggestOptimizations(code, locale);

        return {
            overallAnalysis: {
                primaryPattern: patterns[0]?.name || (isPortuguese ? 'Padrão sequencial' : 'Sequential pattern'),
                algorithmCategory: this.categorizeAlgorithm(code, locale),
                designParadigm: this.identifyParadigm(code, locale),
                complexityClass: this.estimateComplexityClass(code),
                codeStyle: this.identifyCodeStyle(code, locale),
                qualityScore: this.calculateQualityScore(code),
                maintainabilityScore: this.calculateMaintainabilityScore(code)
            },
            detectedPatterns: patterns,
            algorithmicPatterns: this.getAlgorithmicPatterns(code, locale),
            designPatterns: [],
            antiPatterns: antiPatterns,
            optimizationOpportunities: optimizations,
            dataFlowPatterns: this.analyzeDataFlow(code, locale),
            recommendations: this.generateRecommendations(code, locale),
            source: 'fallback-basic',
            locale,
            timestamp: new Date().toISOString(),
            originalCode: code
        };
    }

    detectBasicPatterns(code, locale) {
        const isPortuguese = locale === 'pt';
        const patterns = [];
        const lowerCode = code.toLowerCase();

        // Detectar loops aninhados
        const forLoops = (lowerCode.match(/for\s*\(/g) || []).length;
        if (forLoops >= 2) {
            patterns.push({
                name: isPortuguese ? 'Loops Aninhados' : 'Nested Loops',
                type: 'algorithmico',
                confidence: 85,
                lineStart: 1,
                lineEnd: code.split('\n').length,
                codeSnippet: isPortuguese ? 'Detectados múltiplos loops' : 'Multiple loops detected',
                description: isPortuguese ? 'Padrão de força bruta com loops aninhados' : 'Brute force pattern with nested loops',
                complexity: forLoops >= 3 ? 'O(n³)' : 'O(n²)',
                advantages: [isPortuguese ? 'Simples de implementar' : 'Simple to implement'],
                disadvantages: [isPortuguese ? 'Performance ruim para grandes entradas' : 'Poor performance for large inputs'],
                useCases: [isPortuguese ? 'Comparações de pares' : 'Pair comparisons'],
                alternatives: [isPortuguese ? 'Hash maps' : 'Hash maps', isPortuguese ? 'Ordenação + busca binária' : 'Sorting + binary search']
            });
        }

        // Detectar recursão
        if (this.hasRecursion(code)) {
            patterns.push({
                name: isPortuguese ? 'Recursão' : 'Recursion',
                type: 'algorithmico',
                confidence: 90,
                lineStart: 1,
                lineEnd: code.split('\n').length,
                codeSnippet: isPortuguese ? 'Função recursiva detectada' : 'Recursive function detected',
                description: isPortuguese ? 'Algoritmo recursivo para resolução de subproblemas' : 'Recursive algorithm for subproblem solving',
                complexity: 'O(2^n) ou O(n)',
                advantages: [isPortuguese ? 'Elegante e intuitivo' : 'Elegant and intuitive'],
                disadvantages: [isPortuguese ? 'Pode causar stack overflow' : 'May cause stack overflow'],
                useCases: [isPortuguese ? 'Estruturas de dados recursivas' : 'Recursive data structures'],
                alternatives: [isPortuguese ? 'Versão iterativa' : 'Iterative version', isPortuguese ? 'Memoização' : 'Memoization']
            });
        }

        // Detectar busca linear
        if (lowerCode.includes('find') || lowerCode.includes('search') || lowerCode.includes('indexof')) {
            patterns.push({
                name: isPortuguese ? 'Busca Linear' : 'Linear Search',
                type: 'algorithmico',
                confidence: 75,
                lineStart: 1,
                lineEnd: code.split('\n').length,
                codeSnippet: isPortuguese ? 'Operação de busca detectada' : 'Search operation detected',
                description: isPortuguese ? 'Busca sequencial através dos elementos' : 'Sequential search through elements',
                complexity: 'O(n)',
                advantages: [isPortuguese ? 'Funciona em arrays não ordenados' : 'Works on unsorted arrays'],
                disadvantages: [isPortuguese ? 'Lento para grandes datasets' : 'Slow for large datasets'],
                useCases: [isPortuguese ? 'Arrays pequenos' : 'Small arrays'],
                alternatives: [isPortuguese ? 'Busca binária (se ordenado)' : 'Binary search (if sorted)', isPortuguese ? 'Hash maps' : 'Hash maps']
            });
        }

        return patterns;
    }

    detectAntiPatterns(code, locale) {
        const isPortuguese = locale === 'pt';
        const antiPatterns = [];
        const lines = code.split('\n');

        // Detectar múltiplas buscas lineares
        const searchCount = (code.match(/\.find\(|\.indexOf\(|\.includes\(/g) || []).length;
        if (searchCount >= 3) {
            antiPatterns.push({
                name: isPortuguese ? 'Múltiplas Buscas Lineares' : 'Multiple Linear Searches',
                severity: 'alta',
                description: isPortuguese ? 'Múltiplas operações O(n) no mesmo array' : 'Multiple O(n) operations on same array',
                impact: isPortuguese ? 'Complexidade desnecessariamente alta' : 'Unnecessarily high complexity',
                solution: isPortuguese ? 'Criar um hash map uma vez e fazer buscas O(1)' : 'Create hash map once and perform O(1) lookups',
                refactoringSteps: [
                    isPortuguese ? 'Criar Map/Set dos elementos' : 'Create Map/Set of elements',
                    isPortuguese ? 'Substituir find() por map.has()' : 'Replace find() with map.has()'
                ],
                codeExample: isPortuguese ? 'const map = new Map(); // criar uma vez' : 'const map = new Map(); // create once'
            });
        }

        // Detectar loops profundamente aninhados
        const nestingDepth = this.calculateMaxNesting(code);
        if (nestingDepth >= 4) {
            antiPatterns.push({
                name: isPortuguese ? 'Aninhamento Excessivo' : 'Excessive Nesting',
                severity: 'média',
                description: isPortuguese ? 'Código com muitos níveis de aninhamento' : 'Code with too many nesting levels',
                impact: isPortuguese ? 'Dificulta leitura e manutenção' : 'Hinders readability and maintenance',
                solution: isPortuguese ? 'Extrair funções e usar early returns' : 'Extract functions and use early returns',
                refactoringSteps: [
                    isPortuguese ? 'Extrair loops internos para funções' : 'Extract inner loops to functions',
                    isPortuguese ? 'Usar early returns' : 'Use early returns'
                ],
                codeExample: isPortuguese ? 'function processItem(item) { ... }' : 'function processItem(item) { ... }'
            });
        }

        return antiPatterns;
    }

    suggestOptimizations(code, locale) {
        const isPortuguese = locale === 'pt';
        const optimizations = [];

        // Sugerir memoização para recursão
        if (this.hasRecursion(code)) {
            optimizations.push({
                type: 'performance',
                current: isPortuguese ? 'Recursão sem cache' : 'Recursion without cache',
                suggested: isPortuguese ? 'Implementar memoização' : 'Implement memoization',
                complexity: 'O(n) em vez de O(2^n)',
                effort: isPortuguese ? 'médio' : 'medium',
                impact: '90%',
                implementation: isPortuguese ? 'Adicionar cache de resultados' : 'Add results cache'
            });
        }

        // Sugerir estruturas de dados melhores
        if (code.includes('find') || code.includes('indexOf')) {
            optimizations.push({
                type: 'performance',
                current: isPortuguese ? 'Busca linear em arrays' : 'Linear search in arrays',
                suggested: isPortuguese ? 'Usar Map ou Set' : 'Use Map or Set',
                complexity: 'O(1) em vez de O(n)',
                effort: isPortuguese ? 'baixo' : 'low',
                impact: '80%',
                implementation: isPortuguese ? 'Converter array para Map/Set' : 'Convert array to Map/Set'
            });
        }

        return optimizations;
    }

    // Helper methods
    hasRecursion(code) {
        const functionNames = this.extractFunctionNames(code);
        for (const name of functionNames) {
            if (code.includes(`${name}(`) && code.split(`${name}(`).length > 2) {
                return true;
            }
        }
        return false;
    }

    extractFunctionNames(code) {
        const patterns = [
            /function\s+(\w+)/g,
            /const\s+(\w+)\s*=/g,
            /(\w+)\s*\(/g
        ];

        const functions = new Set();
        for (const pattern of patterns) {
            let match;
            while ((match = pattern.exec(code)) !== null) {
                if (match[1] && match[1].length > 1) {
                    functions.add(match[1]);
                }
            }
        }
        return Array.from(functions).slice(0, 5);
    }

    calculateMaxNesting(code) {
        let depth = 0;
        let maxDepth = 0;
        for (const char of code) {
            if (char === '{') {
                depth++;
                maxDepth = Math.max(maxDepth, depth);
            } else if (char === '}') {
                depth--;
            }
        }
        return maxDepth;
    }

    categorizeAlgorithm(code, locale) {
        const isPortuguese = locale === 'pt';
        const lowerCode = code.toLowerCase();

        if (lowerCode.includes('sort')) return isPortuguese ? 'Ordenação' : 'Sorting';
        if (lowerCode.includes('search') || lowerCode.includes('find')) return isPortuguese ? 'Busca' : 'Search';
        if (lowerCode.includes('graph') || lowerCode.includes('tree')) return isPortuguese ? 'Grafos/Árvores' : 'Graphs/Trees';
        return isPortuguese ? 'Processamento Geral' : 'General Processing';
    }

    identifyParadigm(code, locale) {
        const isPortuguese = locale === 'pt';

        if (this.hasRecursion(code)) return isPortuguese ? 'Recursivo' : 'Recursive';
        if (code.includes('for') || code.includes('while')) return isPortuguese ? 'Iterativo' : 'Iterative';
        return isPortuguese ? 'Sequencial' : 'Sequential';
    }

    estimateComplexityClass(code) {
        const forLoops = (code.match(/for\s*\(/g) || []).length;
        if (forLoops >= 3) return 'O(n³)';
        if (forLoops >= 2) return 'O(n²)';
        if (forLoops >= 1) return 'O(n)';
        return 'O(1)';
    }

    identifyCodeStyle(code, locale) {
        const isPortuguese = locale === 'pt';

        if (code.includes('class ')) return isPortuguese ? 'Orientado a Objetos' : 'Object-Oriented';
        if (code.includes('.map(') || code.includes('.filter(')) return isPortuguese ? 'Funcional' : 'Functional';
        return isPortuguese ? 'Imperativo' : 'Imperative';
    }

    calculateQualityScore(code) {
        let score = 5;
        if (code.includes('//') || code.includes('/*')) score += 1;
        if (code.includes('function') || code.includes('const')) score += 1;
        if (code.length > 50 && code.length < 500) score += 1;
        if ((code.match(/for/g) || []).length > 3) score -= 2;
        return Math.max(1, Math.min(10, score));
    }

    calculateMaintainabilityScore(code) {
        let score = 6;
        const nestingDepth = this.calculateMaxNesting(code);
        if (nestingDepth < 3) score += 2;
        else if (nestingDepth > 5) score -= 3;

        const lineCount = code.split('\n').length;
        if (lineCount < 50) score += 1;
        else if (lineCount > 200) score -= 2;

        return Math.max(1, Math.min(10, score));
    }

    getAlgorithmicPatterns(code, locale) {
        const isPortuguese = locale === 'pt';
        const patterns = [];

        if (code.includes('sort')) {
            patterns.push({
                pattern: isPortuguese ? 'Algoritmo de Ordenação' : 'Sorting Algorithm',
                category: isPortuguese ? 'ordenação' : 'sorting',
                confidence: 80,
                implementation: isPortuguese ? 'Ordenação incorporada' : 'Built-in sorting',
                complexity: 'O(n log n)',
                optimization: isPortuguese ? 'Considerar Radix Sort para inteiros' : 'Consider Radix Sort for integers',
                codeLocation: [1],
                explanation: isPortuguese ? 'Algoritmo de ordenação eficiente' : 'Efficient sorting algorithm'
            });
        }

        return patterns;
    }

    analyzeDataFlow(code, locale) {
        const isPortuguese = locale === 'pt';

        return [{
            pattern: isPortuguese ? 'Fluxo Sequencial' : 'Sequential Flow',
            description: isPortuguese ? 'Dados processados sequencialmente' : 'Data processed sequentially',
            efficiency: isPortuguese ? 'Moderada' : 'Moderate',
            bottlenecks: [isPortuguese ? 'Acesso sequencial aos dados' : 'Sequential data access'],
            improvements: [isPortuguese ? 'Paralelização possível' : 'Parallelization possible']
        }];
    }

    generateRecommendations(code, locale) {
        const isPortuguese = locale === 'pt';
        const recommendations = [];

        if (this.hasRecursion(code)) {
            recommendations.push({
                priority: isPortuguese ? 'alta' : 'high',
                category: 'performance',
                recommendation: isPortuguese ? 'Implementar memoização para recursões' : 'Implement memoization for recursions',
                rationale: isPortuguese ? 'Evita recálculos desnecessários' : 'Avoids unnecessary recalculations',
                implementation: isPortuguese ? 'Adicionar cache de resultados' : 'Add results cache',
                estimatedBenefit: '70-90%'
            });
        }

        return recommendations;
    }

    getFallbackPatterns(code, language, locale) {
        return this.extractBasicPatterns('', code, locale);
    }
}

module.exports = GeminiPatternAnalyzer;