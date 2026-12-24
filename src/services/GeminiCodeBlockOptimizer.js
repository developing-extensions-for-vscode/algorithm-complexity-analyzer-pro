const { chaveGemini } = require('../config/chave');
const https = require('https');

class GeminiCodeBlockOptimizer {
    constructor() {
        this.apiKey = chaveGemini();
        this.apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';
    }

    async optimizeCodeBlock(code, language, startLine, endLine, locale = 'pt') {
        try {
            const prompt = this.buildCodeBlockOptimizationPrompt(code, language, startLine, endLine, locale);
            const response = await this.callGeminiAPI(prompt);

            if (response && response.candidates && response.candidates[0]) {
                const analysisText = response.candidates[0].content.parts[0].text;
                return this.parseCodeBlockOptimization(analysisText, locale);
            }

            return this.getFallbackOptimization(code, language, locale);
        } catch (error) {
            console.error('Erro na otimização de bloco de código com Gemini:', error);
            return this.getFallbackOptimization(code, language, locale);
        }
    }

    async suggestEfficientCode(code, language, locale = 'pt') {
        try {
            const prompt = this.buildEfficientCodePrompt(code, language, locale);
            const response = await this.callGeminiAPI(prompt);

            if (response && response.candidates && response.candidates[0]) {
                const analysisText = response.candidates[0].content.parts[0].text;
                return this.parseEfficientCodeSuggestion(analysisText, locale);
            }

            return this.getFallbackSuggestion(code, language, locale);
        } catch (error) {
            console.error('Erro na sugestão de código eficiente com Gemini:', error);
            return this.getFallbackSuggestion(code, language, locale);
        }
    }

