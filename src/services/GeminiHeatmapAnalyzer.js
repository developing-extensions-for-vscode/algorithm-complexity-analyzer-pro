const { chaveGemini } = require('../config/chave');
const https = require('https');

class GeminiHeatmapAnalyzer {
    constructor() {
        this.apiKey = chaveGemini();
        this.apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';
    }

    async analyzeComplexityHeatmap(code, language, locale = 'pt') {
        try {
            const prompt = this.buildHeatmapPrompt(code, language, locale);
            const response = await this.callGeminiAPI(prompt);

            if (response && response.candidates && response.candidates[0]) {
                const analysisText = response.candidates[0].content.parts[0].text;
                return this.parseHeatmapAnalysis(analysisText, code, locale);
            }

            return this.getFallbackHeatmap(code, language, locale);
        } catch (error) {
            console.error('Erro na análise de heatmap com Gemini:', error);
            return this.getFallbackHeatmap(code, language, locale);
        }
    }

    buildHeatmapPrompt(code, language, locale) {
        const isPortuguese = locale === 'pt';

        if (isPortuguese) {
            return `
Você é um especialista em análise de complexidade algorítmica. Analise o seguinte código ${language} e forneça uma análise CIENTÍFICA e PROFISSIONAL da complexidade linha por linha.

CÓDIGO PARA ANÁLISE:
\`\`\`${language}
${code}
\`\`\`

Retorne um JSON estruturado com esta estrutura EXATA:

{
  "overallAnalysis": {
    "dominatingComplexity": "complexidade dominante (ex: O(n²))",
    "averageComplexity": "complexidade média",
    "worstHotspot": {
      "lineNumber": número_da_linha,
      "complexity": "complexidade",
      "reason": "razão detalhada"
    },
    "algorithmType": "tipo do algoritmo detectado",
    "scalabilityRating": número_de_1_a_10,
    "mainBottlenecks": ["gargalo1", "gargalo2"],
    "codeQuality": {
      "maintainability": número_de_1_a_10,
      "readability": número_de_1_a_10,
      "efficiency": número_de_1_a_10
    }
  },
  "lineAnalysis": [
    {
      "lineNumber": número,
      "code": "código da linha",
      "complexity": "notação Big O",
      "heatLevel": número_de_1_a_10,
      "category": "tipo_operacao",
      "explanation": "explicação detalhada",
      "iterations": "quantas vezes executa",
      "memoryImpact": "impacto na memória",
      "criticalPath": boolean,
      "optimizationTip": "dica específica"
    }
  ],
  "scientificMetrics": {
    "cyclomaticComplexity": número,
    "cognitiveComplexity": número,
    "nestingDepth": número,
    "algorithmicComplexity": "análise matemática",
    "dataFlowComplexity": "análise do fluxo de dados",
    "spacetimeTradeoffs": "trade-offs espaço-tempo"
  },
  "hotspots": [
    {
      "name": "nome do hotspot",
      "lineStart": número,
      "lineEnd": número,
      "complexity": "complexidade",
      "severity": "low|medium|high|critical",
      "impact": "descrição do impacto",
      "solution": "solução sugerida",
      "refactoringDifficulty": "fácil|médio|difícil",
      "performanceGain": "ganho esperado (%)"
    }
  ],
  "optimizationStrategies": [
    {
      "strategy": "nome da estratégia",
      "description": "descrição detalhada",
      "complexity": "nova complexidade esperada",
      "implementation": "como implementar",
      "tradeoffs": "trade-offs envolvidos",
      "priority": "high|medium|low"
    }
  ],
  "dataStructureRecommendations": [
    {
      "current": "estrutura atual",
      "recommended": "estrutura recomendada",
      "reason": "razão da recomendação",
      "complexityImprovement": "melhoria de complexidade",
      "useCases": ["caso1", "caso2"]
    }
  ],
  "algorithmicPatterns": [
    {
      "pattern": "nome do padrão",
      "confidence": número_de_0_a_100,
      "lines": [números_das_linhas],
      "description": "descrição do padrão",
      "typicalComplexity": "complexidade típica",
      "alternatives": ["alternativa1", "alternativa2"]
    }
  ],
  "performanceProjections": {
    "inputSize100": "tempo estimado",
    "inputSize1000": "tempo estimado",
    "inputSize10000": "tempo estimado",
    "inputSize100000": "tempo estimado",
    "memoryScaling": "como a memória escala",
    "bottleneckAtScale": "onde será o gargalo"
  }
}

INSTRUÇÕES IMPORTANTES:
- Analise APENAS o código fornecido, linha por linha
- Seja específico e técnico nas explicações
- Use terminologia científica precisa
- Calcule métricas reais baseadas no código
- Forneça soluções práticas e implementáveis
- Responda APENAS com o JSON, sem texto adicional
            `;
        } else {
            return `
You are an expert in algorithmic complexity analysis. Analyze the following ${language} code and provide a SCIENTIFIC and PROFESSIONAL line-by-line complexity analysis.

CODE TO ANALYZE:
\`\`\`${language}
${code}
\`\`\`

Return a structured JSON with this EXACT structure:

{
  "overallAnalysis": {
    "dominatingComplexity": "dominating complexity (e.g., O(n²))",
    "averageComplexity": "average complexity",
    "worstHotspot": {
      "lineNumber": line_number,
      "complexity": "complexity",
      "reason": "detailed reason"
    },
    "algorithmType": "detected algorithm type",
    "scalabilityRating": number_1_to_10,
    "mainBottlenecks": ["bottleneck1", "bottleneck2"],
    "codeQuality": {
      "maintainability": number_1_to_10,
      "readability": number_1_to_10,
      "efficiency": number_1_to_10
    }
  },
  "lineAnalysis": [
    {
      "lineNumber": number,
      "code": "line code",
      "complexity": "Big O notation",
      "heatLevel": number_1_to_10,
      "category": "operation_type",
      "explanation": "detailed explanation",
      "iterations": "how many times it executes",
      "memoryImpact": "memory impact",
      "criticalPath": boolean,
      "optimizationTip": "specific tip"
    }
  ],
  "scientificMetrics": {
    "cyclomaticComplexity": number,
    "cognitiveComplexity": number,
    "nestingDepth": number,
    "algorithmicComplexity": "mathematical analysis",
    "dataFlowComplexity": "data flow analysis",
    "spacetimeTradeoffs": "space-time tradeoffs"
  },
  "hotspots": [
    {
      "name": "hotspot name",
      "lineStart": number,
      "lineEnd": number,
      "complexity": "complexity",
      "severity": "low|medium|high|critical",
      "impact": "impact description",
      "solution": "suggested solution",
      "refactoringDifficulty": "easy|medium|hard",
      "performanceGain": "expected gain (%)"
    }
  ],
  "optimizationStrategies": [
    {
      "strategy": "strategy name",
      "description": "detailed description",
      "complexity": "expected new complexity",
      "implementation": "how to implement",
      "tradeoffs": "involved tradeoffs",
      "priority": "high|medium|low"
    }
  ],
  "dataStructureRecommendations": [
    {
      "current": "current structure",
      "recommended": "recommended structure",
      "reason": "recommendation reason",
      "complexityImprovement": "complexity improvement",
      "useCases": ["case1", "case2"]
    }
  ],
  "algorithmicPatterns": [
    {
      "pattern": "pattern name",
      "confidence": number_0_to_100,
      "lines": [line_numbers],
      "description": "pattern description",
      "typicalComplexity": "typical complexity",
      "alternatives": ["alternative1", "alternative2"]
    }
  ],
  "performanceProjections": {
    "inputSize100": "estimated time",
    "inputSize1000": "estimated time",
    "inputSize10000": "estimated time",
    "inputSize100000": "estimated time",
    "memoryScaling": "how memory scales",
    "bottleneckAtScale": "where bottleneck will be"
  }
}

IMPORTANT INSTRUCTIONS:
- Analyze ONLY the provided code, line by line
- Be specific and technical in explanations
- Use precise scientific terminology
- Calculate real metrics based on the code
- Provide practical and implementable solutions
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

    parseHeatmapAnalysis(analysisText, code, locale) {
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
            console.error('Erro ao parsear análise de heatmap:', error);
        }

        return this.extractBasicHeatmap(analysisText, code, locale);
    }

    extractBasicHeatmap(text, code, locale) {
        const isPortuguese = locale === 'pt';
        const lines = code.split('\n');

        return {
            overallAnalysis: {
                dominatingComplexity: this.estimateOverallComplexity(code),
                averageComplexity: 'O(n)',
                worstHotspot: {
                    lineNumber: 1,
                    complexity: 'O(n)',
                    reason: isPortuguese ? 'Análise básica' : 'Basic analysis'
                },
                algorithmType: isPortuguese ? 'Algoritmo genérico' : 'Generic algorithm',
                scalabilityRating: 5,
                mainBottlenecks: [isPortuguese ? 'Loops aninhados' : 'Nested loops'],
                codeQuality: {
                    maintainability: 6,
                    readability: 7,
                    efficiency: 5
                }
            },
            lineAnalysis: lines.map((line, index) => ({
                lineNumber: index + 1,
                code: line.trim(),
                complexity: this.estimateLineComplexity(line),
                heatLevel: this.calculateHeatLevel(line),
                category: this.categorizeOperation(line),
                explanation: isPortuguese ? 'Análise básica da linha' : 'Basic line analysis',
                iterations: '1',
                memoryImpact: isPortuguese ? 'Baixo' : 'Low',
                criticalPath: this.isCriticalPath(line),
                optimizationTip: isPortuguese ? 'Considere otimizações' : 'Consider optimizations'
            })),
            scientificMetrics: {
                cyclomaticComplexity: this.calculateCyclomaticComplexity(code),
                cognitiveComplexity: this.calculateCognitiveComplexity(code),
                nestingDepth: this.calculateNestingDepth(code),
                algorithmicComplexity: isPortuguese ? 'Análise básica' : 'Basic analysis',
                dataFlowComplexity: isPortuguese ? 'Fluxo linear' : 'Linear flow',
                spacetimeTradeoffs: isPortuguese ? 'Trade-offs padrão' : 'Standard tradeoffs'
            },
            hotspots: [{
                name: isPortuguese ? 'Área crítica' : 'Critical area',
                lineStart: 1,
                lineEnd: lines.length,
                complexity: 'O(n)',
                severity: 'medium',
                impact: isPortuguese ? 'Impacto moderado na performance' : 'Moderate performance impact',
                solution: isPortuguese ? 'Revisar algoritmo' : 'Review algorithm',
                refactoringDifficulty: isPortuguese ? 'médio' : 'medium',
                performanceGain: '20-30%'
            }],
            optimizationStrategies: [{
                strategy: isPortuguese ? 'Otimização geral' : 'General optimization',
                description: isPortuguese ? 'Revisar estruturas de dados' : 'Review data structures',
                complexity: 'O(n)',
                implementation: isPortuguese ? 'Refatorar código' : 'Refactor code',
                tradeoffs: isPortuguese ? 'Complexidade vs Performance' : 'Complexity vs Performance',
                priority: 'medium'
            }],
            dataStructureRecommendations: [],
            algorithmicPatterns: [],
            performanceProjections: {
                inputSize100: '< 1ms',
                inputSize1000: '< 10ms',
                inputSize10000: '< 100ms',
                inputSize100000: '< 1s',
                memoryScaling: isPortuguese ? 'Linear' : 'Linear',
                bottleneckAtScale: isPortuguese ? 'CPU intensivo' : 'CPU intensive'
            },
            source: 'fallback-basic',
            locale,
            timestamp: new Date().toISOString(),
            originalCode: code
        };
    }

    estimateOverallComplexity(code) {
        const lowerCode = code.toLowerCase();

        if ((lowerCode.match(/for/g) || []).length >= 3) return 'O(n³)';
        if ((lowerCode.match(/for/g) || []).length >= 2) return 'O(n²)';
        if (lowerCode.includes('sort') || lowerCode.includes('merge')) return 'O(n log n)';
        if (lowerCode.includes('for') || lowerCode.includes('while')) return 'O(n)';
        return 'O(1)';
    }

    estimateLineComplexity(line) {
        const lowerLine = line.toLowerCase().trim();

        if (lowerLine.includes('for') || lowerLine.includes('while')) return 'O(n)';
        if (lowerLine.includes('sort')) return 'O(n log n)';
        if (lowerLine.includes('if') || lowerLine.includes('return')) return 'O(1)';
        return 'O(1)';
    }

    calculateHeatLevel(line) {
        const complexity = this.estimateLineComplexity(line);
        const heatMap = {
            'O(1)': 1,
            'O(log n)': 3,
            'O(n)': 5,
            'O(n log n)': 7,
            'O(n²)': 8,
            'O(n³)': 9,
            'O(2^n)': 10
        };
        return heatMap[complexity] || 1;
    }

    categorizeOperation(line) {
        const lowerLine = line.toLowerCase().trim();

        if (lowerLine.includes('for') || lowerLine.includes('while')) return 'loop';
        if (lowerLine.includes('if') || lowerLine.includes('else')) return 'conditional';
        if (lowerLine.includes('return')) return 'return';
        if (lowerLine.includes('function') || lowerLine.includes('def')) return 'function';
        return 'statement';
    }

    isCriticalPath(line) {
        const lowerLine = line.toLowerCase().trim();
        return lowerLine.includes('for') || lowerLine.includes('while') || lowerLine.includes('sort');
    }

    calculateCyclomaticComplexity(code) {
        const decisions = (code.match(/if|while|for|case|catch|\?\?|\|\||&&/g) || []).length;
        return decisions + 1;
    }

    calculateCognitiveComplexity(code) {
        const complexPatterns = (code.match(/if|while|for|switch|catch|&&|\|\||break|continue/g) || []).length;
        return Math.min(complexPatterns, 15);
    }

    calculateNestingDepth(code) {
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

    getFallbackHeatmap(code, language, locale) {
        return this.extractBasicHeatmap('', code, locale);
    }
}

module.exports = GeminiHeatmapAnalyzer;