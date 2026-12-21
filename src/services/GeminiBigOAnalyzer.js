const { chaveGemini } = require('../config/chave');
const https = require('https');
const fs = require('fs');
const path = require('path');

/**
 * GeminiBigOAnalyzer - Serviço avançado de análise de complexidade Big O usando Google Gemini AI
 *
 * Este serviço fornece:
 * 1. Análise detalhada de complexidade temporal e espacial
 * 2. Explicações passo-a-passo de como chegou à complexidade
 * 3. Comparação com algoritmos similares
 * 4. Sugestões de otimização
 * 5. Análise de casos: melhor, médio e pior
 */
class GeminiBigOAnalyzer {
    constructor() {
        this.loadEnvironmentVariables();
        this.setupComplexityPatterns();
    }

    loadEnvironmentVariables() {
        try {
            const envPath = path.join(__dirname, '../../.env');
            if (fs.existsSync(envPath)) {
                const envContent = fs.readFileSync(envPath, 'utf8');
                const envVars = {};

                envContent.split('\n').forEach(line => {
                    const [key, value] = line.split('=');
                    if (key && value && !line.startsWith('#')) {
                        envVars[key.trim()] = value.trim();
                    }
                });

                this.apiKey = envVars.GEMINI_API_KEY;
                this.apiUrl = envVars.GEMINI_API_URL;
            } else {
                // Fallback para valores hardcoded se .env não existir
                this.apiKey = chaveGemini();
                this.apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';
            }
        } catch (error) {
            console.warn('Erro ao carregar .env, usando valores padrão:', error.message);
            this.apiKey = chaveGemini();
            this.apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';
        }
    }

    setupComplexityPatterns() {
        this.complexityPatterns = {
            'O(1)': {
                description: 'Tempo constante - a operação não depende do tamanho da entrada',
                examples: ['acesso a array por índice', 'operações aritméticas simples', 'comparações']
            },
            'O(log n)': {
                description: 'Tempo logarítmico - divide o problema pela metade a cada iteração',
                examples: ['busca binária', 'operações em árvores balanceadas']
            },
            'O(n)': {
                description: 'Tempo linear - percorre todos os elementos uma vez',
                examples: ['busca linear', 'soma de elementos', 'impressão de array']
            },
            'O(n log n)': {
                description: 'Tempo quase-linear - divide e conquista eficiente',
                examples: ['merge sort', 'heap sort', 'quick sort (caso médio)']
            },
            'O(n²)': {
                description: 'Tempo quadrático - loops aninhados sobre os dados',
                examples: ['bubble sort', 'selection sort', 'insertion sort']
            },
            'O(n³)': {
                description: 'Tempo cúbico - três loops aninhados',
                examples: ['multiplicação de matrizes ingênua', 'alguns algoritmos de grafos']
            },
            'O(2^n)': {
                description: 'Tempo exponencial - dobra o tempo a cada elemento adicional',
                examples: ['fibonacci recursivo', 'subset sum por força bruta']
            },
            'O(n!)': {
                description: 'Tempo fatorial - explora todas as permutações possíveis',
                examples: ['problema do caixeiro viajante por força bruta', 'gerando todas as permutações']
            }
        };
    }

    /**
     * Analisa a complexidade Big O de um código selecionado usando Gemini AI
     */
    async analyzeBigOComplexity(selectedCode, language, locale = 'pt') {
        try {
            console.log('🔍 Iniciando análise Big O com Google Gemini AI...');

            // Análise completa de complexidade
            const complexityAnalysis = await this.performCompleteComplexityAnalysis(selectedCode, language, locale);

            return {
                selectedCode: selectedCode,
                language: language,
                timestamp: new Date().toISOString(),
                analysis: complexityAnalysis,
                metadata: {
                    analyzedBy: 'Google Gemini AI',
                    analysisVersion: '2.0',
                    processingTime: Date.now(),
                    codeLines: selectedCode.split('\n').length,
                    codeCharacters: selectedCode.length
                }
            };

        } catch (error) {
            console.error('Erro na análise Big O:', error);
            return this.getFallbackAnalysis(selectedCode, language, locale);
        }
    }

