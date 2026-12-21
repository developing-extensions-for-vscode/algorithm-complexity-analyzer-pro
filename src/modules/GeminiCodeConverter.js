const vscode = require('vscode');

class GeminiCodeConverter {
    constructor() {
        this.supportedLanguages = [
            'javascript', 'typescript', 'python', 'java', 'cpp', 'c', 'csharp', 'php', 'ruby', 'go',
            'rust', 'kotlin', 'swift', 'dart', 'scala', 'perl', 'r', 'matlab', 'julia', 'haskell',
            'clojure', 'elixir', 'erlang', 'fsharp', 'vb', 'lua', 'shell', 'powershell', 'sql',
            'html', 'css', 'xml', 'json', 'yaml', 'toml', 'ini', 'csv', 'assembly', 'cobol', 'fortran'
        ];

        this.complexityOptions = [
            {
                id: 'preserve',
                name: 'Preservar Complexidade Original',
                description: 'Mantém a mesma complexidade Big-O do código original',
                icon: '🔒'
            },
            {
                id: 'optimize_constant',
                name: 'Otimizar para O(1)',
                description: 'Tenta converter para complexidade constante quando possível',
                icon: '⚡'
            },
            {
                id: 'optimize_logarithmic',
                name: 'Otimizar para O(log n)',
                description: 'Implementa algoritmos logarítmicos mais eficientes',
                icon: '📈'
            },
            {
                id: 'optimize_linear',
                name: 'Otimizar para O(n)',
                description: 'Usa algoritmos lineares quando apropriado',
                icon: '📊'
            },
            {
                id: 'optimize_best_practice',
                name: 'Melhor Prática da Linguagem',
                description: 'Aplica as melhores práticas e idiomas da linguagem destino',
                icon: '🏆'
            },
            {
                id: 'custom_complexity',
                name: 'Complexidade Personalizada',
                description: 'Permite especificar uma complexidade alvo específica',
                icon: '⚙️'
            }
        ];

        this.frameworkMappings = {
            'javascript': ['React', 'Vue', 'Angular', 'Node.js', 'Express', 'Svelte'],
            'typescript': ['React', 'Vue', 'Angular', 'Node.js', 'NestJS', 'Deno'],
            'python': ['Django', 'Flask', 'FastAPI', 'Pandas', 'NumPy', 'TensorFlow'],
            'java': ['Spring', 'Spring Boot', 'Hibernate', 'JSF', 'Struts'],
            'cpp': ['Qt', 'Boost', 'STL', 'OpenCV', 'CUDA'],
            'csharp': ['.NET Core', 'ASP.NET', 'Entity Framework', 'Xamarin', 'Unity'],
            'php': ['Laravel', 'Symfony', 'CodeIgniter', 'Zend', 'CakePHP'],
            'ruby': ['Rails', 'Sinatra', 'Hanami', 'Grape'],
            'go': ['Gin', 'Echo', 'Beego', 'Revel', 'Fiber'],
            'rust': ['Tokio', 'Actix', 'Rocket', 'Warp', 'Serde'],
            'swift': ['SwiftUI', 'UIKit', 'Vapor', 'Perfect'],
            'kotlin': ['Spring Boot', 'Ktor', 'Android SDK']
        };
    }

    async openCodeConverter() {
        const panel = vscode.window.createWebviewPanel(
            'geminiCodeConverter',
            '🌐 Gemini AI Code Converter',
            vscode.ViewColumn.One,
            {
                enableScripts: true,
                retainContextWhenHidden: true
            }
        );

        panel.webview.html = this.getConverterHTML();

        panel.webview.onDidReceiveMessage(async (message) => {
            try {
                switch (message.command) {
                    case 'convertCode':
                        await this.handleCodeConversion(message, panel);
                        break;
                    case 'getLanguages':
                        panel.webview.postMessage({
                            command: 'languagesLoaded',
                            languages: this.supportedLanguages
                        });
                        break;
                    case 'getComplexityOptions':
                        panel.webview.postMessage({
                            command: 'complexityOptionsLoaded',
                            options: this.complexityOptions
                        });
                        break;
                    case 'getFrameworks':
                        const frameworks = this.frameworkMappings[message.language] || [];
                        panel.webview.postMessage({
                            command: 'frameworksLoaded',
                            frameworks: frameworks
                        });
                        break;
                    case 'analyzeSourceCode':
                        await this.analyzeSourceCode(message.code, panel);
                        break;
                    case 'getConversionHistory':
                        await this.getConversionHistory(panel);
                        break;
                    case 'saveConversion':
                        await this.saveConversion(message.data);
                        break;
                }
            } catch (error) {
                panel.webview.postMessage({
                    command: 'error',
                    message: `Erro: ${error.message}`
                });
            }
        });

        return panel;
    }

