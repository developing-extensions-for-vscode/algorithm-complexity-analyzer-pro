const { chaveGemini } = require('../config/chave');
const https = require('https');

class GeminiRecursionAnalyzer {
    constructor() {
        this.apiKey = chaveGemini();
        this.apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';
    }

    async analyzeRecursion(code, language, locale = 'pt') {
        try {
            const prompt = this.buildRecursionAnalysisPrompt(code, language, locale);
            const response = await this.callGeminiAPI(prompt);

            if (response && response.candidates && response.candidates[0]) {
                const analysisText = response.candidates[0].content.parts[0].text;
                return this.parseRecursionAnalysis(analysisText, locale);
            }

            return this.getFallbackAnalysis(code, language, locale);
        } catch (error) {
            console.error('Erro na análise de recursão com Gemini:', error);
            return this.getFallbackAnalysis(code, language, locale);
        }
    }

    buildRecursionAnalysisPrompt(code, language, locale) {
        const isPortuguese = locale === 'pt';

        if (isPortuguese) {
            return `
Analise o seguinte código ${language} e forneça uma análise COMPLETA da recursão.
Retorne a resposta em formato JSON estruturado com as seguintes seções:

CÓDIGO PARA ANÁLISE:
\`\`\`${language}
${code}
\`\`\`

Por favor, analise e retorne um JSON com esta estrutura:
{
  "hasRecursion": boolean,
  "recursiveFunctions": [
    {
      "name": "nome_da_função",
      "type": "direct|indirect|mutual|tail",
      "baseCase": "descrição do caso base",
      "recursiveCase": "descrição do caso recursivo",
      "maxDepth": "estimativa da profundidade máxima",
      "spaceComplexity": "complexidade de espaço",
      "timeComplexity": "complexidade de tempo",
      "isOptimized": boolean,
      "callTree": "representação em texto da árvore de chamadas"
    }
  ],
  "overallAnalysis": {
    "totalRecursiveFunctions": number,
    "deepestRecursion": "função com maior profundidade",
    "stackOverflowRisk": "baixo|médio|alto",
    "memoizationOpportunities": boolean,
    "tailRecursionOptimizable": boolean
  },
  "recommendations": [
    "recomendação específica 1",
    "recomendação específica 2"
  ],
  "optimizations": [
    {
      "type": "memoization|iterative|tail-recursion|dynamic-programming",
      "description": "descrição da otimização",
      "codeExample": "exemplo de código otimizado"
    }
  ],
  "performance": {
    "inputSizeSensitivity": "como a performance varia com o tamanho da entrada",
    "memoryUsage": "análise do uso de memória",
    "callStack": "análise da pilha de chamadas"
  }
}

IMPORTANTE:
- Analise APENAS o código fornecido, não use exemplos genéricos
- Se não houver recursão, marque hasRecursion como false
- Seja específico sobre as funções encontradas no código
- Forneça exemplos de otimização baseados no código real
- Use terminologia técnica precisa
- Responda APENAS com o JSON, sem texto adicional
            `;
        } else {
            return `
Analyze the following ${language} code and provide a COMPLETE recursion analysis.
Return the response in structured JSON format with the following sections:

CODE TO ANALYZE:
\`\`\`${language}
${code}
\`\`\`

Please analyze and return a JSON with this structure:
{
  "hasRecursion": boolean,
  "recursiveFunctions": [
    {
      "name": "function_name",
      "type": "direct|indirect|mutual|tail",
      "baseCase": "description of base case",
      "recursiveCase": "description of recursive case",
      "maxDepth": "maximum depth estimate",
      "spaceComplexity": "space complexity",
      "timeComplexity": "time complexity",
      "isOptimized": boolean,
      "callTree": "text representation of call tree"
    }
  ],
  "overallAnalysis": {
    "totalRecursiveFunctions": number,
    "deepestRecursion": "function with highest depth",
    "stackOverflowRisk": "low|medium|high",
    "memoizationOpportunities": boolean,
    "tailRecursionOptimizable": boolean
  },
  "recommendations": [
    "specific recommendation 1",
    "specific recommendation 2"
  ],
  "optimizations": [
    {
      "type": "memoization|iterative|tail-recursion|dynamic-programming",
      "description": "optimization description",
      "codeExample": "optimized code example"
    }
  ],
  "performance": {
    "inputSizeSensitivity": "how performance varies with input size",
    "memoryUsage": "memory usage analysis",
    "callStack": "call stack analysis"
  }
}

IMPORTANT:
- Analyze ONLY the provided code, don't use generic examples
- If there's no recursion, mark hasRecursion as false
- Be specific about functions found in the code
- Provide optimization examples based on the actual code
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
                maxOutputTokens: 4096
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
                timeout: 30000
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

    parseRecursionAnalysis(analysisText, locale) {
        try {
            // Tentar extrair JSON da resposta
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
            console.error('Erro ao parsear análise de recursão:', error);
        }

        // Fallback para análise básica se JSON não for válido
        return this.extractRecursionInfo(analysisText, locale);
    }

    extractRecursionInfo(text, locale) {
        const isPortuguese = locale === 'pt';

        // Extrair informações básicas do texto
        const hasRecursion = /recursão|recursiv|recursive|recurse/i.test(text);
        const functions = this.extractFunctionNames(text);

        return {
            hasRecursion,
            recursiveFunctions: functions.map(name => ({
                name,
                type: 'direct',
                baseCase: isPortuguese ? 'Caso base detectado' : 'Base case detected',
                recursiveCase: isPortuguese ? 'Caso recursivo detectado' : 'Recursive case detected',
                maxDepth: 'O(n)',
                spaceComplexity: 'O(n)',
                timeComplexity: 'O(2^n)',
                isOptimized: false,
                callTree: `${name}(n) -> ${name}(n-1) -> ...`
            })),
            overallAnalysis: {
                totalRecursiveFunctions: functions.length,
                deepestRecursion: functions[0] || 'unknown',
                stackOverflowRisk: functions.length > 0 ? 'médio' : 'baixo',
                memoizationOpportunities: true,
                tailRecursionOptimizable: false
            },
            recommendations: isPortuguese ? [
                'Considere implementar memoização para otimizar recursões',
                'Avalie se uma versão iterativa seria mais eficiente',
                'Adicione proteção contra overflow da pilha'
            ] : [
                'Consider implementing memoization to optimize recursions',
                'Evaluate if an iterative version would be more efficient',
                'Add stack overflow protection'
            ],
            optimizations: [],
            performance: {
                inputSizeSensitivity: isPortuguese ? 'Performance degrada exponencialmente com entrada maior' : 'Performance degrades exponentially with larger input',
                memoryUsage: isPortuguese ? 'Uso de memória proporcional à profundidade' : 'Memory usage proportional to depth',
                callStack: isPortuguese ? 'Pilha de chamadas pode crescer significativamente' : 'Call stack can grow significantly'
            },
            source: 'fallback',
            locale,
            timestamp: new Date().toISOString()
        };
    }

    extractFunctionNames(text) {
        const functionPatterns = [
            /function\s+(\w+)/g,
            /def\s+(\w+)/g,
            /(\w+)\s*\(/g
        ];

        const functions = new Set();

        for (const pattern of functionPatterns) {
            let match;
            while ((match = pattern.exec(text)) !== null) {
                if (match[1] && match[1].length > 1) {
                    functions.add(match[1]);
                }
            }
        }

        return Array.from(functions).slice(0, 5); // Limitar a 5 funções
    }

    getFallbackAnalysis(code, language, locale) {
        const isPortuguese = locale === 'pt';

        // Análise básica do código
        const hasRecursion = this.detectBasicRecursion(code);
        const functions = this.extractFunctionNames(code);

        return {
            hasRecursion,
            recursiveFunctions: hasRecursion ? [{
                name: functions[0] || 'unknown',
                type: 'direct',
                baseCase: isPortuguese ? 'Caso base necessário' : 'Base case required',
                recursiveCase: isPortuguese ? 'Chamada recursiva detectada' : 'Recursive call detected',
                maxDepth: 'O(n)',
                spaceComplexity: 'O(n)',
                timeComplexity: 'O(n) ou O(2^n)',
                isOptimized: false,
                callTree: isPortuguese ? 'Análise de árvore indisponível' : 'Call tree analysis unavailable'
            }] : [],
            overallAnalysis: {
                totalRecursiveFunctions: hasRecursion ? 1 : 0,
                deepestRecursion: functions[0] || 'none',
                stackOverflowRisk: hasRecursion ? (isPortuguese ? 'médio' : 'medium') : (isPortuguese ? 'baixo' : 'low'),
                memoizationOpportunities: hasRecursion,
                tailRecursionOptimizable: false
            },
            recommendations: hasRecursion ? (isPortuguese ? [
                '⚠️ IA Gemini indisponível - análise básica fornecida',
                'Considere implementar memoização',
                'Adicione casos base adequados',
                'Teste com entradas pequenas primeiro'
            ] : [
                '⚠️ Gemini AI unavailable - basic analysis provided',
                'Consider implementing memoization',
                'Add proper base cases',
                'Test with small inputs first'
            ]) : (isPortuguese ? [
                'Nenhuma recursão detectada no código',
                'O código parece usar abordagem iterativa'
            ] : [
                'No recursion detected in code',
                'Code appears to use iterative approach'
            ]),
            optimizations: [],
            performance: {
                inputSizeSensitivity: isPortuguese ? 'Análise detalhada requer IA' : 'Detailed analysis requires AI',
                memoryUsage: isPortuguese ? 'Análise básica de memória' : 'Basic memory analysis',
                callStack: isPortuguese ? 'Análise de pilha limitada' : 'Limited stack analysis'
            },
            source: 'fallback-basic',
            locale,
            timestamp: new Date().toISOString()
        };
    }

    detectBasicRecursion(code) {
        const lowerCode = code.toLowerCase();

        // Padrões básicos de recursão
        const patterns = [
            /(\w+)\s*\([^)]*\)[\s\S]*\1\s*\(/,  // função chamando a si mesma
            /return\s+\w+\s*\(/,                 // return com chamada de função
            /if.*return.*else.*\w+\s*\(/         // padrão if-else com recursão
        ];

        return patterns.some(pattern => pattern.test(lowerCode));
    }
}

module.exports = GeminiRecursionAnalyzer;