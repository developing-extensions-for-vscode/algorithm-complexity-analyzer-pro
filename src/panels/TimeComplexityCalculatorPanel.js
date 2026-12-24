const vscode = require('vscode');

class TimeComplexityCalculatorPanel {
    static currentPanel = undefined;

    constructor(panel, extensionUri) {
        this._panel = panel;
        this._extensionUri = extensionUri;
        this._disposables = [];

        this._update();

        this._panel.onDidDispose(() => this.dispose(), null, this._disposables);
        this._panel.webview.onDidReceiveMessage(
            message => {
                switch (message.command) {
                    case 'calculateComplexity':
                        this._calculateTimeComplexity(message.code, message.language);
                        break;
                    case 'analyzeFunction':
                        this._analyzeFunctionComplexity(message.code, message.language);
                        break;
                    case 'generateProof':
                        this._generateMathematicalProof(message.code, message.language);
                        break;
                    case 'benchmarkComplexity':
                        this._generateBenchmarkData(message.code, message.language);
                        break;
                }
            },
            null,
            this._disposables
        );
    }

    static createOrShow(extensionUri) {
        const column = vscode.window.activeTextEditor
            ? vscode.window.activeTextEditor.viewColumn
            : undefined;

        if (TimeComplexityCalculatorPanel.currentPanel) {
            TimeComplexityCalculatorPanel.currentPanel._panel.reveal(column);
            return;
        }

        const panel = vscode.window.createWebviewPanel(
            'timeComplexityCalculator',
            '⏱️ Time Complexity Calculator',
            column || vscode.ViewColumn.One,
            {
                enableScripts: true,
                localResourceRoots: [
                    vscode.Uri.joinPath(extensionUri, 'media'),
                    vscode.Uri.joinPath(extensionUri, 'src')
                ]
            }
        );

        TimeComplexityCalculatorPanel.currentPanel = new TimeComplexityCalculatorPanel(panel, extensionUri);
    }

    static revive(panel, extensionUri) {
        TimeComplexityCalculatorPanel.currentPanel = new TimeComplexityCalculatorPanel(panel, extensionUri);
    }

    dispose() {
        TimeComplexityCalculatorPanel.currentPanel = undefined;

        this._panel.dispose();

        while (this._disposables.length) {
            const x = this._disposables.pop();
            if (x) {
                x.dispose();
            }
        }
    }

    _update() {
        const webview = this._panel.webview;
        this._panel.title = '⏱️ Time Complexity Calculator';
        this._panel.webview.html = this._getHtmlForWebview(webview);
    }

    _calculateTimeComplexity(code, language) {
        try {
            const analysis = this._performComplexityAnalysis(code, language);

            this._panel.webview.postMessage({
                command: 'complexityResult',
                result: analysis
            });
        } catch (error) {
            this._panel.webview.postMessage({
                command: 'error',
                message: `Erro na análise: ${error.message}`
            });
        }
    }

    _performComplexityAnalysis(code, language) {
        const lines = code.split('\n').map(line => line.trim()).filter(line => line.length > 0);

        let totalComplexity = 'O(1)';
        let detailedAnalysis = [];
        let nestedLoops = 0;
        let recursiveCalls = 0;
        let conditionals = 0;
        let functions = [];

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            const lineAnalysis = this._analyzeCodeLine(line, language, i + 1);

            if (lineAnalysis.type !== 'simple') {
                detailedAnalysis.push(lineAnalysis);
            }

            if (lineAnalysis.type === 'loop') {
                nestedLoops++;
            }
            if (lineAnalysis.type === 'recursion') {
                recursiveCalls++;
            }
            if (lineAnalysis.type === 'conditional') {
                conditionals++;
            }
            if (lineAnalysis.type === 'function') {
                functions.push(lineAnalysis);
            }
        }

