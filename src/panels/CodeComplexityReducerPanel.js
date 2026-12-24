const { chaveGemini } = require('../config/chave');
const vscode = require('vscode');

class CodeComplexityReducerPanel {
    static currentPanel = undefined;

    static createOrShow(extensionUri, code = '', language = '') {
        if (CodeComplexityReducerPanel.currentPanel) {
            CodeComplexityReducerPanel.currentPanel.reveal();
        } else {
            const panel = vscode.window.createWebviewPanel(
                'codeComplexityReducer',
                '📉 Code Complexity Reducer',
                vscode.ViewColumn.One,
                { enableScripts: true, retainContextWhenHidden: true }
            );

            CodeComplexityReducerPanel.currentPanel = panel;
            panel.webview.html = CodeComplexityReducerPanel.getWebviewContent(code, language);

            // Setup message handling
            panel.webview.onDidReceiveMessage(async message => {
                switch (message.command) {
                    case 'analyzeComplexity':
                        await CodeComplexityReducerPanel.analyzeComplexity(message.code, message.language, panel);
                        break;
                    case 'generateOptimizedVersion':
                        await CodeComplexityReducerPanel.generateOptimizedVersion(message.code, message.language, message.targetComplexity, panel);
                        break;
                    case 'explainComplexityIssues':
                        await CodeComplexityReducerPanel.explainComplexityIssues(message.code, message.language, panel);
                        break;
                }
            });

            panel.onDidDispose(() => {
                CodeComplexityReducerPanel.currentPanel = undefined;
            });

            // Analyze automatically if code is provided
            if (code && code.trim()) {
                setTimeout(() => {
                    CodeComplexityReducerPanel.analyzeComplexity(code, language, panel);
                }, 1000);
            }
        }
        return CodeComplexityReducerPanel.currentPanel;
    }

    static async analyzeComplexity(code, language, panel) {
        try {
            panel.webview.postMessage({
                command: 'updateStatus',
                message: '🔍 Analisando complexidade com IA...'
            });

            const analysis = await CodeComplexityReducerPanel.performAdvancedComplexityAnalysis(code, language);

            panel.webview.postMessage({
                command: 'showAnalysis',
                analysis: analysis
            });
        } catch (error) {
            panel.webview.postMessage({
                command: 'showError',
                error: `Erro na análise: ${error.message}`
            });
        }
    }

    static async generateOptimizedVersion(code, language, targetComplexity, panel) {
        try {
            panel.webview.postMessage({
                command: 'updateStatus',
                message: '⚡ Gerando versão otimizada...'
            });

            const optimizedCode = await CodeComplexityReducerPanel.generateOptimizedCodeWithAI(code, language, targetComplexity);

            panel.webview.postMessage({
                command: 'showOptimizedCode',
                optimizedCode: optimizedCode
            });
        } catch (error) {
            panel.webview.postMessage({
                command: 'showError',
                error: `Erro na otimização: ${error.message}`
            });
        }
    }

    static async explainComplexityIssues(code, language, panel) {
        try {
            panel.webview.postMessage({
                command: 'updateStatus',
                message: '📚 Explicando problemas de complexidade...'
            });

            const explanation = await CodeComplexityReducerPanel.explainComplexityWithAI(code, language);

            panel.webview.postMessage({
                command: 'showExplanation',
                explanation: explanation
            });
        } catch (error) {
            panel.webview.postMessage({
                command: 'showError',
                error: `Erro na explicação: ${error.message}`
            });
        }
    }

