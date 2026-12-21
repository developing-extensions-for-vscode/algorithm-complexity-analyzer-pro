const vscode = require('vscode');
const ParallelProcessingAnalyzer = require('../analyzers/ParallelProcessingAnalyzer');

class ParallelProcessingAnalyzerPanel {
    static currentPanel = undefined;

    static createOrShow(extensionUri, code = '', language = '') {
        if (ParallelProcessingAnalyzerPanel.currentPanel) {
            ParallelProcessingAnalyzerPanel.currentPanel.reveal();
        } else {
            const panel = vscode.window.createWebviewPanel(
                'parallelProcessingAnalyzer',
                '⚡ Parallel Processing Analyzer',
                vscode.ViewColumn.One,
                { enableScripts: true, retainContextWhenHidden: true }
            );

            ParallelProcessingAnalyzerPanel.currentPanel = panel;
            panel.webview.html = ParallelProcessingAnalyzerPanel.getWebviewContent(code, language);

            // Setup message handling
            panel.webview.onDidReceiveMessage(async message => {
                switch (message.command) {
                    case 'analyzeParallel':
                        await ParallelProcessingAnalyzerPanel.analyzeParallel(message.code, message.language, panel);
                        break;
                    case 'analyzeLoadBalancing':
                        await ParallelProcessingAnalyzerPanel.analyzeLoadBalancing(message.code, panel);
                        break;
                    case 'suggestOptimizations':
                        await ParallelProcessingAnalyzerPanel.suggestOptimizations(message.code, message.platform, panel);
                        break;
                }
            });

            panel.onDidDispose(() => {
                ParallelProcessingAnalyzerPanel.currentPanel = undefined;
            });

            // Analyze automatically if code is provided
            if (code && code.trim()) {
                setTimeout(() => {
                    ParallelProcessingAnalyzerPanel.analyzeParallel(code, language, panel);
                }, 1000);
            }
        }
        return ParallelProcessingAnalyzerPanel.currentPanel;
    }

