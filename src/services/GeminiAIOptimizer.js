const { chaveGemini } = require('../config/chave');
const vscode = require('vscode');

class GeminiAIOptimizer {
    constructor() {
        this.apiKey = chaveGemini();
        this.apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';
        this.multiModalApiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

        // Cache avançado com TTL
        this.cache = new Map();
        this.cacheMetadata = new Map();
        this.cacheTTL = 1800000; // 30 minutos

        // Configurações otimizadas
        this.defaultConfig = {
            temperature: 0.1,
            topK: 1,
            topP: 0.8,
            maxOutputTokens: 8192,
            candidateCount: 1
        };

        // Rate limiting inteligente
        this.requestQueue = [];
        this.processing = false;
        this.maxConcurrentRequests = 3;
        this.activeRequests = 0;

        // Métricas de uso
        this.metrics = {
            totalRequests: 0,
            successfulRequests: 0,
            failedRequests: 0,
            cacheHits: 0,
            averageResponseTime: 0,
            tokenUsage: 0
        };
    }

    // Sistema de cache avançado com TTL
    setCacheItem(key, value, customTTL = null) {
        const ttl = customTTL || this.cacheTTL;
        const expiry = Date.now() + ttl;

        this.cache.set(key, value);
        this.cacheMetadata.set(key, {
            timestamp: Date.now(),
            expiry: expiry,
            accessCount: 0,
            lastAccess: Date.now()
        });

        // Limpar cache expirado periodicamente
        this.cleanExpiredCache();
    }

    getCacheItem(key) {
        const metadata = this.cacheMetadata.get(key);
        if (!metadata || Date.now() > metadata.expiry) {
            this.cache.delete(key);
            this.cacheMetadata.delete(key);
            return null;
        }

        // Atualizar estatísticas de acesso
        metadata.accessCount++;
        metadata.lastAccess = Date.now();
        this.metrics.cacheHits++;

        return this.cache.get(key);
    }

    cleanExpiredCache() {
        const now = Date.now();
        for (const [key, metadata] of this.cacheMetadata.entries()) {
            if (now > metadata.expiry) {
                this.cache.delete(key);
                this.cacheMetadata.delete(key);
            }
        }
    }

    // Sistema de fila de requisições para rate limiting
    async queueRequest(requestFn) {
        return new Promise((resolve, reject) => {
            this.requestQueue.push({ requestFn, resolve, reject });
            this.processQueue();
        });
    }

    async processQueue() {
        if (this.processing || this.activeRequests >= this.maxConcurrentRequests) {
            return;
        }

        this.processing = true;

        while (this.requestQueue.length > 0 && this.activeRequests < this.maxConcurrentRequests) {
            const { requestFn, resolve, reject } = this.requestQueue.shift();
            this.activeRequests++;

            try {
                const result = await requestFn();
                this.activeRequests--;
                resolve(result);
            } catch (error) {
                this.activeRequests--;
                reject(error);
            }
        }

        this.processing = false;

        // Processar próximos itens na fila se ainda houver
        if (this.requestQueue.length > 0) {
            setTimeout(() => this.processQueue(), 100);
        }
    }