    /**
     * Realiza análise completa de complexidade usando Gemini AI
     */
    async performCompleteComplexityAnalysis(code, language, locale) {
        const prompt = this.buildComplexityAnalysisPrompt(code, language, locale);
        const response = await this.callGeminiAPI(prompt);

        if (response?.candidates?.[0]?.content?.parts?.[0]?.text) {
            try {
                const analysisText = response.candidates[0].content.parts[0].text;
                // Tentar extrair JSON se existir
                const jsonMatch = analysisText.match(/\{[\s\S]*\}/);
                if (jsonMatch) {
                    return JSON.parse(jsonMatch[0]);
                } else {
                    // Se não há JSON, criar estrutura a partir do texto
                    return this.parseTextualAnalysis(analysisText, locale);
                }
            } catch (parseError) {
                console.warn('Erro ao parsear análise de complexidade:', parseError);
                return this.getFallbackComplexityAnalysis(code, language, locale);
            }
        }

        return this.getFallbackComplexityAnalysis(code, language, locale);
    }

    buildComplexityAnalysisPrompt(code, language, locale) {
        const isPortuguese = locale === 'pt';

        if (isPortuguese) {
            return `
ANÁLISE AVANÇADA DE COMPLEXIDADE BIG O - GOOGLE GEMINI AI

Analise o seguinte código ${language} e forneça uma análise SUPER DETALHADA da complexidade Big O:

\`\`\`${language}
${code}
\`\`\`

IMPORTANTE: Forneça uma análise extremamente detalhada e educativa. Retorne um JSON com esta estrutura EXATA:

{
  "timeComplexity": {
    "overall": "complexidade temporal geral (ex: O(n²))",
    "bestCase": "melhor caso",
    "averageCase": "caso médio",
    "worstCase": "pior caso",
    "explanation": "explicação detalhada passo-a-passo de como chegou a esta complexidade",
    "reasoning": "raciocínio matemático detalhado com contagem de operações"
  },
  "spaceComplexity": {
    "overall": "complexidade espacial geral",
    "auxiliary": "espaço auxiliar utilizado",
    "explanation": "explicação do uso de memória passo-a-passo"
  },
  "detailedAnalysis": {
    "loopAnalysis": "análise detalhada de cada loop",
    "recursionAnalysis": "análise de recursão se houver",
    "dataStructureImpact": "como as estruturas de dados afetam a complexidade"
  },
  "stepByStepBreakdown": [
    {
      "step": 1,
      "operation": "operação analisada",
      "complexity": "complexidade desta operação",
      "explanation": "por que esta operação tem esta complexidade"
    }
  ],
  "comparison": {
    "similarAlgorithms": ["algoritmo similar 1", "algoritmo similar 2"],
    "betterAlternatives": ["alternativa mais eficiente 1", "alternativa 2"],
    "complexityComparison": "comparação com outros algoritmos"
  },
  "optimizationSuggestions": [
    {
      "suggestion": "sugestão de otimização",
      "impact": "impacto na complexidade",
      "difficulty": "facilidade de implementação (fácil/médio/difícil)"
    }
  ],
  "practicalImplications": {
    "inputSizeImpact": "como o tamanho da entrada afeta a performance",
    "realWorldScenarios": "cenários reais onde essa complexidade importa",
    "performanceExpectations": "o que esperar em termos de performance"
  },
  "educationalNotes": {
    "keyLearnings": ["aprendizado chave 1", "aprendizado 2"],
    "commonMistakes": ["erro comum 1", "erro comum 2"],
    "improvementTips": ["dica de melhoria 1", "dica 2"]
  }
}

INSTRUÇÕES CRÍTICAS:
1. Seja EXTREMAMENTE detalhado na explicação
2. Use exemplos concretos com números
3. Explique cada loop, condição e operação
4. Forneça raciocínio matemático
5. Inclua sugestões práticas de otimização
6. Faça comparações educativas
7. Responda APENAS com JSON válido
8. A análise deve ser de nível universitário
            `;
        } else {
            return `
ADVANCED BIG O COMPLEXITY ANALYSIS - GOOGLE GEMINI AI

Analyze the following ${language} code and provide a SUPER DETAILED Big O complexity analysis:

\`\`\`${language}
${code}
\`\`\`

IMPORTANT: Provide an extremely detailed and educational analysis. Return JSON with this EXACT structure:

{
  "timeComplexity": {
    "overall": "overall time complexity (e.g., O(n²))",
    "bestCase": "best case",
    "averageCase": "average case",
    "worstCase": "worst case",
    "explanation": "detailed step-by-step explanation of how you arrived at this complexity",
    "reasoning": "detailed mathematical reasoning with operation counting"
  },
  "spaceComplexity": {
    "overall": "overall space complexity",
    "auxiliary": "auxiliary space used",
    "explanation": "step-by-step memory usage explanation"
  },
  "detailedAnalysis": {
    "loopAnalysis": "detailed analysis of each loop",
    "recursionAnalysis": "recursion analysis if any",
    "dataStructureImpact": "how data structures affect complexity"
  },
  "stepByStepBreakdown": [
    {
      "step": 1,
      "operation": "operation analyzed",
      "complexity": "complexity of this operation",
      "explanation": "why this operation has this complexity"
    }
  ],
  "comparison": {
    "similarAlgorithms": ["similar algorithm 1", "similar algorithm 2"],
    "betterAlternatives": ["more efficient alternative 1", "alternative 2"],
    "complexityComparison": "comparison with other algorithms"
  },
  "optimizationSuggestions": [
    {
      "suggestion": "optimization suggestion",
      "impact": "impact on complexity",
      "difficulty": "implementation difficulty (easy/medium/hard)"
    }
  ],
  "practicalImplications": {
    "inputSizeImpact": "how input size affects performance",
    "realWorldScenarios": "real-world scenarios where this complexity matters",
    "performanceExpectations": "what to expect performance-wise"
  },
  "educationalNotes": {
    "keyLearnings": ["key learning 1", "learning 2"],
    "commonMistakes": ["common mistake 1", "mistake 2"],
    "improvementTips": ["improvement tip 1", "tip 2"]
  }
}

CRITICAL INSTRUCTIONS:
1. Be EXTREMELY detailed in explanations
2. Use concrete examples with numbers
3. Explain every loop, condition, and operation
4. Provide mathematical reasoning
5. Include practical optimization suggestions
6. Make educational comparisons
7. Respond with VALID JSON only
8. Analysis should be university-level
            `;
        }
    }

