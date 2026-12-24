const { chaveGemini } = require('../config/chave');
const https = require('https');

class GeminiAlgorithmOptimizer {
    constructor() {
        this.apiKey = chaveGemini();
        this.apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';
    }

    async optimizeAlgorithm(code, language, locale = 'pt') {
        try {
            const prompt = this.buildOptimizationPrompt(code, language, locale);
            const response = await this.callGeminiAPI(prompt);

            if (response && response.candidates && response.candidates[0]) {
                const analysisText = response.candidates[0].content.parts[0].text;
                return this.parseOptimizationAnalysis(analysisText, locale);
            }

            return this.getFallbackOptimization(code, language, locale);
        } catch (error) {
            console.error('Erro na otimização de algoritmo com Gemini:', error);
            return this.getFallbackOptimization(code, language, locale);
        }
    }

    async optimizeCodeLine(code, lineNumber, language, locale = 'pt') {
        try {
            const prompt = this.buildLineOptimizationPrompt(code, lineNumber, language, locale);
            const response = await this.callGeminiAPI(prompt);

            if (response && response.candidates && response.candidates[0]) {
                const analysisText = response.candidates[0].content.parts[0].text;
                return this.parseLineOptimization(analysisText, locale);
            }

            return this.getFallbackLineOptimization(code, lineNumber, language, locale);
        } catch (error) {
            console.error('Erro na otimização de linha com Gemini:', error);
            return this.getFallbackLineOptimization(code, lineNumber, language, locale);
        }
    }

