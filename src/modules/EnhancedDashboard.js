const vscode = require('vscode');

class EnhancedDashboard {
    static createOrShow(extensionUri) {
        if (EnhancedDashboard.currentPanel) {
            EnhancedDashboard.currentPanel.panel.reveal();
            return;
        }

        const panel = vscode.window.createWebviewPanel(
            'enhancedDashboard',
            '🎯 Algorithm Complexity Analyzer - Dashboard Completo',
            vscode.ViewColumn.One,
            {
                enableScripts: true,
                retainContextWhenHidden: true,
                localResourceRoots: [extensionUri]
            }
        );

        EnhancedDashboard.currentPanel = new EnhancedDashboard(panel, extensionUri);
    }

    constructor(panel, extensionUri) {
        this.panel = panel;
        this.extensionUri = extensionUri;

        this.update();

        this.panel.onDidDispose(() => {
            EnhancedDashboard.currentPanel = undefined;
        });

        // Handle messages from the webview
        this.panel.webview.onDidReceiveMessage(
            message => {
                switch (message.command) {
                    case 'executeCommand':
                        vscode.commands.executeCommand(message.commandId);
                        break;
                    case 'openFile':
                        this.openSampleFile(message.fileName);
                        break;
                    case 'startTour':
                        this.startGuidedTour();
                        break;
                    case 'showFeature':
                        this.showFeatureDetails(message.feature);
                        break;
                }
            }
        );
    }

    update() {
        this.panel.webview.html = this.getDashboardHTML();
    }