    static async performAdvancedComplexityAnalysis(code, language) {
        try {
            const { GoogleGenerativeAI } = require('@google/generative-ai');
            const config = vscode.workspace.getConfiguration('algorithmAnalyzer');
            const apiKey = config.get('geminiApiKey') || process.env.GEMINI_API_KEY || chaveGemini();

            const genAI = new GoogleGenerativeAI(apiKey);
            const model = genAI.getGenerativeModel({ model: "gemini-pro" });

            const prompt = `
Você é um especialista em análise de complexidade algorítmica. Analise o seguinte código ${language} e forneça uma análise DETALHADA da complexidade.

CÓDIGO PARA ANÁLISE:
\`\`\`${language}
${code}
\`\`\`

FORNEÇA UMA ANÁLISE COMPLETA EM FORMATO JSON:
{
    "timeComplexity": "complexidade temporal (ex: O(n²))",
    "spaceComplexity": "complexidade espacial (ex: O(n))",
    "complexityScore": número de 1-10 (10 = mais complexo),
    "issues": [
        {
            "type": "tipo do problema (ex: nested loops)",
            "line": número da linha aproximada,
            "description": "descrição do problema",
            "severity": "high/medium/low",
            "impact": "impacto na performance"
        }
    ],
    "optimizationOpportunities": [
        {
            "current": "padrão atual problemático",
            "suggested": "sugestão de melhoria",
            "improvement": "melhoria esperada (ex: de O(n²) para O(n log n))",
            "difficulty": "easy/medium/hard"
        }
    ],
    "explanation": "explicação detalhada dos problemas encontrados",
    "recommendations": [
        "lista de recomendações específicas"
    ]
}

ANALISE ESPECIFICAMENTE:
1. Loops aninhados e sua profundidade
2. Recursão sem memoização
3. Operações custosas dentro de loops
4. Uso ineficiente de estruturas de dados
5. Algoritmos de busca/ordenação subótimos
6. Alocações desnecessárias de memória

Seja RIGOROSO na análise - mesmo código aparentemente simples pode ter problemas de complexidade.
            `;

            const result = await model.generateContent(prompt);
            const response = await result.response;
            const text = response.text();

            // Tentar extrair JSON da resposta
            try {
                const jsonMatch = text.match(/\{[\s\S]*\}/);
                if (jsonMatch) {
                    return JSON.parse(jsonMatch[0]);
                }
            } catch (parseError) {
                console.warn('Erro ao parsear JSON da análise:', parseError);
            }

            // Fallback se não conseguir extrair JSON
            return CodeComplexityReducerPanel.createFallbackAnalysis(code, language);

        } catch (error) {
            console.error('Erro na análise com IA:', error);
            return CodeComplexityReducerPanel.createFallbackAnalysis(code, language);
        }
    }

    static async generateOptimizedCodeWithAI(code, language, targetComplexity) {
        try {
            const { GoogleGenerativeAI } = require('@google/generative-ai');
            const config = vscode.workspace.getConfiguration('algorithmAnalyzer');
            const apiKey = config.get('geminiApiKey') || process.env.GEMINI_API_KEY || chaveGemini();

            const genAI = new GoogleGenerativeAI(apiKey);
            const model = genAI.getGenerativeModel({ model: "gemini-pro" });

            const prompt = `
Você é um especialista em otimização de algoritmos. Otimize o seguinte código ${language} para atingir complexidade ${targetComplexity} ou melhor.

CÓDIGO ORIGINAL:
\`\`\`${language}
${code}
\`\`\`

OBJETIVO: Reduzir complexidade para ${targetComplexity} ou melhor

FORNEÇA EM FORMATO JSON:
{
    "optimizedCode": "código otimizado completo",
    "changes": [
        "lista de mudanças principais feitas"
    ],
    "complexityImprovement": "de O(?) para O(?)",
    "explanation": "explicação detalhada das otimizações",
    "preservesFunctionality": true/false,
    "additionalNotes": "notas importantes sobre a otimização"
}

DIRETRIZES:
1. Mantenha a funcionalidade original
2. Use estruturas de dados mais eficientes quando necessário
3. Elimine loops desnecessários
4. Implemente memoização se apropriado
5. Use algoritmos mais eficientes
6. Comente as mudanças principais no código
            `;

            const result = await model.generateContent(prompt);
            const response = await result.response;
            const text = response.text();

            // Tentar extrair JSON da resposta
            try {
                const jsonMatch = text.match(/\{[\s\S]*\}/);
                if (jsonMatch) {
                    return JSON.parse(jsonMatch[0]);
                }
            } catch (parseError) {
                console.warn('Erro ao parsear JSON da otimização:', parseError);
            }

            // Fallback
            return {
                optimizedCode: `// Versão otimizada (gerada automaticamente)\n${code}\n\n// TODO: Aplicar otimizações manualmente`,
                changes: ['Análise automática não disponível'],
                complexityImprovement: 'Análise necessária',
                explanation: 'Use as sugestões da análise para otimizar manualmente.',
                preservesFunctionality: true,
                additionalNotes: 'Verifique a funcionalidade após otimizações.'
            };

        } catch (error) {
            console.error('Erro na geração de código otimizado:', error);
            throw error;
        }
    }

