const vscode = require('vscode');
const AdvancedComplexityAnalyzer = require('../analyzers/AdvancedComplexityAnalyzer');

class AlgorithmRecommenderPanel {
    static currentPanel = undefined;

    static createOrShow(extensionUri, code = '', language = '') {
        if (AlgorithmRecommenderPanel.currentPanel) {
            AlgorithmRecommenderPanel.currentPanel.reveal();
        } else {
            const panel = vscode.window.createWebviewPanel(
                'algorithmRecommender',
                '💡 Algorithm Recommender',
                vscode.ViewColumn.One,
                { enableScripts: true, retainContextWhenHidden: true }
            );

            AlgorithmRecommenderPanel.currentPanel = panel;
            const webview = panel.webview;

            // Configure message handler for interactive features
            webview.onDidReceiveMessage(async (message) => {
                switch (message.command) {
                    case 'analyzeCode':
                        await this.analyzeCodeForRecommendations(webview, message.code, message.language);
                        break;
                    case 'analyzeProblem':
                        await this.recommendForProblem(webview, message.problemType, message.constraints);
                        break;
                    case 'implementAlgorithm':
                        await this.generateAlgorithmCode(webview, message.algorithm, message.language);
                        break;
                    case 'compareAlgorithms':
                        await this.compareRecommendations(webview, message.algorithms);
                        break;
                }
            });

            panel.webview.html = this.getWebviewContent(code, language);

            panel.onDidDispose(() => {
                AlgorithmRecommenderPanel.currentPanel = undefined;
            });
        }
        return AlgorithmRecommenderPanel.currentPanel;
    }

    static async analyzeCodeForRecommendations(webview, code, language) {
        try {
            webview.postMessage({ command: 'updateStatus', message: '🔍 Analisando código para recomendações...' });

            const analyzer = new AdvancedComplexityAnalyzer();
            const analysisResult = await analyzer.analyze(code, language);

            const recommendations = this.generateRecommendations(analysisResult, code, language);

            webview.postMessage({
                command: 'showCodeRecommendations',
                recommendations: recommendations
            });
        } catch (error) {
            webview.postMessage({ command: 'showError', error: error.message });
        }
    }