    getDashboardHTML() {
        return `
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Algorithm Complexity Analyzer - Dashboard</title>
            <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }

                body {
                    font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif;
                    background: #0d1117;
                    color: #f0f6fc;
                    line-height: 1.6;
                    overflow-x: hidden;
                }

                /* Header */
                .hero-header {
                    background: linear-gradient(135deg, #1f6feb 0%, #7c3aed 50%, #f59e0b 100%);
                    padding: 40px 20px;
                    text-align: center;
                    position: relative;
                    overflow: hidden;
                }

                .hero-header::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="50" cy="50" r="1" fill="rgba(255,255,255,0.1)"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
                    opacity: 0.3;
                }

                .hero-content {
                    position: relative;
                    z-index: 1;
                }

                .hero-title {
                    font-size: 3rem;
                    font-weight: 800;
                    margin-bottom: 10px;
                    text-shadow: 0 2px 4px rgba(0,0,0,0.3);
                }

                .hero-subtitle {
                    font-size: 1.2rem;
                    opacity: 0.9;
                    margin-bottom: 30px;
                }

                .version-badge {
                    display: inline-block;
                    background: rgba(255, 255, 255, 0.2);
                    padding: 5px 15px;
                    border-radius: 20px;
                    font-size: 0.9rem;
                    backdrop-filter: blur(10px);
                }

                /* Navigation */
                .nav-tabs {
                    display: flex;
                    justify-content: center;
                    background: #161b22;
                    padding: 0 20px;
                    margin-bottom: 30px;
                    border-bottom: 1px solid #30363d;
                }

                .nav-tab {
                    padding: 15px 25px;
                    cursor: pointer;
                    border-bottom: 3px solid transparent;
                    transition: all 0.3s ease;
                    font-weight: 500;
                }

                .nav-tab:hover {
                    background: #21262d;
                    color: #1f6feb;
                }

                .nav-tab.active {
                    border-bottom-color: #1f6feb;
                    color: #1f6feb;
                }

                /* Content Sections */
                .content {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 0 20px;
                }

                .tab-content {
                    display: none;
                }

                .tab-content.active {
                    display: block;
                    animation: fadeIn 0.5s ease-in;
                }

                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                /* Cards Grid */
                .features-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
                    gap: 25px;
                    margin-bottom: 40px;
                }

                .feature-card {
                    background: #21262d;
                    border: 1px solid #30363d;
                    border-radius: 12px;
                    padding: 25px;
                    transition: all 0.3s ease;
                    position: relative;
                    overflow: hidden;
                }

                .feature-card::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    height: 4px;
                    background: linear-gradient(90deg, #1f6feb, #7c3aed, #f59e0b);
                    opacity: 0;
                    transition: opacity 0.3s ease;
                }

                .feature-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 10px 30px rgba(31, 111, 235, 0.2);
                    border-color: #1f6feb;
                }

                .feature-card:hover::before {
                    opacity: 1;
                }

                .feature-icon {
                    font-size: 2.5rem;
                    margin-bottom: 15px;
                    display: block;
                }

                .feature-title {
                    font-size: 1.3rem;
                    font-weight: 600;
                    margin-bottom: 10px;
                    color: #f0f6fc;
                }

                .feature-description {
                    color: #8b949e;
                    margin-bottom: 20px;
                    line-height: 1.5;
                }

                .feature-actions {
                    display: flex;
                    gap: 10px;
                    flex-wrap: wrap;
                }

                /* Buttons */
                .btn {
                    padding: 8px 16px;
                    border: none;
                    border-radius: 6px;
                    cursor: pointer;
                    font-size: 0.9rem;
                    font-weight: 500;
                    transition: all 0.2s ease;
                    text-decoration: none;
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                }

                .btn-primary {
                    background: #1f6feb;
                    color: white;
                }

                .btn-primary:hover {
                    background: #1a5ada;
                    transform: translateY(-1px);
                }

                .btn-secondary {
                    background: transparent;
                    color: #f0f6fc;
                    border: 1px solid #30363d;
                }

                .btn-secondary:hover {
                    background: #30363d;
                    border-color: #1f6feb;
                }

                /* Quick Start Section */
                .quick-start {
                    background: linear-gradient(135deg, #0d1117 0%, #161b22 100%);
                    padding: 40px;
                    border-radius: 12px;
                    margin-bottom: 40px;
                    border: 1px solid #30363d;
                }

                .quick-start-title {
                    font-size: 2rem;
                    margin-bottom: 20px;
                    text-align: center;
                    background: linear-gradient(135deg, #1f6feb, #7c3aed);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .steps-container {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 20px;
                    margin-top: 30px;
                }

                .step-card {
                    background: #21262d;
                    padding: 20px;
                    border-radius: 8px;
                    text-align: center;
                    border: 1px solid #30363d;
                    position: relative;
                }

                .step-number {
                    display: inline-block;
                    width: 40px;
                    height: 40px;
                    background: #1f6feb;
                    border-radius: 50%;
                    line-height: 40px;
                    font-weight: bold;
                    margin-bottom: 15px;
                }

                /* Statistics */
                .stats-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 20px;
                    margin: 40px 0;
                }

                .stat-card {
                    background: #21262d;
                    padding: 25px;
                    border-radius: 12px;
                    text-align: center;
                    border: 1px solid #30363d;
                }

                .stat-number {
                    font-size: 2.5rem;
                    font-weight: bold;
                    color: #1f6feb;
                    display: block;
                }

                .stat-label {
                    color: #8b949e;
                    margin-top: 5px;
                    font-size: 0.9rem;
                }

                /* Interactive Demo */
                .demo-container {
                    background: #161b22;
                    padding: 30px;
                    border-radius: 12px;
                    border: 1px solid #30363d;
                    margin: 30px 0;
                }

                .demo-title {
                    font-size: 1.5rem;
                    margin-bottom: 20px;
                    text-align: center;
                }

                .code-example {
                    background: #0d1117;
                    padding: 20px;
                    border-radius: 8px;
                    border: 1px solid #30363d;
                    font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
                    margin: 20px 0;
                    position: relative;
                    overflow-x: auto;
                }

                .complexity-indicator {
                    position: absolute;
                    top: 10px;
                    right: 10px;
                    padding: 4px 12px;
                    border-radius: 20px;
                    font-size: 0.8rem;
                    font-weight: bold;
                }

                .complexity-good { background: #238636; }
                .complexity-medium { background: #fb8500; }
                .complexity-bad { background: #da3633; }

                /* Responsive */
                @media (max-width: 768px) {
                    .hero-title {
                        font-size: 2rem;
                    }

                    .features-grid {
                        grid-template-columns: 1fr;
                    }

                    .nav-tabs {
                        flex-wrap: wrap;
                    }

                    .nav-tab {
                        flex: 1;
                        text-align: center;
                    }
                }

                /* Animations */
                .pulse {
                    animation: pulse 2s infinite;
                }

                @keyframes pulse {
                    0% { transform: scale(1); }
                    50% { transform: scale(1.05); }
                    100% { transform: scale(1); }
                }

                .bounce-in {
                    animation: bounceIn 1s ease;
                }

                @keyframes bounceIn {
                    0% {
                        opacity: 0;
                        transform: scale(0.3) translateY(100px);
                    }
                    50% {
                        opacity: 1;
                        transform: scale(1.05);
                    }
                    70% {
                        transform: scale(0.9);
                    }
                    100% {
                        opacity: 1;
                        transform: scale(1);
                    }
                }
            </style>
        </head>
        <body>
            <!-- Hero Header -->
            <header class="hero-header">
                <div class="hero-content">
                    <h1 class="hero-title">🎯 Algorithm Complexity Analyzer</h1>
                    <p class="hero-subtitle">Ferramenta Profissional para Análise de Algoritmos com IA</p>
                    <span class="version-badge">v1.4.9 - Edição Completa</span>
                </div>
            </header>

            <!-- Navigation -->
            <nav class="nav-tabs">
                <div class="nav-tab active" onclick="showTab('overview')">📊 Visão Geral</div>
                <div class="nav-tab" onclick="showTab('complexity')">🎯 Complexity Analysis</div>
                <div class="nav-tab" onclick="showTab('performance')">🚀 Performance Analysis</div>
                <div class="nav-tab" onclick="showTab('memory')">🧠 Memory Analysis</div>
                <div class="nav-tab" onclick="showTab('testcases')">🧪 Test Cases</div>
                <div class="nav-tab" onclick="showTab('documentation')">📚 Documentation</div>
                <div class="nav-tab" onclick="showTab('support')">🐛 Report Issue</div>
                <div class="nav-tab" onclick="showTab('settings')">⚙️ Configurações</div>
            </nav>

            <div class="content">
                <!-- Overview Tab -->
                <div id="overview" class="tab-content active">
                    <div class="quick-start">
                        <h2 class="quick-start-title">🎯 Início Rápido</h2>
                        <p style="text-align: center; margin-bottom: 30px; color: #8b949e; font-size: 1.1rem;">
                            Comece a analisar a complexidade dos seus algoritmos em 3 passos simples:
                        </p>

                        <div class="steps-container">
                            <div class="step-card bounce-in">
                                <div class="step-number">1</div>
                                <h3>📁 Abra um Arquivo</h3>
                                <p>Abra qualquer arquivo de código (.js, .py, .java, .cpp)</p>
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.openFileAndAnalyze')">
                                    📂 Abrir e Analisar
                                </button>
                            </div>

                            <div class="step-card bounce-in" style="animation-delay: 0.2s;">
                                <div class="step-number">2</div>
                                <h3>🔍 Analyze Código</h3>
                                <p>Use Ctrl+Shift+A ou clique no botão de análise</p>
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.smartAnalyzeAny')">
                                    📊 Analisar Agora
                                </button>
                            </div>

                            <div class="step-card bounce-in" style="animation-delay: 0.4s;">
                                <div class="step-number">3</div>
                                <h3>🤖 Otimize com IA</h3>
                                <p>Use a IA Gemini para melhorar seu código automaticamente</p>
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.smartAIRefactoring')">
                                    ⚡ Refatorar
                                </button>
                            </div>

                            <div class="step-card bounce-in" style="animation-delay: 0.6s;">
                                <div class="step-number">4</div>
                                <h3>📋 Relatório Avançado</h3>
                                <p>Gere relatórios detalhados de complexidade com análise de IA</p>
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.smartAdvancedReport')">
                                    📊 Gerar Relatório
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Statistics -->
                    <div class="stats-grid">
                        <div class="stat-card">
                            <span class="stat-number">55+</span>
                            <div class="stat-label">Comandos Disponíveis</div>
                        </div>
                        <div class="stat-card">
                            <span class="stat-number">13</span>
                            <div class="stat-label">Ferramentas de Qualidade</div>
                        </div>
                        <div class="stat-card">
                            <span class="stat-number">6</span>
                            <div class="stat-label">Linguagens Suportadas</div>
                        </div>
                        <div class="stat-card">
                            <span class="stat-number">∞</span>
                            <div class="stat-label">Análises com IA</div>
                        </div>
                    </div>
                </div>

                <!-- Features Tab -->
                <div id="features" class="tab-content">
                    <h2 style="text-align: center; margin-bottom: 40px; font-size: 2rem;">🚀 Funcionalidades Completas</h2>

                    <div class="features-grid">
                        <div class="feature-card">
                            <span class="feature-icon">📊</span>
                            <h3 class="feature-title">Análise de Complexidade</h3>
                            <p class="feature-description">
                                Análise completa de complexidade temporal e espacial com suporte a Big-O notation.
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.analyzeFile')">
                                    Analisar Código
                                </button>
                                <button class="btn btn-secondary" onclick="showFeature('analysis')">
                                    Saiba Mais
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">🤖</span>
                            <h3 class="feature-title">IA Google Gemini</h3>
                            <p class="feature-description">
                                Integração com Google Gemini AI para análise avançada e refatoração inteligente.
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.aiCodeRefactoring')">
                                    Refatorar com IA
                                </button>
                                <button class="btn btn-secondary" onclick="executeCommand('algorithmAnalyzer.testGeminiConnection')">
                                    Testar IA
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">🐛</span>
                            <h3 class="feature-title">Debug de Complexidade</h3>
                            <p class="feature-description">
                                Modo debug linha por linha com botões interativos para análise detalhada.
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.toggleDebugMode')">
                                    Ativar Debug
                                </button>
                                <button class="btn btn-secondary" onclick="showFeature('debug')">
                                    Ver Demo
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">✨</span>
                            <h3 class="feature-title">Code Quality</h3>
                            <p class="feature-description">
                                12 ferramentas de qualidade incluindo detector de anti-padrões e otimizador automático.
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.codeQualityScanner')">
                                    Escanear Qualidade
                                </button>
                                <button class="btn btn-secondary" onclick="showFeature('quality')">
                                    Ver Ferramentas
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">🎓</span>
                            <h3 class="feature-title">Modo Aprendizado</h3>
                            <p class="feature-description">
                                Lições interativas e exercícios gerados por IA para aprender complexidade de algoritmos.
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.complexityLearningMode')">
                                    Iniciar Lições
                                </button>
                                <button class="btn btn-secondary" onclick="executeCommand('algorithmAnalyzer.showBigOGuide')">
                                    Guia Big-O
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">📚</span>
                            <h3 class="feature-title">Biblioteca de Algoritmos</h3>
                            <p class="feature-description">
                                Biblioteca completa com 50+ algoritmos implementados em múltiplas linguagens.
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.algorithmLibrary')">
                                    Abrir Biblioteca
                                </button>
                                <button class="btn btn-secondary" onclick="executeCommand('algorithmAnalyzer.showCodeExamples')">
                                    Ver Exemplos
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">🎬</span>
                            <h3 class="feature-title">Visualização</h3>
                            <p class="feature-description">
                                Visualizações interativas de execução e heatmaps de complexidade em tempo real.
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.visualizeExecution')">
                                    Visualizar
                                </button>
                                <button class="btn btn-secondary" onclick="executeCommand('algorithmAnalyzer.complexityHeatmap')">
                                    Heatmap
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">🚀</span>
                            <h3 class="feature-title">Performance Testing</h3>
                            <p class="feature-description">
                                Testes de performance automáticos com benchmarks e comparação de algoritmos.
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.runPerformanceTest')">
                                    Executar Teste
                                </button>
                                <button class="btn btn-secondary" onclick="executeCommand('algorithmAnalyzer.compareAlgorithms')">
                                    Comparar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Guide Tab -->
                <div id="guide" class="tab-content">
                    <div class="demo-container">
                        <h2 class="demo-title">📚 Guia Completo de Uso</h2>

                        <h3 style="margin-top: 30px; margin-bottom: 15px;">🎯 1. Análise Básica</h3>
                        <div class="code-example">
                            <div class="complexity-indicator complexity-bad">O(n²)</div>
<pre style="color: #e6edf3; margin: 0;">function bubbleSort(arr) {
    for (let i = 0; i < arr.length; i++) {        // O(n)
        for (let j = 0; j < arr.length - 1; j++) { // O(n)
            if (arr[j] > arr[j + 1]) {             // O(1)
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]; // O(1)
            }
        }
    }
    return arr; // O(1)
}</pre>
                        </div>
                        <p style="color: #8b949e; font-style: italic;">
                            ↑ Exemplo de código que será analisado automaticamente.
                            Os comentários de complexidade aparecem automaticamente no modo inline.
                        </p>

                        <h3 style="margin-top: 30px; margin-bottom: 15px;">🤖 2. Refatoração com IA</h3>
                        <div class="code-example">
                            <div class="complexity-indicator complexity-good">O(n log n)</div>
<pre style="color: #e6edf3; margin: 0;">function efficientSort(arr) {
    return arr.sort((a, b) => a - b); // O(n log n) - Muito melhor!
}</pre>
                        </div>
                        <p style="color: #8b949e; font-style: italic;">
                            ↑ Código otimizado automaticamente pela IA Gemini.
                        </p>

                        <h3 style="margin-top: 30px; margin-bottom: 15px;">🐛 3. Modo Debug</h3>
                        <p>No modo debug, cada linha do código terá botões interativos:</p>
                        <ul style="margin: 15px 0; padding-left: 30px; color: #8b949e;">
                            <li><strong>🔍 Debug</strong> - Analisa a complexidade da linha específica</li>
                            <li><strong>🤖 Optimize</strong> - Otimiza a linha com IA</li>
                            <li><strong>Decorações visuais</strong> - Cores indicam o nível de complexidade</li>
                        </ul>

                        <div style="text-align: center; margin-top: 40px;">
                            <button class="btn btn-primary pulse" onclick="startTour()">
                                🎯 Iniciar Tour Guiado
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Examples Tab -->
                <div id="examples" class="tab-content">
                    <h2 style="text-align: center; margin-bottom: 40px;">💡 Exemplos Práticos</h2>

                    <div class="features-grid">
                        <div class="feature-card">
                            <span class="feature-icon">🟢</span>
                            <h3 class="feature-title">Fibonacci - Otimizado</h3>
                            <div class="code-example">
                                <div class="complexity-indicator complexity-good">O(n)</div>
<pre style="color: #e6edf3; margin: 0; font-size: 0.9rem;">function fibonacciOptimized(n, memo = {}) {
    if (n in memo) return memo[n];
    if (n <= 1) return n;
    memo[n] = fibonacciOptimized(n-1, memo) +
              fibonacciOptimized(n-2, memo);
    return memo[n];
}</pre>
                            </div>
                            <button class="btn btn-primary" onclick="openFile('fibonacci.js')">
                                Abrir Exemplo
                            </button>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">🟡</span>
                            <h3 class="feature-title">Binary Search</h3>
                            <div class="code-example">
                                <div class="complexity-indicator complexity-medium">O(log n)</div>
<pre style="color: #e6edf3; margin: 0; font-size: 0.9rem;">function binarySearch(arr, target) {
    let left = 0, right = arr.length - 1;
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}</pre>
                            </div>
                            <button class="btn btn-primary" onclick="openFile('binary-search.js')">
                                Abrir Exemplo
                            </button>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">🔴</span>
                            <h3 class="feature-title">Problema N-Queens</h3>
                            <div class="code-example">
                                <div class="complexity-indicator complexity-bad">O(n!)</div>
<pre style="color: #e6edf3; margin: 0; font-size: 0.9rem;">function solveNQueens(n) {
    const result = [];
    const board = Array(n).fill().map(() =>
        Array(n).fill('.'));

    function backtrack(row) {
        if (row === n) {
            result.push(board.map(r => r.join('')));
            return;
        }
        // ... mais código
    }
}</pre>
                            </div>
                            <button class="btn btn-primary" onclick="openFile('n-queens.js')">
                                Abrir Exemplo
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Settings Tab -->
                <div id="settings" class="tab-content">
                    <h2 style="text-align: center; margin-bottom: 40px;">⚙️ Configurações</h2>

                    <div class="features-grid">
                        <div class="feature-card">
                            <span class="feature-icon">⚡</span>
                            <h3 class="feature-title">Análise em Tempo Real</h3>
                            <p class="feature-description">
                                Analisa automaticamente enquanto você digita
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.toggleRealTimeAnalysis')">
                                    Toggle Real-time
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">📝</span>
                            <h3 class="feature-title">Complexidade Inline</h3>
                            <p class="feature-description">
                                Mostra a complexidade diretamente no código
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.toggleInlineComplexity')">
                                    Toggle Inline
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">🤖</span>
                            <h3 class="feature-title">Google Gemini AI</h3>
                            <p class="feature-description">
                                Configure sua chave de API para funcionalidades avançadas
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.configureApiKey')">
                                    Configurar API
                                </button>
                                <button class="btn btn-secondary" onclick="executeCommand('algorithmAnalyzer.toggleGeminiAI')">
                                    Toggle IA
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">🔧</span>
                            <h3 class="feature-title">Configurações Avançadas</h3>
                            <p class="feature-description">
                                Acesse todas as configurações da extensão
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.openAdvancedSettings')">
                                    Abrir Configurações
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Complexity Analysis Tab -->
                <div id="complexity" class="tab-content">
                    <h2 style="text-align: center; margin-bottom: 40px;">🎯 Complexity Analysis</h2>

                    <div class="features-grid">
                        <div class="feature-card">
                            <span class="feature-icon">📊</span>
                            <h3 class="feature-title">Análise Atual</h3>
                            <p class="feature-description">
                                Analise a complexidade do arquivo atualmente aberto no editor
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.analyzeFile')">
                                    🔍 Analisar Arquivo
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">📁</span>
                            <h3 class="feature-title">Análise de Projeto</h3>
                            <p class="feature-description">
                                Analise a complexidade de todos os arquivos do projeto atual
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.analyzeProject')">
                                    📂 Analisar Projeto
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">🏢</span>
                            <h3 class="feature-title">Análise de Workspace</h3>
                            <p class="feature-description">
                                Analise a complexidade de todo o workspace incluindo subprojetos
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.analyzeWorkspace')">
                                    🏢 Analisar Workspace
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">⚡</span>
                            <h3 class="feature-title">Análise Rápida</h3>
                            <p class="feature-description">
                                Análise rápida do código selecionado ou função atual
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.quickAnalysis')">
                                    ⚡ Análise Rápida
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">🔍</span>
                            <h3 class="feature-title">Análise Profunda</h3>
                            <p class="feature-description">
                                Análise detalhada com insights avançados e sugestões de otimização
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.deepAnalysis')">
                                    🔍 Análise Profunda
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">📊</span>
                            <h3 class="feature-title">Análise em Lote</h3>
                            <p class="feature-description">
                                Analise múltiplos arquivos ou diretórios simultaneamente
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.batchAnalysis')">
                                    📊 Análise em Lote
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Performance Analysis Tab -->
                <div id="performance" class="tab-content">
                    <h2 style="text-align: center; margin-bottom: 40px;">🚀 Performance Analysis</h2>

                    <div class="features-grid">
                        <div class="feature-card">
                            <span class="feature-icon">🏁</span>
                            <h3 class="feature-title">Teste de Performance</h3>
                            <p class="feature-description">
                                Execute benchmarks completos de performance do seu código
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.runPerformanceTest')">
                                    🚀 Executar Teste
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">⚖️</span>
                            <h3 class="feature-title">Comparar Algoritmos</h3>
                            <p class="feature-description">
                                Compare a performance de diferentes implementações de algoritmos
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.compareAlgorithms')">
                                    ⚖️ Comparar
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">📊</span>
                            <h3 class="feature-title">Profile de Performance</h3>
                            <p class="feature-description">
                                Profile detalhado de performance em tempo real
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.performanceProfiler')">
                                    📊 Profiler
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">🏁</span>
                            <h3 class="feature-title">Benchmark Suite</h3>
                            <p class="feature-description">
                                Suite completa de benchmarks com múltiplos casos de teste
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.codeBenchmarkSuite')">
                                    🏁 Benchmark
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">⚡</span>
                            <h3 class="feature-title">Análise Paralela</h3>
                            <p class="feature-description">
                                Analise oportunidades de processamento paralelo nos algoritmos
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.parallelProcessing')">
                                    ⚡ Paralelo
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">🔥</span>
                            <h3 class="feature-title">Heatmap de Performance</h3>
                            <p class="feature-description">
                                Visualização de hotspots de performance no código
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.complexityHeatmap')">
                                    🔥 Heatmap
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Memory Analysis Tab -->
                <div id="memory" class="tab-content">
                    <h2 style="text-align: center; margin-bottom: 40px;">🧠 Memory Analysis</h2>

                    <div class="features-grid">
                        <div class="feature-card">
                            <span class="feature-icon">🧠</span>
                            <h3 class="feature-title">Análise de Memória</h3>
                            <p class="feature-description">
                                Analise padrões de uso de memória e complexidade espacial
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.memoryAnalysis')">
                                    🧠 Analisar Memória
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">💾</span>
                            <h3 class="feature-title">Complexidade Espacial</h3>
                            <p class="feature-description">
                                Análise profunda de complexidade espacial e alocação de memória
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.spaceComplexityAnalyzer')">
                                    💾 Complexidade Espacial
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">🔍</span>
                            <h3 class="feature-title">Detector de Vazamentos</h3>
                            <p class="feature-description">
                                Detecte potenciais vazamentos de memória e problemas de alocação
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.memoryLeakDetector')">
                                    🔍 Detectar Vazamentos
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">🏗️</span>
                            <h3 class="feature-title">Conselheiro de Estruturas</h3>
                            <p class="feature-description">
                                Sugestões de estruturas de dados ideais para otimizar memória
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.dataStructureAdvisor')">
                                    🏗️ Estruturas Ideais
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">📈</span>
                            <h3 class="feature-title">Otimizador de Memória</h3>
                            <p class="feature-description">
                                Otimizações automáticas para reduzir uso de memória
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.performanceEnhancer')">
                                    📈 Otimizar
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">📊</span>
                            <h3 class="feature-title">Monitoramento</h3>
                            <p class="feature-description">
                                Monitoramento em tempo real do uso de memória
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.togglePerformanceMonitoring')">
                                    📊 Monitorar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Test Cases Tab -->
                <div id="testcases" class="tab-content">
                    <h2 style="text-align: center; margin-bottom: 40px;">🧪 Test Cases</h2>

                    <div class="features-grid">
                        <div class="feature-card">
                            <span class="feature-icon">🔄</span>
                            <h3 class="feature-title">Auto Executar Testes</h3>
                            <p class="feature-description">
                                Configure execução automática de testes ao salvar arquivos
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.toggleAutoTests')">
                                    🔄 Toggle Auto Tests
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">🧪</span>
                            <h3 class="feature-title">Gerador de Testes</h3>
                            <p class="feature-description">
                                Gere casos de teste automaticamente usando IA Gemini
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.generateTestCases')">
                                    🧪 Gerar Testes
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">⚡</span>
                            <h3 class="feature-title">Teste de Performance</h3>
                            <p class="feature-description">
                                Execute testes de performance automatizados
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.runPerformanceTest')">
                                    ⚡ Teste Performance
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">🎯</span>
                            <h3 class="feature-title">Teste de Complexidade</h3>
                            <p class="feature-description">
                                Valide a complexidade teórica vs. performance real
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.complexityTest')">
                                    🎯 Teste Complexidade
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">🔍</span>
                            <h3 class="feature-title">Análise de Testes</h3>
                            <p class="feature-description">
                                Analise a qualidade e cobertura dos seus testes
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.analyzeTests')">
                                    🔍 Analisar Testes
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">📊</span>
                            <h3 class="feature-title">Relatório de Testes</h3>
                            <p class="feature-description">
                                Gere relatórios detalhados dos resultados dos testes
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.testReport')">
                                    📊 Relatório
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Documentation Tab -->
                <div id="documentation" class="tab-content">
                    <h2 style="text-align: center; margin-bottom: 40px;">📚 Documentation</h2>

                    <div class="features-grid">
                        <div class="feature-card">
                            <span class="feature-icon">📘</span>
                            <h3 class="feature-title">Guia Big-O</h3>
                            <p class="feature-description">
                                Guia completo sobre notação Big-O e análise de complexidade
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.showBigOGuide')">
                                    📘 Abrir Guia
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">🎓</span>
                            <h3 class="feature-title">Modo Aprendizado</h3>
                            <p class="feature-description">
                                Lições interativas sobre algoritmos e complexidade
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.learningAssistant')">
                                    🎓 Aprender
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">📚</span>
                            <h3 class="feature-title">Biblioteca de Algoritmos</h3>
                            <p class="feature-description">
                                Acesse nossa biblioteca com 50+ algoritmos implementados
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.algorithmLibrary')">
                                    📚 Biblioteca
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">💡</span>
                            <h3 class="feature-title">Exemplos de Código</h3>
                            <p class="feature-description">
                                Exemplos práticos de algoritmos com análise de complexidade
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.showCodeExamples')">
                                    💡 Ver Exemplos
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">📖</span>
                            <h3 class="feature-title">Como Usar</h3>
                            <p class="feature-description">
                                Documentação completa sobre como usar a extensão
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.showUsageGuide')">
                                    📖 Como Usar
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">🎯</span>
                            <h3 class="feature-title">Tour Guiado</h3>
                            <p class="feature-description">
                                Tour interativo para conhecer todas as funcionalidades
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="startTour()">
                                    🎯 Iniciar Tour
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Support/Report Issue Tab -->
                <div id="support" class="tab-content">
                    <h2 style="text-align: center; margin-bottom: 40px;">🐛 Report Issue & Support</h2>

                    <div class="features-grid">
                        <div class="feature-card">
                            <span class="feature-icon">🐛</span>
                            <h3 class="feature-title">Reportar Bug</h3>
                            <p class="feature-description">
                                Encontrou um problema? Reporte bugs e erros para melhorarmos a extensão
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.reportBug')">
                                    🐛 Reportar Bug
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">💡</span>
                            <h3 class="feature-title">Sugerir Funcionalidade</h3>
                            <p class="feature-description">
                                Tem uma ideia para melhorar a extensão? Compartilhe suas sugestões
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.suggestFeature')">
                                    💡 Sugerir
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">📞</span>
                            <h3 class="feature-title">Suporte Técnico</h3>
                            <p class="feature-description">
                                Precisa de ajuda? Entre em contato com nosso suporte técnico
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.contactSupport')">
                                    📞 Suporte
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">📊</span>
                            <h3 class="feature-title">Enviar Feedback</h3>
                            <p class="feature-description">
                                Compartilhe sua experiência e nos ajude a melhorar
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.sendFeedback')">
                                    📊 Feedback
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">❓</span>
                            <h3 class="feature-title">FAQ</h3>
                            <p class="feature-description">
                                Perguntas frequentes e respostas sobre a extensão
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.showFAQ')">
                                    ❓ FAQ
                                </button>
                            </div>
                        </div>

                        <div class="feature-card">
                            <span class="feature-icon">🔧</span>
                            <h3 class="feature-title">Diagnostico do Sistema</h3>
                            <p class="feature-description">
                                Execute diagnóstico para identificar problemas de configuração
                            </p>
                            <div class="feature-actions">
                                <button class="btn btn-primary" onclick="executeCommand('algorithmAnalyzer.systemDiagnostic')">
                                    🔧 Diagnóstico
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <script>
                const vscode = acquireVsCodeApi();

                function showTab(tabName) {
                    // Hide all tabs
                    document.querySelectorAll('.tab-content').forEach(tab => {
                        tab.classList.remove('active');
                    });
                    document.querySelectorAll('.nav-tab').forEach(tab => {
                        tab.classList.remove('active');
                    });

                    // Show selected tab
                    document.getElementById(tabName).classList.add('active');
                    event.target.classList.add('active');
                }

                function executeCommand(commandId) {
                    vscode.postMessage({
                        command: 'executeCommand',
                        commandId: commandId
                    });
                }

                function openFile(fileName) {
                    vscode.postMessage({
                        command: 'openFile',
                        fileName: fileName
                    });
                }

                function startTour() {
                    vscode.postMessage({
                        command: 'startTour'
                    });
                }

                function showFeature(feature) {
                    vscode.postMessage({
                        command: 'showFeature',
                        feature: feature
                    });
                }

                // Add some interactive animations
                document.addEventListener('DOMContentLoaded', function() {
                    // Animate cards on scroll
                    const observer = new IntersectionObserver((entries) => {
                        entries.forEach(entry => {
                            if (entry.isIntersecting) {
                                entry.target.style.animation = 'bounceIn 0.8s ease';
                            }
                        });
                    });

                    document.querySelectorAll('.feature-card').forEach(card => {
                        observer.observe(card);
                    });
                });
            </script>
        </body>
        </html>`;
    }

