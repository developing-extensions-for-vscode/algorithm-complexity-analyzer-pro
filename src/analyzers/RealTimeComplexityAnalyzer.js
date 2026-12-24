const { chaveGemini } = require('../config/chave');
const vscode = require('vscode');
const environmentConfig = require('../config/environment');

class RealTimeComplexityAnalyzer {
    constructor() {
        this.GEMINI_API_KEY = chaveGemini();
        this.GEMINI_API_URL = environmentConfig.GEMINI_API_URL;

        this.decorationTypes = new Map();
        this.analysisCache = new Map();
        this.cacheTimeout = 300000; // 5 minutos
        this.isAnalyzing = false;
        this.pendingAnalysis = null;

        // Configurar decorações para cada tipo de complexidade
        this.initializeDecorationTypes();
    }

    initializeDecorationTypes() {
        const complexityStyles = {
            'O(1)': {
                color: '#4CAF50',
                backgroundColor: 'rgba(76, 175, 80, 0.1)',
                emoji: '⚡',
                label: 'Excelente'
            },
            'O(log n)': {
                color: '#8BC34A',
                backgroundColor: 'rgba(139, 195, 74, 0.1)',
                emoji: '📈',
                label: 'Muito Bom'
            },
            'O(n)': {
                color: '#FFA000',
                backgroundColor: 'rgba(255, 160, 0, 0.1)',
                emoji: '📏',
                label: 'Bom'
            },
            'O(n log n)': {
                color: '#FF9800',
                backgroundColor: 'rgba(255, 152, 0, 0.1)',
                emoji: '📊',
                label: 'Aceitável'
            },
            'O(n²)': {
                color: '#F44336',
                backgroundColor: 'rgba(244, 67, 54, 0.1)',
                emoji: '🟠',
                label: 'Ruim'
            },
            'O(n³)': {
                color: '#E91E63',
                backgroundColor: 'rgba(233, 30, 99, 0.1)',
                emoji: '🔴',
                label: 'Muito Ruim'
            },
            'O(2^n)': {
                color: '#9C27B0',
                backgroundColor: 'rgba(156, 39, 176, 0.1)',
                emoji: '💀',
                label: 'Terrível'
            },
            'O(n!)': {
                color: '#673AB7',
                backgroundColor: 'rgba(103, 58, 183, 0.1)',
                emoji: '💥',
                label: 'Inviável'
            },
            'error': {
                color: '#757575',
                backgroundColor: 'rgba(117, 117, 117, 0.1)',
                emoji: '❌',
                label: 'Erro'
            }
        };

        Object.entries(complexityStyles).forEach(([complexity, style]) => {
            this.decorationTypes.set(complexity, vscode.window.createTextEditorDecorationType({
                after: {
                    contentText: ` ${style.emoji} ${complexity} - ${style.label}`,
                    color: style.color,
                    backgroundColor: style.backgroundColor,
                    fontWeight: 'bold',
                    margin: '0 0 0 1em'
                },
                backgroundColor: style.backgroundColor,
                isWholeLine: false
            }));
        });
    }

    async analyzeDocumentInRealTime(document) {
        if (this.isAnalyzing) {
            // Se já estiver analisando, armazenar para análise posterior
            this.pendingAnalysis = document;
            return;
        }

        try {
            this.isAnalyzing = true;
            console.log('🔍 Iniciando análise em tempo real com IA Gemini...');

            const code = document.getText();
            const language = document.languageId;

            // Verificar cache primeiro
            const cacheKey = this.generateCacheKey(code, language);
            let analysis = this.getFromCache(cacheKey);

            if (!analysis) {
                console.log('🧠 Analisando com IA Gemini...');
                analysis = await this.performGeminiRealTimeAnalysis(code, language);
                this.setCache(cacheKey, analysis);
            } else {
                console.log('✅ Usando análise do cache');
            }

            // Aplicar decorações no editor
            await this.applyDecorations(document, analysis);

            // Adicionar anotação final no documento
            if (analysis.finalAnnotation) {
                await this.addFinalAnnotation(document, analysis.finalAnnotation);
            }

        } catch (error) {
            console.error('❌ Erro na análise em tempo real:', error);
            vscode.window.showErrorMessage(`Erro na análise: ${error.message}`);
        } finally {
            this.isAnalyzing = false;

            // Se há análise pendente, executar
            if (this.pendingAnalysis) {
                const pending = this.pendingAnalysis;
                this.pendingAnalysis = null;
                setTimeout(() => this.analyzeDocumentInRealTime(pending), 1000);
            }
        }
    }