    buildOptimizationPrompt(code, language, locale) {
        const isPortuguese = locale === 'pt';

        if (isPortuguese) {
            return `
Analise o seguinte código ${language} e forneça otimizações COMPLETAS e PRECISAS.
Retorne a resposta em formato JSON estruturado com as seguintes seções:

CÓDIGO PARA OTIMIZAÇÃO:
\`\`\`${language}
${code}
\`\`\`

Por favor, analise e retorne um JSON com esta estrutura:
{
  "currentAnalysis": {
    "timeComplexity": "complexidade de tempo atual",
    "spaceComplexity": "complexidade de espaço atual",
    "mainBottlenecks": ["gargalo 1", "gargalo 2"],
    "codeQuality": "pontuação de 1-10",
    "maintainability": "pontuação de 1-10",
    "readability": "pontuação de 1-10"
  },
  "optimizations": [
    {
      "type": "performance|memory|readability|maintainability",
      "priority": "high|medium|low",
      "title": "título da otimização",
      "description": "descrição detalhada",
      "originalCode": "código original específico",
      "optimizedCode": "código otimizado",
      "improvementReason": "explicação da melhoria",
      "complexityImprovement": {
        "timeBefore": "complexidade antes",
        "timeAfter": "complexidade depois",
        "spaceBefore": "espaço antes",
        "spaceAfter": "espaço depois"
      },
      "estimatedSpeedup": "estimativa de melhoria (ex: '2.5x mais rápido')",
      "tradeoffs": ["trade-off 1", "trade-off 2"],
      "difficulty": "easy|medium|hard"
    }
  ],
  "alternativeImplementations": [
    {
      "approach": "nome da abordagem",
      "code": "implementação completa alternativa",
      "pros": ["vantagem 1", "vantagem 2"],
      "cons": ["desvantagem 1", "desvantagem 2"],
      "bestUseCase": "quando usar esta abordagem",
      "complexity": "complexidade desta abordagem"
    }
  ],
  "performanceProjections": {
    "smallInput": "performance estimada para entrada pequena",
    "mediumInput": "performance estimada para entrada média",
    "largeInput": "performance estimada para entrada grande",
    "scalabilityRating": "rating de 1-10",
    "memoryUsage": "análise de uso de memória"
  },
  "codeRefactoring": {
    "structuralImprovements": ["melhoria estrutural 1", "melhoria 2"],
    "namingImprovements": ["sugestão de nomenclatura 1", "sugestão 2"],
    "designPatternSuggestions": ["padrão 1", "padrão 2"],
    "errorHandlingImprovements": ["melhoria de tratamento de erro"]
  },
  "recommendations": {
    "immediate": ["ação imediata 1", "ação imediata 2"],
    "shortTerm": ["ação de curto prazo 1", "ação 2"],
    "longTerm": ["ação de longo prazo 1", "ação 2"],
    "testing": ["sugestão de teste 1", "sugestão 2"]
  },
  "qualityMetrics": {
    "codeSmells": ["code smell 1", "code smell 2"],
    "antiPatterns": ["anti-pattern 1", "anti-pattern 2"],
    "bestPractices": ["boa prática aplicada 1", "boa prática 2"],
    "securityConsiderations": ["consideração de segurança 1", "consideração 2"]
  }
}

IMPORTANTE:
- Analise APENAS o código fornecido, não use exemplos genéricos
- Forneça código otimizado REAL e FUNCIONAL
- Seja específico sobre melhorias de performance
- Inclua estimativas realistas de speedup
- Considere trade-offs práticos
- Use terminologia técnica precisa
- Responda APENAS com o JSON, sem texto adicional
            `;
        } else {
            return `
Analyze the following ${language} code and provide COMPLETE and PRECISE optimizations.
Return the response in structured JSON format with the following sections:

CODE TO OPTIMIZE:
\`\`\`${language}
${code}
\`\`\`

Please analyze and return a JSON with this structure:
{
  "currentAnalysis": {
    "timeComplexity": "current time complexity",
    "spaceComplexity": "current space complexity",
    "mainBottlenecks": ["bottleneck 1", "bottleneck 2"],
    "codeQuality": "score from 1-10",
    "maintainability": "score from 1-10",
    "readability": "score from 1-10"
  },
  "optimizations": [
    {
      "type": "performance|memory|readability|maintainability",
      "priority": "high|medium|low",
      "title": "optimization title",
      "description": "detailed description",
      "originalCode": "specific original code",
      "optimizedCode": "optimized code",
      "improvementReason": "explanation of improvement",
      "complexityImprovement": {
        "timeBefore": "complexity before",
        "timeAfter": "complexity after",
        "spaceBefore": "space before",
        "spaceAfter": "space after"
      },
      "estimatedSpeedup": "improvement estimate (e.g., '2.5x faster')",
      "tradeoffs": ["tradeoff 1", "tradeoff 2"],
      "difficulty": "easy|medium|hard"
    }
  ],
  "alternativeImplementations": [
    {
      "approach": "approach name",
      "code": "complete alternative implementation",
      "pros": ["advantage 1", "advantage 2"],
      "cons": ["disadvantage 1", "disadvantage 2"],
      "bestUseCase": "when to use this approach",
      "complexity": "complexity of this approach"
    }
  ],
  "performanceProjections": {
    "smallInput": "estimated performance for small input",
    "mediumInput": "estimated performance for medium input",
    "largeInput": "estimated performance for large input",
    "scalabilityRating": "rating from 1-10",
    "memoryUsage": "memory usage analysis"
  },
  "codeRefactoring": {
    "structuralImprovements": ["structural improvement 1", "improvement 2"],
    "namingImprovements": ["naming suggestion 1", "suggestion 2"],
    "designPatternSuggestions": ["pattern 1", "pattern 2"],
    "errorHandlingImprovements": ["error handling improvement"]
  },
  "recommendations": {
    "immediate": ["immediate action 1", "immediate action 2"],
    "shortTerm": ["short-term action 1", "action 2"],
    "longTerm": ["long-term action 1", "action 2"],
    "testing": ["testing suggestion 1", "suggestion 2"]
  },
  "qualityMetrics": {
    "codeSmells": ["code smell 1", "code smell 2"],
    "antiPatterns": ["anti-pattern 1", "anti-pattern 2"],
    "bestPractices": ["best practice applied 1", "best practice 2"],
    "securityConsiderations": ["security consideration 1", "consideration 2"]
  }
}

IMPORTANT:
- Analyze ONLY the provided code, don't use generic examples
- Provide REAL and FUNCTIONAL optimized code
- Be specific about performance improvements
- Include realistic speedup estimates
- Consider practical tradeoffs
- Use precise technical terminology
- Respond ONLY with JSON, no additional text
            `;
        }
    }