        // Calcular complexidade total
        if (recursiveCalls > 0) {
            totalComplexity = 'O(2^n)'; // Assume exponential for recursive
        } else if (nestedLoops >= 3) {
            totalComplexity = 'O(n³)';
        } else if (nestedLoops >= 2) {
            totalComplexity = 'O(n²)';
        } else if (nestedLoops >= 1) {
            totalComplexity = 'O(n)';
        } else if (this._hasBinarySearchPattern(code)) {
            totalComplexity = 'O(log n)';
        }

        const mathematicalProof = this._generateComplexityProof(detailedAnalysis, totalComplexity);
        const optimization = this._suggestOptimizations(detailedAnalysis, totalComplexity);

        return {
            overallComplexity: totalComplexity,
            detailedAnalysis: detailedAnalysis,
            statistics: {
                totalLines: lines.length,
                loops: nestedLoops,
                recursiveCalls: recursiveCalls,
                conditionals: conditionals,
                functions: functions.length
            },
            mathematicalProof: mathematicalProof,
            bestCase: this._calculateBestCase(detailedAnalysis),
            averageCase: totalComplexity,
            worstCase: this._calculateWorstCase(detailedAnalysis),
            optimizationSuggestions: optimization
        };
    }

    _analyzeCodeLine(line, language, lineNumber) {
        // Detectar loops
        if (this._isLoop(line, language)) {
            const loopType = this._getLoopType(line, language);
            return {
                line: lineNumber,
                code: line,
                type: 'loop',
                complexity: 'O(n)',
                description: `${loopType} - Iteração linear`,
                impact: 'Aumenta complexidade em O(n)'
            };
        }

        // Detectar recursão
        if (this._isRecursion(line, language)) {
            return {
                line: lineNumber,
                code: line,
                type: 'recursion',
                complexity: 'O(2^n)',
                description: 'Chamada recursiva detectada',
                impact: 'Complexidade exponencial potencial'
            };
        }

        // Detectar condicionais
        if (this._isConditional(line, language)) {
            return {
                line: lineNumber,
                code: line,
                type: 'conditional',
                complexity: 'O(1)',
                description: 'Estrutura condicional',
                impact: 'Constante, não afeta ordem de crescimento'
            };
        }

        // Detectar funções
        if (this._isFunction(line, language)) {
            const funcName = this._getFunctionName(line, language);
            return {
                line: lineNumber,
                code: line,
                type: 'function',
                complexity: 'O(?)',
                description: `Função: ${funcName}`,
                impact: 'Complexidade depende da implementação da função'
            };
        }

        return {
            line: lineNumber,
            code: line,
            type: 'simple',
            complexity: 'O(1)',
            description: 'Operação simples',
            impact: 'Constante'
        };
    }

    _isLoop(line, language) {
        const patterns = {
            javascript: /(for|while|do)\s*\(/,
            python: /(for|while)\s+\w+/,
            java: /(for|while|do)\s*\(/,
            cpp: /(for|while|do)\s*\(/
        };
        return patterns[language]?.test(line) || false;
    }

    _getLoopType(line, language) {
        if (line.includes('for')) return 'Loop For';
        if (line.includes('while')) return 'Loop While';
        if (line.includes('do')) return 'Loop Do-While';
        return 'Loop';
    }

    _isRecursion(line, language) {
        // Procura por chamadas de função que podem ser recursivas
        return /\w+\s*\([^)]*\)/.test(line) && line.includes('return');
    }

    _isConditional(line, language) {
        const patterns = {
            javascript: /(if|else|switch|case)/,
            python: /(if|elif|else)/,
            java: /(if|else|switch|case)/,
            cpp: /(if|else|switch|case)/
        };
        return patterns[language]?.test(line) || false;
    }

    _isFunction(line, language) {
        const patterns = {
            javascript: /function\s+\w+\s*\(/,
            python: /def\s+\w+\s*\(/,
            java: /(public|private|protected)?\s*(static)?\s*\w+\s+\w+\s*\(/,
            cpp: /\w+\s+\w+\s*\([^)]*\)\s*\{/
        };
        return patterns[language]?.test(line) || false;
    }

    _getFunctionName(line, language) {
        const patterns = {
            javascript: /function\s+(\w+)\s*\(/,
            python: /def\s+(\w+)\s*\(/,
            java: /\w+\s+(\w+)\s*\(/,
            cpp: /\w+\s+(\w+)\s*\(/
        };
        const match = line.match(patterns[language]);
        return match ? match[1] : 'Função';
    }

    _hasBinarySearchPattern(code) {
        return code.includes('binary') || code.includes('Binary') ||
               (code.includes('mid') && code.includes('left') && code.includes('right'));
    }

    _generateComplexityProof(analysis, totalComplexity) {
        let proof = [];

        proof.push("📐 **Prova Matemática da Complexidade:**");
        proof.push("");

        const loops = analysis.filter(a => a.type === 'loop');
        const recursions = analysis.filter(a => a.type === 'recursion');

        if (recursions.length > 0) {
            proof.push("🔄 **Análise de Recursão:**");
            proof.push("T(n) = T(n-1) + O(1) → T(n) = O(2^n)");
            proof.push("Cada chamada recursiva dobra o número de operações.");
            proof.push("");
        }

        if (loops.length > 0) {
            proof.push("🔁 **Análise de Loops:**");
            if (loops.length === 1) {
                proof.push("Um loop simples: O(n)");
            } else if (loops.length === 2) {
                proof.push("Loops aninhados: O(n) × O(n) = O(n²)");
            } else {
                proof.push(`${loops.length} loops aninhados: O(n^${loops.length})`);
            }
            proof.push("");
        }

        proof.push(`🎯 **Complexidade Final:** ${totalComplexity}`);

        return proof.join('\n');
    }

    _calculateBestCase(analysis) {
        const loops = analysis.filter(a => a.type === 'loop');
        if (loops.length === 0) return 'O(1)';
        return 'O(log n)'; // Melhor caso geralmente é logarítmico
    }

    _calculateWorstCase(analysis) {
        const recursions = analysis.filter(a => a.type === 'recursion');
        const loops = analysis.filter(a => a.type === 'loop');

        if (recursions.length > 0) return 'O(2^n)';
        if (loops.length >= 3) return 'O(n³)';
        if (loops.length >= 2) return 'O(n²)';
        if (loops.length >= 1) return 'O(n)';
        return 'O(1)';
    }

    _suggestOptimizations(analysis, complexity) {
        let suggestions = [];

        const loops = analysis.filter(a => a.type === 'loop');
        const recursions = analysis.filter(a => a.type === 'recursion');

        if (recursions.length > 0) {
            suggestions.push("💡 Considere memoização para otimizar chamadas recursivas");
            suggestions.push("💡 Implemente versão iterativa se possível");
        }

        if (loops.length >= 2) {
            suggestions.push("💡 Analise se loops aninhados podem ser otimizados");
            suggestions.push("💡 Considere algoritmos mais eficientes (ordenação, busca)");
        }

        if (complexity === 'O(n²)') {
            suggestions.push("💡 Para ordenação, considere Merge Sort ou Quick Sort");
            suggestions.push("💡 Para busca, considere estruturas de dados como Hash Tables");
        }

        if (suggestions.length === 0) {
            suggestions.push("✅ Código já possui boa complexidade!");
        }

        return suggestions;
    }

    _analyzeFunctionComplexity(code, language) {
        const functions = this._extractFunctions(code, language);
        const analysis = functions.map(func => ({
            name: func.name,
            complexity: this._calculateFunctionComplexity(func.body, language),
            lines: func.lines,
            parameters: func.parameters
        }));

        this._panel.webview.postMessage({
            command: 'functionAnalysis',
            result: analysis
        });
    }

    _extractFunctions(code, language) {
        const lines = code.split('\n');
        const functions = [];

        // Implementação simplificada para detectar funções
        lines.forEach((line, index) => {
            if (this._isFunction(line, language)) {
                const name = this._getFunctionName(line, language);
                functions.push({
                    name: name,
                    body: line,
                    lines: [index + 1],
                    parameters: this._extractParameters(line, language)
                });
            }
        });

        return functions;
    }

    _extractParameters(line, language) {
        const match = line.match(/\(([^)]*)\)/);
        return match ? match[1].split(',').map(p => p.trim()).filter(p => p) : [];
    }

    _calculateFunctionComplexity(functionBody, language) {
        return this._performComplexityAnalysis(functionBody, language).overallComplexity;
    }

    _generateMathematicalProof(code, language) {
        const analysis = this._performComplexityAnalysis(code, language);

        this._panel.webview.postMessage({
            command: 'mathematicalProof',
            result: {
                proof: analysis.mathematicalProof,
                complexity: analysis.overallComplexity,
                steps: analysis.detailedAnalysis
            }
        });
    }

    _generateBenchmarkData(code, language) {
        const inputSizes = [10, 100, 1000, 10000];
        const complexity = this._performComplexityAnalysis(code, language).overallComplexity;

        const benchmarkData = inputSizes.map(size => {
            let operations;

            switch (complexity) {
                case 'O(1)':
                    operations = 1;
                    break;
                case 'O(log n)':
                    operations = Math.log2(size);
                    break;
                case 'O(n)':
                    operations = size;
                    break;
                case 'O(n log n)':
                    operations = size * Math.log2(size);
                    break;
                case 'O(n²)':
                    operations = size * size;
                    break;
                case 'O(n³)':
                    operations = size * size * size;
                    break;
                case 'O(2^n)':
                    operations = Math.pow(2, Math.min(size, 20)); // Limitado para evitar overflow
                    break;
                default:
                    operations = size;
            }

            return {
                inputSize: size,
                estimatedOperations: Math.round(operations),
                estimatedTime: `${(operations / 1000000).toFixed(3)}ms` // Assume 1M ops/ms
            };
        });

        this._panel.webview.postMessage({
            command: 'benchmarkData',
            result: {
                complexity: complexity,
                data: benchmarkData
            }
        });
    }

    _getHtmlForWebview(webview) {
        return `<!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Time Complexity Calculator</title>
            <style>
                body {
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
                    margin: 0;
                    padding: 20px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: #ffffff;
                    min-height: 100vh;
                }

                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 20px;
                    padding: 30px;
                    backdrop-filter: blur(10px);
                    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
                }

                .header {
                    text-align: center;
                    margin-bottom: 30px;
                }

                .header h1 {
                    font-size: 2.5em;
                    margin: 0;
                    background: linear-gradient(45deg, #ffd700, #ffed4e);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .input-section {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 15px;
                    padding: 25px;
                    margin-bottom: 25px;
                }

                .form-group {
                    margin-bottom: 20px;
                }

                label {
                    display: block;
                    margin-bottom: 8px;
                    font-weight: 600;
                    color: #ffffff;
                }

                textarea, select, button {
                    width: 100%;
                    padding: 12px;
                    border: none;
                    border-radius: 10px;
                    font-size: 14px;
                    background: rgba(255, 255, 255, 0.9);
                    color: #333;
                    box-sizing: border-box;
                }

                textarea {
                    height: 200px;
                    font-family: 'Courier New', monospace;
                    resize: vertical;
                }

                .button-group {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 15px;
                    margin-top: 20px;
                }

                button {
                    background: linear-gradient(45deg, #667eea, #764ba2);
                    color: white;
                    border: none;
                    padding: 15px 25px;
                    border-radius: 10px;
                    cursor: pointer;
                    font-weight: 600;
                    transition: all 0.3s ease;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                }

                button:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
                }

                .results-section {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 15px;
                    padding: 25px;
                    margin-top: 25px;
                    display: none;
                }

                .complexity-badge {
                    display: inline-block;
                    padding: 8px 16px;
                    border-radius: 20px;
                    font-weight: bold;
                    margin: 5px;
                    text-align: center;
                }

                .o-1 { background: #4CAF50; }
                .o-log-n { background: #8BC34A; }
                .o-n { background: #FFC107; color: #333; }
                .o-n-log-n { background: #FF9800; }
                .o-n2 { background: #FF5722; }
                .o-n3 { background: #F44336; }
                .o-2n { background: #9C27B0; }

                .analysis-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 20px;
                    margin-top: 20px;
                }

                .analysis-card {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 10px;
                    padding: 20px;
                    border-left: 4px solid #ffd700;
                }

                .line-analysis {
                    background: rgba(255, 255, 255, 0.05);
                    border-radius: 8px;
                    padding: 15px;
                    margin: 10px 0;
                    border-left: 3px solid #667eea;
                }

                .proof-section {
                    background: rgba(255, 255, 255, 0.05);
                    border-radius: 10px;
                    padding: 20px;
                    margin: 15px 0;
                    font-family: monospace;
                    white-space: pre-line;
                }

                .benchmark-table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 15px;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 10px;
                    overflow: hidden;
                }

                .benchmark-table th,
                .benchmark-table td {
                    padding: 12px;
                    text-align: center;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                }

                .benchmark-table th {
                    background: rgba(255, 255, 255, 0.2);
                    font-weight: bold;
                }

                .error-message {
                    background: #f44336;
                    color: white;
                    padding: 15px;
                    border-radius: 10px;
                    margin: 15px 0;
                    display: none;
                }

                .loading {
                    text-align: center;
                    padding: 20px;
                    display: none;
                }

                .loading::after {
                    content: '';
                    display: inline-block;
                    width: 20px;
                    height: 20px;
                    border: 3px solid rgba(255, 255, 255, 0.3);
                    border-radius: 50%;
                    border-top-color: #ffffff;
                    animation: spin 1s ease-in-out infinite;
                }

                @keyframes spin {
                    to { transform: rotate(360deg); }
                }

                .optimization-list {
                    list-style: none;
                    padding: 0;
                }

                .optimization-list li {
                    background: rgba(255, 255, 255, 0.1);
                    margin: 8px 0;
                    padding: 12px;
                    border-radius: 8px;
                    border-left: 3px solid #4CAF50;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>⏱️ Time Complexity Calculator</h1>
                    <p>Análise Matemática Precisa de Complexidade Temporal</p>
                </div>

                <div class="input-section">
                    <div class="form-group">
                        <label for="codeInput">📝 Código para Análise:</label>
                        <textarea id="codeInput" placeholder="Cole seu código aqui...">function bubbleSort(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    return arr;
}</textarea>
                    </div>

                    <div class="form-group">
                        <label for="languageSelect">🔧 Linguagem:</label>
                        <select id="languageSelect">
                            <option value="javascript">JavaScript</option>
                            <option value="python">Python</option>
                            <option value="java">Java</option>
                            <option value="cpp">C++</option>
                        </select>
                    </div>

                    <div class="button-group">
                        <button onclick="calculateComplexity()">📊 Calcular Complexidade</button>
                        <button onclick="analyzeFunction()">🔍 Analisar Funções</button>
                        <button onclick="generateProof()">📐 Prova Matemática</button>
                        <button onclick="benchmarkComplexity()">⚡ Benchmark</button>
                    </div>
                </div>

                <div class="loading" id="loading">
                    <p>Analisando complexidade...</p>
                </div>

                <div class="error-message" id="errorMessage"></div>

                <div class="results-section" id="resultsSection">
                    <h2>📈 Resultados da Análise</h2>
                    <div id="resultsContent"></div>
                </div>
            </div>

            <script>
                const vscode = acquireVsCodeApi();

                function showLoading() {
                    document.getElementById('loading').style.display = 'block';
                    document.getElementById('resultsSection').style.display = 'none';
                    document.getElementById('errorMessage').style.display = 'none';
                }

                function hideLoading() {
                    document.getElementById('loading').style.display = 'none';
                }

                function showError(message) {
                    const errorDiv = document.getElementById('errorMessage');
                    errorDiv.textContent = message;
                    errorDiv.style.display = 'block';
                    hideLoading();
                }

                function showResults(content) {
                    document.getElementById('resultsContent').innerHTML = content;
                    document.getElementById('resultsSection').style.display = 'block';
                    hideLoading();
                }

                function getComplexityClass(complexity) {
                    const mapping = {
                        'O(1)': 'o-1',
                        'O(log n)': 'o-log-n',
                        'O(n)': 'o-n',
                        'O(n log n)': 'o-n-log-n',
                        'O(n²)': 'o-n2',
                        'O(n³)': 'o-n3',
                        'O(2^n)': 'o-2n'
                    };
                    return mapping[complexity] || 'o-n';
                }

                function calculateComplexity() {
                    const code = document.getElementById('codeInput').value;
                    const language = document.getElementById('languageSelect').value;

                    if (!code.trim()) {
                        showError('Por favor, insira o código para análise.');
                        return;
                    }

                    showLoading();
                    vscode.postMessage({
                        command: 'calculateComplexity',
                        code: code,
                        language: language
                    });
                }

                function analyzeFunction() {
                    const code = document.getElementById('codeInput').value;
                    const language = document.getElementById('languageSelect').value;

                    if (!code.trim()) {
                        showError('Por favor, insira o código para análise.');
                        return;
                    }

                    showLoading();
                    vscode.postMessage({
                        command: 'analyzeFunction',
                        code: code,
                        language: language
                    });
                }

                function generateProof() {
                    const code = document.getElementById('codeInput').value;
                    const language = document.getElementById('languageSelect').value;

                    if (!code.trim()) {
                        showError('Por favor, insira o código para análise.');
                        return;
                    }

                    showLoading();
                    vscode.postMessage({
                        command: 'generateProof',
                        code: code,
                        language: language
                    });
                }

                function benchmarkComplexity() {
                    const code = document.getElementById('codeInput').value;
                    const language = document.getElementById('languageSelect').value;

                    if (!code.trim()) {
                        showError('Por favor, insira o código para análise.');
                        return;
                    }

                    showLoading();
                    vscode.postMessage({
                        command: 'benchmarkComplexity',
                        code: code,
                        language: language
                    });
                }

                window.addEventListener('message', event => {
                    const message = event.data;

                    switch (message.command) {
                        case 'complexityResult':
                            displayComplexityResult(message.result);
                            break;
                        case 'functionAnalysis':
                            displayFunctionAnalysis(message.result);
                            break;
                        case 'mathematicalProof':
                            displayMathematicalProof(message.result);
                            break;
                        case 'benchmarkData':
                            displayBenchmarkData(message.result);
                            break;
                        case 'error':
                            showError(message.message);
                            break;
                    }
                });

                function displayComplexityResult(result) {
                    const complexityClass = getComplexityClass(result.overallComplexity);

                    let html = \`
                        <div class="analysis-grid">
                            <div class="analysis-card">
                                <h3>🎯 Complexidade Geral</h3>
                                <div class="complexity-badge \${complexityClass}">
                                    \${result.overallComplexity}
                                </div>
                                <p><strong>Melhor Caso:</strong> \${result.bestCase}</p>
                                <p><strong>Caso Médio:</strong> \${result.averageCase}</p>
                                <p><strong>Pior Caso:</strong> \${result.worstCase}</p>
                            </div>

                            <div class="analysis-card">
                                <h3>📊 Estatísticas</h3>
                                <p>📝 <strong>Total de Linhas:</strong> \${result.statistics.totalLines}</p>
                                <p>🔁 <strong>Loops:</strong> \${result.statistics.loops}</p>
                                <p>🔄 <strong>Recursões:</strong> \${result.statistics.recursiveCalls}</p>
                                <p>🔀 <strong>Condicionais:</strong> \${result.statistics.conditionals}</p>
                                <p>⚙️ <strong>Funções:</strong> \${result.statistics.functions}</p>
                            </div>
                        </div>

                        <div class="analysis-card">
                            <h3>🔍 Análise Detalhada por Linha</h3>
                            \${result.detailedAnalysis.map(analysis => \`
                                <div class="line-analysis">
                                    <p><strong>Linha \${analysis.line}:</strong> \${analysis.description}</p>
                                    <code>\${analysis.code}</code>
                                    <p><span class="complexity-badge \${getComplexityClass(analysis.complexity)}">\${analysis.complexity}</span></p>
                                    <p><em>\${analysis.impact}</em></p>
                                </div>
                            \`).join('')}
                        </div>

                        <div class="analysis-card">
                            <h3>💡 Sugestões de Otimização</h3>
                            <ul class="optimization-list">
                                \${result.optimizationSuggestions.map(suggestion => \`
                                    <li>\${suggestion}</li>
                                \`).join('')}
                            </ul>
                        </div>
                    \`;

                    showResults(html);
                }

                function displayFunctionAnalysis(result) {
                    let html = \`
                        <div class="analysis-card">
                            <h3>⚙️ Análise de Funções</h3>
                            \${result.map(func => \`
                                <div class="line-analysis">
                                    <h4>🔧 \${func.name}</h4>
                                    <p><strong>Complexidade:</strong> <span class="complexity-badge \${getComplexityClass(func.complexity)}">\${func.complexity}</span></p>
                                    <p><strong>Parâmetros:</strong> \${func.parameters.join(', ') || 'Nenhum'}</p>
                                    <p><strong>Linhas:</strong> \${func.lines.join(', ')}</p>
                                </div>
                            \`).join('')}
                        </div>
                    \`;

                    showResults(html);
                }

                function displayMathematicalProof(result) {
                    let html = \`
                        <div class="analysis-card">
                            <h3>📐 Prova Matemática</h3>
                            <div class="complexity-badge \${getComplexityClass(result.complexity)}">
                                \${result.complexity}
                            </div>
                            <div class="proof-section">
                                \${result.proof}
                            </div>
                        </div>

                        <div class="analysis-card">
                            <h3>🔍 Passos da Análise</h3>
                            \${result.steps.map((step, index) => \`
                                <div class="line-analysis">
                                    <p><strong>Passo \${index + 1}:</strong> \${step.description}</p>
                                    <p><span class="complexity-badge \${getComplexityClass(step.complexity)}">\${step.complexity}</span></p>
                                </div>
                            \`).join('')}
                        </div>
                    \`;

                    showResults(html);
                }

                function displayBenchmarkData(result) {
                    let html = \`
                        <div class="analysis-card">
                            <h3>⚡ Análise de Performance</h3>
                            <p><strong>Complexidade:</strong> <span class="complexity-badge \${getComplexityClass(result.complexity)}">\${result.complexity}</span></p>

                            <table class="benchmark-table">
                                <thead>
                                    <tr>
                                        <th>Tamanho da Entrada</th>
                                        <th>Operações Estimadas</th>
                                        <th>Tempo Estimado</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    \${result.data.map(row => \`
                                        <tr>
                                            <td>\${row.inputSize.toLocaleString()}</td>
                                            <td>\${row.estimatedOperations.toLocaleString()}</td>
                                            <td>\${row.estimatedTime}</td>
                                        </tr>
                                    \`).join('')}
                                </tbody>
                            </table>
                        </div>
                    \`;

                    showResults(html);
                }
            </script>
        </body>
        </html>`;
    }
}

module.exports = TimeComplexityCalculatorPanel;