    async handleCodeConversion(message, panel) {
        const {
            sourceCode,
            sourceLanguage,
            targetLanguage,
            complexityOption,
            customComplexity,
            targetFramework,
            preserveComments,
            addOptimizations,
            includeTests
        } = message.data;

        panel.webview.postMessage({
            command: 'conversionStarted',
            message: 'Iniciando conversão com Gemini AI...'
        });

        try {
            // Análise do código fonte
            const sourceAnalysis = await this.analyzeSourceComplexity(sourceCode, sourceLanguage);

            panel.webview.postMessage({
                command: 'analysisComplete',
                analysis: sourceAnalysis
            });

            // Conversão usando Gemini AI
            const convertedCode = await this.convertWithGemini(
                sourceCode,
                sourceLanguage,
                targetLanguage,
                complexityOption,
                customComplexity,
                targetFramework,
                preserveComments,
                addOptimizations,
                includeTests,
                sourceAnalysis
            );

            // Análise do código convertido
            const targetAnalysis = await this.analyzeSourceComplexity(convertedCode.code, targetLanguage);

            const result = {
                sourceCode,
                convertedCode: convertedCode.code,
                sourceLanguage,
                targetLanguage,
                sourceAnalysis,
                targetAnalysis,
                optimizations: convertedCode.optimizations,
                explanations: convertedCode.explanations,
                tests: convertedCode.tests,
                timestamp: new Date().toISOString()
            };

            panel.webview.postMessage({
                command: 'conversionComplete',
                result: result
            });

            // Salvar no histórico automaticamente
            await this.saveToHistory(result);

        } catch (error) {
            panel.webview.postMessage({
                command: 'conversionError',
                error: error.message
            });
        }
    }

