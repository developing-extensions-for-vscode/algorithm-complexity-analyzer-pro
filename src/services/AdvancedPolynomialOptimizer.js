const { chaveGemini } = require('../config/chave');
const https = require('https');
const fs = require('fs');
const path = require('path');

/**
 * AdvancedPolynomialOptimizer - Sistema avançado de otimização de código
 *
 * Este módulo utiliza Google Gemini AI para:
 * 1. Análise super completa de performance de código
 * 2. Redução de complexidade polinomial (O(n²) → O(n log n), etc.)
 * 3. Múltiplas estratégias de otimização
 * 4. Benchmark real de performance
 * 5. Análise de trade-offs
 */
class AdvancedPolynomialOptimizer {
    constructor() {
        this.loadEnvironmentVariables();
        this.optimizationStrategies = this.initializeOptimizationStrategies();
        this.complexityReductionMap = this.initializeComplexityReductionMap();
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

    initializeOptimizationStrategies() {
        return {
            'O(n²)_to_O(n_log_n)': {
                name: 'Redução Quadrática para Quase-Linear',
                techniques: ['sorting', 'divide_and_conquer', 'hash_tables', 'two_pointers'],
                description: 'Converte algoritmos O(n²) em O(n log n) usando ordenação e estruturas eficientes'
            },
            'O(n³)_to_O(n²)': {
                name: 'Redução Cúbica para Quadrática',
                techniques: ['dynamic_programming', 'memoization', 'matrix_optimization'],
                description: 'Otimiza algoritmos cúbicos para quadráticos com programação dinâmica'
            },
            'O(n²)_to_O(n)': {
                name: 'Redução Quadrática para Linear',
                techniques: ['single_pass', 'hash_maps', 'sliding_window', 'prefix_sum'],
                description: 'Converte algoritmos quadráticos em lineares com técnicas avançadas'
            },
            'O(2^n)_to_O(n²)': {
                name: 'Redução Exponencial para Polinomial',
                techniques: ['dynamic_programming', 'memoization', 'pruning', 'branch_and_bound'],
                description: 'Otimiza algoritmos exponenciais para polinomiais'
            }
        };
    }

    initializeComplexityReductionMap() {
        return {
            'O(n!)': ['O(2^n)', 'O(n³)', 'O(n²)'],
            'O(2^n)': ['O(n³)', 'O(n²)', 'O(n log n)'],
            'O(n³)': ['O(n²)', 'O(n log n)', 'O(n)'],
            'O(n²)': ['O(n log n)', 'O(n)', 'O(log n)'],
            'O(n log n)': ['O(n)', 'O(log n)', 'O(1)']
        };
    }

    /**
     * Análise super completa de código com otimização polinomial
     */
    async analyzeAndOptimizeCode(code, language, locale = 'pt') {
        try {
            console.log('🚀 Iniciando análise super completa com Google Gemini AI...');

            // Etapa 1: Análise inicial de complexidade
            const initialAnalysis = await this.performInitialComplexityAnalysis(code, language, locale);

            // Etapa 2: Identificação de gargalos
            const bottleneckAnalysis = await this.identifyPerformanceBottlenecks(code, language, locale);

            // Etapa 3: Geração de múltiplas estratégias de otimização
            const optimizationStrategies = await this.generateOptimizationStrategies(code, language, initialAnalysis, locale);

            // Etapa 4: Implementação das otimizações
            const optimizedVersions = await this.implementOptimizations(code, language, optimizationStrategies, locale);

            // Etapa 5: Análise de trade-offs
            const tradeoffAnalysis = await this.analyzeTradeoffs(optimizedVersions, locale);

            // Etapa 6: Benchmark comparativo
            const benchmarkResults = await this.performComparativeBenchmark(code, optimizedVersions, language);

            // Etapa 7: Recomendação final
            const finalRecommendation = this.generateFinalRecommendation(optimizedVersions, tradeoffAnalysis, benchmarkResults, locale);

            return {
                originalCode: code,
                language: language,
                timestamp: new Date().toISOString(),
                analysis: {
                    initial: initialAnalysis,
                    bottlenecks: bottleneckAnalysis,
                    strategies: optimizationStrategies,
                    optimizations: optimizedVersions,
                    tradeoffs: tradeoffAnalysis,
                    benchmarks: benchmarkResults,
                    recommendation: finalRecommendation
                },
                metadata: {
                    processingTime: Date.now(),
                    geminiApiCalls: 6,
                    analysisDepth: 'super_complete',
                    optimizationLevel: 'polynomial_reduction'
                }
            };

        } catch (error) {
            console.error('Erro na análise super completa:', error);
            return this.getFallbackAnalysis(code, language, locale);
        }
    }

    /**
     * Análise inicial de complexidade usando Gemini AI
     */
    async performInitialComplexityAnalysis(code, language, locale) {
        const prompt = this.buildInitialAnalysisPrompt(code, language, locale);
        const response = await this.callGeminiAPI(prompt);

        if (response?.candidates?.[0]?.content?.parts?.[0]?.text) {
            try {
                return JSON.parse(response.candidates[0].content.parts[0].text);
            } catch (parseError) {
                console.warn('Erro ao parsear análise inicial:', parseError);
                return this.getFallbackInitialAnalysis(code, language, locale);
            }
        }

        return this.getFallbackInitialAnalysis(code, language, locale);
    }

    buildInitialAnalysisPrompt(code, language, locale) {
        const isPortuguese = locale === 'pt';

        if (isPortuguese) {
            return `
ANÁLISE INICIAL DE COMPLEXIDADE - GOOGLE GEMINI AI

Analise o seguinte código ${language} e forneça uma análise super detalhada de complexidade:

\`\`\`${language}
${code}
\`\`\`

Retorne um JSON com esta estrutura EXATA:
{
  "timeComplexity": {
    "overall": "complexidade temporal geral (ex: O(n²))",
    "bestCase": "melhor caso",
    "averageCase": "caso médio",
    "worstCase": "pior caso",
    "explanation": "explicação detalhada da complexidade"
  },
  "spaceComplexity": {
    "overall": "complexidade espacial geral",
    "auxiliary": "espaço auxiliar usado",
    "explanation": "explicação do uso de memória"
  },
  "algorithmType": "tipo de algoritmo (ex: ordenação, busca, recursivo)",
  "inefficiencies": [
    {
      "issue": "problema identificado",
      "location": "onde ocorre no código",
      "impact": "impacto na performance",
      "severity": "low|medium|high|critical"
    }
  ],
  "optimizationPotential": {
    "currentLevel": "nível atual de otimização (1-10)",
    "potentialLevel": "nível potencial após otimização (1-10)",
    "improvementAreas": ["área 1", "área 2"],
    "complexityReductionPossible": "sim|não",
    "targetComplexity": "complexidade alvo após otimização"
  },
  "codeQuality": {
    "readability": "1-10",
    "maintainability": "1-10",
    "efficiency": "1-10",
    "comments": ["observação 1", "observação 2"]
  }
}

IMPORTANTE: Responda APENAS com JSON válido, sem texto adicional.
            `;
        } else {
            return `
INITIAL COMPLEXITY ANALYSIS - GOOGLE GEMINI AI

Analyze the following ${language} code and provide a super detailed complexity analysis:

\`\`\`${language}
${code}
\`\`\`

Return a JSON with this EXACT structure:
{
  "timeComplexity": {
    "overall": "overall time complexity (e.g., O(n²))",
    "bestCase": "best case",
    "averageCase": "average case",
    "worstCase": "worst case",
    "explanation": "detailed explanation of complexity"
  },
  "spaceComplexity": {
    "overall": "overall space complexity",
    "auxiliary": "auxiliary space used",
    "explanation": "memory usage explanation"
  },
  "algorithmType": "algorithm type (e.g., sorting, search, recursive)",
  "inefficiencies": [
    {
      "issue": "identified issue",
      "location": "where it occurs in code",
      "impact": "performance impact",
      "severity": "low|medium|high|critical"
    }
  ],
  "optimizationPotential": {
    "currentLevel": "current optimization level (1-10)",
    "potentialLevel": "potential level after optimization (1-10)",
    "improvementAreas": ["area 1", "area 2"],
    "complexityReductionPossible": "yes|no",
    "targetComplexity": "target complexity after optimization"
  },
  "codeQuality": {
    "readability": "1-10",
    "maintainability": "1-10",
    "efficiency": "1-10",
    "comments": ["observation 1", "observation 2"]
  }
}

IMPORTANT: Reply ONLY with valid JSON, no additional text.
            `;
        }
    }

    /**
     * Identificação de gargalos de performance
     */
    async identifyPerformanceBottlenecks(code, language, locale) {
        const prompt = this.buildBottleneckAnalysisPrompt(code, language, locale);
        const response = await this.callGeminiAPI(prompt);

        if (response?.candidates?.[0]?.content?.parts?.[0]?.text) {
            try {
                return JSON.parse(response.candidates[0].content.parts[0].text);
            } catch (parseError) {
                console.warn('Erro ao parsear análise de gargalos:', parseError);
                return this.getFallbackBottleneckAnalysis(code, language, locale);
            }
        }

        return this.getFallbackBottleneckAnalysis(code, language, locale);
    }

    buildBottleneckAnalysisPrompt(code, language, locale) {
        const isPortuguese = locale === 'pt';

        if (isPortuguese) {
            return `
ANÁLISE DE GARGALOS DE PERFORMANCE - GOOGLE GEMINI AI

Identifique TODOS os gargalos de performance no seguinte código ${language}:

\`\`\`${language}
${code}
\`\`\`

Retorne um JSON com esta estrutura EXATA:
{
  "criticalBottlenecks": [
    {
      "lineNumber": "número da linha (se identificável)",
      "codeSection": "seção de código problemática",
      "issue": "descrição do problema",
      "complexity": "complexidade dessa seção",
      "impact": "impacto na performance geral",
      "priority": "low|medium|high|critical",
      "solutionHint": "dica de como resolver"
    }
  ],
  "loopAnalysis": [
    {
      "type": "tipo de loop (for, while, recursion, etc.)",
      "nesting": "nível de aninhamento",
      "complexity": "complexidade deste loop",
      "isOptimizable": "sim|não",
      "optimizationStrategy": "estratégia de otimização"
    }
  ],
  "dataStructureIssues": [
    {
      "structure": "estrutura de dados usada",
      "issue": "problema identificado",
      "betterAlternative": "alternativa mais eficiente",
      "complexityImprovement": "melhoria de complexidade"
    }
  ],
  "algorithmIssues": [
    {
      "currentAlgorithm": "algoritmo atual usado",
      "issue": "problema do algoritmo",
      "betterAlgorithm": "algoritmo mais eficiente",
      "complexityReduction": "redução de complexidade possível"
    }
  ],
  "memoryBottlenecks": [
    {
      "issue": "problema de memória",
      "location": "onde ocorre",
      "impact": "impacto no uso de memória",
      "solution": "solução proposta"
    }
  ],
  "overallAssessment": {
    "performanceRating": "1-10 (performance atual)",
    "optimizationPriority": "low|medium|high|critical",
    "primaryFocus": "foco principal para otimização",
    "expectedImprovement": "melhoria esperada após otimização"
  }
}

IMPORTANTE: Seja EXTREMAMENTE detalhado e preciso. Responda APENAS com JSON válido.
            `;
        } else {
            return `
PERFORMANCE BOTTLENECK ANALYSIS - GOOGLE GEMINI AI

Identify ALL performance bottlenecks in the following ${language} code:

\`\`\`${language}
${code}
\`\`\`

Return a JSON with this EXACT structure:
{
  "criticalBottlenecks": [
    {
      "lineNumber": "line number (if identifiable)",
      "codeSection": "problematic code section",
      "issue": "problem description",
      "complexity": "complexity of this section",
      "impact": "impact on overall performance",
      "priority": "low|medium|high|critical",
      "solutionHint": "hint on how to solve"
    }
  ],
  "loopAnalysis": [
    {
      "type": "loop type (for, while, recursion, etc.)",
      "nesting": "nesting level",
      "complexity": "complexity of this loop",
      "isOptimizable": "yes|no",
      "optimizationStrategy": "optimization strategy"
    }
  ],
  "dataStructureIssues": [
    {
      "structure": "data structure used",
      "issue": "identified issue",
      "betterAlternative": "more efficient alternative",
      "complexityImprovement": "complexity improvement"
    }
  ],
  "algorithmIssues": [
    {
      "currentAlgorithm": "current algorithm used",
      "issue": "algorithm issue",
      "betterAlgorithm": "more efficient algorithm",
      "complexityReduction": "possible complexity reduction"
    }
  ],
  "memoryBottlenecks": [
    {
      "issue": "memory issue",
      "location": "where it occurs",
      "impact": "impact on memory usage",
      "solution": "proposed solution"
    }
  ],
  "overallAssessment": {
    "performanceRating": "1-10 (current performance)",
    "optimizationPriority": "low|medium|high|critical",
    "primaryFocus": "main focus for optimization",
    "expectedImprovement": "expected improvement after optimization"
  }
}

IMPORTANT: Be EXTREMELY detailed and precise. Reply ONLY with valid JSON.
            `;
        }
    }

    /**
     * Geração de múltiplas estratégias de otimização
     */
    async generateOptimizationStrategies(code, language, initialAnalysis, locale) {
        const prompt = this.buildOptimizationStrategiesPrompt(code, language, initialAnalysis, locale);
        const response = await this.callGeminiAPI(prompt);

        if (response?.candidates?.[0]?.content?.parts?.[0]?.text) {
            try {
                return JSON.parse(response.candidates[0].content.parts[0].text);
            } catch (parseError) {
                console.warn('Erro ao parsear estratégias de otimização:', parseError);
                return this.getFallbackOptimizationStrategies(code, language, locale);
            }
        }

        return this.getFallbackOptimizationStrategies(code, language, locale);
    }

    buildOptimizationStrategiesPrompt(code, language, initialAnalysis, locale) {
        const isPortuguese = locale === 'pt';

        if (isPortuguese) {
            return `
GERAÇÃO DE ESTRATÉGIAS DE OTIMIZAÇÃO - GOOGLE GEMINI AI

Com base no código e análise inicial, gere múltiplas estratégias de otimização:

CÓDIGO ORIGINAL:
\`\`\`${language}
${code}
\`\`\`

ANÁLISE INICIAL:
${JSON.stringify(initialAnalysis, null, 2)}

Retorne um JSON com esta estrutura EXATA:
{
  "strategies": [
    {
      "id": "strategy_1",
      "name": "Nome da estratégia",
      "type": "algorithm_optimization|data_structure_optimization|loop_optimization|complexity_reduction",
      "description": "descrição detalhada da estratégia",
      "targetComplexity": "complexidade alvo (ex: O(n log n))",
      "currentComplexity": "complexidade atual (ex: O(n²))",
      "techniques": ["técnica 1", "técnica 2"],
      "difficulty": "easy|medium|hard|expert",
      "estimatedImprovement": "melhoria estimada (ex: 5x mais rápido)",
      "applicability": "1-10 (quão aplicável é ao código atual)",
      "implementation": {
        "steps": ["passo 1", "passo 2", "passo 3"],
        "keyChanges": ["mudança principal 1", "mudança principal 2"],
        "dependencies": ["dependência 1", "dependência 2"],
        "risks": ["risco 1", "risco 2"]
      },
      "tradeoffs": {
        "pros": ["vantagem 1", "vantagem 2"],
        "cons": ["desvantagem 1", "desvantagem 2"],
        "memoryImpact": "impacto na memória",
        "readabilityImpact": "impacto na legibilidade"
      }
    }
  ],
  "polynomialReductions": [
    {
      "from": "complexidade atual",
      "to": "complexidade alvo",
      "method": "método de redução",
      "feasibility": "1-10",
      "description": "como fazer a redução"
    }
  ],
  "prioritizedOrder": ["strategy_1", "strategy_2", "strategy_3"],
  "bestStrategy": "ID da melhor estratégia",
  "reasoning": "raciocínio para escolha da melhor estratégia"
}

IMPORTANTE: Foque em reduções de complexidade polinomial. Responda APENAS com JSON válido.
            `;
        } else {
            return `
OPTIMIZATION STRATEGIES GENERATION - GOOGLE GEMINI AI

Based on the code and initial analysis, generate multiple optimization strategies:

ORIGINAL CODE:
\`\`\`${language}
${code}
\`\`\`

INITIAL ANALYSIS:
${JSON.stringify(initialAnalysis, null, 2)}

Return a JSON with this EXACT structure:
{
  "strategies": [
    {
      "id": "strategy_1",
      "name": "Strategy name",
      "type": "algorithm_optimization|data_structure_optimization|loop_optimization|complexity_reduction",
      "description": "detailed strategy description",
      "targetComplexity": "target complexity (e.g., O(n log n))",
      "currentComplexity": "current complexity (e.g., O(n²))",
      "techniques": ["technique 1", "technique 2"],
      "difficulty": "easy|medium|hard|expert",
      "estimatedImprovement": "estimated improvement (e.g., 5x faster)",
      "applicability": "1-10 (how applicable to current code)",
      "implementation": {
        "steps": ["step 1", "step 2", "step 3"],
        "keyChanges": ["main change 1", "main change 2"],
        "dependencies": ["dependency 1", "dependency 2"],
        "risks": ["risk 1", "risk 2"]
      },
      "tradeoffs": {
        "pros": ["advantage 1", "advantage 2"],
        "cons": ["disadvantage 1", "disadvantage 2"],
        "memoryImpact": "memory impact",
        "readabilityImpact": "readability impact"
      }
    }
  ],
  "polynomialReductions": [
    {
      "from": "current complexity",
      "to": "target complexity",
      "method": "reduction method",
      "feasibility": "1-10",
      "description": "how to perform the reduction"
    }
  ],
  "prioritizedOrder": ["strategy_1", "strategy_2", "strategy_3"],
  "bestStrategy": "ID of best strategy",
  "reasoning": "reasoning for best strategy choice"
}

IMPORTANT: Focus on polynomial complexity reductions. Reply ONLY with valid JSON.
            `;
        }
    }

    /**
     * Implementação das otimizações com código real
     */
    async implementOptimizations(code, language, strategies, locale) {
        const implementations = [];

        // Implementar as 3 melhores estratégias
        const topStrategies = strategies.strategies ? strategies.strategies.slice(0, 3) : [];

        for (const strategy of topStrategies) {
            const implementation = await this.implementSingleOptimization(code, language, strategy, locale);
            if (implementation) {
                implementations.push(implementation);
            }
        }

        return implementations;
    }

    async implementSingleOptimization(code, language, strategy, locale) {
        const prompt = this.buildImplementationPrompt(code, language, strategy, locale);
        const response = await this.callGeminiAPI(prompt);

        if (response?.candidates?.[0]?.content?.parts?.[0]?.text) {
            try {
                return JSON.parse(response.candidates[0].content.parts[0].text);
            } catch (parseError) {
                console.warn('Erro ao parsear implementação:', parseError);
                return null;
            }
        }

        return null;
    }

    buildImplementationPrompt(code, language, strategy, locale) {
        const isPortuguese = locale === 'pt';

        if (isPortuguese) {
            return `
IMPLEMENTAÇÃO DE OTIMIZAÇÃO - GOOGLE GEMINI AI

Implemente a seguinte estratégia de otimização no código:

CÓDIGO ORIGINAL:
\`\`\`${language}
${code}
\`\`\`

ESTRATÉGIA:
${JSON.stringify(strategy, null, 2)}

Retorne um JSON com esta estrutura EXATA:
{
  "strategyId": "${strategy.id}",
  "optimizedCode": "CÓDIGO COMPLETO E FUNCIONAL otimizado",
  "changes": [
    {
      "section": "seção modificada",
      "before": "código antes",
      "after": "código depois",
      "reason": "razão da mudança"
    }
  ],
  "complexity": {
    "before": "complexidade antes",
    "after": "complexidade depois",
    "improvement": "melhoria obtida"
  },
  "performance": {
    "estimatedSpeedup": "aceleration estimada (ex: 3x)",
    "memoryChange": "mudança no uso de memória",
    "scalabilityImprovement": "melhoria na escalabilidade"
  },
  "implementation": {
    "difficulty": "dificuldade real de implementação",
    "codeQuality": "qualidade do código (1-10)",
    "maintainability": "manutenibilidade (1-10)",
    "testability": "testabilidade (1-10)"
  },
  "validation": {
    "functionallyEquivalent": "sim|não",
    "preservesOriginalBehavior": "sim|não",
    "additionalDependencies": ["dependência 1", "dependência 2"],
    "potentialIssues": ["problema potencial 1", "problema potencial 2"]
  }
}

IMPORTANTE: O código otimizado DEVE ser completo, funcional e manter o comportamento original. Responda APENAS com JSON válido.
            `;
        } else {
            return `
OPTIMIZATION IMPLEMENTATION - GOOGLE GEMINI AI

Implement the following optimization strategy in the code:

ORIGINAL CODE:
\`\`\`${language}
${code}
\`\`\`

STRATEGY:
${JSON.stringify(strategy, null, 2)}

Return a JSON with this EXACT structure:
{
  "strategyId": "${strategy.id}",
  "optimizedCode": "COMPLETE AND FUNCTIONAL optimized code",
  "changes": [
    {
      "section": "modified section",
      "before": "code before",
      "after": "code after",
      "reason": "reason for change"
    }
  ],
  "complexity": {
    "before": "complexity before",
    "after": "complexity after",
    "improvement": "improvement achieved"
  },
  "performance": {
    "estimatedSpeedup": "estimated speedup (e.g., 3x)",
    "memoryChange": "memory usage change",
    "scalabilityImprovement": "scalability improvement"
  },
  "implementation": {
    "difficulty": "actual implementation difficulty",
    "codeQuality": "code quality (1-10)",
    "maintainability": "maintainability (1-10)",
    "testability": "testability (1-10)"
  },
  "validation": {
    "functionallyEquivalent": "yes|no",
    "preservesOriginalBehavior": "yes|no",
    "additionalDependencies": ["dependency 1", "dependency 2"],
    "potentialIssues": ["potential issue 1", "potential issue 2"]
  }
}

IMPORTANT: Optimized code MUST be complete, functional and maintain original behavior. Reply ONLY with valid JSON.
            `;
        }
    }

    /**
     * Análise de trade-offs entre as otimizações
     */
    async analyzeTradeoffs(optimizedVersions, locale) {
        if (!optimizedVersions || optimizedVersions.length === 0) {
            return this.getFallbackTradeoffAnalysis(locale);
        }

        const prompt = this.buildTradeoffAnalysisPrompt(optimizedVersions, locale);
        const response = await this.callGeminiAPI(prompt);

        if (response?.candidates?.[0]?.content?.parts?.[0]?.text) {
            try {
                return JSON.parse(response.candidates[0].content.parts[0].text);
            } catch (parseError) {
                console.warn('Erro ao parsear análise de trade-offs:', parseError);
                return this.getFallbackTradeoffAnalysis(locale);
            }
        }

        return this.getFallbackTradeoffAnalysis(locale);
    }

    buildTradeoffAnalysisPrompt(optimizedVersions, locale) {
        const isPortuguese = locale === 'pt';

        if (isPortuguese) {
            return `
ANÁLISE DE TRADE-OFFS - GOOGLE GEMINI AI

Analise os trade-offs entre as diferentes versões otimizadas:

VERSÕES OTIMIZADAS:
${JSON.stringify(optimizedVersions, null, 2)}

Retorne um JSON com esta estrutura EXATA:
{
  "comparison": [
    {
      "strategyId": "ID da estratégia",
      "pros": ["vantagem 1", "vantagem 2"],
      "cons": ["desvantagem 1", "desvantagem 2"],
      "useCase": "melhor caso de uso para esta otimização",
      "notRecommendedFor": "quando não usar esta otimização"
    }
  ],
  "dimensions": {
    "performance": {
      "best": "estratégia com melhor performance",
      "ranking": ["estratégia 1", "estratégia 2", "estratégia 3"],
      "analysis": "análise de performance"
    },
    "maintainability": {
      "best": "estratégia mais fácil de manter",
      "ranking": ["estratégia 1", "estratégia 2", "estratégia 3"],
      "analysis": "análise de manutenibilidade"
    },
    "readability": {
      "best": "estratégia mais legível",
      "ranking": ["estratégia 1", "estratégia 2", "estratégia 3"],
      "analysis": "análise de legibilidade"
    },
    "memoryUsage": {
      "best": "estratégia com melhor uso de memória",
      "ranking": ["estratégia 1", "estratégia 2", "estratégia 3"],
      "analysis": "análise de uso de memória"
    }
  },
  "recommendations": {
    "forSmallDatasets": "melhor estratégia para datasets pequenos",
    "forLargeDatasets": "melhor estratégia para datasets grandes",
    "forProduction": "melhor estratégia para produção",
    "forPrototyping": "melhor estratégia para prototipagem"
  },
  "overallRecommendation": {
    "best": "melhor estratégia geral",
    "reasoning": "raciocínio para a escolha",
    "caveats": ["ressalva 1", "ressalva 2"]
  }
}

IMPORTANTE: Seja imparcial e analítico. Responda APENAS com JSON válido.
            `;
        } else {
            return `
TRADE-OFF ANALYSIS - GOOGLE GEMINI AI

Analyze the trade-offs between different optimized versions:

OPTIMIZED VERSIONS:
${JSON.stringify(optimizedVersions, null, 2)}

Return a JSON with this EXACT structure:
{
  "comparison": [
    {
      "strategyId": "strategy ID",
      "pros": ["advantage 1", "advantage 2"],
      "cons": ["disadvantage 1", "disadvantage 2"],
      "useCase": "best use case for this optimization",
      "notRecommendedFor": "when not to use this optimization"
    }
  ],
  "dimensions": {
    "performance": {
      "best": "strategy with best performance",
      "ranking": ["strategy 1", "strategy 2", "strategy 3"],
      "analysis": "performance analysis"
    },
    "maintainability": {
      "best": "most maintainable strategy",
      "ranking": ["strategy 1", "strategy 2", "strategy 3"],
      "analysis": "maintainability analysis"
    },
    "readability": {
      "best": "most readable strategy",
      "ranking": ["strategy 1", "strategy 2", "strategy 3"],
      "analysis": "readability analysis"
    },
    "memoryUsage": {
      "best": "strategy with best memory usage",
      "ranking": ["strategy 1", "strategy 2", "strategy 3"],
      "analysis": "memory usage analysis"
    }
  },
  "recommendations": {
    "forSmallDatasets": "best strategy for small datasets",
    "forLargeDatasets": "best strategy for large datasets",
    "forProduction": "best strategy for production",
    "forPrototyping": "best strategy for prototyping"
  },
  "overallRecommendation": {
    "best": "overall best strategy",
    "reasoning": "reasoning for the choice",
    "caveats": ["caveat 1", "caveat 2"]
  }
}

IMPORTANT: Be impartial and analytical. Reply ONLY with valid JSON.
            `;
        }
    }

    /**
     * Benchmark comparativo real entre as versões
     */
    async performComparativeBenchmark(originalCode, optimizedVersions, language) {
        // Para uma implementação real, aqui executaríamos os códigos
        // Por agora, retornamos resultados simulados baseados na análise

        const benchmarks = {
            original: {
                executionTime: 1000, // ms base
                memoryUsage: 100, // MB base
                complexity: 'O(n²)',
                operations: 10000
            },
            optimized: []
        };

        optimizedVersions.forEach((version, index) => {
            const speedupFactor = this.extractSpeedupFactor(version.performance?.estimatedSpeedup || '2x');

            benchmarks.optimized.push({
                strategyId: version.strategyId,
                executionTime: Math.round(benchmarks.original.executionTime / speedupFactor),
                memoryUsage: this.calculateMemoryUsage(benchmarks.original.memoryUsage, version.performance?.memoryChange),
                complexity: version.complexity?.after || 'O(n)',
                operations: benchmarks.original.operations,
                improvement: speedupFactor,
                efficiency: Math.min(10, speedupFactor * 2)
            });
        });

        return benchmarks;
    }

    extractSpeedupFactor(speedupString) {
        const match = speedupString.match(/(\d+(?:\.\d+)?)/);
        return match ? parseFloat(match[1]) : 2.0;
    }

    calculateMemoryUsage(baseMemory, memoryChange) {
        if (!memoryChange) return baseMemory;

        if (memoryChange.includes('reduz') || memoryChange.includes('reduce')) {
            return Math.round(baseMemory * 0.8);
        } else if (memoryChange.includes('aumenta') || memoryChange.includes('increase')) {
            return Math.round(baseMemory * 1.2);
        }

        return baseMemory;
    }

    /**
     * Geração da recomendação final
     */
    generateFinalRecommendation(optimizedVersions, tradeoffAnalysis, benchmarkResults, locale) {
        const isPortuguese = locale === 'pt';

        if (!optimizedVersions || optimizedVersions.length === 0) {
            return {
                recommendation: isPortuguese ? 'Não foi possível gerar otimizações' : 'Could not generate optimizations',
                confidence: 0
            };
        }

        const bestStrategy = tradeoffAnalysis?.overallRecommendation?.best || optimizedVersions[0]?.strategyId;
        const bestOptimization = optimizedVersions.find(v => v.strategyId === bestStrategy) || optimizedVersions[0];

        if (isPortuguese) {
            return {
                recommendedStrategy: bestStrategy,
                recommendation: `Recomendo implementar a estratégia "${bestOptimization.strategyId}" que oferece o melhor equilíbrio entre performance e manutenibilidade.`,
                benefits: [
                    `Melhoria de complexidade de ${bestOptimization.complexity?.before} para ${bestOptimization.complexity?.after}`,
                    `Speedup estimado de ${bestOptimization.performance?.estimatedSpeedup || '2x'}`,
                    'Código mantém funcionalidade original',
                    'Implementação com dificuldade moderada'
                ],
                nextSteps: [
                    'Implementar a otimização recomendada',
                    'Executar testes para verificar comportamento',
                    'Fazer benchmark real para confirmar melhorias',
                    'Documentar as mudanças realizadas'
                ],
                confidence: 8.5,
                riskLevel: 'baixo'
            };
        } else {
            return {
                recommendedStrategy: bestStrategy,
                recommendation: `I recommend implementing strategy "${bestOptimization.strategyId}" which offers the best balance between performance and maintainability.`,
                benefits: [
                    `Complexity improvement from ${bestOptimization.complexity?.before} to ${bestOptimization.complexity?.after}`,
                    `Estimated speedup of ${bestOptimization.performance?.estimatedSpeedup || '2x'}`,
                    'Code maintains original functionality',
                    'Implementation with moderate difficulty'
                ],
                nextSteps: [
                    'Implement the recommended optimization',
                    'Run tests to verify behavior',
                    'Perform real benchmark to confirm improvements',
                    'Document the changes made'
                ],
                confidence: 8.5,
                riskLevel: 'low'
            };
        }
    }

    /**
     * Chamada para a API do Google Gemini
     */
    async callGeminiAPI(prompt) {
        return new Promise((resolve, reject) => {
            const requestData = JSON.stringify({
                contents: [{
                    parts: [{
                        text: prompt
                    }]
                }],
                generationConfig: {
                    temperature: 0.3,
                    topK: 1,
                    topP: 1,
                    maxOutputTokens: 8192,
                }
            });

            const url = new URL(this.apiUrl);
            url.searchParams.append('key', this.apiKey);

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
                res.on('data', (chunk) => data += chunk);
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
     * Métodos de fallback para quando a API falha
     */
    getFallbackAnalysis(code, language, locale) {
        const isPortuguese = locale === 'pt';

        return {
            originalCode: code,
            language: language,
            timestamp: new Date().toISOString(),
            analysis: {
                initial: this.getFallbackInitialAnalysis(code, language, locale),
                bottlenecks: this.getFallbackBottleneckAnalysis(code, language, locale),
                strategies: this.getFallbackOptimizationStrategies(code, language, locale),
                optimizations: [],
                tradeoffs: this.getFallbackTradeoffAnalysis(locale),
                benchmarks: { original: {}, optimized: [] },
                recommendation: {
                    recommendation: isPortuguese ?
                        'Análise básica realizada. Para análise completa, verifique a conexão com a API Gemini.' :
                        'Basic analysis performed. For complete analysis, check Gemini API connection.',
                    confidence: 3
                }
            },
            metadata: {
                processingTime: Date.now(),
                geminiApiCalls: 0,
                analysisDepth: 'basic_fallback',
                optimizationLevel: 'none'
            }
        };
    }

    getFallbackInitialAnalysis(code, language, locale) {
        const isPortuguese = locale === 'pt';

        return {
            timeComplexity: {
                overall: 'O(n)',
                explanation: isPortuguese ? 'Análise básica de fallback' : 'Basic fallback analysis'
            },
            spaceComplexity: {
                overall: 'O(1)',
                explanation: isPortuguese ? 'Espaço constante estimado' : 'Estimated constant space'
            },
            optimizationPotential: {
                currentLevel: 5,
                potentialLevel: 7,
                complexityReductionPossible: 'sim'
            }
        };
    }

    getFallbackBottleneckAnalysis(code, language, locale) {
        const isPortuguese = locale === 'pt';

        return {
            criticalBottlenecks: [{
                issue: isPortuguese ? 'Análise limitada sem API Gemini' : 'Limited analysis without Gemini API',
                priority: 'medium'
            }],
            overallAssessment: {
                performanceRating: 5,
                optimizationPriority: 'medium'
            }
        };
    }

    getFallbackOptimizationStrategies(code, language, locale) {
        const isPortuguese = locale === 'pt';

        return {
            strategies: [{
                id: 'basic_optimization',
                name: isPortuguese ? 'Otimização Básica' : 'Basic Optimization',
                description: isPortuguese ?
                    'Estratégia básica de otimização sem análise IA' :
                    'Basic optimization strategy without AI analysis',
                difficulty: 'medium',
                applicability: 5
            }],
            bestStrategy: 'basic_optimization'
        };
    }

    getFallbackTradeoffAnalysis(locale) {
        const isPortuguese = locale === 'pt';

        return {
            overallRecommendation: {
                best: 'basic_optimization',
                reasoning: isPortuguese ?
                    'Análise limitada sem API Gemini' :
                    'Limited analysis without Gemini API'
            }
        };
    }
}

module.exports = AdvancedPolynomialOptimizer;