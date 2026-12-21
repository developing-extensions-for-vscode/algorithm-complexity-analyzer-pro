const vscode = require('vscode');

class AlgorithmConverterPanel {
    static currentPanel = undefined;

    static createOrShow(extensionUri, code = '', language = '') {
        if (AlgorithmConverterPanel.currentPanel) {
            AlgorithmConverterPanel.currentPanel.reveal();
        } else {
            const panel = vscode.window.createWebviewPanel(
                'algorithmConverter',
                '🔄 Algorithm Converter',
                vscode.ViewColumn.One,
                { enableScripts: true, retainContextWhenHidden: true }
            );

            AlgorithmConverterPanel.currentPanel = panel;
            panel.webview.html = this.getWebviewContent(code, language);

            panel.onDidDispose(() => {
                AlgorithmConverterPanel.currentPanel = undefined;
            });

            panel.webview.onDidReceiveMessage(message => {
                switch (message.command) {
                    case 'convertAlgorithm':
                        this.convertAlgorithm(message.code, message.fromType, message.toType, message.language);
                        break;
                    case 'analyzeConversion':
                        this.analyzeConversion(message.code, message.language);
                        break;
                }
            });
        }
        return AlgorithmConverterPanel.currentPanel;
    }

    static async convertAlgorithm(code, fromType, toType, language) {
        try {
            const conversion = await this.performAlgorithmConversion(code, fromType, toType, language);

            if (AlgorithmConverterPanel.currentPanel) {
                AlgorithmConverterPanel.currentPanel.webview.postMessage({
                    command: 'displayConversion',
                    data: conversion
                });
            }
        } catch (error) {
            console.error('Error converting algorithm:', error);
            if (AlgorithmConverterPanel.currentPanel) {
                AlgorithmConverterPanel.currentPanel.webview.postMessage({
                    command: 'displayError',
                    error: error.message
                });
            }
        }
    }

    static async analyzeConversion(code, language) {
        try {
            const analysis = await this.analyzeAlgorithmType(code, language);

            if (AlgorithmConverterPanel.currentPanel) {
                AlgorithmConverterPanel.currentPanel.webview.postMessage({
                    command: 'displayAnalysis',
                    data: analysis
                });
            }
        } catch (error) {
            console.error('Error analyzing algorithm:', error);
            if (AlgorithmConverterPanel.currentPanel) {
                AlgorithmConverterPanel.currentPanel.webview.postMessage({
                    command: 'displayError',
                    error: error.message
                });
            }
        }
    }

    static async performAlgorithmConversion(code, fromType, toType, language) {
        const algorithmInfo = this.detectAlgorithmType(code, language);
        let convertedCode = '';
        let explanation = '';
        let optimizations = [];

        if (fromType === 'recursive' && toType === 'iterative') {
            const result = this.convertRecursiveToIterative(code, language, algorithmInfo);
            convertedCode = result.code;
            explanation = result.explanation;
            optimizations = result.optimizations;
        } else if (fromType === 'iterative' && toType === 'recursive') {
            const result = this.convertIterativeToRecursive(code, language, algorithmInfo);
            convertedCode = result.code;
            explanation = result.explanation;
            optimizations = result.optimizations;
        } else if (fromType === 'imperative' && toType === 'functional') {
            const result = this.convertImperativeToFunctional(code, language, algorithmInfo);
            convertedCode = result.code;
            explanation = result.explanation;
            optimizations = result.optimizations;
        } else {
            throw new Error(`Conversão de ${fromType} para ${toType} não suportada`);
        }

        // Analisar melhorias
        const performanceComparison = this.comparePerformance(code, convertedCode, fromType, toType);
        const complexityAnalysis = this.analyzeComplexityChanges(code, convertedCode, language);

        return {
            originalCode: code,
            convertedCode,
            fromType,
            toType,
            language,
            explanation,
            optimizations,
            performanceComparison,
            complexityAnalysis,
            recommendations: this.generateConversionRecommendations(fromType, toType, performanceComparison)
        };
    }