    async openSampleFile(fileName) {
        // Create sample files content
        const samples = {
            'fibonacci.js': `// Fibonacci Optimized with Memoization - O(n)
function fibonacciOptimized(n, memo = {}) {
    if (n in memo) return memo[n];
    if (n <= 1) return n;
    memo[n] = fibonacciOptimized(n-1, memo) + fibonacciOptimized(n-2, memo);
    return memo[n];
}

// Test the function
console.log(fibonacciOptimized(10)); // 55`,

            'binary-search.js': `// Binary Search - O(log n)
function binarySearch(arr, target) {
    let left = 0, right = arr.length - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        if (arr[mid] === target) {
            return mid;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1; // Not found
}

// Test the function
const sortedArray = [1, 3, 5, 7, 9, 11, 13, 15];
console.log(binarySearch(sortedArray, 7)); // 3`,

            'n-queens.js': `// N-Queens Problem - O(n!)
function solveNQueens(n) {
    const result = [];
    const board = Array(n).fill().map(() => Array(n).fill('.'));

    function isValid(row, col) {
        // Check column
        for (let i = 0; i < row; i++) {
            if (board[i][col] === 'Q') return false;
        }

        // Check diagonal
        for (let i = row - 1, j = col - 1; i >= 0 && j >= 0; i--, j--) {
            if (board[i][j] === 'Q') return false;
        }

        for (let i = row - 1, j = col + 1; i >= 0 && j < n; i--, j++) {
            if (board[i][j] === 'Q') return false;
        }

        return true;
    }

    function backtrack(row) {
        if (row === n) {
            result.push(board.map(r => r.join('')));
            return;
        }

        for (let col = 0; col < n; col++) {
            if (isValid(row, col)) {
                board[row][col] = 'Q';
                backtrack(row + 1);
                board[row][col] = '.';
            }
        }
    }

    backtrack(0);
    return result;
}

// Test with 4x4 board
console.log(solveNQueens(4));`
        };

        const content = samples[fileName] || '// Sample code not found';

        // Create a new untitled document
        const document = await vscode.workspace.openTextDocument({
            content: content,
            language: 'javascript'
        });

        await vscode.window.showTextDocument(document);
    }