    static async analyzeParallel(code, language, panel) {
        try {
            panel.webview.postMessage({
                command: 'updateStatus',
                message: '🔄 Analisando oportunidades de paralelização...'
            });

            const analyzer = new ParallelProcessingAnalyzer();
            const analysis = await analyzer.analyzeParallelOpportunities(code, language);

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

    static async analyzeLoadBalancing(code, panel) {
        try {
            panel.webview.postMessage({
                command: 'updateStatus',
                message: '⚖️ Analisando balanceamento de carga...'
            });

            const analyzer = new ParallelProcessingAnalyzer();
            const analysis = await analyzer.analyzeLoadBalancing(code);

            panel.webview.postMessage({
                command: 'showLoadBalancing',
                analysis: analysis
            });
        } catch (error) {
            panel.webview.postMessage({
                command: 'showError',
                error: `Erro na análise: ${error.message}`
            });
        }
    }

    static async suggestOptimizations(code, platform, panel) {
        try {
            panel.webview.postMessage({
                command: 'updateStatus',
                message: '💡 Gerando sugestões de otimização...'
            });

            const analyzer = new ParallelProcessingAnalyzer();
            const suggestions = await analyzer.suggestOptimizations(code, platform);

            panel.webview.postMessage({
                command: 'showOptimizations',
                suggestions: suggestions
            });
        } catch (error) {
            panel.webview.postMessage({
                command: 'showError',
                error: `Erro na análise: ${error.message}`
            });
        }
    }

    static getWebviewContent(code, language) {
        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Parallel Processing Analyzer</title>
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
                    background: linear-gradient(45deg, #03a9f4, #0288d1);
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
                    color: #03a9f4;
                    margin-bottom: 15px;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }

                .btn {
                    background: linear-gradient(45deg, #03a9f4, #0288d1);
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
                    box-shadow: 0 5px 15px rgba(3, 169, 244, 0.4);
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
                    border: 2px solid #03a9f4;
                    border-radius: 8px;
                    color: #fff;
                    padding: 15px;
                    font-family: 'Courier New', monospace;
                    resize: vertical;
                    margin: 15px 0;
                }

                .platform-selector {
                    width: 100%;
                    background: #2d2d30;
                    border: 2px solid #03a9f4;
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
                    color: #03a9f4;
                    margin-bottom: 20px;
                    font-size: 1.5em;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }

                .analysis-content {
                    background: rgba(0,0,0,0.3);
                    border-radius: 8px;
                    padding: 20px;
                    white-space: pre-wrap;
                    font-family: 'Courier New', monospace;
                    border-left: 4px solid #03a9f4;
                    max-height: 500px;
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
                    border-top: 3px solid #03a9f4;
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
                    color: #03a9f4;
                    border-bottom-color: #03a9f4;
                }

                .tab-content {
                    display: none;
                }

                .tab-content.active {
                    display: block;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>⚡ Parallel Processing Analyzer</h1>
                    <p>Analise oportunidades de paralelização e otimize a performance dos seus algoritmos</p>
                </div>

                <div class="controls">
                    <div class="control-card">
                        <h3>📝 Código para Análise</h3>
                        <textarea id="codeInput" class="code-input" placeholder="Cole seu código aqui para análise...">${code || ''}</textarea>
                        <select id="languageSelect" class="platform-selector">
                            <option value="javascript" ${language === 'javascript' ? 'selected' : ''}>JavaScript</option>
                            <option value="python" ${language === 'python' ? 'selected' : ''}>Python</option>
                            <option value="java" ${language === 'java' ? 'selected' : ''}>Java</option>
                            <option value="cpp" ${language === 'cpp' ? 'selected' : ''}>C++</option>
                            <option value="csharp" ${language === 'csharp' ? 'selected' : ''}>C#</option>
                        </select>
                    </div>

                    <div class="control-card">
                        <h3>🔄 Análises Disponíveis</h3>
                        <button class="btn" onclick="analyzeParallel()">
                            ⚡ Analisar Paralelização
                        </button>
                        <button class="btn" onclick="analyzeLoadBalancing()">
                            ⚖️ Balanceamento de Carga
                        </button>
                        <select id="platformSelect" class="platform-selector">
                            <option value="web">Web/Browser</option>
                            <option value="node">Node.js</option>
                            <option value="mobile">Mobile</option>
                            <option value="desktop">Desktop</option>
                        </select>
                        <button class="btn" onclick="suggestOptimizations()">
                            💡 Sugestões de Otimização
                        </button>
                    </div>
                </div>

                <div id="resultsSection" class="results-section">
                    <div class="tabs">
                        <button class="tab active" onclick="showTab('analysis')">📊 Análise</button>
                        <button class="tab" onclick="showTab('loadbalancing')">⚖️ Load Balancing</button>
                        <button class="tab" onclick="showTab('optimizations')">💡 Otimizações</button>
                    </div>

                    <div id="analysisTab" class="tab-content active">
                        <h3>📊 Análise de Paralelização</h3>
                        <div id="analysisContent" class="analysis-content">
                            Aguardando análise...
                        </div>
                    </div>

                    <div id="loadbalancingTab" class="tab-content">
                        <h3>⚖️ Balanceamento de Carga</h3>
                        <div id="loadbalancingContent" class="analysis-content">
                            Aguardando análise...
                        </div>
                    </div>

                    <div id="optimizationsTab" class="tab-content">
                        <h3>💡 Otimizações</h3>
                        <div id="optimizationsContent" class="analysis-content">
                            Aguardando análise...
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

                function analyzeParallel() {
                    const code = document.getElementById('codeInput').value || currentCode;
                    const language = document.getElementById('languageSelect').value;

                    if (!code.trim()) {
                        alert('Por favor, insira o código para análise!');
                        return;
                    }

                    showStatus('🔄 Analisando paralelização...', true);
                    showResults();
                    showTab('analysis');

                    vscode.postMessage({
                        command: 'analyzeParallel',
                        code: code,
                        language: language
                    });
                }

                function analyzeLoadBalancing() {
                    const code = document.getElementById('codeInput').value || currentCode;

                    if (!code.trim()) {
                        alert('Por favor, insira o código para análise!');
                        return;
                    }

                    showStatus('⚖️ Analisando balanceamento...', true);
                    showResults();
                    showTab('loadbalancing');

                    vscode.postMessage({
                        command: 'analyzeLoadBalancing',
                        code: code
                    });
                }

                function suggestOptimizations() {
                    const code = document.getElementById('codeInput').value || currentCode;
                    const platform = document.getElementById('platformSelect').value;

                    if (!code.trim()) {
                        alert('Por favor, insira o código para análise!');
                        return;
                    }

                    showStatus('💡 Gerando sugestões...', true);
                    showResults();
                    showTab('optimizations');

                    vscode.postMessage({
                        command: 'suggestOptimizations',
                        code: code,
                        platform: platform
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
                            document.getElementById('analysisContent').textContent = message.analysis;
                            break;

                        case 'showLoadBalancing':
                            showStatus('✅ Análise de balanceamento concluída!', false);
                            document.getElementById('loadbalancingContent').textContent = message.analysis;
                            break;

                        case 'showOptimizations':
                            showStatus('✅ Sugestões geradas!', false);
                            document.getElementById('optimizationsContent').textContent = message.suggestions;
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

                // Auto-analyze if code is provided
                if (currentCode && currentCode.trim()) {
                    setTimeout(() => {
                        analyzeParallel();
                    }, 1000);
                }
            </script>
        </body>
        </html>`;
    }
}

module.exports = ParallelProcessingAnalyzerPanel;