    static async explainComplexityWithAI(code, language) {
        try {
            const { GoogleGenerativeAI } = require('@google/generative-ai');
            const config = vscode.workspace.getConfiguration('algorithmAnalyzer');
            const apiKey = config.get('geminiApiKey') || process.env.GEMINI_API_KEY || chaveGemini();

            const genAI = new GoogleGenerativeAI(apiKey);
            const model = genAI.getGenerativeModel({ model: "gemini-pro" });

            const prompt = `
Como professor especialista em algoritmos, explique de forma didática os problemas de complexidade no seguinte código ${language}:

\`\`\`${language}
${code}
\`\`\`

FORNEÇA UMA EXPLICAÇÃO EDUCATIVA COM:

1. **ANÁLISE LINHA POR LINHA:**
   - Identifique onde estão os problemas
   - Explique por que cada seção afeta a complexidade

2. **CONCEITOS FUNDAMENTAIS:**
   - O que é complexidade temporal e espacial
   - Como cada construção afeta a performance

3. **EXEMPLOS PRÁTICOS:**
   - Mostre com números pequenos como o problema cresce
   - Compare com versões otimizadas

4. **ESTRATÉGIAS DE OTIMIZAÇÃO:**
   - Técnicas específicas para este tipo de problema
   - Quando aplicar cada técnica

5. **PRÓXIMOS PASSOS:**
   - Como o desenvolvedor pode melhorar o código
   - Ferramentas e recursos para aprender mais

Use emojis e formatação clara. Seja didático mas preciso.
            `;

            const result = await model.generateContent(prompt);
            const response = await result.response;
            return response.text();

        } catch (error) {
            console.error('Erro na explicação com IA:', error);
            return `
📚 **EXPLICAÇÃO OFFLINE - COMPLEXIDADE DE CÓDIGO**

⚠️ **Análise com IA não disponível** - usando análise básica.

🔍 **Análise do código fornecido:**

Este código pode ter problemas de complexidade que afetam a performance. Para uma análise detalhada:

1. 🌐 Verifique sua conexão com a internet
2. 🔑 Configure a API key do Google Gemini
3. 🔄 Tente a análise novamente

💡 **Dicas gerais para reduzir complexidade:**

🔄 **Loops aninhados:**
- Evite loops dentro de loops quando possível
- Use estruturas de dados mais eficientes (Map, Set)

🧠 **Recursão:**
- Adicione memoização para evitar recálculos
- Considere versões iterativas

📊 **Estruturas de dados:**
- Use HashMap para buscas O(1)
- Ordene dados quando apropriado
- Evite operações custosas em loops

⚡ **Próximos passos:**
1. Identifique os loops mais internos
2. Conte quantas vezes cada operação executa
3. Procure alternativas mais eficientes
4. Teste a performance com dados maiores
            `;
        }
    }

