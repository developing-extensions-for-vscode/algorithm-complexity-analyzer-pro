const vscode = require('vscode');
const https = require('https');
const environmentConfig = require('../config/environment');

class AdvancedComplexityAnalyzer {
    constructor() {
        this.GEMINI_API_KEY = environmentConfig.GEMINI_API_KEY;
        this.GEMINI_API_URL = environmentConfig.GEMINI_API_URL;
        this.analysisCache = new Map();
        this.cacheTimeout = environmentConfig.CACHE_TTL;
    }

    // Método principal de análise (alias para analyzeComplexity)
    async analyze(code, language = 'javascript') {
        return this.analyzeComplexity(code, language);
    }

    async analyzeComplexity(code, language = 'javascript') {
        try {
            // Validar inputs
            if (!code || typeof code !== 'string') {
                throw new Error('Código inválido ou vazio');
            }
            // Verificar cache primeiro
            const cacheKey = this.generateCacheKey(code, language);
            const cachedResult = this.getFromCache(cacheKey);
            if (cachedResult) {
                return cachedResult;
            }

            console.log('🧠 Analisando complexidade com IA Gemini...');

            const analysis = await this.performGeminiAnalysis(code, language);

            // Armazenar no cache
            this.setCache(cacheKey, analysis);

            return analysis;
        } catch (error) {
            console.error('❌ Erro na análise de complexidade:', error);
            return this.generateErrorAnalysis(error);
        }
    }

    async performGeminiAnalysis(code, language) {
        const prompt = this.buildAnalysisPrompt(code, language);

        const requestBody = {
            contents: [{
                parts: [{
                    text: prompt
                }]
            }],
            generationConfig: {
                temperature: 0.1,
                topK: 40,
                topP: 0.95,
                maxOutputTokens: 4096
            }
        };

        const data = await this.makeHttpRequest(this.GEMINI_API_URL, this.GEMINI_API_KEY, requestBody);

        if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
            throw new Error('Resposta inválida da API Gemini');
        }