    startGuidedTour() {
        vscode.window.showInformationMessage(
            '🎯 Tour Guiado iniciado! Siga as notificações para conhecer todas as funcionalidades.',
            'Continuar',
            'Pular'
        ).then(selection => {
            if (selection === 'Continuar') {
                this.runTourStep(1);
            }
        });
    }

    runTourStep(step) {
        const steps = [
            {
                message: '📊 Passo 1: Vamos começar analisando um arquivo. Abra um arquivo de código primeiro.',
                command: 'workbench.action.files.openFile'
            },
            {
                message: '🔍 Passo 2: Agora vamos analisar a complexidade do código.',
                command: 'algorithmAnalyzer.analyzeFile'
            },
            {
                message: '⚡ Passo 3: Ative o modo de análise em tempo real.',
                command: 'algorithmAnalyzer.toggleRealTimeAnalysis'
            },
            {
                message: '🐛 Passo 4: Experimente o modo debug de complexidade.',
                command: 'algorithmAnalyzer.toggleDebugMode'
            },
            {
                message: '🤖 Passo 5: Use a IA para refatorar seu código automaticamente.',
                command: 'algorithmAnalyzer.aiCodeRefactoring'
            }
        ];

        if (step <= steps.length) {
            const currentStep = steps[step - 1];
            vscode.window.showInformationMessage(
                currentStep.message,
                'Executar',
                'Próximo',
                'Finalizar'
            ).then(selection => {
                if (selection === 'Executar') {
                    vscode.commands.executeCommand(currentStep.command);
                    setTimeout(() => this.runTourStep(step + 1), 2000);
                } else if (selection === 'Próximo') {
                    this.runTourStep(step + 1);
                } else {
                    vscode.window.showInformationMessage('✅ Tour concluído! Explore as funcionalidades à vontade.');
                }
            });
        } else {
            vscode.window.showInformationMessage('🎉 Tour concluído! Agora você conhece as principais funcionalidades.');
        }
    }

    showFeatureDetails(feature) {
        const features = {
            'analysis': 'A análise de complexidade examina seu código e determina a eficiência algorítmica usando notação Big-O.',
            'debug': 'O modo debug permite analisar cada linha individualmente com botões interativos.',
            'quality': 'As 12 ferramentas de qualidade incluem detector de anti-padrões, otimizador automático e muito mais.',
        };

        const detail = features[feature] || 'Funcionalidade não encontrada.';
        vscode.window.showInformationMessage(`ℹ️ ${detail}`);
    }
}

EnhancedDashboard.currentPanel = undefined;

module.exports = EnhancedDashboard;