    static generateRecommendations(analysisResult, code, language) {
        const recommendations = [];
        const currentComplexity = analysisResult.overallComplexity || 'O(n)';

        // Analyze the code patterns and suggest improvements
        if (code.includes('sort') || code.includes('Sort')) {
            recommendations.push({
                category: 'Ordenação',
                title: 'Algoritmos de Ordenação Otimizados',
                current: currentComplexity,
                suggestions: [
                    { name: 'QuickSort', complexity: 'O(n log n)', use: 'Dados gerais, boa performance média', code: 'quicksort' },
                    { name: 'MergeSort', complexity: 'O(n log n)', use: 'Estabilidade garantida, dados grandes', code: 'mergesort' },
                    { name: 'TimSort', complexity: 'O(n log n)', use: 'Arrays parcialmente ordenados', code: 'timsort' },
                    { name: 'RadixSort', complexity: 'O(nk)', use: 'Inteiros, k dígitos', code: 'radixsort' }
                ]
            });
        }

        if (code.includes('search') || code.includes('find') || code.includes('indexOf')) {
            recommendations.push({
                category: 'Busca',
                title: 'Algoritmos de Busca Eficientes',
                current: currentComplexity,
                suggestions: [
                    { name: 'Binary Search', complexity: 'O(log n)', use: 'Arrays ordenados', code: 'binarysearch' },
                    { name: 'Hash Table', complexity: 'O(1)', use: 'Busca em tempo constante', code: 'hashtable' },
                    { name: 'Trie', complexity: 'O(m)', use: 'Strings, prefixos', code: 'trie' },
                    { name: 'B-Tree', complexity: 'O(log n)', use: 'Grandes volumes de dados', code: 'btree' }
                ]
            });
        }

        if (code.includes('graph') || code.includes('node') || code.includes('edge')) {
            recommendations.push({
                category: 'Grafos',
                title: 'Algoritmos de Grafos',
                current: currentComplexity,
                suggestions: [
                    { name: 'DFS', complexity: 'O(V + E)', use: 'Exploração em profundidade', code: 'dfs' },
                    { name: 'BFS', complexity: 'O(V + E)', use: 'Menor caminho, nível por nível', code: 'bfs' },
                    { name: 'Dijkstra', complexity: 'O((V + E) log V)', use: 'Menor caminho com pesos', code: 'dijkstra' },
                    { name: 'A*', complexity: 'O(b^d)', use: 'Busca heurística otimizada', code: 'astar' }
                ]
            });
        }

        if (code.includes('dynamic') || code.includes('fibonacci') || code.includes('memo')) {
            recommendations.push({
                category: 'Programação Dinâmica',
                title: 'Otimizações com Programação Dinâmica',
                current: currentComplexity,
                suggestions: [
                    { name: 'Memoização Top-Down', complexity: 'O(n)', use: 'Recursão com cache', code: 'memoization' },
                    { name: 'Tabulação Bottom-Up', complexity: 'O(n)', use: 'Iterativo com tabela', code: 'tabulation' },
                    { name: 'Space Optimization', complexity: 'O(n)', use: 'Reduzir uso de memória', code: 'spaceopt' },
                ]
            });
        }

        // Always include general optimization recommendations
        recommendations.push({
            category: 'Otimizações Gerais',
            title: 'Melhorias de Performance',
            current: currentComplexity,
            suggestions: [
                { name: 'Loop Optimization', complexity: 'Melhor', use: 'Reduzir iterações desnecessárias', code: 'loopopt' },
                { name: 'Data Structure Choice', complexity: 'Melhor', use: 'Escolher estrutura adequada', code: 'datastructure' },
                { name: 'Algorithm Pattern', complexity: 'Melhor', use: 'Aplicar padrão algorítmico', code: 'pattern' },
                { name: 'Parallel Processing', complexity: 'O(n/p)', use: 'Paralelização quando possível', code: 'parallel' }
            ]
        });

        return recommendations;
    }

    static async recommendForProblem(webview, problemType, constraints) {
        webview.postMessage({ command: 'updateStatus', message: '🧠 Gerando recomendações para o problema...' });

        const problemRecommendations = this.getProblemSpecificRecommendations(problemType, constraints);

        webview.postMessage({
            command: 'showProblemRecommendations',
            recommendations: problemRecommendations
        });
    }

    static getProblemSpecificRecommendations(problemType, constraints) {
        const recommendations = {
            problemType,
            constraints,
            solutions: []
        };

        switch (problemType) {
            case 'sorting':
                recommendations.solutions = [
                    { name: 'QuickSort', complexity: 'O(n log n)', memory: 'O(log n)', stability: false, use: 'Geral, boa performance' },
                    { name: 'MergeSort', complexity: 'O(n log n)', memory: 'O(n)', stability: true, use: 'Precisa de estabilidade' },
                    { name: 'HeapSort', complexity: 'O(n log n)', memory: 'O(1)', stability: false, use: 'Memória limitada' },
                    { name: 'CountingSort', complexity: 'O(n + k)', memory: 'O(k)', stability: true, use: 'Intervalo pequeno' }
                ];
                break;
            case 'searching':
                recommendations.solutions = [
                    { name: 'Binary Search', complexity: 'O(log n)', memory: 'O(1)', use: 'Array ordenado' },
                    { name: 'Hash Table', complexity: 'O(1)', memory: 'O(n)', use: 'Busca rápida' },
                    { name: 'BST', complexity: 'O(log n)', memory: 'O(n)', use: 'Dados dinâmicos' },
                    { name: 'Trie', complexity: 'O(m)', memory: 'O(ALPHABET_SIZE * N)', use: 'Strings/prefixos' }
                ];
                break;
            case 'graph':
                recommendations.solutions = [
                    { name: 'DFS', complexity: 'O(V + E)', memory: 'O(V)', use: 'Conectividade, ciclos' },
                    { name: 'BFS', complexity: 'O(V + E)', memory: 'O(V)', use: 'Menor caminho' },
                    { name: 'Dijkstra', complexity: 'O(V²)', memory: 'O(V)', use: 'Menor caminho com pesos' },
                    { name: 'Floyd-Warshall', complexity: 'O(V³)', memory: 'O(V²)', use: 'Todos os pares' }
                ];
                break;
            default:
                recommendations.solutions = [
                    { name: 'Análise Necessária', complexity: 'N/A', memory: 'N/A', use: 'Forneça mais detalhes do problema' }
                ];
        }

        return recommendations;
    }