    async performGeminiRealTimeAnalysis(code, language) {
        const prompt = this.buildRealTimeAnalysisPrompt(code, language);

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

        const response = await fetch(`${this.GEMINI_API_URL}?key=${this.GEMINI_API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            throw new Error(`Erro na API Gemini: ${response.status} - ${response.statusText}`);
        }

        const data = await response.json();

        if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
            throw new Error('Resposta inválida da API Gemini');
        }

        const analysisText = data.candidates[0].content.parts[0].text;
        return this.parseRealTimeResponse(analysisText, code);
    }

    buildRealTimeAnalysisPrompt(code, language) {
        return `
Você é um especialista em análise de complexidade de algoritmos. Analise o código ${language} fornecido para exibição em tempo real no editor.

CÓDIGO PARA ANÁLISE:
\`\`\`${language}
${code}
\`\`\`

INSTRUÇÕES ESPECÍFICAS:
1. Analise CADA LINHA individualmente com precisão matemática
2. Identifique loops, recursões, operações de arrays, etc.
3. Determine a complexidade EXATA de tempo e espaço
4. Seja EXTREMAMENTE PRECISO - cada linha deve ter análise específica
5. Explique o cálculo matemático detalhado

FORMATO DE RESPOSTA OBRIGATÓRIO:
{
  "lineByLineComplexity": [
    {
      "lineNumber": 1,
      "code": "código exato da linha",
      "timeComplexity": "O(1)",
      "spaceComplexity": "O(1)",
      "explanation": "Explicação específica desta operação",
      "category": "assignment|loop|recursion|search|sort|access"
    }
  ],
  "overallComplexity": {
    "timeComplexity": "O(n²)",
    "spaceComplexity": "O(n)",
    "dominantOperation": "nested loop",
    "mathematicalCalculation": "O(1) + O(n) * O(n) = O(1) + O(n²) = O(n²)",
    "explanation": "Explicação detalhada do cálculo",
    "worstCaseScenario": "descrição do pior caso",
    "recommendations": ["otimização 1", "otimização 2"]
  }
}

IMPORTANTE:
- Seja matematicamente rigoroso
- Analise operações primitivas (acesso, comparação, atribuição)
- Considere loops aninhados e recursão
- Identifique estruturas de dados e suas operações
- Forneça explicação do COMO chegou ao resultado

Responda APENAS com JSON válido, sem texto adicional.
`;
    }

    parseRealTimeResponse(analysisText, originalCode) {
        try {
            let cleanedText = analysisText.trim();

            // Limpar marcadores de código
            if (cleanedText.startsWith('```json')) {
                cleanedText = cleanedText.replace(/^```json\s*/, '').replace(/\s*```$/, '');
            } else if (cleanedText.startsWith('```')) {
                cleanedText = cleanedText.replace(/^```\s*/, '').replace(/\s*```$/, '');
            }

            const parsedAnalysis = JSON.parse(cleanedText);

            if (!this.validateRealTimeAnalysis(parsedAnalysis)) {
                throw new Error('Estrutura de resposta inválida');
            }

            return this.formatRealTimeAnalysis(parsedAnalysis, originalCode);

        } catch (error) {
            console.error('❌ Erro ao parsear resposta da IA:', error);
            console.log('Resposta bruta:', analysisText);
            return this.generateFallbackRealTimeAnalysis(originalCode, analysisText);
        }
    }

    validateRealTimeAnalysis(analysis) {
        return (
            analysis &&
            Array.isArray(analysis.lineByLineComplexity) &&
            analysis.overallComplexity &&
            analysis.overallComplexity.timeComplexity &&
            analysis.overallComplexity.spaceComplexity
        );
    }

    formatRealTimeAnalysis(analysis, originalCode) {
        const lines = (originalCode || '').split('\n');

        return {
            lineAnalysis: analysis.lineByLineComplexity.map(line => ({
                lineNumber: line.lineNumber,
                originalCode: lines[line.lineNumber - 1] || line.code,
                timeComplexity: line.timeComplexity,
                spaceComplexity: line.spaceComplexity,
                explanation: line.explanation,
                category: line.category,
                displayText: `${line.timeComplexity} | ${line.spaceComplexity}`
            })),

            overallAnalysis: analysis.overallComplexity,

            finalAnnotation: this.generateRealTimeFinalAnnotation(analysis),

            metadata: {
                analysisTimestamp: new Date().toISOString(),
                geminiModel: 'gemini-2.0-flash',
                totalLines: lines.length,
                language: this.detectLanguage(originalCode)
            }
        };
    }

    generateRealTimeFinalAnnotation(analysis) {
        const overall = analysis.overallComplexity;
        const classification = this.classifyComplexity(overall.timeComplexity);

        return `
// ==================== ANÁLISE DE COMPLEXIDADE (IA GEMINI) ====================
//
// ⏱️  TEMPO: ${overall.timeComplexity} - ${classification.performance}
// 💾 ESPAÇO: ${overall.spaceComplexity}
//
// 🧮 CÁLCULO MATEMÁTICO:
// ${overall.mathematicalCalculation}
//
// 📊 EXPLICAÇÃO:
// ${overall.explanation}
//
// 🎯 OPERAÇÃO DOMINANTE: ${overall.dominantOperation}
//
// ⚠️  PIOR CASO: ${overall.worstCaseScenario}
//
// 💡 RECOMENDAÇÕES:
${overall.recommendations?.map(rec => `// • ${rec}`).join('\n') || '// Nenhuma otimização específica sugerida'}
//
// ${classification.emoji} CLASSIFICAÇÃO: ${classification.description}
//
// ⚡ Analisado em tempo real por IA Gemini - ${new Date().toLocaleString('pt-BR')}
// ========================================================================`;
    }

    async applyDecorations(document, analysis) {
        const editor = vscode.window.activeTextEditor;
        if (!editor || editor.document !== document) {
            return;
        }

        // Limpar decorações anteriores
        this.clearAllDecorations(editor);

        // Aplicar nova análise linha por linha
        const decorationMap = new Map();

        analysis.lineAnalysis.forEach(lineAnalysis => {
            const complexity = lineAnalysis.timeComplexity;
            const lineNumber = lineAnalysis.lineNumber - 1; // VS Code usa base 0

            if (!decorationMap.has(complexity)) {
                decorationMap.set(complexity, []);
            }

            const range = new vscode.Range(
                lineNumber,
                document.lineAt(lineNumber).text.length,
                lineNumber,
                document.lineAt(lineNumber).text.length
            );

            decorationMap.get(complexity).push({
                range,
                hoverMessage: new vscode.MarkdownString(`
**Análise da Linha ${lineAnalysis.lineNumber}:**
- **Tempo:** ${lineAnalysis.timeComplexity}
- **Espaço:** ${lineAnalysis.spaceComplexity}
- **Explicação:** ${lineAnalysis.explanation}
- **Categoria:** ${lineAnalysis.category}

*Analisado por IA Gemini*
                `)
            });
        });

        // Aplicar decorações agrupadas por tipo
        decorationMap.forEach((decorations, complexity) => {
            const decorationType = this.decorationTypes.get(complexity) ||
                                   this.decorationTypes.get('error');
            editor.setDecorations(decorationType, decorations);
        });
    }

    async addFinalAnnotation(document, annotation) {
        const editor = vscode.window.activeTextEditor;
        if (!editor || editor.document !== document) {
            return;
        }

        // Verificar se já existe anotação
        const text = document.getText();
        if (text.includes('==================== ANÁLISE DE COMPLEXIDADE (IA GEMINI)')) {
            // Remover anotação antiga se existir
            const lines = text.split('\n');
            const startIndex = lines.findIndex(line =>
                line.includes('==================== ANÁLISE DE COMPLEXIDADE (IA GEMINI)')
            );

            if (startIndex !== -1) {
                const endIndex = lines.findIndex((line, index) =>
                    index > startIndex && line.includes('========================================================================')
                );

                if (endIndex !== -1) {
                    const startPos = new vscode.Position(startIndex, 0);
                    const endPos = new vscode.Position(endIndex + 1, 0);
                    const range = new vscode.Range(startPos, endPos);

                    await editor.edit(editBuilder => {
                        editBuilder.delete(range);
                    });
                }
            }
        }

        // Adicionar nova anotação no final
        const lastLine = document.lineCount;
        const position = new vscode.Position(lastLine, 0);

        await editor.edit(editBuilder => {
            editBuilder.insert(position, '\n' + annotation);
        });
    }

    clearAllDecorations(editor) {
        this.decorationTypes.forEach(decorationType => {
            editor.setDecorations(decorationType, []);
        });
    }

    generateFallbackRealTimeAnalysis(originalCode, rawResponse) {
        const lines = (originalCode || '').split('\n');

        return {
            lineAnalysis: lines.map((line, index) => ({
                lineNumber: index + 1,
                originalCode: line,
                timeComplexity: 'O(?)',
                spaceComplexity: 'O(?)',
                explanation: 'Análise indisponível - erro na resposta da IA',
                category: 'unknown',
                displayText: 'O(?) | O(?)'
            })),

            overallAnalysis: {
                timeComplexity: 'O(?)',
                spaceComplexity: 'O(?)',
                dominantOperation: 'unknown',
                mathematicalCalculation: 'Cálculo indisponível',
                explanation: 'Erro no parsing da análise da IA',
                worstCaseScenario: 'Indeterminado',
                recommendations: ['Verificar conexão', 'Tentar novamente']
            },

            finalAnnotation: `
// ==================== ERRO NA ANÁLISE DE COMPLEXIDADE ====================
// ❌ Erro no parsing da resposta da IA
//
// Resposta bruta recebida:
${rawResponse.split('\n').map(line => `// ${line}`).join('\n')}
//
// ⚡ Erro em ${new Date().toLocaleString('pt-BR')}
// =====================================================================`,

            metadata: {
                analysisTimestamp: new Date().toISOString(),
                error: 'Parsing failed',
                rawResponse: rawResponse
            }
        };
    }

    classifyComplexity(timeComplexity) {
        if (!timeComplexity) {
            return { emoji: '❓', performance: 'Desconhecida', description: 'Não foi possível determinar' };
        }
        const complexity = timeComplexity.toLowerCase();

        if (complexity.includes('o(1)')) {
            return { emoji: '🟢', performance: 'Excelente', description: 'Constante' };
        } else if (complexity.includes('o(log')) {
            return { emoji: '🟢', performance: 'Muito Boa', description: 'Logarítmica' };
        } else if (complexity.includes('o(n)') && !complexity.includes('o(n²)')) {
            return { emoji: '🟡', performance: 'Boa', description: 'Linear' };
        } else if (complexity.includes('o(n log')) {
            return { emoji: '🟡', performance: 'Aceitável', description: 'Quase-linear' };
        } else if (complexity.includes('o(n²)')) {
            return { emoji: '🟠', performance: 'Ruim', description: 'Quadrática' };
        } else if (complexity.includes('o(n³)')) {
            return { emoji: '🔴', performance: 'Muito Ruim', description: 'Cúbica' };
        } else if (complexity.includes('o(2^n)')) {
            return { emoji: '🔴', performance: 'Terrível', description: 'Exponencial' };
        } else if (complexity.includes('o(n!)')) {
            return { emoji: '💀', performance: 'Inviável', description: 'Fatorial' };
        }

        return { emoji: '⚪', performance: 'Indefinida', description: 'A analisar' };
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

    // Cache Management
    generateCacheKey(code, language) {
        const hash = this.simpleHash(code + language);
        return `realtime_${hash}`;
    }

    simpleHash(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return Math.abs(hash).toString(36);
    }

    getFromCache(key) {
        const cached = this.analysisCache.get(key);
        if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
            return cached.data;
        }
        return null;
    }

    setCache(key, data) {
        this.analysisCache.set(key, {
            data: data,
            timestamp: Date.now()
        });

        if (this.analysisCache.size > 30) {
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

    // Métodos para integração com VS Code
    dispose() {
        // Limpar todas as decorações
        this.decorationTypes.forEach(decorationType => {
            decorationType.dispose();
        });
        this.decorationTypes.clear();
        this.analysisCache.clear();
    }

    // Método para forçar nova análise (sem cache)
    async forceReanalysis(document) {
        const code = document.getText();
        const language = document.languageId;
        const cacheKey = this.generateCacheKey(code, language);

        // Remover do cache
        this.analysisCache.delete(cacheKey);

        // Executar nova análise
        return this.analyzeDocumentInRealTime(document);
    }

    // Método para obter estatísticas de análise
    getAnalysisStats() {
        return {
            cacheSize: this.analysisCache.size,
            isAnalyzing: this.isAnalyzing,
            hasPendingAnalysis: !!this.pendingAnalysis,
            decorationTypesCount: this.decorationTypes.size
        };
    }
}

module.exports = RealTimeComplexityAnalyzer;