    buildCodeBlockOptimizationPrompt(code, language, startLine, endLine, locale) {
        const lines = code.split('\n');
        const codeBlock = lines.slice(startLine - 1, endLine).join('\n');
        const contextBefore = lines.slice(Math.max(0, startLine - 6), startLine - 1).join('\n');
        const contextAfter = lines.slice(endLine, Math.min(lines.length, endLine + 5)).join('\n');
        const isPortuguese = locale === 'pt';

        if (isPortuguese) {
            return `
Analise e otimize o seguinte bloco de código ${language} para máxima eficiência.
Retorne uma resposta em formato JSON estruturado com otimizações CONCRETAS e APLICÁVEIS.

CONTEXTO ANTERIOR:
\`\`\`${language}
${contextBefore}
\`\`\`

BLOCO DE CÓDIGO PARA OTIMIZAR (linhas ${startLine}-${endLine}):
\`\`\`${language}
${codeBlock}
\`\`\`

CONTEXTO POSTERIOR:
\`\`\`${language}
${contextAfter}
\`\`\`

Retorne um JSON com esta estrutura EXATA:
{
  "originalBlock": "${codeBlock.replace(/"/g, '\\"').replace(/\n/g, '\\n')}",
  "optimizedBlock": "código otimizado COMPLETO e FUNCIONAL",
  "optimizationAnalysis": {
    "originalComplexity": "complexidade temporal original",
    "optimizedComplexity": "complexidade temporal otimizada",
    "performanceGain": "ganho de performance estimado (ex: '3x mais rápido')",
    "memoryImpact": "impacto na memória",
    "efficiency": "nível de eficiência de 1-10"
  },
  "improvements": [
    {
      "type": "performance|memory|readability|algorithm",
      "description": "descrição da melhoria específica",
      "impact": "high|medium|low",
      "reason": "por que esta melhoria funciona"
    }
  ],
  "alternatives": [
    {
      "name": "nome da alternativa",
      "code": "código alternativo completo",
      "pros": ["vantagem 1", "vantagem 2"],
      "cons": ["desvantagem 1", "desvantagem 2"],
      "useCase": "quando usar esta alternativa"
    }
  ],
  "explanation": {
    "summary": "resumo da otimização em 1-2 frases",
    "keyChanges": ["mudança principal 1", "mudança principal 2"],
    "whyBetter": "por que o código otimizado é melhor",
    "tradeoffs": ["trade-off 1", "trade-off 2"]
  },
  "implementation": {
    "difficulty": "easy|medium|hard",
    "estimatedTime": "tempo estimado para implementar",
    "dependencies": ["dependência 1", "dependência 2"],
    "testing": "como testar a otimização"
  }
}

REGRAS IMPORTANTES:
- O código otimizado DEVE ser funcional e completo
- DEVE manter a funcionalidade original
- Foque em eficiência real, não apenas estética
- Use algoritmos e estruturas de dados mais eficientes
- Considere o contexto do código ao redor
- Responda APENAS com JSON válido, sem texto adicional
            `;
        } else {
            return `
Analyze and optimize the following ${language} code block for maximum efficiency.
Return a structured JSON response with CONCRETE and APPLICABLE optimizations.

PREVIOUS CONTEXT:
\`\`\`${language}
${contextBefore}
\`\`\`

CODE BLOCK TO OPTIMIZE (lines ${startLine}-${endLine}):
\`\`\`${language}
${codeBlock}
\`\`\`

FOLLOWING CONTEXT:
\`\`\`${language}
${contextAfter}
\`\`\`

Return a JSON with this EXACT structure:
{
  "originalBlock": "${codeBlock.replace(/"/g, '\\"').replace(/\n/g, '\\n')}",
  "optimizedBlock": "COMPLETE and FUNCTIONAL optimized code",
  "optimizationAnalysis": {
    "originalComplexity": "original time complexity",
    "optimizedComplexity": "optimized time complexity",
    "performanceGain": "estimated performance gain (e.g., '3x faster')",
    "memoryImpact": "memory impact",
    "efficiency": "efficiency level from 1-10"
  },
  "improvements": [
    {
      "type": "performance|memory|readability|algorithm",
      "description": "specific improvement description",
      "impact": "high|medium|low",
      "reason": "why this improvement works"
    }
  ],
  "alternatives": [
    {
      "name": "alternative name",
      "code": "complete alternative code",
      "pros": ["advantage 1", "advantage 2"],
      "cons": ["disadvantage 1", "disadvantage 2"],
      "useCase": "when to use this alternative"
    }
  ],
  "explanation": {
    "summary": "optimization summary in 1-2 sentences",
    "keyChanges": ["main change 1", "main change 2"],
    "whyBetter": "why optimized code is better",
    "tradeoffs": ["tradeoff 1", "tradeoff 2"]
  },
  "implementation": {
    "difficulty": "easy|medium|hard",
    "estimatedTime": "estimated time to implement",
    "dependencies": ["dependency 1", "dependency 2"],
    "testing": "how to test the optimization"
  }
}

IMPORTANT RULES:
- Optimized code MUST be functional and complete
- MUST maintain original functionality
- Focus on real efficiency, not just aesthetics
- Use more efficient algorithms and data structures
- Consider surrounding code context
- Respond ONLY with valid JSON, no additional text
            `;
        }
    }