        const analysisText = data.candidates[0].content.parts[0].text;
        return this.parseGeminiResponse(analysisText, code);
    }

    async makeHttpRequest(url, apiKey, requestBody) {
        const URL = require('url');
        const parsedUrl = new URL.URL(`${url}?key=${apiKey}`);

        return new Promise((resolve, reject) => {
            const postData = JSON.stringify(requestBody);

            const options = {
                hostname: parsedUrl.hostname,
                path: parsedUrl.pathname + parsedUrl.search,
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Content-Length': Buffer.byteLength(postData)
                }
            };

            const req = https.request(options, (res) => {
                let data = '';

                res.on('data', (chunk) => {
                    data += chunk;
                });

                res.on('end', () => {
                    try {
                        const jsonData = JSON.parse(data);
                        if (res.statusCode >= 200 && res.statusCode < 300) {
                            resolve(jsonData);
                        } else {
                            reject(new Error(`Erro na API Gemini: ${res.statusCode} - ${jsonData.error?.message || data}`));
                        }
                    } catch (error) {
                        reject(new Error(`Erro ao parsear resposta JSON: ${error.message}`));
                    }
                });
            });

            req.on('error', (error) => {
                reject(new Error(`Erro na requisição HTTP: ${error.message}`));
            });

            req.write(postData);
            req.end();
        });
    }

    buildAnalysisPrompt(code, language) {
        return `
Você é um especialista em análise de complexidade de algoritmos. Analise o código ${language} fornecido e forneça uma análise PRECISA e DETALHADA da complexidade.

CÓDIGO PARA ANÁLISE:
\`\`\`${language}
${code}
\`\`\`

INSTRUÇÕES ESPECÍFICAS:
1. Analise CADA LINHA individualmente e determine sua complexidade específica
2. Identifique loops, recursões, operações de busca, ordenação, etc.
3. Calcule a complexidade de tempo E espaço
4. Seja EXTREMAMENTE PRECISO - não use análises genéricas
5. Explique COMO chegou à conclusão final

FORMATO DE RESPOSTA OBRIGATÓRIO:
{
  "lineAnalysis": [
    {
      "lineNumber": 1,
      "code": "linha de código exata",
      "timeComplexity": "O(1)",
      "spaceComplexity": "O(1)",
      "explanation": "explicação específica desta linha"
    }
  ],
  "overallAnalysis": {
    "timeComplexity": "O(n²)",
    "spaceComplexity": "O(n)",
    "dominantTerm": "O(n²)",
    "explanation": "Explicação detalhada de como chegou ao resultado final",
    "calculation": "Cálculo matemático completo: O(1) + O(n) × O(n) = O(n²)",
    "classification": "Quadrático - Performance ruim para grandes datasets",
    "recommendations": ["sugestão 1", "sugestão 2"]
  },
  "summary": "Resumo final para exibir no código"
}

IMPORTANTE:
- Seja matematicamente rigoroso
- Considere TODOS os casos (melhor, médio, pior)
- Analise estruturas de dados utilizadas
- Identifique gargalos de performance
- Forneça recomendações práticas

Responda APENAS com o JSON válido, sem texto adicional.
`;
    }

    parseGeminiResponse(analysisText, originalCode) {
        try {
            // Limpar a resposta removendo marcadores de código se existirem
            let cleanedText = analysisText.trim();

            // Remover ```json e ``` se existirem
            if (cleanedText.startsWith('```json')) {
                cleanedText = cleanedText.replace(/^```json\s*/, '').replace(/\s*```$/, '');
            } else if (cleanedText.startsWith('```')) {
                cleanedText = cleanedText.replace(/^```\s*/, '').replace(/\s*```$/, '');
            }

            const parsedAnalysis = JSON.parse(cleanedText);

            // Validar estrutura da resposta
            if (!this.validateAnalysisStructure(parsedAnalysis)) {
                throw new Error('Estrutura de resposta inválida da IA');
            }

            return this.formatAnalysisForDisplay(parsedAnalysis, originalCode);

        } catch (error) {
            console.error('❌ Erro ao parsear resposta da IA:', error);
            console.log('Resposta bruta:', analysisText);

            // Fallback: tentar extrair informações básicas
            return this.generateFallbackAnalysis(analysisText, originalCode);
        }
    }

    validateAnalysisStructure(analysis) {
        return (
            analysis &&
            Array.isArray(analysis.lineAnalysis) &&
            analysis.overallAnalysis &&
            analysis.overallAnalysis.timeComplexity &&
            analysis.overallAnalysis.spaceComplexity &&
            analysis.summary
        );
    }

    formatAnalysisForDisplay(analysis, originalCode) {
        const lines = (originalCode || '').split('\n');

        return {
            // Format expected by AI template
            lineAnalysis: analysis.lineAnalysis ? analysis.lineAnalysis.map(lineAnalysis => ({
                lineNumber: lineAnalysis.lineNumber,
                code: lines[lineAnalysis.lineNumber - 1] || lineAnalysis.code,
                complexity: lineAnalysis.timeComplexity,
                explanation: lineAnalysis.explanation
            })) : [],

            overallComplexity: analysis.overallAnalysis.timeComplexity,
            overallComplexityExplanation: analysis.overallAnalysis.explanation,
            spaceComplexity: analysis.overallAnalysis.spaceComplexity,
            spaceComplexityExplanation: analysis.overallAnalysis.explanation,

            optimizationSuggestions: analysis.overallAnalysis.recommendations || [],

            qualityScore: 8, // Default quality score for AI analysis

            aiPowered: true,
            analysisTimestamp: new Date().toISOString(),
            apiVersion: 'gemini-2.0-flash',
            codeLength: lines.length,

            // Legacy format for backward compatibility
            lineByLineAnalysis: analysis.lineAnalysis ? analysis.lineAnalysis.map(lineAnalysis => ({
                lineNumber: lineAnalysis.lineNumber,
                originalCode: lines[lineAnalysis.lineNumber - 1] || lineAnalysis.code,
                timeComplexity: lineAnalysis.timeComplexity,
                spaceComplexity: lineAnalysis.spaceComplexity,
                explanation: lineAnalysis.explanation,
                annotation: `${lineAnalysis.timeComplexity} | ${lineAnalysis.spaceComplexity}`
            })) : [],

            overallComplexityDetails: {
                time: analysis.overallAnalysis.timeComplexity,
                space: analysis.overallAnalysis.spaceComplexity,
                classification: this.classifyComplexity(analysis.overallAnalysis.timeComplexity),
                explanation: analysis.overallAnalysis.explanation,
                calculation: analysis.overallAnalysis.calculation,
                recommendations: analysis.overallAnalysis.recommendations || []
            },

            finalAnnotation: this.generateFinalAnnotation(analysis),

            metadata: {
                analysisTimestamp: new Date().toISOString(),
                geminiModel: 'gemini-2.0-flash',
                codeLanguage: this.detectLanguage(originalCode),
                totalLines: lines.length
            }
        };
    }

    generateFinalAnnotation(analysis) {
        const timeComplexity = analysis.overallAnalysis.timeComplexity;
        const spaceComplexity = analysis.overallAnalysis.spaceComplexity;
        const classification = this.classifyComplexity(timeComplexity);

        return `
// ==================== ANÁLISE DE COMPLEXIDADE (IA GEMINI) ====================
//
// ⏱️  COMPLEXIDADE DE TEMPO: ${timeComplexity} - ${classification.label}
// 💾 COMPLEXIDADE DE ESPAÇO: ${spaceComplexity}
//
// 🧮 CÁLCULO DETALHADO:
// ${analysis.overallAnalysis.calculation}
//
// 📊 EXPLICAÇÃO:
// ${analysis.overallAnalysis.explanation}
//
// 💡 RECOMENDAÇÕES:
${analysis.overallAnalysis.recommendations?.map(rec => `// • ${rec}`).join('\n') || '// Nenhuma recomendação específica'}
//
// 🎯 CLASSIFICAÇÃO: ${classification.description}
// ${classification.emoji} Performance: ${classification.performance}
//
// ⚡ Analisado por IA Gemini em ${new Date().toLocaleString('pt-BR')}
// ========================================================================`;
    }

    classifyComplexity(timeComplexity) {
        if (!timeComplexity) {
            return {
                label: 'Desconhecida',
                emoji: '❓',
                performance: 'Desconhecida',
                description: 'Não foi possível determinar a complexidade'
            };
        }
        const complexity = timeComplexity.toLowerCase();

        if (complexity.includes('o(1)')) {
            return {
                label: 'Constante',
                emoji: '🟢',
                performance: 'Excelente',
                description: 'Tempo de execução não varia com o tamanho do input'
            };
        } else if (complexity.includes('o(log')) {
            return {
                label: 'Logarítmica',
                emoji: '🟢',
                performance: 'Muito Boa',
                description: 'Cresce muito lentamente com o tamanho do input'
            };
        } else if (complexity.includes('o(n)') && !complexity.includes('o(n²)') && !complexity.includes('o(n^2)')) {
            return {
                label: 'Linear',
                emoji: '🟡',
                performance: 'Boa',
                description: 'Tempo cresce proporcionalmente ao input'
            };
        } else if (complexity.includes('o(n log')) {
            return {
                label: 'Quase-linear',
                emoji: '🟡',
                performance: 'Aceitável',
                description: 'Típico de algoritmos de ordenação eficientes'
            };
        } else if (complexity.includes('o(n²)') || complexity.includes('o(n^2)')) {
            return {
                label: 'Quadrática',
                emoji: '🟠',
                performance: 'Ruim',
                description: 'Performance degrada rapidamente com inputs grandes'
            };
        } else if (complexity.includes('o(n³)') || complexity.includes('o(n^3)')) {
            return {
                label: 'Cúbica',
                emoji: '🔴',
                performance: 'Muito Ruim',
                description: 'Inadequado para inputs médios ou grandes'
            };
        } else if (complexity.includes('o(2^n)')) {
            return {
                label: 'Exponencial',
                emoji: '🔴',
                performance: 'Terrível',
                description: 'Impraticável para inputs maiores que triviais'
            };
        } else if (complexity.includes('o(n!)')) {
            return {
                label: 'Fatorial',
                emoji: '💀',
                performance: 'Inviável',
                description: 'Apenas para inputs extremamente pequenos'
            };
        }

        return {
            label: 'Indefinida',
            emoji: '⚪',
            performance: 'Analisar',
            description: 'Complexidade específica precisa de análise detalhada'
        };
    }

    generateFallbackAnalysis(analysisText, originalCode) {
        const lines = (originalCode || '').split('\n');

        // Tentar extrair informações básicas da resposta mesmo com erro de parsing
        const timeMatch = analysisText.match(/O\([^)]+\)/g);
        const estimatedComplexity = timeMatch ? timeMatch[timeMatch.length - 1] : 'O(?)';

        return {
            // Format expected by AI template
            lineAnalysis: lines.map((line, index) => ({
                lineNumber: index + 1,
                code: line,
                complexity: 'O(?)',
                explanation: 'Análise detalhada indisponível - erro na resposta da IA'
            })),

            overallComplexity: estimatedComplexity,
            overallComplexityExplanation: 'Erro no parsing da análise da IA. Resposta bruta preservada.',
            spaceComplexity: 'O(?)',
            spaceComplexityExplanation: 'Erro no parsing da análise da IA',

            optimizationSuggestions: ['Verificar resposta da IA', 'Tentar análise novamente'],

            qualityScore: 2, // Low quality due to error

            aiPowered: true,
            analysisTimestamp: new Date().toISOString(),
            apiVersion: 'gemini-2.0-flash',
            codeLength: lines.length,
            fallbackReason: 'Parsing failed',

            // Legacy format for backward compatibility
            lineByLineAnalysis: lines.map((line, index) => ({
                lineNumber: index + 1,
                originalCode: line,
                timeComplexity: 'O(?)',
                spaceComplexity: 'O(?)',
                explanation: 'Análise detalhada indisponível - erro na resposta da IA',
                annotation: 'O(?) | O(?)'
            })),

            overallComplexityDetails: {
                time: estimatedComplexity,
                space: 'O(?)',
                classification: this.classifyComplexity(estimatedComplexity),
                explanation: 'Erro no parsing da análise da IA. Resposta bruta preservada.',
                calculation: 'Cálculo indisponível devido a erro de parsing',
                recommendations: ['Verificar resposta da IA', 'Tentar análise novamente']
            },

            finalAnnotation: `
// ==================== ANÁLISE DE COMPLEXIDADE (IA GEMINI) ====================
// ❌ ERRO NO PARSING DA RESPOSTA DA IA
//
// Complexidade estimada: ${estimatedComplexity}
//
// Resposta bruta da IA:
// ${analysisText.split('\n').map(line => `// ${line}`).join('\n')}
//
// ⚡ Tentativa de análise em ${new Date().toLocaleString('pt-BR')}
// ========================================================================`,

            metadata: {
                analysisTimestamp: new Date().toISOString(),
                geminiModel: 'gemini-2.0-flash',
                error: 'Parsing failed',
                rawResponse: analysisText,
                codeLanguage: this.detectLanguage(originalCode),
                totalLines: lines.length
            }
        };
    }

    detectLanguage(code) {
        if (code.includes('def ') || code.includes('import ') || code.includes('from ')) return 'python';
        if (code.includes('function') || code.includes('const ') || code.includes('let ')) return 'javascript';
        if (code.includes('#include') || code.includes('int main')) return 'cpp';
        if (code.includes('public class') || code.includes('public static void')) return 'java';
        if (code.includes('fn ') || code.includes('let mut')) return 'rust';
        if (code.includes('func ') && code.includes('package ')) return 'go';
        return 'unknown';
    }

    // Cache management
    generateCacheKey(code, language) {
        const hash = this.simpleHash(code + language);
        return `complexity_${hash}`;
    }

    simpleHash(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Convert to 32bit integer
        }
        return Math.abs(hash).toString(36);
    }

    getFromCache(key) {
        const cached = this.analysisCache.get(key);
        if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
            console.log('✅ Usando análise do cache');
            return cached.data;
        }
        return null;
    }

    setCache(key, data) {
        this.analysisCache.set(key, {
            data: data,
            timestamp: Date.now()
        });

        // Limpar cache antigo periodicamente
        if (this.analysisCache.size > 50) {
            this.clearOldCache();
        }
    }

    clearOldCache() {
        const now = Date.now();
        for (const [key, value] of this.analysisCache) {
            if (now - value.timestamp > this.cacheTimeout) {
                this.analysisCache.delete(key);
            }
        }
    }

    generateErrorAnalysis(error) {
        return {
            // Format expected by AI template
            lineAnalysis: [],

            overallComplexity: 'Erro',
            overallComplexityExplanation: `Erro na análise: ${error.message}`,
            spaceComplexity: 'Erro',
            spaceComplexityExplanation: `Erro na análise: ${error.message}`,

            optimizationSuggestions: ['Verificar conexão com a API', 'Verificar chave da API', 'Tentar novamente'],

            qualityScore: 0, // No quality due to error

            aiPowered: false,
            analysisTimestamp: new Date().toISOString(),
            apiVersion: 'gemini-2.0-flash',
            codeLength: 0,
            fallbackReason: error.message,

            // Legacy format for backward compatibility
            lineByLineAnalysis: [],
            overallComplexityDetails: {
                time: 'Erro',
                space: 'Erro',
                classification: { label: 'Erro', emoji: '❌', performance: 'Indisponível' },
                explanation: `Erro na análise: ${error.message}`,
                calculation: 'Indisponível devido ao erro',
                recommendations: ['Verificar conexão com a API', 'Verificar chave da API', 'Tentar novamente']
            },
            finalAnnotation: `
// ==================== ERRO NA ANÁLISE DE COMPLEXIDADE ====================
// ❌ Erro: ${error.message}
//
// Possíveis soluções:
// • Verificar conexão com internet
// • Validar chave da API Gemini
// • Tentar análise novamente
//
// ⚡ Erro ocorrido em ${new Date().toLocaleString('pt-BR')}
// =====================================================================`,
            metadata: {
                analysisTimestamp: new Date().toISOString(),
                error: error.message,
                geminiModel: 'gemini-2.0-flash',
                status: 'failed'
            }
        };
    }

    // Propriedade para ordem de complexidade (compatibilidade)
    get complexityOrder() {
        return {
            'O(1)': 1,
            'O(log n)': 2,
            'O(n)': 3,
            'O(n log n)': 4,
            'O(n^2)': 5,
            'O(n²)': 5,
            'O(n^3)': 6,
            'O(n³)': 6,
            'O(2^n)': 7,
            'O(n!)': 8
        };
    }

    // Método para comparar complexidades (compatibilidade)
    isWorseComplexity(complexity1, complexity2) {
        if (!complexity1 || !complexity2) return false;

        const order1 = this.complexityOrder[complexity1] || 0;
        const order2 = this.complexityOrder[complexity2] || 0;

        return order1 > order2;
    }

    // Método para análise específica de função/método
    async analyzeFunctionComplexity(functionCode, functionName, language) {
        const enhancedPrompt = `
Analise especificamente a função "${functionName}" em ${language}:

${functionCode}

Foque em:
1. Complexidade de cada operação dentro da função
2. Loops aninhados
3. Chamadas recursivas
4. Estruturas de dados utilizadas
5. Casos extremos (melhor/médio/pior caso)

Forneça análise linha por linha E análise geral da função.
        `;

        // Usar o mesmo método de análise, mas com prompt focado na função
        return this.performGeminiAnalysis(functionCode, language);
    }

    // Método para comparar complexidades
    async compareAlgorithmComplexities(code1, code2, language) {
        const prompt = `
Compare a complexidade destes dois algoritmos em ${language}:

ALGORITMO 1:
\`\`\`${language}
${code1}
\`\`\`

ALGORITMO 2:
\`\`\`${language}
${code2}
\`\`\`

Forneça:
1. Análise individual de cada um
2. Comparação direta
3. Recomendação de qual usar em diferentes cenários
4. Análise de trade-offs (tempo vs espaço)
        `;

        // Implementar lógica de comparação usando Gemini
        const requestBody = {
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.1, maxOutputTokens: 4096 }
        };

        try {
            const data = await this.makeHttpRequest(this.GEMINI_API_URL, this.GEMINI_API_KEY, requestBody);
            return data.candidates[0].content.parts[0].text;
        } catch (error) {
            return `Erro na comparação: ${error.message}`;
        }
    }
}

module.exports = AdvancedComplexityAnalyzer;