    /**
     * Chama a API do Google Gemini
     */
    async callGeminiAPI(prompt) {
        return new Promise((resolve, reject) => {
            const url = new URL(`${this.apiUrl}?key=${this.apiKey}`);

            const requestData = JSON.stringify({
                contents: [{
                    parts: [{ text: prompt }]
                }],
                generationConfig: {
                    temperature: 0.3,
                    topK: 40,
                    topP: 0.95,
                    maxOutputTokens: 4096
                }
            });

            const options = {
                hostname: url.hostname,
                port: 443,
                path: url.pathname + url.search,
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Content-Length': Buffer.byteLength(requestData)
                }
            };

            const req = https.request(options, (res) => {
                let data = '';

                res.on('data', (chunk) => {
                    data += chunk;
                });

                res.on('end', () => {
                    try {
                        const response = JSON.parse(data);
                        resolve(response);
                    } catch (error) {
                        console.error('Erro ao parsear resposta da API Gemini:', error);
                        reject(error);
                    }
                });
            });

            req.on('error', (error) => {
                console.error('Erro na requisição para API Gemini:', error);
                reject(error);
            });

            req.write(requestData);
            req.end();
        });
    }

    /**
     * Converte análise textual em estrutura JSON
     */
    parseTextualAnalysis(analysisText, locale) {
        const isPortuguese = locale === 'pt';

        // Extrair complexidade temporal básica
        const timeComplexityMatch = analysisText.match(/O\([^)]+\)/g);
        const mainComplexity = timeComplexityMatch ? timeComplexityMatch[0] : 'O(?)';

        return {
            timeComplexity: {
                overall: mainComplexity,
                bestCase: mainComplexity,
                averageCase: mainComplexity,
                worstCase: mainComplexity,
                explanation: analysisText.substring(0, 500) + '...',
                reasoning: isPortuguese ? 'Análise baseada no texto fornecido pela IA.' : 'Analysis based on AI-provided text.'
            },
            spaceComplexity: {
                overall: 'O(1)',
                auxiliary: 'O(1)',
                explanation: isPortuguese ? 'Análise de espaço extraída do texto.' : 'Space analysis extracted from text.'
            },
            detailedAnalysis: {
                loopAnalysis: isPortuguese ? 'Ver explicação completa.' : 'See full explanation.',
                recursionAnalysis: isPortuguese ? 'Análise de recursão incluída na explicação.' : 'Recursion analysis included in explanation.',
                dataStructureImpact: isPortuguese ? 'Impacto das estruturas de dados analisado.' : 'Data structure impact analyzed.'
            },
            stepByStepBreakdown: [
                {
                    step: 1,
                    operation: isPortuguese ? 'Análise geral do código' : 'General code analysis',
                    complexity: mainComplexity,
                    explanation: analysisText.substring(0, 200) + '...'
                }
            ],
            comparison: {
                similarAlgorithms: [isPortuguese ? 'Algoritmos similares analisados pela IA' : 'Similar algorithms analyzed by AI'],
                betterAlternatives: [isPortuguese ? 'Alternativas sugeridas pela IA' : 'Alternatives suggested by AI'],
                complexityComparison: isPortuguese ? 'Ver análise completa da IA' : 'See complete AI analysis'
            },
            optimizationSuggestions: [
                {
                    suggestion: isPortuguese ? 'Consultar análise completa para sugestões' : 'Consult complete analysis for suggestions',
                    impact: isPortuguese ? 'Impacto variável' : 'Variable impact',
                    difficulty: isPortuguese ? 'médio' : 'medium'
                }
            ],
            practicalImplications: {
                inputSizeImpact: isPortuguese ? 'Impacto analisado pela IA' : 'Impact analyzed by AI',
                realWorldScenarios: isPortuguese ? 'Cenários incluídos na análise' : 'Scenarios included in analysis',
                performanceExpectations: isPortuguese ? 'Expectativas baseadas na complexidade' : 'Expectations based on complexity'
            },
            educationalNotes: {
                keyLearnings: [isPortuguese ? 'Consultar análise completa da IA' : 'Consult complete AI analysis'],
                commonMistakes: [isPortuguese ? 'Erros comuns identificados pela IA' : 'Common mistakes identified by AI'],
                improvementTips: [isPortuguese ? 'Dicas incluídas na análise' : 'Tips included in analysis']
            }
        };
    }

    /**
     * Análise de fallback quando a API falha
     */
    getFallbackAnalysis(code, language, locale) {
        const isPortuguese = locale === 'pt';

        return {
            selectedCode: code,
            language: language,
            timestamp: new Date().toISOString(),
            analysis: this.getFallbackComplexityAnalysis(code, language, locale),
            metadata: {
                analyzedBy: 'Fallback Analysis',
                analysisVersion: '1.0',
                processingTime: Date.now(),
                codeLines: code.split('\n').length,
                codeCharacters: code.length,
                note: isPortuguese ? 'Análise básica - API Gemini indisponível' : 'Basic analysis - Gemini API unavailable'
            }
        };
    }

    getFallbackComplexityAnalysis(code, language, locale) {
        const isPortuguese = locale === 'pt';

        // Análise básica por heurísticas
        let estimatedComplexity = 'O(1)';
        let explanation = isPortuguese ? 'Análise básica baseada em heurísticas.' : 'Basic analysis based on heuristics.';

        if (code.includes('for') || code.includes('while')) {
            const loops = (code.match(/for|while/g) || []).length;
            if (loops === 1) {
                estimatedComplexity = 'O(n)';
                explanation = isPortuguese ? 'Um loop detectado - complexidade linear.' : 'One loop detected - linear complexity.';
            } else if (loops >= 2) {
                estimatedComplexity = 'O(n²)';
                explanation = isPortuguese ? 'Múltiplos loops detectados - complexidade quadrática.' : 'Multiple loops detected - quadratic complexity.';
            }
        }

        return {
            timeComplexity: {
                overall: estimatedComplexity,
                bestCase: estimatedComplexity,
                averageCase: estimatedComplexity,
                worstCase: estimatedComplexity,
                explanation: explanation,
                reasoning: isPortuguese ? 'Análise heurística baseada em padrões no código.' : 'Heuristic analysis based on code patterns.'
            },
            spaceComplexity: {
                overall: 'O(1)',
                auxiliary: 'O(1)',
                explanation: isPortuguese ? 'Espaço constante assumido para análise básica.' : 'Constant space assumed for basic analysis.'
            },
            detailedAnalysis: {
                loopAnalysis: isPortuguese ? 'Análise básica de loops realizada.' : 'Basic loop analysis performed.',
                recursionAnalysis: isPortuguese ? 'Recursão não analisada na versão básica.' : 'Recursion not analyzed in basic version.',
                dataStructureImpact: isPortuguese ? 'Impacto de estruturas não analisado.' : 'Structure impact not analyzed.'
            },
            stepByStepBreakdown: [
                {
                    step: 1,
                    operation: isPortuguese ? 'Análise heurística' : 'Heuristic analysis',
                    complexity: estimatedComplexity,
                    explanation: explanation
                }
            ],
            comparison: {
                similarAlgorithms: [isPortuguese ? 'Comparação não disponível na versão básica' : 'Comparison not available in basic version'],
                betterAlternatives: [isPortuguese ? 'Alternativas não analisadas' : 'Alternatives not analyzed'],
                complexityComparison: isPortuguese ? 'Comparação limitada' : 'Limited comparison'
            },
            optimizationSuggestions: [
                {
                    suggestion: isPortuguese ? 'Para análise completa, verifique a conexão com a API Gemini' : 'For complete analysis, check Gemini API connection',
                    impact: isPortuguese ? 'Não determinado' : 'Not determined',
                    difficulty: isPortuguese ? 'Não avaliado' : 'Not assessed'
                }
            ],
            practicalImplications: {
                inputSizeImpact: isPortuguese ? 'Baseado na complexidade estimada' : 'Based on estimated complexity',
                realWorldScenarios: isPortuguese ? 'Cenários gerais para a complexidade estimada' : 'General scenarios for estimated complexity',
                performanceExpectations: isPortuguese ? 'Expectativas baseadas na estimativa' : 'Expectations based on estimate'
            },
            educationalNotes: {
                keyLearnings: [isPortuguese ? 'Para aprendizado completo, use a análise com IA' : 'For complete learning, use AI analysis'],
                commonMistakes: [isPortuguese ? 'Erros não identificados na versão básica' : 'Mistakes not identified in basic version'],
                improvementTips: [isPortuguese ? 'Dicas limitadas na versão básica' : 'Limited tips in basic version']
            }
        };
    }

    /**
     * Gera comentário formatado para inserir no código
     */
    generateComplexityComment(analysis, locale = 'pt') {
        const isPortuguese = locale === 'pt';
        const timeComplexity = analysis.timeComplexity;
        const spaceComplexity = analysis.spaceComplexity;

        if (isPortuguese) {
            return `
/*
 * ANÁLISE DE COMPLEXIDADE - Big O
 * ================================
 * Complexidade Temporal: ${timeComplexity.overall}
 * Complexidade Espacial: ${spaceComplexity.overall}
 *
 * EXPLICAÇÃO:
 * ${timeComplexity.explanation}
 *
 * CASOS DE ANÁLISE:
 * • Melhor caso: ${timeComplexity.bestCase}
 * • Caso médio: ${timeComplexity.averageCase}
 * • Pior caso: ${timeComplexity.worstCase}
 *
 * RACIOCÍNIO MATEMÁTICO:
 * ${timeComplexity.reasoning}
 *
 * USO DE MEMÓRIA:
 * ${spaceComplexity.explanation}
 *
 * Análise gerada por: Google Gemini AI
 * Timestamp: ${new Date().toLocaleString('pt-BR')}
 */`;
        } else {
            return `
/*
 * BIG O COMPLEXITY ANALYSIS
 * =========================
 * Time Complexity: ${timeComplexity.overall}
 * Space Complexity: ${spaceComplexity.overall}
 *
 * EXPLANATION:
 * ${timeComplexity.explanation}
 *
 * CASE ANALYSIS:
 * • Best case: ${timeComplexity.bestCase}
 * • Average case: ${timeComplexity.averageCase}
 * • Worst case: ${timeComplexity.worstCase}
 *
 * MATHEMATICAL REASONING:
 * ${timeComplexity.reasoning}
 *
 * MEMORY USAGE:
 * ${spaceComplexity.explanation}
 *
 * Analysis generated by: Google Gemini AI
 * Timestamp: ${new Date().toISOString()}
 */`;
        }
    }

    /**
     * Gera texto de tooltip para hover
     */
    generateTooltipText(analysis, locale = 'pt') {
        const isPortuguese = locale === 'pt';
        const timeComplexity = analysis.timeComplexity.overall;
        const description = this.complexityPatterns[timeComplexity]?.description || 'Complexidade não reconhecida';

        if (isPortuguese) {
            return `🔍 Complexidade: ${timeComplexity}\n📝 ${description}\n⚡ ${analysis.timeComplexity.explanation.substring(0, 100)}...`;
        } else {
            return `🔍 Complexity: ${timeComplexity}\n📝 ${description}\n⚡ ${analysis.timeComplexity.explanation.substring(0, 100)}...`;
        }
    }
}

module.exports = GeminiBigOAnalyzer;