    buildEfficientCodePrompt(code, language, locale) {
        const isPortuguese = locale === 'pt';

        if (isPortuguese) {
            return `
Analise o código ${language} e sugira um bloco de código COMPLETAMENTE REESCRITO com máxima eficiência.
Retorne uma resposta em formato JSON com sugestões REVOLUCIONÁRIAS de otimização.

CÓDIGO ORIGINAL:
\`\`\`${language}
${code}
\`\`\`

Retorne um JSON com esta estrutura:
{
  "efficientSuggestions": [
    {
      "title": "título da sugestão",
      "priority": "high|medium|low",
      "efficientCode": "código reescrito completamente otimizado",
      "approach": "abordagem utilizada (ex: 'algoritmo diferente', 'estrutura de dados melhor')",
      "efficiency": {
        "speedImprovement": "melhoria de velocidade estimada",
        "memoryImprovement": "melhoria de memória",
        "algorithmicComplexity": "nova complexidade algorítmica",
        "scalability": "rating de escalabilidade 1-10"
      },
      "explanation": {
        "whatChanged": "o que foi mudado fundamentalmente",
        "whyEfficient": "por que é mais eficiente",
        "whenToUse": "quando usar esta abordagem"
      },
      "implementation": {
        "replaceOriginal": true,
        "difficulty": "easy|medium|hard",
        "breaking_changes": ["mudança 1", "mudança 2"],
        "migration_notes": "notas para migração"
      }
    }
  ],
  "overallRecommendation": {
    "bestSuggestion": 0,
    "reasonForChoice": "por que esta é a melhor opção",
    "expectedGain": "ganho total esperado",
    "riskLevel": "low|medium|high"
  },
  "codeComparison": {
    "originalApproach": "abordagem original",
    "recommendedApproach": "abordagem recomendada",
    "keyDifferences": ["diferença 1", "diferença 2"],
    "maintainability": "impacto na manutenibilidade"
  }
}

IMPORTANTE:
- Sugira código COMPLETAMENTE reescrito quando necessário
- Foque em eficiência algorítmica real
- Considere diferentes paradigmas e estruturas de dados
- Seja inovador nas sugestões
- Mantenha funcionalidade, mas mude implementação
- Responda APENAS com JSON válido
            `;
        } else {
            return `
Analyze the ${language} code and suggest a COMPLETELY REWRITTEN code block with maximum efficiency.
Return a JSON response with REVOLUTIONARY optimization suggestions.

ORIGINAL CODE:
\`\`\`${language}
${code}
\`\`\`

Return a JSON with this structure:
{
  "efficientSuggestions": [
    {
      "title": "suggestion title",
      "priority": "high|medium|low",
      "efficientCode": "completely optimized rewritten code",
      "approach": "approach used (e.g., 'different algorithm', 'better data structure')",
      "efficiency": {
        "speedImprovement": "estimated speed improvement",
        "memoryImprovement": "memory improvement",
        "algorithmicComplexity": "new algorithmic complexity",
        "scalability": "scalability rating 1-10"
      },
      "explanation": {
        "whatChanged": "what was fundamentally changed",
        "whyEfficient": "why it's more efficient",
        "whenToUse": "when to use this approach"
      },
      "implementation": {
        "replaceOriginal": true,
        "difficulty": "easy|medium|hard",
        "breaking_changes": ["change 1", "change 2"],
        "migration_notes": "migration notes"
      }
    }
  ],
  "overallRecommendation": {
    "bestSuggestion": 0,
    "reasonForChoice": "why this is the best option",
    "expectedGain": "total expected gain",
    "riskLevel": "low|medium|high"
  },
  "codeComparison": {
    "originalApproach": "original approach",
    "recommendedApproach": "recommended approach",
    "keyDifferences": ["difference 1", "difference 2"],
    "maintainability": "maintainability impact"
  }
}

IMPORTANT:
- Suggest COMPLETELY rewritten code when necessary
- Focus on real algorithmic efficiency
- Consider different paradigms and data structures
- Be innovative in suggestions
- Maintain functionality but change implementation
- Respond ONLY with valid JSON
            `;
        }
    }

