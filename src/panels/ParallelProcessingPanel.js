const vscode = require('vscode');
const ParallelProcessingAnalyzer = require('../analyzers/ParallelProcessingAnalyzer');

class ParallelProcessingPanel {
    constructor(context) {
        this.context = context;
        this.analyzer = new ParallelProcessingAnalyzer();
        this.panel = null;
    }

    show() {
        if (this.panel) {
            this.panel.reveal(vscode.ViewColumn.Two);
            return;
        }

        this.panel = vscode.window.createWebviewPanel(
            'parallelProcessing',
            '⚡ Parallel Processing Analyzer',
            vscode.ViewColumn.Two,
            {
                enableScripts: true,
                retainContextWhenHidden: true,
                localResourceRoots: []
            }
        );

        this.panel.webview.html = this.getWebviewContent();
        this.setupWebviewMessageHandling();

        this.panel.onDidDispose(() => {
            this.panel = null;
        });
    }

    getWebviewContent() {
        return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Parallel Processing Analyzer</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
            color: #e0e0e0;
            line-height: 1.6;
            padding: 20px;
            min-height: 100vh;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
        }

        .header {
            text-align: center;
            margin-bottom: 30px;
            padding: 30px;
            background: rgba(255, 255, 255, 0.05);
            border-radius: 20px;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .header h1 {
            font-size: 2.5em;
            background: linear-gradient(45deg, #00d4ff, #0099cc);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-bottom: 10px;
        }

        .header p {
            font-size: 1.1em;
            opacity: 0.8;
        }

        .controls {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            margin-bottom: 30px;
        }

        .control-group {
            background: rgba(255, 255, 255, 0.05);
            padding: 20px;
            border-radius: 15px;
            border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .control-group h3 {
            color: #00d4ff;
            margin-bottom: 15px;
            font-size: 1.2em;
        }

        textarea {
            width: 100%;
            height: 150px;
            background: rgba(0, 0, 0, 0.3);
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 10px;
            padding: 15px;
            color: #e0e0e0;
            font-family: 'Consolas', 'Monaco', monospace;
            font-size: 14px;
            resize: vertical;
            transition: all 0.3s ease;
        }

        textarea:focus {
            outline: none;
            border-color: #00d4ff;
            box-shadow: 0 0 15px rgba(0, 212, 255, 0.3);
        }

        select {
            width: 100%;
            padding: 12px;
            background: rgba(0, 0, 0, 0.3);
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 10px;
            color: #e0e0e0;
            font-size: 14px;
            margin-top: 10px;
        }

        .action-buttons {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 15px;
            margin-bottom: 30px;
        }

        button {
            padding: 15px 25px;
            background: linear-gradient(45deg, #00d4ff, #0099cc);
            border: none;
            border-radius: 25px;
            color: white;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.3s ease;
            font-size: 14px;
            position: relative;
            overflow: hidden;
        }

        button:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 25px rgba(0, 212, 255, 0.4);
        }

        button:disabled {
            background: rgba(255, 255, 255, 0.1);
            cursor: not-allowed;
            transform: none;
            box-shadow: none;
        }

        .results {
            background: rgba(255, 255, 255, 0.05);
            border-radius: 15px;
            padding: 25px;
            margin-top: 20px;
            border: 1px solid rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(10px);
        }

        .results h3 {
            color: #00d4ff;
            margin-bottom: 20px;
            font-size: 1.3em;
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .analysis-content {
            background: rgba(0, 0, 0, 0.2);
            padding: 20px;
            border-radius: 10px;
            border-left: 4px solid #00d4ff;
            white-space: pre-wrap;
            font-family: 'Consolas', 'Monaco', monospace;
            font-size: 14px;
            line-height: 1.6;
            max-height: 500px;
            overflow-y: auto;
        }

        .loading {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            padding: 40px;
            color: #00d4ff;
        }

        .spinner {
            width: 30px;
            height: 30px;
            border: 3px solid rgba(0, 212, 255, 0.3);
            border-top: 3px solid #00d4ff;
            border-radius: 50%;
            animation: spin 1s linear infinite;
        }

        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        .metrics {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 15px;
            margin-bottom: 20px;
        }

        .metric-card {
            background: rgba(0, 212, 255, 0.1);
            padding: 20px;
            border-radius: 10px;
            text-align: center;
            border: 1px solid rgba(0, 212, 255, 0.3);
        }

        .metric-value {
            font-size: 2em;
            font-weight: bold;
            color: #00d4ff;
        }

        .metric-label {
            font-size: 0.9em;
            opacity: 0.8;
            margin-top: 5px;
        }

        .tab-container {
            margin-bottom: 20px;
        }

        .tabs {
            display: flex;
            gap: 10px;
            margin-bottom: 20px;
        }

        .tab {
            padding: 10px 20px;
            background: rgba(255, 255, 255, 0.1);
            border: none;
            border-radius: 10px;
            color: #e0e0e0;
            cursor: pointer;
            transition: all 0.3s ease;
        }

        .tab.active {
            background: linear-gradient(45deg, #00d4ff, #0099cc);
            color: white;
        }

        .tab-content {
            display: none;
        }

        .tab-content.active {
            display: block;
        }

        .optimization-suggestion {
            background: rgba(0, 255, 127, 0.1);
            border-left: 4px solid #00ff7f;
            padding: 15px;
            margin: 10px 0;
            border-radius: 5px;
        }

        .warning {
            background: rgba(255, 165, 0, 0.1);
            border-left: 4px solid #ffa500;
            padding: 15px;
            margin: 10px 0;
            border-radius: 5px;
        }

        .code-example {
            background: rgba(0, 0, 0, 0.4);
            padding: 15px;
            border-radius: 8px;
            margin: 10px 0;
            font-family: 'Consolas', 'Monaco', monospace;
            overflow-x: auto;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>⚡ Parallel Processing Analyzer</h1>
            <p>Análise inteligente de oportunidades de paralelização com IA</p>
        </div>

        <div class="controls">
            <div class="control-group">
                <h3>📝 Código para Análise</h3>
                <textarea id="codeInput" placeholder="Cole seu código aqui para análise de paralelização..."></textarea>
                <select id="languageSelect">
                    <option value="javascript">JavaScript</option>
                    <option value="python">Python</option>
                    <option value="java">Java</option>
                    <option value="cpp">C++</option>
                    <option value="csharp">C#</option>
                </select>
            </div>

            <div class="control-group">
                <h3>🎯 Configurações de Análise</h3>
                <select id="platformSelect">
                    <option value="web">Web (Browser)</option>
                    <option value="node">Node.js (Server)</option>
                    <option value="mobile">Mobile</option>
                    <option value="desktop">Desktop</option>
                </select>
                <select id="analysisType" style="margin-top: 10px;">
                    <option value="opportunities">Oportunidades de Paralelização</option>
                    <option value="loadbalancing">Balanceamento de Carga</option>
                    <option value="optimizations">Otimizações Específicas</option>
                    <option value="benchmark">Código de Benchmark</option>
                </select>
            </div>
        </div>

        <div class="action-buttons">
            <button onclick="analyzeParallelization()">🔍 Analisar Paralelização</button>
            <button onclick="getFromActiveEditor()">📄 Código do Editor</button>
            <button onclick="generateOptimizations()">⚡ Gerar Otimizações</button>
            <button onclick="createBenchmark()">📊 Criar Benchmark</button>
        </div>

        <div class="tab-container">
            <div class="tabs">
                <button class="tab active" onclick="switchTab(event, 'analysis')">📊 Análise</button>
                <button class="tab" onclick="switchTab(event, 'metrics')">📈 Métricas</button>
                <button class="tab" onclick="switchTab(event, 'recommendations')">💡 Recomendações</button>
                <button class="tab" onclick="switchTab(event, 'examples')">📝 Exemplos</button>
            </div>

            <div id="analysis" class="tab-content active">
                <div class="results" id="analysisResults" style="display: none;">
                    <h3>🔄 Análise de Paralelização</h3>
                    <div class="analysis-content" id="analysisContent"></div>
                </div>
            </div>

            <div id="metrics" class="tab-content">
                <div class="metrics" id="metricsContainer">
                    <div class="metric-card">
                        <div class="metric-value" id="speedupMetric">-</div>
                        <div class="metric-label">Speedup Estimado</div>
                    </div>
                    <div class="metric-card">
                        <div class="metric-value" id="threadsMetric">-</div>
                        <div class="metric-label">Threads Ideais</div>
                    </div>
                    <div class="metric-card">
                        <div class="metric-value" id="efficiencyMetric">-</div>
                        <div class="metric-label">Eficiência (%)</div>
                    </div>
                    <div class="metric-card">
                        <div class="metric-value" id="complexityMetric">-</div>
                        <div class="metric-label">Complexidade</div>
                    </div>
                </div>
            </div>

            <div id="recommendations" class="tab-content">
                <div class="results" id="recommendationsResults" style="display: none;">
                    <h3>💡 Recomendações de Otimização</h3>
                    <div class="analysis-content" id="recommendationsContent"></div>
                </div>
            </div>

            <div id="examples" class="tab-content">
                <div class="results" id="examplesResults" style="display: none;">
                    <h3>📝 Exemplos de Implementação</h3>
                    <div class="analysis-content" id="examplesContent"></div>
                </div>
            </div>
        </div>
    </div>

    <script>
        const vscode = acquireVsCodeApi();

        function switchTab(event, tabName) {
            const tabs = document.querySelectorAll('.tab');
            const contents = document.querySelectorAll('.tab-content');

            tabs.forEach(tab => tab.classList.remove('active'));
            contents.forEach(content => content.classList.remove('active'));

            event.target.classList.add('active');
            document.getElementById(tabName).classList.add('active');
        }

        function analyzeParallelization() {
            const code = document.getElementById('codeInput').value.trim();
            const language = document.getElementById('languageSelect').value;

            if (!code) {
                vscode.postMessage({
                    command: 'showError',
                    message: 'Por favor, insira algum código para análise.'
                });
                return;
            }

            showLoading('analysisResults', 'analysisContent');

            vscode.postMessage({
                command: 'analyzeParallel',
                code: code,
                language: language
            });
        }

        function getFromActiveEditor() {
            vscode.postMessage({
                command: 'getActiveCode'
            });
        }

        function generateOptimizations() {
            const code = document.getElementById('codeInput').value.trim();
            const platform = document.getElementById('platformSelect').value;

            if (!code) {
                vscode.postMessage({
                    command: 'showError',
                    message: 'Por favor, insira algum código para análise.'
                });
                return;
            }

            showLoading('recommendationsResults', 'recommendationsContent');

            vscode.postMessage({
                command: 'generateOptimizations',
                code: code,
                platform: platform
            });
        }

        function createBenchmark() {
            const code = document.getElementById('codeInput').value.trim();

            if (!code) {
                vscode.postMessage({
                    command: 'showError',
                    message: 'Por favor, insira algum código para análise.'
                });
                return;
            }

            showLoading('examplesResults', 'examplesContent');

            vscode.postMessage({
                command: 'createBenchmark',
                code: code
            });
        }

        function showLoading(resultsId, contentId) {
            const results = document.getElementById(resultsId);
            const content = document.getElementById(contentId);

            results.style.display = 'block';
            content.innerHTML = '<div class="loading"><div class="spinner"></div><span>Analisando código com IA...</span></div>';
        }

        function updateMetrics(speedup, threads, efficiency, complexity) {
            document.getElementById('speedupMetric').textContent = speedup || '-';
            document.getElementById('threadsMetric').textContent = threads || '-';
            document.getElementById('efficiencyMetric').textContent = efficiency || '-';
            document.getElementById('complexityMetric').textContent = complexity || '-';
        }

        window.addEventListener('message', event => {
            const message = event.data;

            switch (message.command) {
                case 'analysisResult':
                    document.getElementById('analysisContent').innerHTML = message.result;
                    document.getElementById('analysisResults').style.display = 'block';

                    // Extrair métricas do resultado
                    const speedupMatch = message.result.match(/Speedup Estimado:\*\*\s*([0-9.]+)x/);
                    if (speedupMatch) {
                        updateMetrics(speedupMatch[1] + 'x', '4-8', '75%', 'Média');
                    }
                    break;

                case 'optimizationsResult':
                    document.getElementById('recommendationsContent').innerHTML = message.result;
                    document.getElementById('recommendationsResults').style.display = 'block';
                    break;

                case 'benchmarkResult':
                    document.getElementById('examplesContent').innerHTML = message.result;
                    document.getElementById('examplesResults').style.display = 'block';
                    break;

                case 'setCode':
                    document.getElementById('codeInput').value = message.code;
                    break;
            }
        });

        // Auto-análise quando código é inserido
        document.getElementById('codeInput').addEventListener('input', function() {
            if (this.value.length > 100) {
                clearTimeout(this.analysisTimeout);
                this.analysisTimeout = setTimeout(() => {
                    if (this.value.trim()) {
                        analyzeParallelization();
                    }
                }, 2000);
            }
        });
    </script>
</body>
</html>`;
    }

    setupWebviewMessageHandling() {
        this.panel.webview.onDidReceiveMessage(async (message) => {
            switch (message.command) {
                case 'analyzeParallel':
                    try {
                        const result = await this.analyzer.analyzeParallelOpportunities(
                            message.code,
                            message.language
                        );
                        this.panel.webview.postMessage({
                            command: 'analysisResult',
                            result: result
                        });
                    } catch (error) {
                        vscode.window.showErrorMessage(`Erro na análise: ${error.message}`);
                    }
                    break;

                case 'generateOptimizations':
                    try {
                        const result = await this.analyzer.suggestOptimizations(
                            message.code,
                            message.platform
                        );
                        this.panel.webview.postMessage({
                            command: 'optimizationsResult',
                            result: result
                        });
                    } catch (error) {
                        vscode.window.showErrorMessage(`Erro nas otimizações: ${error.message}`);
                    }
                    break;

                case 'createBenchmark':
                    try {
                        const result = await this.analyzer.generateBenchmarkCode(
                            message.code,
                            message.code // Placeholder para código paralelo
                        );
                        this.panel.webview.postMessage({
                            command: 'benchmarkResult',
                            result: result
                        });
                    } catch (error) {
                        vscode.window.showErrorMessage(`Erro no benchmark: ${error.message}`);
                    }
                    break;

                case 'getActiveCode':
                    const editor = vscode.window.activeTextEditor;
                    if (editor) {
                        const code = editor.document.getText();
                        this.panel.webview.postMessage({
                            command: 'setCode',
                            code: code
                        });
                    } else {
                        vscode.window.showInformationMessage('Nenhum editor ativo encontrado.');
                    }
                    break;

                case 'showError':
                    vscode.window.showErrorMessage(message.message);
                    break;
            }
        });
    }
}

module.exports = ParallelProcessingPanel;