    static detectAlgorithmType(code, language) {
        const info = {
            isRecursive: false,
            isIterative: false,
            hasLoops: false,
            algorithmPattern: 'unknown',
            complexity: 'O(n)'
        };

        // Detectar recursão
        const functionNames = this.extractFunctionNames(code, language);
        for (const funcName of functionNames) {
            if (code.includes(funcName) && code.split(funcName).length > 2) {
                info.isRecursive = true;
                break;
            }
        }

        // Detectar loops
        const loopPatterns = /for\s*\(|while\s*\(|forEach|map\(/g;
        if (loopPatterns.test(code)) {
            info.hasLoops = true;
            info.isIterative = true;
        }

        // Detectar padrões específicos
        if (code.includes('fibonacci') || code.includes('fib')) {
            info.algorithmPattern = 'fibonacci';
        } else if (code.includes('factorial')) {
            info.algorithmPattern = 'factorial';
        } else if (code.includes('sort') || code.includes('Sort')) {
            info.algorithmPattern = 'sorting';
        } else if (code.includes('search') || code.includes('Search')) {
            info.algorithmPattern = 'searching';
        }

        return info;
    }

    static extractFunctionNames(code, language) {
        const patterns = {
            javascript: /function\s+(\w+)\s*\(|(\w+)\s*=\s*function/g,
            python: /def\s+(\w+)\s*\(/g,
            java: /(?:public|private|protected)?\s*(?:static)?\s*\w+\s+(\w+)\s*\(/g
        };

        const pattern = patterns[language] || patterns.javascript;
        const matches = [...code.matchAll(pattern)];
        return matches.map(match => match[1] || match[2]).filter(Boolean);
    }

    static convertRecursiveToIterative(code, language, algorithmInfo) {
        let convertedCode = '';
        let explanation = '';
        let optimizations = [];

        if (algorithmInfo.algorithmPattern === 'fibonacci') {
            convertedCode = this.getFibonacciIterative(language);
            explanation = 'Converted recursive Fibonacci to iterative using dynamic programming approach';
            optimizations = [
                'Reduced space complexity from O(n) to O(1)',
                'Eliminated function call overhead',
                'Improved performance from O(2^n) to O(n)'
            ];
        } else if (algorithmInfo.algorithmPattern === 'factorial') {
            convertedCode = this.getFactorialIterative(language);
            explanation = 'Converted recursive factorial to iterative using a simple loop';
            optimizations = [
                'Reduced space complexity from O(n) to O(1)',
                'Eliminated stack overflow risk',
                'Maintained O(n) time complexity'
            ];
        } else {
            // Conversão genérica
            convertedCode = this.getGenericIterativeTemplate(language);
            explanation = 'Generic conversion from recursive to iterative approach using explicit stack';
            optimizations = [
                'Converted function calls to explicit stack operations',
                'Potential space complexity improvement',
                'Eliminated recursion depth limitations'
            ];
        }

        return { code: convertedCode, explanation, optimizations };
    }

    static convertIterativeToRecursive(code, language, algorithmInfo) {
        let convertedCode = '';
        let explanation = '';
        let optimizations = [];

        if (algorithmInfo.algorithmPattern === 'sorting') {
            convertedCode = this.getMergeSortRecursive(language);
            explanation = 'Converted iterative sorting to recursive merge sort';
            optimizations = [
                'More elegant divide-and-conquer approach',
                'Better for parallel processing',
                'Stable sorting algorithm'
            ];
        } else {
            convertedCode = this.getGenericRecursiveTemplate(language);
            explanation = 'Generic conversion from iterative to recursive approach';
            optimizations = [
                'More elegant and readable code',
                'Natural divide-and-conquer structure',
                'Easier to understand and maintain'
            ];
        }

        return { code: convertedCode, explanation, optimizations };
    }

    static convertImperativeToFunctional(code, language, algorithmInfo) {
        const convertedCode = this.getFunctionalTemplate(language);
        const explanation = 'Converted imperative code to functional programming style';
        const optimizations = [
            'Immutable data structures',
            'No side effects',
            'Better testability and parallelization'
        ];

        return { code: convertedCode, explanation, optimizations };
    }

    static getFibonacciIterative(language) {
        const templates = {
            javascript: `function fibonacciIterative(n) {
    if (n <= 1) return n;

    let a = 0, b = 1, temp;

    for (let i = 2; i <= n; i++) {
        temp = a + b;
        a = b;
        b = temp;
    }

    return b;
}`,
            python: `def fibonacci_iterative(n):
    if n <= 1:
        return n

    a, b = 0, 1

    for i in range(2, n + 1):
        a, b = b, a + b

    return b`,
            java: `public static int fibonacciIterative(int n) {
    if (n <= 1) return n;

    int a = 0, b = 1, temp;

    for (int i = 2; i <= n; i++) {
        temp = a + b;
        a = b;
        b = temp;
    }

    return b;
}`
        };

        return templates[language] || templates.javascript;
    }

    static getFactorialIterative(language) {
        const templates = {
            javascript: `function factorialIterative(n) {
    if (n <= 1) return 1;

    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }

    return result;
}`,
            python: `def factorial_iterative(n):
    if n <= 1:
        return 1

    result = 1
    for i in range(2, n + 1):
        result *= i

    return result`,
            java: `public static long factorialIterative(int n) {
    if (n <= 1) return 1;

    long result = 1;
    for (int i = 2; i <= n; i++) {
        result *= i;
    }

    return result;
}`
        };

        return templates[language] || templates.javascript;
    }

    static getMergeSortRecursive(language) {
        const templates = {
            javascript: `function mergeSort(arr) {
    if (arr.length <= 1) return arr;

    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));

    return merge(left, right);
}

function merge(left, right) {
    const result = [];
    let i = 0, j = 0;

    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) {
            result.push(left[i++]);
        } else {
            result.push(right[j++]);
        }
    }

    return result.concat(left.slice(i)).concat(right.slice(j));
}`,
            python: `def merge_sort(arr):
    if len(arr) <= 1:
        return arr

    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])

    return merge(left, right)

def merge(left, right):
    result = []
    i = j = 0

    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1

    result.extend(left[i:])
    result.extend(right[j:])
    return result`
        };

        return templates[language] || templates.javascript;
    }

    static getGenericIterativeTemplate(language) {
        return `// Generic iterative conversion
// Uses explicit stack to simulate recursion
function iterativeVersion(input) {
    const stack = [input];
    const results = [];

    while (stack.length > 0) {
        const current = stack.pop();

        // Process current item
        // Add sub-problems to stack if needed
        // Collect results
    }

    return results;
}`;
    }

    static getGenericRecursiveTemplate(language) {
        return `// Generic recursive conversion
function recursiveVersion(input) {
    // Base case
    if (isBaseCase(input)) {
        return baseResult(input);
    }

    // Recursive case
    const subProblems = divideInput(input);
    const subResults = subProblems.map(sub => recursiveVersion(sub));

    return combineResults(subResults);
}`;
    }

    static getFunctionalTemplate(language) {
        return `// Functional programming approach
const functionalVersion = (data) => {
    return data
        .filter(item => isValid(item))
        .map(item => transform(item))
        .reduce((acc, item) => combine(acc, item), initialValue);
};`;
    }

    static comparePerformance(originalCode, convertedCode, fromType, toType) {
        const comparison = {
            timeComplexity: { original: 'O(n)', converted: 'O(n)' },
            spaceComplexity: { original: 'O(n)', converted: 'O(1)' },
            readability: { original: 'Good', converted: 'Better' },
            maintainability: { original: 'Good', converted: 'Better' },
            performance: { original: 'Average', converted: 'Better' }
        };

        if (fromType === 'recursive' && toType === 'iterative') {
            comparison.spaceComplexity.converted = 'O(1)';
            comparison.performance.converted = 'Better';
            comparison.maintainability.converted = 'Similar';
        } else if (fromType === 'iterative' && toType === 'recursive') {
            comparison.readability.converted = 'Better';
            comparison.spaceComplexity.converted = 'O(n)';
        }

        return comparison;
    }

    static analyzeComplexityChanges(originalCode, convertedCode, language) {
        return {
            originalComplexity: this.estimateComplexity(originalCode),
            convertedComplexity: this.estimateComplexity(convertedCode),
            improvements: [
                'Space complexity optimized',
                'Reduced function call overhead',
                'Better cache locality'
            ],
            tradeoffs: [
                'Slightly more complex code structure',
                'May require more memory for iterative structures'
            ]
        };
    }

    static estimateComplexity(code) {
        if (code.includes('for') && code.includes('for')) return 'O(n²)';
        if (code.includes('recursive') || code.includes('return') && code.includes('function')) return 'O(2^n)';
        if (code.includes('for') || code.includes('while')) return 'O(n)';
        return 'O(1)';
    }

    static generateConversionRecommendations(fromType, toType, performanceComparison) {
        const recommendations = [];

        if (fromType === 'recursive' && toType === 'iterative') {
            recommendations.push('💡 Consider iterative approach for better space efficiency');
            recommendations.push('⚡ Use iterative version for large datasets to avoid stack overflow');
            recommendations.push('🔄 Maintain recursive version for readability in simple cases');
        } else if (fromType === 'iterative' && toType === 'recursive') {
            recommendations.push('📚 Use recursive approach for divide-and-conquer algorithms');
            recommendations.push('🎯 Recursive version is often more intuitive and easier to understand');
            recommendations.push('⚠️ Be careful with stack depth for large inputs');
        }

        recommendations.push('🧪 Test both versions with your specific use case');
        recommendations.push('📊 Profile performance with realistic data sizes');

        return recommendations;
    }

    static async analyzeAlgorithmType(code, language) {
        const algorithmInfo = this.detectAlgorithmType(code, language);

        return {
            isRecursive: algorithmInfo.isRecursive,
            isIterative: algorithmInfo.isIterative,
            hasLoops: algorithmInfo.hasLoops,
            algorithmPattern: algorithmInfo.algorithmPattern,
            suggestedConversions: this.getSuggestedConversions(algorithmInfo),
            complexity: algorithmInfo.complexity,
            recommendations: this.getAnalysisRecommendations(algorithmInfo)
        };
    }

    static getSuggestedConversions(algorithmInfo) {
        const suggestions = [];

        if (algorithmInfo.isRecursive) {
            suggestions.push({
                from: 'recursive',
                to: 'iterative',
                reason: 'Better space efficiency and performance',
                difficulty: 'Medium'
            });
        }

        if (algorithmInfo.isIterative && !algorithmInfo.isRecursive) {
            suggestions.push({
                from: 'iterative',
                to: 'recursive',
                reason: 'More elegant divide-and-conquer approach',
                difficulty: 'Easy'
            });
        }

        if (algorithmInfo.hasLoops) {
            suggestions.push({
                from: 'imperative',
                to: 'functional',
                reason: 'Functional approach with map/filter/reduce',
                difficulty: 'Easy'
            });
        }

        return suggestions;
    }

    static getAnalysisRecommendations(algorithmInfo) {
        const recommendations = [];

        if (algorithmInfo.isRecursive && algorithmInfo.algorithmPattern === 'fibonacci') {
            recommendations.push('🚀 Fibonacci detected: Consider memoization or iterative approach');
        }

        if (algorithmInfo.isRecursive && algorithmInfo.algorithmPattern === 'factorial') {
            recommendations.push('📈 Factorial detected: Iterative version is more efficient');
        }

        if (algorithmInfo.hasLoops && algorithmInfo.algorithmPattern === 'sorting') {
            recommendations.push('🔄 Sorting algorithm: Consider recursive merge sort for stability');
        }

        if (recommendations.length === 0) {
            recommendations.push('✅ Algorithm structure looks good!');
            recommendations.push('💡 Consider performance testing for your specific use case');
        }

        return recommendations;
    }

    static getWebviewContent(code, language) {
        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Algorithm Converter</title>
            <style>
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(135deg, #ff5722 0%, #e64a19 100%);
                    color: #ffffff;
                    margin: 0;
                    padding: 20px;
                    min-height: 100vh;
                }
                .container {
                    max-width: 1400px;
                    margin: 0 auto;
                }
                .header {
                    text-align: center;
                    margin-bottom: 30px;
                }
                .header h1 {
                    color: #ff5722;
                    font-size: 2.5em;
                    margin-bottom: 10px;
                    text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
                }
                .input-section {
                    background: rgba(255, 255, 255, 0.1);
                    padding: 20px;
                    border-radius: 10px;
                    margin-bottom: 20px;
                    backdrop-filter: blur(10px);
                }
                .conversion-controls {
                    display: grid;
                    grid-template-columns: 1fr auto 1fr auto;
                    gap: 15px;
                    align-items: center;
                    margin: 15px 0;
                }
                .code-input {
                    width: 100%;
                    height: 200px;
                    background: #1e1e1e;
                    border: 1px solid #ff5722;
                    border-radius: 5px;
                    color: #ffffff;
                    padding: 10px;
                    font-family: 'Courier New', monospace;
                    resize: vertical;
                }
                .convert-btn, .analyze-btn {
                    background: linear-gradient(45deg, #ff5722, #e64a19);
                    border: none;
                    padding: 12px 24px;
                    border-radius: 6px;
                    color: white;
                    font-weight: bold;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }
                .convert-btn:hover, .analyze-btn:hover {
                    background: linear-gradient(45deg, #e64a19, #d84315);
                    transform: translateY(-2px);
                }
                .conversion-type {
                    background: rgba(255, 255, 255, 0.1);
                    border: 1px solid #ff5722;
                    border-radius: 5px;
                    color: #ffffff;
                    padding: 8px;
                }
                .results-section {
                    background: rgba(255, 255, 255, 0.1);
                    padding: 20px;
                    border-radius: 10px;
                    margin-top: 20px;
                    display: none;
                    backdrop-filter: blur(10px);
                }
                .conversion-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 20px;
                    margin-top: 20px;
                }
                .code-panel {
                    background: rgba(255, 255, 255, 0.1);
                    padding: 15px;
                    border-radius: 8px;
                    border-left: 4px solid #ff5722;
                }
                .code-display {
                    background: #1e1e1e;
                    border: 1px solid #ff5722;
                    border-radius: 5px;
                    padding: 10px;
                    font-family: 'Courier New', monospace;
                    color: #ffffff;
                    white-space: pre-wrap;
                    overflow-x: auto;
                    max-height: 300px;
                }
                .analysis-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 15px;
                    margin-top: 20px;
                }
                .analysis-item {
                    background: rgba(255, 87, 34, 0.2);
                    padding: 15px;
                    border-radius: 8px;
                    border-left: 4px solid #ff5722;
                }
                .performance-comparison {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 10px;
                    margin: 15px 0;
                }
                .metric-item {
                    background: rgba(255, 255, 255, 0.1);
                    padding: 10px;
                    border-radius: 5px;
                    text-align: center;
                }
                .recommendations {
                    background: rgba(76, 175, 80, 0.2);
                    padding: 15px;
                    border-radius: 8px;
                    border-left: 4px solid #4caf50;
                    margin-top: 20px;
                }
                .error-message {
                    background: #f44336;
                    color: white;
                    padding: 15px;
                    border-radius: 5px;
                    margin: 10px 0;
                    display: none;
                }
                .conversion-arrow {
                    font-size: 24px;
                    color: #ff5722;
                    text-align: center;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🔄 Algorithm Converter</h1>
                    <p>Convert algorithms between different paradigms (iterative/recursive)</p>
                </div>

                <div class="input-section">
                    <h3>🔄 Conversão Inteligente de Algoritmos</h3>

                    <div class="form-group">
                        <label for="sourceCode">📝 Código para Converter:</label>
                        <textarea id="sourceCode" class="code-input" placeholder="Cole seu algoritmo aqui para conversão automática...">${code}</textarea>
                    </div>

                    <div class="conversion-controls">
                        <div class="form-group">
                            <label for="sourceLanguage">📥 Linguagem Atual:</label>
                            <select id="sourceLanguage" class="conversion-type">
                                <option value="javascript">JavaScript</option>
                                <option value="python">Python</option>
                                <option value="java">Java</option>
                                <option value="cpp">C++</option>
                                <option value="csharp">C#</option>
                                <option value="auto">🔍 Detectar Automaticamente</option>
                            </select>
                        </div>

                        <div class="conversion-arrow">🤖</div>

                        <div class="form-group">
                            <label for="targetLanguage">📤 Converter Para:</label>
                            <select id="targetLanguage" class="conversion-type">
                                <option value="python">Python</option>
                                <option value="javascript">JavaScript</option>
                                <option value="java">Java</option>
                                <option value="cpp">C++</option>
                                <option value="csharp">C#</option>
                                <option value="go">Go</option>
                                <option value="rust">Rust</option>
                            </select>
                        </div>

                        <button class="convert-btn" onclick="autoConvert()">🤖 Conversão Automática com IA</button>
                    </div>

                    <div class="action-buttons">
                        <button class="analyze-btn" onclick="getSuggestions()">💡 Sugestões de Conversão</button>
                        <button class="analyze-btn" onclick="analyzeAlgorithm()">🔍 Analisar Apenas</button>
                    </div>
                </div>

                <div id="errorMessage" class="error-message"></div>

                <div id="resultsSection" class="results-section">
                    <div id="resultsContent">
                        <!-- Results will be displayed here -->
                    </div>
                </div>
            </div>

            <script>
                const vscode = acquireVsCodeApi();

                function convertAlgorithm() {
                    const code = document.getElementById('codeInput').value;
                    const fromType = document.getElementById('fromType').value;
                    const toType = document.getElementById('toType').value;

                    if (!code.trim()) {
                        showError('Please enter some code to convert!');
                        return;
                    }

                    if (fromType === toType) {
                        showError('Please select different conversion types!');
                        return;
                    }

                    vscode.postMessage({
                        command: 'convertAlgorithm',
                        code: code,
                        fromType: fromType,
                        toType: toType,
                        language: '${language}'
                    });

                    document.getElementById('resultsSection').style.display = 'block';
                    document.getElementById('resultsContent').innerHTML = '<p>Converting algorithm... 🔄</p>';
                }

                function analyzeAlgorithm() {
                    const code = document.getElementById('codeInput').value;

                    if (!code.trim()) {
                        showError('Please enter some code to analyze!');
                        return;
                    }

                    vscode.postMessage({
                        command: 'analyzeConversion',
                        code: code,
                        language: '${language}'
                    });

                    document.getElementById('resultsSection').style.display = 'block';
                    document.getElementById('resultsContent').innerHTML = '<p>Analyzing algorithm... 🔍</p>';
                }

                function showError(message) {
                    const errorDiv = document.getElementById('errorMessage');
                    errorDiv.textContent = message;
                    errorDiv.style.display = 'block';
                    setTimeout(() => {
                        errorDiv.style.display = 'none';
                    }, 5000);
                }

                window.addEventListener('message', event => {
                    const message = event.data;
                    if (message.command === 'displayConversion') {
                        displayConversionResults(message.data);
                    } else if (message.command === 'displayAnalysis') {
                        displayAnalysisResults(message.data);
                    } else if (message.command === 'displayError') {
                        showError(message.error);
                    }
                });

                function displayConversionResults(data) {
                    const resultsDiv = document.getElementById('resultsContent');
                    resultsDiv.innerHTML = \`
                        <h3>Conversion Results: \${data.fromType} → \${data.toType}</h3>

                        <div class="conversion-grid">
                            <div class="code-panel">
                                <h4>📝 Original Code (\${data.fromType})</h4>
                                <div class="code-display">\${data.originalCode}</div>
                            </div>

                            <div class="code-panel">
                                <h4>✨ Converted Code (\${data.toType})</h4>
                                <div class="code-display">\${data.convertedCode}</div>
                            </div>
                        </div>

                        <div class="analysis-grid">
                            <div class="analysis-item">
                                <h4>📊 Performance Comparison</h4>
                                <div class="performance-comparison">
                                    <div class="metric-item">
                                        <strong>Time Complexity</strong><br>
                                        \${data.performanceComparison.timeComplexity.original} → \${data.performanceComparison.timeComplexity.converted}
                                    </div>
                                    <div class="metric-item">
                                        <strong>Space Complexity</strong><br>
                                        \${data.performanceComparison.spaceComplexity.original} → \${data.performanceComparison.spaceComplexity.converted}
                                    </div>
                                    <div class="metric-item">
                                        <strong>Performance</strong><br>
                                        \${data.performanceComparison.performance.original} → \${data.performanceComparison.performance.converted}
                                    </div>
                                </div>
                            </div>

                            <div class="analysis-item">
                                <h4>🔍 Complexity Analysis</h4>
                                <p><strong>Original:</strong> \${data.complexityAnalysis.originalComplexity}</p>
                                <p><strong>Converted:</strong> \${data.complexityAnalysis.convertedComplexity}</p>
                                <h5>Improvements:</h5>
                                <ul>
                                    \${data.complexityAnalysis.improvements.map(imp => \`<li>\${imp}</li>\`).join('')}
                                </ul>
                            </div>

                            <div class="analysis-item">
                                <h4>⚡ Optimizations</h4>
                                <ul>
                                    \${data.optimizations.map(opt => \`<li>\${opt}</li>\`).join('')}
                                </ul>
                            </div>

                            <div class="analysis-item">
                                <h4>💭 Explanation</h4>
                                <p>\${data.explanation}</p>
                            </div>
                        </div>

                        <div class="recommendations">
                            <h4>💡 Conversion Recommendations</h4>
                            <ul>
                                \${data.recommendations.map(rec => \`<li>\${rec}</li>\`).join('')}
                            </ul>
                        </div>
                    \`;
                }

                function displayAnalysisResults(data) {
                    const resultsDiv = document.getElementById('resultsContent');
                    resultsDiv.innerHTML = \`
                        <h3>Algorithm Analysis Results</h3>

                        <div class="analysis-grid">
                            <div class="analysis-item">
                                <h4>🔍 Algorithm Type Detection</h4>
                                <p><strong>Pattern:</strong> \${data.algorithmPattern}</p>
                                <p><strong>Is Recursive:</strong> \${data.isRecursive ? 'Yes' : 'No'}</p>
                                <p><strong>Is Iterative:</strong> \${data.isIterative ? 'Yes' : 'No'}</p>
                                <p><strong>Has Loops:</strong> \${data.hasLoops ? 'Yes' : 'No'}</p>
                                <p><strong>Complexity:</strong> \${data.complexity}</p>
                            </div>

                            <div class="analysis-item">
                                <h4>🔄 Suggested Conversions</h4>
                                \${data.suggestedConversions.length > 0 ?
                                    data.suggestedConversions.map(suggestion => \`
                                        <div style="margin: 10px 0; padding: 10px; background: rgba(255,255,255,0.1); border-radius: 5px;">
                                            <strong>\${suggestion.from} → \${suggestion.to}</strong><br>
                                            <em>\${suggestion.reason}</em><br>
                                            <small>Difficulty: \${suggestion.difficulty}</small>
                                        </div>
                                    \`).join('')
                                    : '<p>No conversions suggested for this algorithm</p>'
                                }
                            </div>
                        </div>

                        <div class="recommendations">
                            <h4>💡 Analysis Recommendations</h4>
                            <ul>
                                \${data.recommendations.map(rec => \`<li>\${rec}</li>\`).join('')}
                            </ul>
                        </div>
                    \`;
                }
            </script>
        </body>
        </html>`;
    }
}

module.exports = AlgorithmConverterPanel;