    async callGeminiAPI(prompt) {
        const requestData = {
            contents: [{
                parts: [{ text: prompt }]
            }],
            generationConfig: {
                temperature: 0.2,
                topK: 1,
                topP: 0.9,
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

    parseCodeBlockOptimization(analysisText, locale) {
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
            console.error('Erro ao parsear otimização de bloco:', error);
        }

        return this.getFallbackOptimization('', 'javascript', locale);
    }

    parseEfficientCodeSuggestion(analysisText, locale) {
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
            console.error('Erro ao parsear sugestão de código eficiente:', error);
        }

        return this.getFallbackSuggestion('', 'javascript', locale);
    }

    getFallbackOptimization(code, language, locale) {
        const isPortuguese = locale === 'pt';

        return {
            originalBlock: code.substring(0, 100) + '...',
            optimizedBlock: isPortuguese ? '// Código otimizado seria fornecido pela IA Gemini' : '// Optimized code would be provided by Gemini AI',
            optimizationAnalysis: {
                originalComplexity: 'O(n)',
                optimizedComplexity: 'O(log n)',
                performanceGain: isPortuguese ? 'Melhoria estimada' : 'Estimated improvement',
                memoryImpact: isPortuguese ? 'Impacto baixo' : 'Low impact',
                efficiency: 6
            },
            improvements: [{
                type: 'performance',
                description: isPortuguese ? '⚠️ IA Gemini indisponível - análise básica' : '⚠️ Gemini AI unavailable - basic analysis',
                impact: 'medium',
                reason: isPortuguese ? 'Análise detalhada requer conexão com IA' : 'Detailed analysis requires AI connection'
            }],
            alternatives: [],
            explanation: {
                summary: isPortuguese ? 'Otimização requer IA Gemini para análise precisa' : 'Optimization requires Gemini AI for precise analysis',
                keyChanges: [isPortuguese ? 'Análise completa indisponível' : 'Complete analysis unavailable'],
                whyBetter: isPortuguese ? 'Melhorias seriam identificadas pela IA' : 'Improvements would be identified by AI',
                tradeoffs: []
            },
            implementation: {
                difficulty: 'medium',
                estimatedTime: isPortuguese ? 'Não estimado' : 'Not estimated',
                dependencies: [],
                testing: isPortuguese ? 'Testes básicos recomendados' : 'Basic testing recommended'
            },
            source: 'fallback-basic',
            locale,
            timestamp: new Date().toISOString()
        };
    }

    getFallbackSuggestion(code, language, locale) {
        const isPortuguese = locale === 'pt';

        return {
            efficientSuggestions: [{
                title: isPortuguese ? 'Otimização básica sugerida' : 'Basic optimization suggested',
                priority: 'medium',
                efficientCode: isPortuguese ? '// Código eficiente seria gerado pela IA Gemini' : '// Efficient code would be generated by Gemini AI',
                approach: isPortuguese ? 'Análise com IA necessária' : 'AI analysis needed',
                efficiency: {
                    speedImprovement: isPortuguese ? 'Não estimado' : 'Not estimated',
                    memoryImprovement: isPortuguese ? 'Não estimado' : 'Not estimated',
                    algorithmicComplexity: 'O(n)',
                    scalability: 5
                },
                explanation: {
                    whatChanged: isPortuguese ? 'IA Gemini necessária para análise' : 'Gemini AI needed for analysis',
                    whyEfficient: isPortuguese ? 'Eficiência seria analisada pela IA' : 'Efficiency would be analyzed by AI',
                    whenToUse: isPortuguese ? 'Quando IA estiver disponível' : 'When AI is available'
                },
                implementation: {
                    replaceOriginal: false,
                    difficulty: 'medium',
                    breaking_changes: [],
                    migration_notes: isPortuguese ? 'Conecte-se à internet para análise completa' : 'Connect to internet for complete analysis'
                }
            }],
            overallRecommendation: {
                bestSuggestion: 0,
                reasonForChoice: isPortuguese ? 'IA Gemini indisponível' : 'Gemini AI unavailable',
                expectedGain: isPortuguese ? 'Não estimado' : 'Not estimated',
                riskLevel: 'low'
            },
            codeComparison: {
                originalApproach: isPortuguese ? 'Abordagem atual' : 'Current approach',
                recommendedApproach: isPortuguese ? 'Análise requer IA' : 'Analysis requires AI',
                keyDifferences: [isPortuguese ? 'Análise detalhada indisponível' : 'Detailed analysis unavailable'],
                maintainability: isPortuguese ? 'Não analisado' : 'Not analyzed'
            },
            source: 'fallback-basic',
            locale,
            timestamp: new Date().toISOString()
        };
    }
}

module.exports = GeminiCodeBlockOptimizer;