    static createFallbackAnalysis(code, language) {
        // Análise básica offline
        const lines = code.split('\n');
        let complexityScore = 1;
        const issues = [];
        const optimizationOpportunities = [];

        // Detectar loops aninhados
        let forLoopDepth = 0;
        let maxDepth = 0;
        lines.forEach((line, index) => {
            const trimmed = line.trim().toLowerCase();

            if (trimmed.includes('for') && (trimmed.includes('(') || trimmed.includes('in'))) {
                forLoopDepth++;
                maxDepth = Math.max(maxDepth, forLoopDepth);
            }

            if (trimmed.includes('}')) {
                forLoopDepth = Math.max(0, forLoopDepth - 1);
            }

            // Detectar problemas específicos
            if (trimmed.includes('indexof') && forLoopDepth > 0) {
                issues.push({
                    type: 'indexOf in loop',
                    line: index + 1,
                    description: 'Uso de indexOf dentro de loop - O(n) para cada iteração',
                    severity: 'high',
                    impact: 'Complexidade O(n²) ou pior'
                });
                complexityScore += 3;
            }

            if (trimmed.includes('includes') && forLoopDepth > 0) {
                issues.push({
                    type: 'includes in loop',
                    line: index + 1,
                    description: 'Uso de includes dentro de loop - busca linear custosa',
                    severity: 'high',
                    impact: 'Degradação de performance significativa'
                });
                complexityScore += 3;
            }

            if (maxDepth >= 2) {
                issues.push({
                    type: 'nested loops',
                    line: index + 1,
                    description: `Loops aninhados detectados (profundidade: ${maxDepth})`,
                    severity: 'high',
                    impact: 'Complexidade O(n²) ou superior'
                });
                complexityScore += maxDepth * 2;
            }
        });

        // Detectar recursão
        const functionName = code.match(/function\s+(\w+)/)?.[1];
        if (functionName && code.includes(functionName + '(') && !code.includes('memo')) {
            issues.push({
                type: 'recursive without memoization',
                line: 1,
                description: 'Recursão sem memoização detectada',
                severity: 'high',
                impact: 'Possível complexidade exponencial'
            });
            complexityScore += 4;
        }

        // Determinar complexidade baseada no score
        let timeComplexity = 'O(1)';
        if (complexityScore >= 8) timeComplexity = 'O(2ⁿ)';
        else if (complexityScore >= 6) timeComplexity = 'O(n³)';
        else if (complexityScore >= 4) timeComplexity = 'O(n²)';
        else if (complexityScore >= 2) timeComplexity = 'O(n log n)';
        else if (complexityScore > 1) timeComplexity = 'O(n)';

        // Gerar oportunidades de otimização
        if (issues.length > 0) {
            optimizationOpportunities.push({
                current: 'Múltiplos problemas de complexidade detectados',
                suggested: 'Usar estruturas de dados mais eficientes (Map, Set)',
                improvement: `Possível melhoria de ${timeComplexity} para O(n) ou melhor`,
                difficulty: 'medium'
            });
        }

        return {
            timeComplexity,
            spaceComplexity: 'O(1)',
            complexityScore: Math.min(complexityScore, 10),
            issues,
            optimizationOpportunities,
            explanation: `Análise offline detectou ${issues.length} problema(s) de complexidade. Para análise detalhada com IA, configure a API key do Google Gemini.`,
            recommendations: [
                'Evite operações de busca dentro de loops',
                'Use Map ou Set para buscas frequentes',
                'Considere algoritmos mais eficientes',
                'Adicione memoização para recursão',
                'Profile o código com dados reais'
            ]
        };
    }