    buildLineOptimizationPrompt(code, lineNumber, language, locale) {
        const lines = code.split('\n');
        const targetLine = lines[lineNumber - 1] || '';
        const context = this.getLineContext(lines, lineNumber);
        const isPortuguese = locale === 'pt';

        if (isPortuguese) {
            return `
Analise especificamente a linha ${lineNumber} do código ${language} e forneça otimizações FOCADAS.

CÓDIGO COMPLETO:
\`\`\`${language}
${code}
\`\`\`

LINHA ESPECÍFICA PARA OTIMIZAR (linha ${lineNumber}):
\`\`\`${language}
${targetLine}
\`\`\`

CONTEXTO DA LINHA:
\`\`\`${language}
${context}
\`\`\`

Retorne um JSON com esta estrutura:
{
  "lineAnalysis": {
    "originalLine": "${targetLine}",
    "lineNumber": ${lineNumber},
    "issues": ["problema 1", "problema 2"],
    "complexity": "complexidade desta linha",
    "performance": "impacto na performance"
  },
  "optimizations": [
    {
      "optimizedLine": "linha otimizada",
      "improvement": "melhoria específica",
      "reason": "por que esta otimização melhora",
      "impact": "impacto esperado",
      "difficulty": "easy|medium|hard"
    }
  ],
  "alternatives": [
    {
      "alternative": "linha alternativa",
      "pros": ["vantagem 1", "vantagem 2"],
      "cons": ["desvantagem 1"],
      "useCase": "quando usar"
    }
  ],
  "contextualChanges": {
    "requiredImports": ["import necessário"],
    "additionalCode": "código adicional necessário",
    "variableChanges": ["mudança de variável"]
  }
}

IMPORTANTE:
- Foque especificamente na linha ${lineNumber}
- Considere o contexto do código ao redor
- Forneça otimizações práticas e aplicáveis
- Responda APENAS com JSON válido
            `;
        } else {
            return `
Analyze specifically line ${lineNumber} of the ${language} code and provide FOCUSED optimizations.

COMPLETE CODE:
\`\`\`${language}
${code}
\`\`\`

SPECIFIC LINE TO OPTIMIZE (line ${lineNumber}):
\`\`\`${language}
${targetLine}
\`\`\`

LINE CONTEXT:
\`\`\`${language}
${context}
\`\`\`

Return a JSON with this structure:
{
  "lineAnalysis": {
    "originalLine": "${targetLine}",
    "lineNumber": ${lineNumber},
    "issues": ["issue 1", "issue 2"],
    "complexity": "complexity of this line",
    "performance": "performance impact"
  },
  "optimizations": [
    {
      "optimizedLine": "optimized line",
      "improvement": "specific improvement",
      "reason": "why this optimization improves",
      "impact": "expected impact",
      "difficulty": "easy|medium|hard"
    }
  ],
  "alternatives": [
    {
      "alternative": "alternative line",
      "pros": ["advantage 1", "advantage 2"],
      "cons": ["disadvantage 1"],
      "useCase": "when to use"
    }
  ],
  "contextualChanges": {
    "requiredImports": ["required import"],
    "additionalCode": "additional code needed",
    "variableChanges": ["variable change"]
  }
}

IMPORTANT:
- Focus specifically on line ${lineNumber}
- Consider the surrounding code context
- Provide practical and applicable optimizations
- Respond ONLY with valid JSON
            `;
        }
    }