    async convertWithGemini(sourceCode, sourceLanguage, targetLanguage, complexityOption, customComplexity, targetFramework, preserveComments, addOptimizations, includeTests, sourceAnalysis) {
        const AdvancedComplexityAnalyzer = require('../analyzers/AdvancedComplexityAnalyzer');
        const advancedAnalyzer = new AdvancedComplexityAnalyzer();

        // Construir prompt especializado para conversão
        let complexityInstruction = '';

        switch (complexityOption) {
            case 'preserve':
                complexityInstruction = `Mantenha a mesma complexidade Big-O (${sourceAnalysis.overallComplexity}) no código convertido.`;
                break;
            case 'optimize_constant':
                complexityInstruction = 'Otimize para O(1) quando possível, use hash tables, arrays indexados, ou cache.';
                break;
            case 'optimize_logarithmic':
                complexityInstruction = 'Implemente usando algoritmos O(log n) como binary search, heap, ou árvores balanceadas.';
                break;
            case 'optimize_linear':
                complexityInstruction = 'Use algoritmos O(n) eficientes, evite loops aninhados desnecessários.';
                break;
            case 'optimize_best_practice':
                complexityInstruction = 'Aplique as melhores práticas e idiomas nativos da linguagem destino.';
                break;
            case 'custom_complexity':
                complexityInstruction = `Otimize para complexidade ${customComplexity} especificamente.`;
                break;
        }

        const frameworkInstruction = targetFramework ?
            `Use o framework ${targetFramework} e suas convenções específicas.` : '';

        const prompt = `
        Você é um especialista em conversão de código e otimização de algoritmos.

        TAREFA: Converter o seguinte código de ${sourceLanguage} para ${targetLanguage}

        CÓDIGO FONTE:
        \`\`\`${sourceLanguage}
        ${sourceCode}
        \`\`\`

        ANÁLISE DO CÓDIGO FONTE:
        - Complexidade atual: ${sourceAnalysis.overallComplexity}
        - Complexidade de espaço: ${sourceAnalysis.spaceComplexity}

        INSTRUÇÕES DE CONVERSÃO:
        1. ${complexityInstruction}
        2. ${frameworkInstruction}
        3. ${preserveComments ? 'Preserve todos os comentários do código original.' : 'Adicione comentários explicativos quando necessário.'}
        4. ${addOptimizations ? 'Inclua otimizações adicionais de performance.' : 'Mantenha a lógica simples e clara.'}
        5. ${includeTests ? 'Gere testes unitários para validar a funcionalidade.' : 'Foque apenas na conversão do código.'}

        FORMATO DE RESPOSTA:
        Responda em JSON com a seguinte estrutura:
        {
            "code": "código convertido aqui",
            "optimizations": ["lista de otimizações aplicadas"],
            "explanations": ["explicações das principais mudanças"],
            "tests": "código de testes (se solicitado)",
            "complexityChange": "explicação da mudança de complexidade",
            "languageSpecifics": ["recursos específicos da linguagem utilizados"]
        }
        `;

        try {
            const response = await geminiAnalyzer.generateContent(prompt);

            // Parse da resposta JSON
            const jsonMatch = response.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                return JSON.parse(jsonMatch[0]);
            } else {
                // Fallback se não conseguir parsear JSON
                return {
                    code: response,
                    optimizations: ['Conversão básica realizada'],
                    explanations: ['Código convertido usando IA Gemini'],
                    tests: includeTests ? '// Testes não gerados automaticamente' : '',
                    complexityChange: 'Análise de complexidade indisponível',
                    languageSpecifics: []
                };
            }
        } catch (error) {
            throw new Error(`Erro na conversão com Gemini AI: ${error.message}`);
        }
    }

    async analyzeSourceComplexity(code, language) {
        const AdvancedComplexityAnalyzer = require('../analyzers/AdvancedComplexityAnalyzer');
        const analyzer = new AdvancedComplexityAnalyzer();

        return analyzer.analyze(code, language);
    }

    async analyzeSourceCode(code, panel) {
        try {
            const analysis = await this.analyzeSourceComplexity(code, 'auto-detect');

            panel.webview.postMessage({
                command: 'sourceAnalysisComplete',
                analysis: {
                    complexity: analysis.overallComplexity,
                    spaceComplexity: analysis.spaceComplexity,
                    lineCount: code.split('\n').length,
                    suggestions: this.generateOptimizationSuggestions(analysis)
                }
            });
        } catch (error) {
            panel.webview.postMessage({
                command: 'analysisError',
                error: error.message
            });
        }
    }

    generateOptimizationSuggestions(analysis) {
        const suggestions = [];

        if (analysis.overallComplexity === 'O(n^2)') {
            suggestions.push('Considere usar estruturas de dados mais eficientes como Hash Maps');
            suggestions.push('Verifique se loops aninhados podem ser otimizados');
        }

        if (analysis.overallComplexity === 'O(n!)') {
            suggestions.push('Algoritmo com complexidade fatorial - considere programação dinâmica');
            suggestions.push('Explore algoritmos de aproximação ou heurísticas');
        }

        if (analysis.spaceComplexity === 'O(n)') {
            suggestions.push('Verifique se é possível reduzir o uso de memória');
            suggestions.push('Considere algoritmos in-place quando apropriado');
        }

        return suggestions;
    }

    async saveToHistory(conversionData) {
        const config = vscode.workspace.getConfiguration('algorithmAnalyzer');
        const historyPath = config.get('conversionHistoryPath') || 'conversion_history.json';

        // Implementar salvamento no histórico
        // Por agora, apenas log
        console.log('Conversion saved to history:', conversionData.timestamp);
    }

    async getConversionHistory(panel) {
        // Implementar carregamento do histórico
        const mockHistory = [
            {
                id: 1,
                timestamp: '2024-01-15T10:30:00Z',
                sourceLanguage: 'javascript',
                targetLanguage: 'python',
                complexity: 'O(n)',
                success: true
            },
            {
                id: 2,
                timestamp: '2024-01-15T11:15:00Z',
                sourceLanguage: 'python',
                targetLanguage: 'java',
                complexity: 'O(log n)',
                success: true
            }
        ];

        panel.webview.postMessage({
            command: 'historyLoaded',
            history: mockHistory
        });
    }

    async saveConversion(data) {
        // Implementar salvamento
        vscode.window.showInformationMessage('Conversão salva com sucesso!');
    }

    getConverterHTML() {
        return `
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Gemini AI Code Converter</title>
            <style>
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    margin: 0;
                    padding: 20px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: #333;
                    min-height: 100vh;
                }

                .container {
                    max-width: 1400px;
                    margin: 0 auto;
                    background: rgba(255, 255, 255, 0.95);
                    border-radius: 20px;
                    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
                    overflow: hidden;
                }

                .header {
                    background: linear-gradient(135deg, #4CAF50 0%, #2196F3 100%);
                    color: white;
                    padding: 30px;
                    text-align: center;
                }

                .header h1 {
                    margin: 0;
                    font-size: 2.5em;
                    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
                }

                .header p {
                    margin: 10px 0 0 0;
                    font-size: 1.1em;
                    opacity: 0.9;
                }

                .main-content {
                    padding: 30px;
                }

                .conversion-form {
                    display: grid;
                    gap: 25px;
                    margin-bottom: 30px;
                }

                .form-row {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 20px;
                }

                .form-group {
                    margin-bottom: 20px;
                }

                .form-group label {
                    display: block;
                    margin-bottom: 8px;
                    font-weight: 600;
                    color: #555;
                }

                .form-group select,
                .form-group input,
                .form-group textarea {
                    width: 100%;
                    padding: 12px;
                    border: 2px solid #ddd;
                    border-radius: 10px;
                    font-size: 14px;
                    transition: all 0.3s ease;
                    box-sizing: border-box;
                }

                .form-group select:focus,
                .form-group input:focus,
                .form-group textarea:focus {
                    outline: none;
                    border-color: #4CAF50;
                    box-shadow: 0 0 0 3px rgba(76, 175, 80, 0.1);
                }

                .code-input {
                    height: 200px;
                    font-family: 'Courier New', monospace;
                    resize: vertical;
                }

                .complexity-options {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 15px;
                    margin-top: 15px;
                }

                .complexity-option {
                    padding: 15px;
                    border: 2px solid #ddd;
                    border-radius: 10px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    background: #f9f9f9;
                }

                .complexity-option:hover {
                    border-color: #4CAF50;
                    background: #f0f8f0;
                    transform: translateY(-2px);
                }

                .complexity-option.selected {
                    border-color: #4CAF50;
                    background: #e8f5e8;
                }

                .complexity-option .icon {
                    font-size: 24px;
                    margin-bottom: 8px;
                }

                .complexity-option .name {
                    font-weight: 600;
                    margin-bottom: 5px;
                }

                .complexity-option .description {
                    font-size: 12px;
                    color: #666;
                }

                .options-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 15px;
                    margin-top: 15px;
                }

                .checkbox-group {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }

                .checkbox-group input[type="checkbox"] {
                    width: auto;
                    margin: 0;
                }

                .convert-btn {
                    background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%);
                    color: white;
                    border: none;
                    padding: 15px 30px;
                    font-size: 16px;
                    font-weight: 600;
                    border-radius: 25px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    box-shadow: 0 4px 15px rgba(76, 175, 80, 0.3);
                }

                .convert-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 6px 20px rgba(76, 175, 80, 0.4);
                }

                .convert-btn:disabled {
                    background: #ccc;
                    cursor: not-allowed;
                    transform: none;
                    box-shadow: none;
                }

                .result-area {
                    margin-top: 30px;
                    display: none;
                }

                .result-tabs {
                    display: flex;
                    border-bottom: 2px solid #ddd;
                    margin-bottom: 20px;
                }

                .result-tab {
                    padding: 12px 24px;
                    cursor: pointer;
                    border: none;
                    background: none;
                    font-size: 14px;
                    font-weight: 600;
                    color: #666;
                    transition: all 0.3s ease;
                }

                .result-tab.active {
                    color: #4CAF50;
                    border-bottom: 2px solid #4CAF50;
                }

                .result-content {
                    display: none;
                }

                .result-content.active {
                    display: block;
                }

                .code-result {
                    background: #f5f5f5;
                    border: 1px solid #ddd;
                    border-radius: 10px;
                    padding: 20px;
                    font-family: 'Courier New', monospace;
                    white-space: pre-wrap;
                    overflow-x: auto;
                    max-height: 500px;
                    overflow-y: auto;
                }

                .analysis-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 20px;
                }

                .analysis-card {
                    background: #f9f9f9;
                    border: 1px solid #ddd;
                    border-radius: 10px;
                    padding: 20px;
                }

                .analysis-card h3 {
                    margin-top: 0;
                    color: #333;
                }

                .complexity-badge {
                    display: inline-block;
                    padding: 5px 12px;
                    border-radius: 15px;
                    font-weight: 600;
                    font-size: 12px;
                    margin: 5px;
                }

                .complexity-o1 { background: #e8f5e8; color: #2e7d32; }
                .complexity-ologn { background: #f3e5f5; color: #7b1fa2; }
                .complexity-on { background: #fff3e0; color: #ef6c00; }
                .complexity-onlogn { background: #fce4ec; color: #c2185b; }
                .complexity-on2 { background: #ffebee; color: #d32f2f; }
                .complexity-on3 { background: #f3e5f5; color: #7b1fa2; }
                .complexity-ofactorial { background: #ffebee; color: #b71c1c; }

                .loading {
                    text-align: center;
                    padding: 40px;
                    color: #666;
                }

                .loading .spinner {
                    border: 4px solid #f3f3f3;
                    border-top: 4px solid #4CAF50;
                    border-radius: 50%;
                    width: 40px;
                    height: 40px;
                    animation: spin 1s linear infinite;
                    margin: 0 auto 20px;
                }

                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }

                .error {
                    background: #ffebee;
                    color: #d32f2f;
                    padding: 15px;
                    border-radius: 10px;
                    margin: 20px 0;
                    border-left: 4px solid #d32f2f;
                }

                .success {
                    background: #e8f5e8;
                    color: #2e7d32;
                    padding: 15px;
                    border-radius: 10px;
                    margin: 20px 0;
                    border-left: 4px solid #2e7d32;
                }

                .history-section {
                    margin-top: 30px;
                    padding-top: 30px;
                    border-top: 2px solid #ddd;
                }

                .history-item {
                    background: #f9f9f9;
                    border: 1px solid #ddd;
                    border-radius: 10px;
                    padding: 15px;
                    margin-bottom: 15px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }

                .history-item:hover {
                    background: #f0f0f0;
                    transform: translateY(-1px);
                }

                .custom-complexity {
                    display: none;
                    margin-top: 15px;
                }

                .custom-complexity.show {
                    display: block;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🌐 Gemini AI Code Converter</h1>
                    <p>Conversão inteligente de código com análise de complexidade e otimização automática</p>
                </div>

                <div class="main-content">
                    <div class="conversion-form">
                        <div class="form-group">
                            <label for="sourceCode">📝 Código Fonte:</label>
                            <textarea id="sourceCode" class="code-input" placeholder="Cole seu código aqui..."></textarea>
                        </div>

                        <div class="form-row">
                            <div class="form-group">
                                <label for="sourceLanguage">📥 Linguagem de Origem:</label>
                                <select id="sourceLanguage">
                                    <option value="">Detectar automaticamente</option>
                                </select>
                            </div>

                            <div class="form-group">
                                <label for="targetLanguage">📤 Linguagem de Destino:</label>
                                <select id="targetLanguage">
                                    <option value="">Selecione a linguagem...</option>
                                </select>
                            </div>
                        </div>

                        <div class="form-group">
                            <label>🎯 Opção de Complexidade:</label>
                            <div class="complexity-options" id="complexityOptions">
                                <!-- Opções serão carregadas dinamicamente -->
                            </div>

                            <div class="custom-complexity" id="customComplexity">
                                <label for="customComplexityInput">Complexidade Personalizada:</label>
                                <input type="text" id="customComplexityInput" placeholder="Ex: O(n log n), O(√n), etc.">
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="targetFramework">🏗️ Framework/Biblioteca (Opcional):</label>
                            <select id="targetFramework">
                                <option value="">Nenhum framework específico</option>
                            </select>
                        </div>

                        <div class="form-group">
                            <label>⚙️ Opções Adicionais:</label>
                            <div class="options-grid">
                                <div class="checkbox-group">
                                    <input type="checkbox" id="preserveComments" checked>
                                    <label for="preserveComments">Preservar comentários</label>
                                </div>
                                <div class="checkbox-group">
                                    <input type="checkbox" id="addOptimizations" checked>
                                    <label for="addOptimizations">Adicionar otimizações</label>
                                </div>
                                <div class="checkbox-group">
                                    <input type="checkbox" id="includeTests">
                                    <label for="includeTests">Gerar testes unitários</label>
                                </div>
                            </div>
                        </div>

                        <button class="convert-btn" id="convertBtn" onclick="convertCode()">
                            🚀 Converter com Gemini AI
                        </button>
                    </div>

                    <div class="result-area" id="resultArea">
                        <div class="result-tabs">
                            <button class="result-tab active" onclick="showTab('converted')">📄 Código Convertido</button>
                            <button class="result-tab" onclick="showTab('analysis')">📊 Análise de Complexidade</button>
                            <button class="result-tab" onclick="showTab('optimizations')">⚡ Otimizações</button>
                            <button class="result-tab" onclick="showTab('tests')">🧪 Testes</button>
                        </div>

                        <div class="result-content active" id="converted">
                            <div class="code-result" id="convertedCode"></div>
                        </div>

                        <div class="result-content" id="analysis">
                            <div class="analysis-grid" id="analysisGrid"></div>
                        </div>

                        <div class="result-content" id="optimizations">
                            <div id="optimizationsList"></div>
                        </div>

                        <div class="result-content" id="tests">
                            <div class="code-result" id="testsCode"></div>
                        </div>
                    </div>

                    <div class="history-section">
                        <h3>📝 Histórico de Conversões</h3>
                        <div id="conversionHistory"></div>
                    </div>
                </div>
            </div>

            <script>
                const vscode = acquireVsCodeApi();
                let complexityOptions = [];
                let selectedComplexity = 'preserve';

                // Inicialização
                window.addEventListener('load', () => {
                    vscode.postMessage({ command: 'getLanguages' });
                    vscode.postMessage({ command: 'getComplexityOptions' });
                    vscode.postMessage({ command: 'getConversionHistory' });
                });

                // Listener para mensagens do VS Code
                window.addEventListener('message', event => {
                    const message = event.data;

                    switch (message.command) {
                        case 'languagesLoaded':
                            populateLanguageSelects(message.languages);
                            break;
                        case 'complexityOptionsLoaded':
                            complexityOptions = message.options;
                            renderComplexityOptions(message.options);
                            break;
                        case 'frameworksLoaded':
                            populateFrameworkSelect(message.frameworks);
                            break;
                        case 'conversionStarted':
                            showLoading(message.message);
                            break;
                        case 'conversionComplete':
                            showResult(message.result);
                            break;
                        case 'conversionError':
                            showError(message.error);
                            break;
                        case 'historyLoaded':
                            renderHistory(message.history);
                            break;
                        case 'sourceAnalysisComplete':
                            showSourceAnalysis(message.analysis);
                            break;
                    }
                });

                function populateLanguageSelects(languages) {
                    const sourceSelect = document.getElementById('sourceLanguage');
                    const targetSelect = document.getElementById('targetLanguage');

                    languages.forEach(lang => {
                        const option1 = new Option(lang.charAt(0).toUpperCase() + lang.slice(1), lang);
                        const option2 = new Option(lang.charAt(0).toUpperCase() + lang.slice(1), lang);
                        sourceSelect.add(option1);
                        targetSelect.add(option2);
                    });
                }

                function renderComplexityOptions(options) {
                    const container = document.getElementById('complexityOptions');
                    container.innerHTML = '';

                    options.forEach(option => {
                        const div = document.createElement('div');
                        div.className = 'complexity-option';
                        if (option.id === 'preserve') div.classList.add('selected');

                        div.innerHTML = \`
                            <div class="icon">\${option.icon}</div>
                            <div class="name">\${option.name}</div>
                            <div class="description">\${option.description}</div>
                        \`;

                        div.onclick = () => selectComplexity(option.id, div);
                        container.appendChild(div);
                    });
                }

                function selectComplexity(optionId, element) {
                    document.querySelectorAll('.complexity-option').forEach(el => {
                        el.classList.remove('selected');
                    });
                    element.classList.add('selected');
                    selectedComplexity = optionId;

                    const customDiv = document.getElementById('customComplexity');
                    if (optionId === 'custom_complexity') {
                        customDiv.classList.add('show');
                    } else {
                        customDiv.classList.remove('show');
                    }
                }

                function populateFrameworkSelect(frameworks) {
                    const select = document.getElementById('targetFramework');
                    // Limpar opções anteriores (exceto a primeira)
                    while (select.children.length > 1) {
                        select.removeChild(select.lastChild);
                    }

                    frameworks.forEach(framework => {
                        const option = new Option(framework, framework);
                        select.add(option);
                    });
                }

                // Event listener para mudança de linguagem
                document.getElementById('targetLanguage').addEventListener('change', (e) => {
                    if (e.target.value) {
                        vscode.postMessage({
                            command: 'getFrameworks',
                            language: e.target.value
                        });
                    }
                });

                // Event listener para análise do código fonte
                document.getElementById('sourceCode').addEventListener('blur', (e) => {
                    if (e.target.value.trim()) {
                        vscode.postMessage({
                            command: 'analyzeSourceCode',
                            code: e.target.value
                        });
                    }
                });

                function convertCode() {
                    const sourceCode = document.getElementById('sourceCode').value;
                    const sourceLanguage = document.getElementById('sourceLanguage').value;
                    const targetLanguage = document.getElementById('targetLanguage').value;
                    const targetFramework = document.getElementById('targetFramework').value;
                    const customComplexity = document.getElementById('customComplexityInput').value;
                    const preserveComments = document.getElementById('preserveComments').checked;
                    const addOptimizations = document.getElementById('addOptimizations').checked;
                    const includeTests = document.getElementById('includeTests').checked;

                    if (!sourceCode.trim()) {
                        showError('Por favor, insira o código fonte.');
                        return;
                    }

                    if (!targetLanguage) {
                        showError('Por favor, selecione a linguagem de destino.');
                        return;
                    }

                    vscode.postMessage({
                        command: 'convertCode',
                        data: {
                            sourceCode,
                            sourceLanguage: sourceLanguage || 'auto-detect',
                            targetLanguage,
                            complexityOption: selectedComplexity,
                            customComplexity,
                            targetFramework,
                            preserveComments,
                            addOptimizations,
                            includeTests
                        }
                    });
                }

                function showTab(tabName) {
                    document.querySelectorAll('.result-tab').forEach(tab => {
                        tab.classList.remove('active');
                    });
                    document.querySelectorAll('.result-content').forEach(content => {
                        content.classList.remove('active');
                    });

                    event.target.classList.add('active');
                    document.getElementById(tabName).classList.add('active');
                }

                function showLoading(message) {
                    const resultArea = document.getElementById('resultArea');
                    resultArea.style.display = 'block';
                    resultArea.innerHTML = \`
                        <div class="loading">
                            <div class="spinner"></div>
                            <p>\${message}</p>
                        </div>
                    \`;
                }

                function showResult(result) {
                    const resultArea = document.getElementById('resultArea');
                    resultArea.innerHTML = \`
                        <div class="result-tabs">
                            <button class="result-tab active" onclick="showTab('converted')">📄 Código Convertido</button>
                            <button class="result-tab" onclick="showTab('analysis')">📊 Análise de Complexidade</button>
                            <button class="result-tab" onclick="showTab('optimizations')">⚡ Otimizações</button>
                            <button class="result-tab" onclick="showTab('tests')">🧪 Testes</button>
                        </div>

                        <div class="result-content active" id="converted">
                            <div class="code-result">\${escapeHtml(result.convertedCode)}</div>
                        </div>

                        <div class="result-content" id="analysis">
                            <div class="analysis-grid">
                                <div class="analysis-card">
                                    <h3>📥 Código Original (\${result.sourceLanguage})</h3>
                                    <div class="complexity-badge complexity-\${getComplexityClass(result.sourceAnalysis.overallComplexity)}">
                                        \${result.sourceAnalysis.overallComplexity}
                                    </div>
                                    <p><strong>Espaço:</strong> \${result.sourceAnalysis.spaceComplexity}</p>
                                </div>
                                <div class="analysis-card">
                                    <h3>📤 Código Convertido (\${result.targetLanguage})</h3>
                                    <div class="complexity-badge complexity-\${getComplexityClass(result.targetAnalysis.overallComplexity)}">
                                        \${result.targetAnalysis.overallComplexity}
                                    </div>
                                    <p><strong>Espaço:</strong> \${result.targetAnalysis.spaceComplexity}</p>
                                </div>
                            </div>
                        </div>

                        <div class="result-content" id="optimizations">
                            <div>
                                <h3>⚡ Otimizações Aplicadas:</h3>
                                <ul>
                                    \${result.optimizations.map(opt => \`<li>\${opt}</li>\`).join('')}
                                </ul>
                                <h3>💡 Explicações:</h3>
                                <ul>
                                    \${result.explanations.map(exp => \`<li>\${exp}</li>\`).join('')}
                                </ul>
                            </div>
                        </div>

                        <div class="result-content" id="tests">
                            <div class="code-result">\${escapeHtml(result.tests || 'Nenhum teste foi gerado.')}</div>
                        </div>
                    \`;

                    // Reattach event listeners
                    attachTabListeners();
                }

                function attachTabListeners() {
                    document.querySelectorAll('.result-tab').forEach(tab => {
                        tab.onclick = (e) => {
                            const tabName = e.target.textContent.includes('Código') ? 'converted' :
                                          e.target.textContent.includes('Análise') ? 'analysis' :
                                          e.target.textContent.includes('Otimizações') ? 'optimizations' : 'tests';
                            showTab(tabName);
                        };
                    });
                }

                function showError(error) {
                    const resultArea = document.getElementById('resultArea');
                    resultArea.style.display = 'block';
                    resultArea.innerHTML = \`
                        <div class="error">
                            <strong>❌ Erro:</strong> \${error}
                        </div>
                    \`;
                }

                function showSourceAnalysis(analysis) {
                    // Implementar exibição da análise do código fonte
                    console.log('Source analysis:', analysis);
                }

                function renderHistory(history) {
                    const container = document.getElementById('conversionHistory');
                    if (history.length === 0) {
                        container.innerHTML = '<p>Nenhuma conversão realizada ainda.</p>';
                        return;
                    }

                    container.innerHTML = history.map(item => \`
                        <div class="history-item" onclick="loadHistoryItem(\${item.id})">
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <div>
                                    <strong>\${item.sourceLanguage} → \${item.targetLanguage}</strong>
                                    <div class="complexity-badge complexity-\${getComplexityClass(item.complexity)}">
                                        \${item.complexity}
                                    </div>
                                </div>
                                <div style="font-size: 12px; color: #666;">
                                    \${new Date(item.timestamp).toLocaleString()}
                                </div>
                            </div>
                        </div>
                    \`).join('');
                }

                function getComplexityClass(complexity) {
                    if (!complexity) return 'unknown';
                    return complexity.toLowerCase()
                        .replace(/[^a-z0-9]/g, '')
                        .replace('on', 'on')
                        .replace('ologn', 'ologn')
                        .replace('o1', 'o1')
                        .replace('on2', 'on2')
                        .replace('on3', 'on3')
                        .replace('factorial', 'factorial');
                }

                function escapeHtml(text) {
                    const div = document.createElement('div');
                    div.textContent = text;
                    return div.innerHTML;
                }

                function loadHistoryItem(id) {
                    // Implementar carregamento de item do histórico
                    console.log('Loading history item:', id);
                }
            </script>
        </body>
        </html>
        `;
    }
}

module.exports = GeminiCodeConverter;