    // Chamada otimizada à API do Gemini
    async callOptimizedGeminiAPI(prompt, options = {}) {
        const cacheKey = this.generateCacheKey(prompt, options);

        // Verificar cache primeiro
        const cachedResult = this.getCacheItem(cacheKey);
        if (cachedResult) {
            return cachedResult;
        }

        const config = { ...this.defaultConfig, ...options };
        const startTime = Date.now();

        try {
            this.metrics.totalRequests++;

            const result = await this.queueRequest(async () => {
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
                        generationConfig: config
                    }),
                    timeout: 60000 // 60 segundos
                });

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data = await response.json();
                return data.candidates[0].content.parts[0].text;
            });

            // Atualizar métricas
            const responseTime = Date.now() - startTime;
            this.updateMetrics(responseTime, true);

            // Armazenar no cache
            this.setCacheItem(cacheKey, result, options.cacheTTL);

            this.metrics.successfulRequests++;
            return result;

        } catch (error) {
            this.metrics.failedRequests++;
            console.error('Erro na API do Gemini:', error);
            throw error;
        }
    }

    // Análise 100% automática de complexidade de código com AI Avançada
    async analyzeComplexityAutomatically(code, language, options = {}) {
        const {
            deepAnalysis = true,
            autoOptimize = true,
            generateReport = true,
            applyImprovements = false
        } = options;

        const complexityPrompt = `
        Você é um especialista em análise de complexidade computacional com foco em otimização automática usando Google Gemini AI 100%.

        ANÁLISE AUTOMÁTICA PROFUNDA DO CÓDIGO ${language.toUpperCase()}:
        \`\`\`${language}
        ${code}
        \`\`\`

        Execute uma análise COMPLETAMENTE AUTOMÁTICA e PROFISSIONAL sem necessidade de intervenção humana:

        1. ANÁLISE DE COMPLEXIDADE DETALHADA
        2. IDENTIFICAÇÃO AUTOMÁTICA DE GARGALOS
        3. SUGESTÕES DE MELHORIAS COM IA
        4. GERAÇÃO DE CÓDIGO OTIMIZADO
        5. MÉTRICAS DE PERFORMANCE AVANÇADAS

        RETORNE JSON ESTRUTURADO:
        {
            "automaticComplexityAnalysis": {
                "timeComplexity": "O(...)",
                "spaceComplexity": "O(...)",
                "actualComplexity": "complexidade real calculada",
                "complexityScore": "0-100",
                "performanceRating": "A|B|C|D|F",
                "bottleneckLines": [{"line": numero, "reason": "motivo", "impact": "alto|médio|baixo"}],
                "algorithmType": "tipo de algoritmo detectado",
                "dataStructures": ["estruturas de dados utilizadas"]
            },
            "automaticOptimization": {
                "optimizationOpportunities": [
                    {
                        "location": "linha/função",
                        "currentComplexity": "O(...)",
                        "optimizedComplexity": "O(...)",
                        "improvement": "descrição da melhoria",
                        "implementationDifficulty": "fácil|médio|difícil",
                        "impactScore": "0-100"
                    }
                ],
                "recommendedDataStructures": [
                    {
                        "current": "estrutura atual",
                        "recommended": "estrutura recomendada",
                        "benefit": "benefício",
                        "complexityImprovement": "melhoria na complexidade"
                    }
                ],
                "algorithmAlternatives": [
                    {
                        "algorithm": "algoritmo alternativo",
                        "complexity": "O(...)",
                        "pros": ["vantagens"],
                        "cons": ["desvantagens"],
                        "useCase": "quando usar"
                    }
                ]
            },
            "optimizedCode": {
                "automaticallyOptimized": "código completamente otimizado pela IA",
                "improvementsApplied": ["lista de melhorias aplicadas"],
                "complexityReduction": "redução percentual na complexidade",
                "performanceGain": "ganho estimado de performance",
                "maintainabilityImpact": "impacto na manutenibilidade"
            },
            "professionalReport": {
                "executiveSummary": "resumo executivo da análise",
                "keyFindings": ["descobertas principais"],
                "criticalIssues": ["problemas críticos identificados"],
                "quickWins": ["melhorias rápidas possíveis"],
                "longTermRecommendations": ["recomendações de longo prazo"],
                "riskAssessment": "avaliação de riscos",
                "implementationPlan": ["plano de implementação das melhorias"]
            },
            "metrics": {
                "beforeOptimization": {
                    "timeComplexity": "O(...)",
                    "spaceComplexity": "O(...)",
                    "maintainabilityIndex": "0-100",
                    "performanceScore": "0-100"
                },
                "afterOptimization": {
                    "timeComplexity": "O(...)",
                    "spaceComplexity": "O(...)",
                    "maintainabilityIndex": "0-100",
                    "performanceScore": "0-100"
                },
                "improvement": {
                    "timeComplexityImprovement": "percentual de melhoria",
                    "spaceComplexityImprovement": "percentual de melhoria",
                    "overallImprovement": "melhoria geral percentual"
                }
            },
            "aiInsights": {
                "patternRecognition": "padrões identificados pela IA",
                "predictiveAnalysis": "análise preditiva de performance",
                "machineRecommendations": ["recomendações geradas por ML"],
                "confidenceScore": "0-100",
                "alternativeImplementations": "implementações alternativas sugeridas pela IA"
            }
        }
        `;

        try {
            const response = await this.callOptimizedGeminiAPI(complexityPrompt, {
                temperature: 0.1,
                maxOutputTokens: 8192
            });

            const result = this.parseJSONResponse(response);

            // Se solicitado, aplicar melhorias automaticamente
            if (applyImprovements && result.optimizedCode) {
                result.appliedImprovements = true;
                result.finalCode = result.optimizedCode.automaticallyOptimized;
            }

            return result;
        } catch (error) {
            console.error('Erro na análise automática:', error);
            return this.getAutomaticAnalysisFallback(code, language);
        }
    }

    // Análise avançada de código com contexto
    async analyzeCodeWithContext(code, language, contextInfo = {}) {
        const {
            projectType = 'general',
            performanceRequirements = 'standard',
            codebaseSize = 'medium',
            teamExperience = 'intermediate',
            targetEnvironment = 'production'
        } = contextInfo;

        const contextualPrompt = `
        Você é um arquiteto de software sênior especializado em análise de código. Analise o seguinte código ${language} considerando o contexto completo:

        CONTEXTO DO PROJETO:
        - Tipo de projeto: ${projectType}
        - Requisitos de performance: ${performanceRequirements}
        - Tamanho da codebase: ${codebaseSize}
        - Experiência da equipe: ${teamExperience}
        - Ambiente alvo: ${targetEnvironment}

        CÓDIGO A ANALISAR:
        \`\`\`${language}
        ${code}
        \`\`\`

        Forneça uma análise CONTEXTUAL e ACIONÁVEL que considere:

        1. Impacto no ecossistema do projeto
        2. Adequação aos requisitos de performance
        3. Manutenibilidade para a equipe atual
        4. Escalabilidade no ambiente alvo
        5. Trade-offs específicos do contexto

        RETORNE JSON:
        {
            "contextualAnalysis": {
                "overallComplexity": "O(...)",
                "appropriatenessScore": "1-10",
                "contextualFit": "Análise de adequação ao contexto",
                "impactAssessment": "Impacto no projeto geral"
            },
            "performanceAnalysis": {
                "currentPerformance": "avaliação atual",
                "bottlenecks": ["gargalos identificados"],
                "optimizationPotential": "potencial de otimização",
                "performanceRisk": "baixo|médio|alto"
            },
            "teamConsiderations": {
                "maintainabilityScore": "1-10",
                "learningCurve": "curva de aprendizado",
                "knowledgeRequirements": ["conhecimentos necessários"],
                "documentationNeeds": ["documentação necessária"]
            },
            "productionReadiness": {
                "deploymentRisk": "baixo|médio|alto",
                "monitoring": ["métricas a monitorar"],
                "potentialIssues": ["problemas em produção"],
                "rollbackStrategy": "estratégia de rollback"
            },
            "actionableRecommendations": [
                {
                    "priority": "alta|média|baixa",
                    "action": "ação específica",
                    "reasoning": "justificativa",
                    "effort": "estimativa de esforço",
                    "impact": "impacto esperado"
                }
            ],
            "alternativeApproaches": [
                {
                    "approach": "abordagem alternativa",
                    "pros": ["vantagens"],
                    "cons": ["desvantagens"],
                    "complexity": "O(...)",
                    "contextualSuitability": "adequação ao contexto"
                }
            ]
        }
        `;

        try {
            const response = await this.callOptimizedGeminiAPI(contextualPrompt, {
                temperature: 0.2,
                maxOutputTokens: 6144
            });

            return this.parseJSONResponse(response);
        } catch (error) {
            console.error('Erro na análise contextual:', error);
            return this.getContextualFallback(code, language, contextInfo);
        }
    }

    // Geração de código otimizado com múltiplas variantes
    async generateOptimizedVariants(originalCode, language, optimizationGoals = []) {
        const goals = optimizationGoals.length ? optimizationGoals : ['performance', 'readability', 'maintainability'];

        const variantsPrompt = `
        Como especialista em otimização de código, gere múltiplas variantes otimizadas do código ${language}:

        CÓDIGO ORIGINAL:
        \`\`\`${language}
        ${originalCode}
        \`\`\`

        OBJETIVOS DE OTIMIZAÇÃO: ${goals.join(', ')}

        Para cada objetivo, crie uma variante otimizada que:
        1. Mantenha a funcionalidade original
        2. Seja production-ready
        3. Inclua comentários explicativos
        4. Mostre métricas de melhoria

        RETORNE JSON:
        {
            "originalAnalysis": {
                "complexity": "O(...)",
                "issues": ["problemas identificados"],
                "metrics": {
                    "readability": "1-10",
                    "maintainability": "1-10",
                    "performance": "1-10"
                }
            },
            "variants": [
                {
                    "goal": "performance",
                    "code": "código otimizado para performance",
                    "improvements": ["melhorias aplicadas"],
                    "newComplexity": "O(...)",
                    "tradeoffs": ["trade-offs aceitos"],
                    "metrics": {
                        "performanceGain": "ganho estimado",
                        "readabilityImpact": "impacto na legibilidade",
                        "maintainabilityImpact": "impacto na manutenibilidade"
                    },
                    "benchmarkEstimate": "estimativa de benchmark"
                }
            ],
            "hybridSolution": {
                "description": "Solução que combina os melhores aspectos",
                "code": "código híbrido otimizado",
                "balancedMetrics": {
                    "overall": "1-10",
                    "performance": "1-10",
                    "readability": "1-10",
                    "maintainability": "1-10"
                }
            }
        }
        `;

        try {
            const response = await this.callOptimizedGeminiAPI(variantsPrompt, {
                temperature: 0.3,
                maxOutputTokens: 8192
            });

            return this.parseJSONResponse(response);
        } catch (error) {
            console.error('Erro na geração de variantes:', error);
            return this.getVariantsFallback(originalCode, language);
        }
    }

    // Análise de arquitetura e padrões
    async analyzeArchitecturalPatterns(codeFiles, projectInfo = {}) {
        const patterns = [];
        const architecture = {
            patterns: [],
            antiPatterns: [],
            recommendations: [],
            complexity: 'O(1)'
        };

        try {
            // Analisar padrões em lote para eficiência
            const batchSize = 5;
            for (let i = 0; i < codeFiles.length; i += batchSize) {
                const batch = codeFiles.slice(i, i + batchSize);

                const batchPrompt = `
                Analise os padrões arquiteturais nos seguintes arquivos:

                ${batch.map((file, index) => `
                ARQUIVO ${index + 1}: ${file.name}
                \`\`\`${file.language}
                ${file.content}
                \`\`\`
                `).join('\n')}

                INFORMAÇÕES DO PROJETO:
                ${JSON.stringify(projectInfo, null, 2)}

                Identifique:
                1. Padrões de design utilizados
                2. Anti-patterns presentes
                3. Acoplamento entre componentes
                4. Complexidade arquitetural
                5. Oportunidades de refatoração

                RETORNE JSON:
                {
                    "identifiedPatterns": [
                        {
                            "pattern": "nome do padrão",
                            "files": ["arquivos onde aparece"],
                            "implementation": "qualidade da implementação",
                            "benefits": ["benefícios"],
                            "concerns": ["preocupações"]
                        }
                    ],
                    "antiPatterns": [
                        {
                            "antiPattern": "nome do anti-pattern",
                            "severity": "baixa|média|alta",
                            "files": ["arquivos afetados"],
                            "impact": "impacto no sistema",
                            "refactoringAction": "ação de refatoração"
                        }
                    ],
                    "architecturalComplexity": "O(...)",
                    "couplingAnalysis": "análise de acoplamento",
                    "recommendations": ["recomendações arquiteturais"]
                }
                `;

                const batchResult = await this.callOptimizedGeminiAPI(batchPrompt, {
                    temperature: 0.1,
                    maxOutputTokens: 6144
                });

                const parsed = this.parseJSONResponse(batchResult);
                patterns.push(parsed);

                // Delay entre lotes para evitar rate limiting
                await new Promise(resolve => setTimeout(resolve, 1000));
            }

            // Consolidar resultados
            return this.consolidateArchitecturalAnalysis(patterns, projectInfo);

        } catch (error) {
            console.error('Erro na análise arquitetural:', error);
            return this.getArchitecturalFallback(codeFiles);
        }
    }

    // Otimização de prompts baseada em histórico
    optimizePrompt(basePrompt, context = {}) {
        const {
            previousResults = [],
            userPreferences = {},
            codeComplexity = 'medium',
            responseQuality = 'standard'
        } = context;

        // Analisar prompts anteriores bem-sucedidos
        const successfulPatterns = this.extractSuccessfulPatterns(previousResults);

        // Construir prompt otimizado
        let optimizedPrompt = basePrompt;

        // Adicionar contexto baseado em resultados anteriores
        if (successfulPatterns.length > 0) {
            optimizedPrompt += `\n\nCONTEXTO DE SUCESSO ANTERIOR:\n${successfulPatterns.join('\n')}`;
        }

        // Ajustar complexidade baseada no código
        if (codeComplexity === 'high') {
            optimizedPrompt += '\n\nIMPORTANTE: Este código é complexo. Forneça análise extra detalhada.';
        }

        // Ajustar qualidade da resposta
        if (responseQuality === 'detailed') {
            optimizedPrompt += '\n\nFORMATO: Forneça explicações detalhadas e exemplos específicos.';
        }

        return optimizedPrompt;
    }

    // Métodos auxiliares
    generateCacheKey(prompt, options) {
        const hash = this.simpleHash(prompt + JSON.stringify(options));
        return `gemini_${hash}`;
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

    parseJSONResponse(response) {
        try {
            const jsonMatch = response.match(/\{[\s\S]*\}/);
            if (!jsonMatch) {
                throw new Error('JSON não encontrado na resposta');
            }
            return JSON.parse(jsonMatch[0]);
        } catch (error) {
            console.warn('Erro ao parsear JSON:', error);
            return { error: error.message, rawResponse: response };
        }
    }

    updateMetrics(responseTime, success) {
        const totalResponses = this.metrics.successfulRequests + this.metrics.failedRequests;
        this.metrics.averageResponseTime = (
            (this.metrics.averageResponseTime * totalResponses + responseTime) /
            (totalResponses + 1)
        );
    }

    // Fallbacks
    getAutomaticAnalysisFallback(code, language) {
        return {
            automaticComplexityAnalysis: {
                timeComplexity: 'O(n)',
                spaceComplexity: 'O(1)',
                actualComplexity: 'Análise automática indisponível',
                complexityScore: '50',
                performanceRating: 'C',
                bottleneckLines: [{ line: 1, reason: 'Análise não executada', impact: 'médio' }],
                algorithmType: 'Desconhecido',
                dataStructures: ['Não identificadas']
            },
            automaticOptimization: {
                optimizationOpportunities: [{
                    location: 'global',
                    currentComplexity: 'Desconhecida',
                    optimizedComplexity: 'Desconhecida',
                    improvement: 'Análise manual necessária',
                    implementationDifficulty: 'médio',
                    impactScore: '0'
                }]
            },
            optimizedCode: {
                automaticallyOptimized: code,
                improvementsApplied: ['Nenhuma otimização aplicada'],
                complexityReduction: '0%',
                performanceGain: '0%',
                maintainabilityImpact: 'Neutro'
            },
            professionalReport: {
                executiveSummary: 'Análise automática não disponível. Recomenda-se análise manual.',
                keyFindings: ['IA temporariamente indisponível'],
                criticalIssues: ['Análise automática falhou'],
                quickWins: ['Verificar conectividade com Gemini API'],
                longTermRecommendations: ['Configurar fallback manual'],
                riskAssessment: 'Médio - análise limitada',
                implementationPlan: ['Restaurar conectividade', 'Executar análise manual']
            },
            error: 'Análise automática não disponível',
            fallback: true
        };
    }

    getContextualFallback(code, language, contextInfo) {
        return {
            contextualAnalysis: {
                overallComplexity: 'O(n)',
                appropriatenessScore: '5',
                contextualFit: 'Análise contextual indisponível',
                impactAssessment: 'Impacto desconhecido'
            },
            error: 'Análise contextual não disponível',
            fallback: true
        };
    }

    getVariantsFallback(code, language) {
        return {
            originalAnalysis: {
                complexity: 'Desconhecida',
                issues: ['Análise automática indisponível']
            },
            variants: [{
                goal: 'fallback',
                code: code,
                improvements: ['Nenhuma otimização aplicada'],
                newComplexity: 'Desconhecida'
            }],
            error: 'Geração de variantes não disponível',
            fallback: true
        };
    }

    getArchitecturalFallback(codeFiles) {
        return {
            identifiedPatterns: [],
            antiPatterns: [],
            architecturalComplexity: 'Desconhecida',
            recommendations: ['Análise manual recomendada'],
            error: 'Análise arquitetural não disponível',
            fallback: true
        };
    }

    // Estatísticas e monitoramento
    getMetrics() {
        const cacheEfficiency = this.metrics.totalRequests > 0 ?
            (this.metrics.cacheHits / this.metrics.totalRequests * 100).toFixed(2) : 0;

        return {
            ...this.metrics,
            cacheSize: this.cache.size,
            cacheEfficiency: `${cacheEfficiency}%`,
            activeRequests: this.activeRequests,
            queueLength: this.requestQueue.length
        };
    }

    // Limpeza e manutenção
    clearCache() {
        this.cache.clear();
        this.cacheMetadata.clear();
    }

    resetMetrics() {
        this.metrics = {
            totalRequests: 0,
            successfulRequests: 0,
            failedRequests: 0,
            cacheHits: 0,
            averageResponseTime: 0,
            tokenUsage: 0
        };
    }
}

module.exports = GeminiAIOptimizer;