    getLineContext(lines, lineNumber) {
        const start = Math.max(0, lineNumber - 4);
        const end = Math.min(lines.length, lineNumber + 3);
        return lines.slice(start, end).map((line, i) => {
            const num = start + i + 1;
            const marker = num === lineNumber ? '>>> ' : '    ';
            return `${marker}${num}: ${line}`;
        }).join('\n');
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

    parseOptimizationAnalysis(analysisText, locale) {
        try {
            const jsonMatch = analysisText.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                const jsonData = JSON.parse(jsonMatch[0]);
                return {
                    ...jsonData,
                    source: 'gemini-ai',
                    locale,
                    timestamp: new Date().toISOString()
                };
            }
        } catch (error) {
            console.error('Erro ao parsear análise de otimização:', error);
        }

        return this.extractOptimizationInfo(analysisText, locale);
    }

    parseLineOptimization(analysisText, locale) {
        try {
            const jsonMatch = analysisText.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                const jsonData = JSON.parse(jsonMatch[0]);
                return {
                    ...jsonData,
                    source: 'gemini-ai',
                    locale,
                    timestamp: new Date().toISOString()
                };
            }
        } catch (error) {
            console.error('Erro ao parsear otimização de linha:', error);
        }

        return this.getFallbackLineOptimization('', 1, 'javascript', locale);
    }

    extractOptimizationInfo(text, locale) {
        const isPortuguese = locale === 'pt';

        return {
            currentAnalysis: {
                timeComplexity: 'O(n)',
                spaceComplexity: 'O(1)',
                mainBottlenecks: [isPortuguese ? 'Análise básica' : 'Basic analysis'],
                codeQuality: 7,
                maintainability: 7,
                readability: 7
            },
            optimizations: [{
                type: 'performance',
                priority: 'medium',
                title: isPortuguese ? 'Otimização geral sugerida' : 'General optimization suggested',
                description: isPortuguese ? 'Melhoria extraída do texto' : 'Improvement extracted from text',
                originalCode: '',
                optimizedCode: '',
                improvementReason: isPortuguese ? 'Análise baseada em texto' : 'Text-based analysis',
                complexityImprovement: {
                    timeBefore: 'O(n)',
                    timeAfter: 'O(log n)',
                    spaceBefore: 'O(1)',
                    spaceAfter: 'O(1)'
                },
                estimatedSpeedup: isPortuguese ? 'Melhoria estimada' : 'Estimated improvement',
                tradeoffs: [],
                difficulty: 'medium'
            }],
            alternativeImplementations: [],
            performanceProjections: {
                smallInput: isPortuguese ? 'Rápido' : 'Fast',
                mediumInput: isPortuguese ? 'Moderado' : 'Moderate',
                largeInput: isPortuguese ? 'Pode ser lento' : 'May be slow',
                scalabilityRating: 6,
                memoryUsage: isPortuguese ? 'Uso moderado' : 'Moderate usage'
            },
            codeRefactoring: {
                structuralImprovements: [],
                namingImprovements: [],
                designPatternSuggestions: [],
                errorHandlingImprovements: []
            },
            recommendations: {
                immediate: [isPortuguese ? '⚠️ IA Gemini indisponível - análise básica' : '⚠️ Gemini AI unavailable - basic analysis'],
                shortTerm: [],
                longTerm: []
            },
            qualityMetrics: {
                codeSmells: [],
                antiPatterns: [],
                bestPractices: [],
                securityConsiderations: []
            },
            source: 'fallback',
            locale,
            timestamp: new Date().toISOString()
        };
    }

    getFallbackOptimization(code, language, locale) {
        const isPortuguese = locale === 'pt';

        return {
            currentAnalysis: {
                timeComplexity: 'O(n)',
                spaceComplexity: 'O(1)',
                mainBottlenecks: [isPortuguese ? 'Análise não disponível' : 'Analysis unavailable'],
                codeQuality: 5,
                maintainability: 5,
                readability: 5
            },
            optimizations: [{
                type: 'performance',
                priority: 'high',
                title: isPortuguese ? 'Otimização básica sugerida' : 'Basic optimization suggested',
                description: isPortuguese ? 'IA Gemini indisponível - sugestões gerais fornecidas' : 'Gemini AI unavailable - general suggestions provided',
                originalCode: code.substring(0, 100) + '...',
                optimizedCode: isPortuguese ? '// Código otimizado seria fornecido pela IA' : '// Optimized code would be provided by AI',
                improvementReason: isPortuguese ? 'Análise detalhada requer IA' : 'Detailed analysis requires AI',
                complexityImprovement: {
                    timeBefore: 'O(n)',
                    timeAfter: 'O(log n)',
                    spaceBefore: 'O(1)',
                    spaceAfter: 'O(1)'
                },
                estimatedSpeedup: isPortuguese ? 'Estimativa requer IA' : 'Estimate requires AI',
                tradeoffs: [isPortuguese ? 'Trade-offs não analisados' : 'Tradeoffs not analyzed'],
                difficulty: 'medium'
            }],
            alternativeImplementations: [],
            performanceProjections: {
                smallInput: isPortuguese ? 'Análise requer IA' : 'Analysis requires AI',
                mediumInput: isPortuguese ? 'Análise requer IA' : 'Analysis requires AI',
                largeInput: isPortuguese ? 'Análise requer IA' : 'Analysis requires AI',
                scalabilityRating: 5,
                memoryUsage: isPortuguese ? 'Análise básica de memória' : 'Basic memory analysis'
            },
            codeRefactoring: {
                structuralImprovements: [isPortuguese ? 'Análise estrutural requer IA' : 'Structural analysis requires AI'],
                namingImprovements: [],
                designPatternSuggestions: [],
                errorHandlingImprovements: []
            },
            recommendations: {
                immediate: [isPortuguese ? '⚠️ Conecte-se à internet para análise completa com IA' : '⚠️ Connect to internet for complete AI analysis'],
                shortTerm: [isPortuguese ? 'Considere implementar memoização' : 'Consider implementing memoization'],
                longTerm: [isPortuguese ? 'Avalie arquitetura geral do código' : 'Evaluate overall code architecture']
            },
            qualityMetrics: {
                codeSmells: [isPortuguese ? 'Detecção automática indisponível' : 'Automatic detection unavailable'],
                antiPatterns: [],
                bestPractices: [],
                securityConsiderations: []
            },
            source: 'fallback-basic',
            locale,
            timestamp: new Date().toISOString()
        };
    }

    getFallbackLineOptimization(code, lineNumber, language, locale) {
        const isPortuguese = locale === 'pt';

        return {
            lineAnalysis: {
                originalLine: code.split('\n')[lineNumber - 1] || '',
                lineNumber,
                issues: [isPortuguese ? 'Análise detalhada indisponível' : 'Detailed analysis unavailable'],
                complexity: 'O(1)',
                performance: isPortuguese ? 'Impacto não analisado' : 'Impact not analyzed'
            },
            optimizations: [{
                optimizedLine: isPortuguese ? '// Otimização seria fornecida pela IA' : '// Optimization would be provided by AI',
                improvement: isPortuguese ? 'Melhoria geral sugerida' : 'General improvement suggested',
                reason: isPortuguese ? 'IA Gemini necessária para análise precisa' : 'Gemini AI needed for precise analysis',
                impact: isPortuguese ? 'Impacto estimado baixo a médio' : 'Estimated low to medium impact',
                difficulty: 'medium'
            }],
            alternatives: [],
            contextualChanges: {
                requiredImports: [],
                additionalCode: '',
                variableChanges: []
            },
            source: 'fallback-basic',
            locale,
            timestamp: new Date().toISOString()
        };
    }
}

module.exports = GeminiAlgorithmOptimizer;