    static getWebviewContent(code, language) {
        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Code Complexity Reducer</title>
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(135deg, #1e1e1e 0%, #2d2d30 100%);
                    color: #fff;
                    padding: 20px;
                    line-height: 1.6;
                }
                .container { max-width: 1400px; margin: 0 auto; }

                .header {
                    text-align: center;
                    margin-bottom: 30px;
                    background: linear-gradient(45deg, #ff6b35, #f7931e);
                    padding: 30px;
                    border-radius: 15px;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
                }
                .header h1 {
                    color: #fff;
                    font-size: 2.5em;
                    margin-bottom: 10px;
                    text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
                }
                .header p {
                    font-size: 1.2em;
                    opacity: 0.9;
                }

                .controls {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 20px;
                    margin-bottom: 30px;
                }

                .control-card {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(10px);
                    padding: 25px;
                    border-radius: 15px;
                    border: 1px solid rgba(255,255,255,0.2);
                    box-shadow: 0 8px 32px rgba(0,0,0,0.1);
                }

                .control-card h3 {
                    color: #ff6b35;
                    margin-bottom: 15px;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }

                .btn {
                    background: linear-gradient(45deg, #ff6b35, #f7931e);
                    color: white;
                    border: none;
                    padding: 12px 24px;
                    border-radius: 8px;
                    cursor: pointer;
                    font-size: 14px;
                    font-weight: 600;
                    transition: all 0.3s ease;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    margin: 10px 0;
                    width: 100%;
                    justify-content: center;
                }

                .btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 5px 15px rgba(255, 107, 53, 0.4);
                }

                .btn:disabled {
                    background: #666;
                    cursor: not-allowed;
                    transform: none;
                    box-shadow: none;
                }

                .code-input {
                    width: 100%;
                    height: 200px;
                    background: #1a1a1a;
                    border: 2px solid #ff6b35;
                    border-radius: 8px;
                    color: #fff;
                    padding: 15px;
                    font-family: 'Courier New', monospace;
                    resize: vertical;
                    margin: 15px 0;
                }

                .language-selector {
                    width: 100%;
                    background: #2d2d30;
                    border: 2px solid #ff6b35;
                    border-radius: 8px;
                    color: #fff;
                    padding: 12px;
                    margin: 10px 0;
                }

                .results-section {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(10px);
                    padding: 25px;
                    border-radius: 15px;
                    margin: 20px 0;
                    box-shadow: 0 8px 32px rgba(0,0,0,0.1);
                    border: 1px solid rgba(255,255,255,0.2);
                    display: none;
                }

                .results-section h3 {
                    color: #ff6b35;
                    margin-bottom: 20px;
                    font-size: 1.5em;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }

                .complexity-overview {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 20px;
                    margin: 20px 0;
                }

                .complexity-card {
                    background: rgba(255, 255, 255, 0.05);
                    padding: 20px;
                    border-radius: 10px;
                    text-align: center;
                    border-left: 4px solid #ff6b35;
                }

                .complexity-value {
                    font-size: 24px;
                    font-weight: bold;
                    color: #ff6b35;
                    margin-bottom: 5px;
                }

                .complexity-label {
                    font-size: 14px;
                    color: #ccc;
                }

                .issues-list {
                    margin: 20px 0;
                }

                .issue-item {
                    background: rgba(244, 67, 54, 0.1);
                    padding: 15px;
                    border-radius: 8px;
                    margin: 10px 0;
                    border-left: 4px solid #f44336;
                }

                .issue-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 8px;
                }

                .issue-type {
                    font-weight: bold;
                    color: #f44336;
                }

                .issue-severity {
                    padding: 4px 8px;
                    border-radius: 4px;
                    font-size: 12px;
                    font-weight: bold;
                }

                .severity-high { background: #f44336; color: white; }
                .severity-medium { background: #ff9800; color: white; }
                .severity-low { background: #4caf50; color: white; }

                .optimizations-list {
                    margin: 20px 0;
                }

                .optimization-item {
                    background: rgba(76, 175, 80, 0.1);
                    padding: 15px;
                    border-radius: 8px;
                    margin: 10px 0;
                    border-left: 4px solid #4caf50;
                }

                .optimization-improvement {
                    font-weight: bold;
                    color: #4caf50;
                    margin-bottom: 8px;
                }

                .tabs {
                    display: flex;
                    border-bottom: 2px solid rgba(255,255,255,0.2);
                    margin-bottom: 20px;
                }

                .tab {
                    padding: 12px 24px;
                    cursor: pointer;
                    border: none;
                    background: none;
                    color: #ccc;
                    font-size: 14px;
                    font-weight: 600;
                    transition: all 0.3s ease;
                    border-bottom: 2px solid transparent;
                }

                .tab.active {
                    color: #ff6b35;
                    border-bottom-color: #ff6b35;
                }

                .tab-content {
                    display: none;
                }

                .tab-content.active {
                    display: block;
                }

                .code-display {
                    background: #1a1a1a;
                    border: 2px solid #ff6b35;
                    border-radius: 8px;
                    padding: 15px;
                    font-family: 'Courier New', monospace;
                    white-space: pre-wrap;
                    overflow-x: auto;
                    max-height: 400px;
                    overflow-y: auto;
                }

                .status-bar {
                    position: fixed;
                    bottom: 20px;
                    right: 20px;
                    background: linear-gradient(45deg, #333, #555);
                    color: white;
                    padding: 15px 25px;
                    border-radius: 25px;
                    box-shadow: 0 5px 15px rgba(0,0,0,0.3);
                    display: none;
                    z-index: 1000;
                }

                .loading {
                    display: inline-block;
                    width: 20px;
                    height: 20px;
                    border: 3px solid rgba(255,255,255,0.3);
                    border-top: 3px solid #ff6b35;
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                    margin-right: 10px;
                }

                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }

                .error {
                    background: linear-gradient(45deg, #f44336, #d32f2f);
                    color: white;
                    padding: 15px;
                    border-radius: 10px;
                    margin: 10px 0;
                    border-left: 4px solid #b71c1c;
                }

                .explanation-content {
                    background: rgba(0,0,0,0.3);
                    padding: 20px;
                    border-radius: 8px;
                    white-space: pre-wrap;
                    border-left: 4px solid #ff6b35;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>📉 Code Complexity Reducer</h1>
                    <p>Analise e otimize a complexidade do seu código com IA avançada</p>
                </div>

                <div class="controls">
                    <div class="control-card">
                        <h3>📝 Código para Análise</h3>
                        <textarea id="codeInput" class="code-input" placeholder="Cole seu código aqui para análise de complexidade...">${code || ''}</textarea>
                        <select id="languageSelect" class="language-selector">
                            <option value="javascript" ${language === 'javascript' ? 'selected' : ''}>JavaScript</option>
                            <option value="python" ${language === 'python' ? 'selected' : ''}>Python</option>
                            <option value="java" ${language === 'java' ? 'selected' : ''}>Java</option>
                            <option value="cpp" ${language === 'cpp' ? 'selected' : ''}>C++</option>
                            <option value="csharp" ${language === 'csharp' ? 'selected' : ''}>C#</option>
                        </select>
                    </div>

                    <div class="control-card">
                        <h3>🔬 Análises Disponíveis</h3>
                        <button class="btn" onclick="analyzeComplexity()">
                            🔍 Analisar Complexidade
                        </button>
                        <button class="btn" onclick="explainComplexityIssues()">
                            📚 Explicar Problemas
                        </button>
                        <select id="targetComplexity" class="language-selector">
                            <option value="O(1)">O(1) - Constante</option>
                            <option value="O(log n)">O(log n) - Logarítmica</option>
                            <option value="O(n)">O(n) - Linear</option>
                            <option value="O(n log n)">O(n log n) - Quase-linear</option>
                        </select>
                        <button class="btn" onclick="generateOptimizedVersion()">
                            ⚡ Gerar Versão Otimizada
                        </button>
                    </div>
                </div>

                <div id="resultsSection" class="results-section">
                    <div class="tabs">
                        <button class="tab active" onclick="showTab('analysis')">📊 Análise</button>
                        <button class="tab" onclick="showTab('optimization')">⚡ Otimização</button>
                        <button class="tab" onclick="showTab('explanation')">📚 Explicação</button>
                    </div>

                    <div id="analysisTab" class="tab-content active">
                        <h3>📊 Análise de Complexidade</h3>
                        <div id="analysisContent">
                            Aguardando análise...
                        </div>
                    </div>

                    <div id="optimizationTab" class="tab-content">
                        <h3>⚡ Código Otimizado</h3>
                        <div id="optimizationContent">
                            Aguardando otimização...
                        </div>
                    </div>

                    <div id="explanationTab" class="tab-content">
                        <h3>📚 Explicação Detalhada</h3>
                        <div id="explanationContent" class="explanation-content">
                            Aguardando explicação...
                        </div>
                    </div>
                </div>
            </div>

            <div id="statusBar" class="status-bar">
                <span id="statusText">Pronto</span>
            </div>

            <script>
                const vscode = acquireVsCodeApi();
                let currentCode = '${code ? code.replace(/'/g, "\\'").replace(/\n/g, '\\n') : ''}';

                function analyzeComplexity() {
                    const code = document.getElementById('codeInput').value || currentCode;
                    const language = document.getElementById('languageSelect').value;

                    if (!code.trim()) {
                        alert('Por favor, insira o código para análise!');
                        return;
                    }

                    showStatus('🔍 Analisando complexidade...', true);
                    showResults();
                    showTab('analysis');

                    vscode.postMessage({
                        command: 'analyzeComplexity',
                        code: code,
                        language: language
                    });
                }

                function generateOptimizedVersion() {
                    const code = document.getElementById('codeInput').value || currentCode;
                    const language = document.getElementById('languageSelect').value;
                    const targetComplexity = document.getElementById('targetComplexity').value;

                    if (!code.trim()) {
                        alert('Por favor, insira o código para otimização!');
                        return;
                    }

                    showStatus('⚡ Gerando versão otimizada...', true);
                    showResults();
                    showTab('optimization');

                    vscode.postMessage({
                        command: 'generateOptimizedVersion',
                        code: code,
                        language: language,
                        targetComplexity: targetComplexity
                    });
                }

                function explainComplexityIssues() {
                    const code = document.getElementById('codeInput').value || currentCode;
                    const language = document.getElementById('languageSelect').value;

                    if (!code.trim()) {
                        alert('Por favor, insira o código para explicação!');
                        return;
                    }

                    showStatus('📚 Explicando problemas...', true);
                    showResults();
                    showTab('explanation');

                    vscode.postMessage({
                        command: 'explainComplexityIssues',
                        code: code,
                        language: language
                    });
                }

                function showTab(tabName) {
                    // Remove active from all tabs and contents
                    document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
                    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));

                    // Add active to selected tab and content
                    event.target.classList.add('active');
                    document.getElementById(tabName + 'Tab').classList.add('active');
                }

                function showResults() {
                    document.getElementById('resultsSection').style.display = 'block';
                }

                function showStatus(message, showLoading = false) {
                    const statusBar = document.getElementById('statusBar');
                    const statusText = document.getElementById('statusText');

                    statusText.innerHTML = showLoading ?
                        \`<div class="loading"></div>\${message}\` : message;
                    statusBar.style.display = 'block';

                    if (!showLoading) {
                        setTimeout(() => {
                            statusBar.style.display = 'none';
                        }, 3000);
                    }
                }

                // Message handler
                window.addEventListener('message', event => {
                    const message = event.data;

                    switch (message.command) {
                        case 'updateStatus':
                            showStatus(message.message, true);
                            break;

                        case 'showAnalysis':
                            showStatus('✅ Análise concluída!', false);
                            displayAnalysis(message.analysis);
                            break;

                        case 'showOptimizedCode':
                            showStatus('✅ Otimização concluída!', false);
                            displayOptimizedCode(message.optimizedCode);
                            break;

                        case 'showExplanation':
                            showStatus('✅ Explicação concluída!', false);
                            document.getElementById('explanationContent').textContent = message.explanation;
                            break;

                        case 'showError':
                            showStatus('❌ Erro na análise', false);
                            const errorDiv = document.createElement('div');
                            errorDiv.className = 'error';
                            errorDiv.textContent = message.error;
                            document.getElementById('analysisContent').appendChild(errorDiv);
                            break;
                    }
                });

                function displayAnalysis(analysis) {
                    const content = document.getElementById('analysisContent');

                    content.innerHTML = \`
                        <div class="complexity-overview">
                            <div class="complexity-card">
                                <div class="complexity-value">\${analysis.timeComplexity}</div>
                                <div class="complexity-label">Complexidade Temporal</div>
                            </div>
                            <div class="complexity-card">
                                <div class="complexity-value">\${analysis.spaceComplexity}</div>
                                <div class="complexity-label">Complexidade Espacial</div>
                            </div>
                            <div class="complexity-card">
                                <div class="complexity-value">\${analysis.complexityScore}/10</div>
                                <div class="complexity-label">Score de Complexidade</div>
                            </div>
                        </div>

                        \${analysis.issues.length > 0 ? \`
                            <h4>🚨 Problemas Detectados</h4>
                            <div class="issues-list">
                                \${analysis.issues.map(issue => \`
                                    <div class="issue-item">
                                        <div class="issue-header">
                                            <span class="issue-type">\${issue.type}</span>
                                            <span class="issue-severity severity-\${issue.severity}">\${issue.severity.toUpperCase()}</span>
                                        </div>
                                        <div>\${issue.description}</div>
                                        <div><strong>Impacto:</strong> \${issue.impact}</div>
                                        \${issue.line ? \`<div><strong>Linha:</strong> \${issue.line}</div>\` : ''}
                                    </div>
                                \`).join('')}
                            </div>
                        \` : '<p>✅ Nenhum problema crítico detectado!</p>'}

                        \${analysis.optimizationOpportunities.length > 0 ? \`
                            <h4>💡 Oportunidades de Otimização</h4>
                            <div class="optimizations-list">
                                \${analysis.optimizationOpportunities.map(opt => \`
                                    <div class="optimization-item">
                                        <div class="optimization-improvement">\${opt.improvement}</div>
                                        <div><strong>Atual:</strong> \${opt.current}</div>
                                        <div><strong>Sugerido:</strong> \${opt.suggested}</div>
                                        <div><strong>Dificuldade:</strong> \${opt.difficulty}</div>
                                    </div>
                                \`).join('')}
                            </div>
                        \` : ''}

                        <div class="explanation-content">
                            <h4>📝 Resumo da Análise</h4>
                            <p>\${analysis.explanation}</p>

                            \${analysis.recommendations.length > 0 ? \`
                                <h4>📋 Recomendações</h4>
                                <ul>
                                    \${analysis.recommendations.map(rec => \`<li>\${rec}</li>\`).join('')}
                                </ul>
                            \` : ''}
                        </div>
                    \`;
                }

                function displayOptimizedCode(optimizedCode) {
                    const content = document.getElementById('optimizationContent');

                    content.innerHTML = \`
                        <div class="optimization-summary">
                            <h4>⚡ Melhoria: \${optimizedCode.complexityImprovement}</h4>
                            <p><strong>Funcionalidade preservada:</strong> \${optimizedCode.preservesFunctionality ? '✅ Sim' : '⚠️ Verificar'}</p>
                        </div>

                        <h4>📝 Código Otimizado</h4>
                        <div class="code-display">\${optimizedCode.optimizedCode}</div>

                        <h4>🔧 Mudanças Principais</h4>
                        <ul>
                            \${optimizedCode.changes.map(change => \`<li>\${change}</li>\`).join('')}
                        </ul>

                        <div class="explanation-content">
                            <h4>📚 Explicação das Otimizações</h4>
                            <p>\${optimizedCode.explanation}</p>

                            \${optimizedCode.additionalNotes ? \`
                                <h4>⚠️ Notas Importantes</h4>
                                <p>\${optimizedCode.additionalNotes}</p>
                            \` : ''}
                        </div>
                    \`;
                }

                // Auto-analyze if code is provided
                if (currentCode && currentCode.trim()) {
                    setTimeout(() => {
                        analyzeComplexity();
                    }, 1000);
                }
            </script>
        </body>
        </html>`;
    }
}

module.exports = CodeComplexityReducerPanel;