    static async generateAlgorithmCode(webview, algorithmName, language) {
        webview.postMessage({ command: 'updateStatus', message: '⚡ Gerando código do algoritmo...' });

        const code = this.getAlgorithmTemplate(algorithmName, language);

        webview.postMessage({
            command: 'showGeneratedCode',
            algorithm: algorithmName,
            language: language,
            code: code
        });
    }

    static getAlgorithmTemplate(algorithmName, language) {
        const templates = {
            javascript: {
                quicksort: `
function quickSort(arr, low = 0, high = arr.length - 1) {
    if (low < high) {
        const pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
    return arr;
}

function partition(arr, low, high) {
    const pivot = arr[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
    }
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    return i + 1;
}`,
                mergesort: `
function mergeSort(arr) {
    if (arr.length <= 1) return arr;

    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));

    return merge(left, right);
}

function merge(left, right) {
    let result = [];
    let i = 0, j = 0;

    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) {
            result.push(left[i]);
            i++;
        } else {
            result.push(right[j]);
            j++;
        }
    }

    return result.concat(left.slice(i)).concat(right.slice(j));
}`,
                binarysearch: `
function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;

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

    return -1;
}`
            }
        };

        return templates[language]?.[algorithmName] || `// Algoritmo ${algorithmName} não disponível para ${language}`;
    }

    static getWebviewContent(code, language) {
        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>💡 Algorithm Recommender</title>
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(135deg, #1e1e1e 0%, #2d2d30 100%);
                    color: #fff;
                    padding: 20px;
                    line-height: 1.6;
                }
                .container { max-width: 1200px; margin: 0 auto; }

                .header {
                    text-align: center;
                    margin-bottom: 30px;
                    background: linear-gradient(45deg, #ffc107, #ff9800);
                    padding: 30px;
                    border-radius: 15px;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
                }
                .header h1 {
                    color: #1e1e1e;
                    font-size: 2.5em;
                    margin-bottom: 10px;
                    text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
                }
                .header p {
                    color: #1e1e1e;
                    font-size: 1.2em;
                    opacity: 0.8;
                }

                .input-section {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(10px);
                    padding: 25px;
                    border-radius: 15px;
                    margin: 20px 0;
                    box-shadow: 0 8px 32px rgba(0,0,0,0.1);
                    border: 1px solid rgba(255,255,255,0.2);
                }

                .controls {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 20px;
                    margin-bottom: 30px;
                }

                .control-group {
                    background: rgba(0,0,0,0.2);
                    padding: 20px;
                    border-radius: 10px;
                    border-left: 4px solid #ffc107;
                }

                .control-group h3 {
                    color: #ffc107;
                    margin-bottom: 15px;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }

                textarea {
                    width: 100%;
                    height: 150px;
                    background: rgba(0,0,0,0.3);
                    border: 1px solid #555;
                    border-radius: 8px;
                    color: #fff;
                    padding: 15px;
                    font-family: 'Courier New', monospace;
                    font-size: 14px;
                    resize: vertical;
                }

                select, input {
                    width: 100%;
                    background: rgba(0,0,0,0.3);
                    border: 1px solid #555;
                    border-radius: 8px;
                    color: #fff;
                    padding: 12px;
                    margin: 5px 0;
                }

                .btn {
                    background: linear-gradient(45deg, #ffc107, #ff9800);
                    color: #1e1e1e;
                    border: none;
                    padding: 12px 25px;
                    border-radius: 8px;
                    cursor: pointer;
                    font-size: 16px;
                    font-weight: bold;
                    transition: all 0.3s ease;
                    margin: 5px;
                }

                .btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 5px 15px rgba(255, 193, 7, 0.3);
                }

                .btn-primary { background: linear-gradient(45deg, #2196F3, #1976D2); color: white; }
                .btn-success { background: linear-gradient(45deg, #4CAF50, #45a049); color: white; }

                .recommendations-section {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(10px);
                    padding: 25px;
                    border-radius: 15px;
                    margin: 20px 0;
                    box-shadow: 0 8px 32px rgba(0,0,0,0.1);
                    border: 1px solid rgba(255,255,255,0.2);
                }

                .recommendations-section h3 {
                    color: #ffc107;
                    margin-bottom: 20px;
                    font-size: 1.5em;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }

                .recommendation-category {
                    margin: 25px 0;
                    background: rgba(0,0,0,0.2);
                    border-radius: 10px;
                    padding: 20px;
                    border-left: 4px solid #ffc107;
                }

                .category-title {
                    color: #ffc107;
                    font-size: 1.3em;
                    margin-bottom: 15px;
                    font-weight: bold;
                }

                .algorithm-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 15px;
                    margin-top: 15px;
                }

                .algorithm-card {
                    background: rgba(255,255,255,0.05);
                    border-radius: 8px;
                    padding: 20px;
                    transition: all 0.3s ease;
                    cursor: pointer;
                    border: 1px solid rgba(255,255,255,0.1);
                }

                .algorithm-card:hover {
                    background: rgba(255,255,255,0.1);
                    transform: translateY(-2px);
                    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                }

                .algorithm-name {
                    color: #4CAF50;
                    font-weight: bold;
                    font-size: 1.1em;
                    margin-bottom: 8px;
                }

                .algorithm-complexity {
                    color: #ffc107;
                    font-family: 'Courier New', monospace;
                    margin-bottom: 8px;
                }

                .algorithm-use {
                    color: #ccc;
                    font-size: 0.9em;
                    margin-bottom: 10px;
                }

                .code-preview {
                    background: rgba(0,0,0,0.4);
                    border-radius: 8px;
                    padding: 15px;
                    margin: 15px 0;
                    border-left: 4px solid #4CAF50;
                }

                .code-preview pre {
                    color: #fff;
                    font-family: 'Courier New', monospace;
                    font-size: 13px;
                    overflow-x: auto;
                    white-space: pre-wrap;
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
                }

                .loading {
                    display: inline-block;
                    width: 20px;
                    height: 20px;
                    border: 3px solid #f3f3f3;
                    border-top: 3px solid #ffc107;
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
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
                }

                .tabs {
                    display: flex;
                    background: rgba(0,0,0,0.2);
                    border-radius: 10px 10px 0 0;
                    overflow: hidden;
                }

                .tab {
                    flex: 1;
                    padding: 15px;
                    text-align: center;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    border-bottom: 3px solid transparent;
                }

                .tab.active {
                    background: rgba(255, 193, 7, 0.2);
                    border-bottom-color: #ffc107;
                    color: #ffc107;
                    font-weight: bold;
                }

                .tab:hover {
                    background: rgba(255,255,255,0.1);
                }

                .tab-content {
                    display: none;
                    padding: 20px;
                }

                .tab-content.active {
                    display: block;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>💡 Algorithm Recommender</h1>
                    <p>Sistema inteligente de recomendação de algoritmos com IA</p>
                </div>

                <div class="input-section">
                    <div class="tabs">
                        <div class="tab active" onclick="switchTab('analyze')">🔍 Analisar Código</div>
                        <div class="tab" onclick="switchTab('problem')">🎯 Resolver Problema</div>
                        <div class="tab" onclick="switchTab('compare')">⚖️ Comparar</div>
                    </div>

                    <div id="analyze-tab" class="tab-content active">
                        <div class="control-group">
                            <h3>🔍 Análise de Código</h3>
                            <textarea id="codeInput" placeholder="Cole seu código aqui para análise e recomendações...">${code || ''}</textarea>
                            <select id="languageSelect">
                                <option value="javascript">JavaScript</option>
                                <option value="python">Python</option>
                                <option value="java">Java</option>
                                <option value="cpp">C++</option>
                            </select>
                            <button class="btn" onclick="analyzeCode()">🚀 Analisar e Recomendar</button>
                        </div>
                    </div>

                    <div id="problem-tab" class="tab-content">
                        <div class="controls">
                            <div class="control-group">
                                <h3>🎯 Tipo de Problema</h3>
                                <select id="problemType">
                                    <option value="sorting">Ordenação</option>
                                    <option value="searching">Busca</option>
                                    <option value="graph">Grafos</option>
                                    <option value="dynamic">Programação Dinâmica</option>
                                    <option value="greedy">Algoritmos Gulosos</option>
                                    <option value="string">Manipulação de Strings</option>
                                </select>
                                <input id="dataSize" type="text" placeholder="Tamanho dos dados (ex: 10^6)">
                                <button class="btn btn-primary" onclick="analyzeProblem()">💡 Recomendar Algoritmo</button>
                            </div>
                            <div class="control-group">
                                <h3>📊 Restrições</h3>
                                <input id="timeConstraint" type="text" placeholder="Limite de tempo">
                                <input id="memoryConstraint" type="text" placeholder="Limite de memória">
                                <input id="stabilityNeed" type="text" placeholder="Precisa de estabilidade? (sim/não)">
                            </div>
                        </div>
                    </div>

                    <div id="compare-tab" class="tab-content">
                        <div class="control-group">
                            <h3>⚖️ Comparar Algoritmos</h3>
                            <input id="algorithm1" type="text" placeholder="Algoritmo 1">
                            <input id="algorithm2" type="text" placeholder="Algoritmo 2">
                            <input id="algorithm3" type="text" placeholder="Algoritmo 3 (opcional)">
                            <button class="btn btn-success" onclick="compareAlgorithms()">📊 Comparar</button>
                        </div>
                    </div>
                </div>

                <div id="results-container">
                    <div class="recommendations-section">
                        <h3>💡 Aguardando análise...</h3>
                        <p>Use as opções acima para obter recomendações personalizadas de algoritmos.</p>
                    </div>
                </div>
            </div>

            <div id="status-bar" class="status-bar">
                <span id="status-text">Pronto</span>
                <div class="loading" id="loading" style="display: none;"></div>
            </div>

            <script>
                const vscode = acquireVsCodeApi();

                function switchTab(tabName) {
                    // Hide all tabs
                    document.querySelectorAll('.tab-content').forEach(tab => {
                        tab.classList.remove('active');
                    });
                    document.querySelectorAll('.tab').forEach(tab => {
                        tab.classList.remove('active');
                    });

                    // Show selected tab
                    document.getElementById(tabName + '-tab').classList.add('active');
                    event.target.classList.add('active');
                }

                function analyzeCode() {
                    const code = document.getElementById('codeInput').value;
                    const language = document.getElementById('languageSelect').value;

                    if (!code.trim()) {
                        alert('Por favor, insira o código para análise');
                        return;
                    }

                    vscode.postMessage({
                        command: 'analyzeCode',
                        code: code,
                        language: language
                    });
                }

                function analyzeProblem() {
                    const problemType = document.getElementById('problemType').value;
                    const constraints = {
                        dataSize: document.getElementById('dataSize').value,
                        timeConstraint: document.getElementById('timeConstraint').value,
                        memoryConstraint: document.getElementById('memoryConstraint').value,
                        stabilityNeed: document.getElementById('stabilityNeed').value
                    };

                    vscode.postMessage({
                        command: 'analyzeProblem',
                        problemType: problemType,
                        constraints: constraints
                    });
                }

                function compareAlgorithms() {
                    const algorithms = [
                        document.getElementById('algorithm1').value,
                        document.getElementById('algorithm2').value,
                        document.getElementById('algorithm3').value
                    ].filter(a => a.trim());

                    if (algorithms.length < 2) {
                        alert('Por favor, insira pelo menos 2 algoritmos para comparação');
                        return;
                    }

                    vscode.postMessage({
                        command: 'compareAlgorithms',
                        algorithms: algorithms
                    });
                }

                function implementAlgorithm(algorithmName, language) {
                    vscode.postMessage({
                        command: 'implementAlgorithm',
                        algorithm: algorithmName,
                        language: language
                    });
                }

                function showStatus(message, showLoading = true) {
                    const statusBar = document.getElementById('status-bar');
                    const statusText = document.getElementById('status-text');
                    const loading = document.getElementById('loading');

                    statusText.textContent = message;
                    loading.style.display = showLoading ? 'inline-block' : 'none';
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
                    const resultsContainer = document.getElementById('results-container');

                    switch (message.command) {
                        case 'updateStatus':
                            showStatus(message.message, true);
                            break;

                        case 'showCodeRecommendations':
                            showStatus('✅ Recomendações geradas!', false);
                            resultsContainer.innerHTML = generateCodeRecommendationsHTML(message.recommendations);
                            break;

                        case 'showProblemRecommendations':
                            showStatus('✅ Soluções encontradas!', false);
                            resultsContainer.innerHTML = generateProblemRecommendationsHTML(message.recommendations);
                            break;

                        case 'showGeneratedCode':
                            showStatus('✅ Código gerado!', false);
                            showGeneratedCode(message.algorithm, message.language, message.code);
                            break;

                        case 'showError':
                            showStatus('❌ Erro na análise', false);
                            resultsContainer.innerHTML = '<div class="error">❌ Erro: ' + message.error + '</div>';
                            break;
                    }
                });

                function generateCodeRecommendationsHTML(recommendations) {
                    let html = '';

                    recommendations.forEach(category => {
                        html += \`
                            <div class="recommendations-section">
                                <div class="category-title">📊 \${category.category} - \${category.title}</div>
                                <p><strong>Complexidade Atual:</strong> \${category.current}</p>
                                <div class="algorithm-grid">
                        \`;

                        category.suggestions.forEach(suggestion => {
                            html += \`
                                <div class="algorithm-card" onclick="implementAlgorithm('\${suggestion.code}', 'javascript')">
                                    <div class="algorithm-name">\${suggestion.name}</div>
                                    <div class="algorithm-complexity">\${suggestion.complexity}</div>
                                    <div class="algorithm-use">\${suggestion.use}</div>
                                    <button class="btn btn-primary" onclick="event.stopPropagation(); implementAlgorithm('\${suggestion.code}', 'javascript')">
                                        💻 Gerar Código
                                    </button>
                                </div>
                            \`;
                        });

                        html += \`
                                </div>
                            </div>
                        \`;
                    });

                    return html;
                }

                function generateProblemRecommendationsHTML(recommendations) {
                    let html = \`
                        <div class="recommendations-section">
                            <h3>🎯 Soluções para: \${recommendations.problemType}</h3>
                            <div class="algorithm-grid">
                    \`;

                    recommendations.solutions.forEach(solution => {
                        html += \`
                            <div class="algorithm-card">
                                <div class="algorithm-name">\${solution.name}</div>
                                <div class="algorithm-complexity">Tempo: \${solution.complexity}</div>
                                <div class="algorithm-complexity">Memória: \${solution.memory || 'N/A'}</div>
                                <div class="algorithm-use">\${solution.use}</div>
                            </div>
                        \`;
                    });

                    html += \`
                            </div>
                        </div>
                    \`;

                    return html;
                }

                function showGeneratedCode(algorithm, language, code) {
                    const resultsContainer = document.getElementById('results-container');
                    resultsContainer.innerHTML += \`
                        <div class="recommendations-section">
                            <h3>💻 Código Gerado: \${algorithm} (\${language})</h3>
                            <div class="code-preview">
                                <pre>\${code}</pre>
                            </div>
                            <button class="btn" onclick="copyToClipboard(\\\`\${code}\\\`)">📋 Copiar Código</button>
                        </div>
                    \`;
                }

                function copyToClipboard(text) {
                    navigator.clipboard.writeText(text).then(() => {
                        showStatus('📋 Código copiado!', false);
                    });
                }
            </script>
        </body>
        </html>`;
    }
}

module.exports = AlgorithmRecommenderPanel;