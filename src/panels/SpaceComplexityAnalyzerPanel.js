const vscode = require('vscode');

class SpaceComplexityAnalyzerPanel {
    static currentPanel = undefined;

    static createOrShow(extensionUri, code = '', language = '') {
        if (SpaceComplexityAnalyzerPanel.currentPanel) {
            SpaceComplexityAnalyzerPanel.currentPanel.reveal();
        } else {
            const panel = vscode.window.createWebviewPanel(
                'spaceComplexityAnalyzer',
                '💾 Space Complexity Analyzer',
                vscode.ViewColumn.One,
                { enableScripts: true, retainContextWhenHidden: true }
            );

            SpaceComplexityAnalyzerPanel.currentPanel = panel;
            panel.webview.html = this.getWebviewContent(code, language);

            panel.onDidDispose(() => {
                SpaceComplexityAnalyzerPanel.currentPanel = undefined;
            });

            panel.webview.onDidReceiveMessage(message => {
                switch (message.command) {
                    case 'analyzeSpaceComplexity':
                        this.analyzeSpaceComplexity(message.code, message.language);
                        break;
                }
            });
        }
        return SpaceComplexityAnalyzerPanel.currentPanel;
    }

    static async analyzeSpaceComplexity(code, language) {
        try {
            const analysis = await this.performSpaceComplexityAnalysis(code, language);

            if (SpaceComplexityAnalyzerPanel.currentPanel) {
                SpaceComplexityAnalyzerPanel.currentPanel.webview.postMessage({
                    command: 'displayResults',
                    data: analysis
                });
            }
        } catch (error) {
            console.error('Error analyzing space complexity:', error);
            if (SpaceComplexityAnalyzerPanel.currentPanel) {
                SpaceComplexityAnalyzerPanel.currentPanel.webview.postMessage({
                    command: 'displayError',
                    error: error.message
                });
            }
        }
    }

    static async performSpaceComplexityAnalysis(code, language) {
        const lines = code.split('\n');
        const variables = [];
        const dataStructures = [];
        const recursiveFunctions = [];
        let totalSpaceComplexity = 'O(1)';

        // Analisar linha por linha
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();
            const lineNumber = i + 1;

            // Detectar declaração de variáveis
            const variableDeclaration = this.detectVariableDeclaration(line, language);
            if (variableDeclaration) {
                variables.push({
                    line: lineNumber,
                    name: variableDeclaration.name,
                    type: variableDeclaration.type,
                    spaceComplexity: variableDeclaration.complexity,
                    isConstant: variableDeclaration.isConstant
                });
            }

            // Detectar estruturas de dados
            const dataStructure = this.detectDataStructure(line, language);
            if (dataStructure) {
                dataStructures.push({
                    line: lineNumber,
                    name: dataStructure.name,
                    type: dataStructure.type,
                    spaceComplexity: dataStructure.complexity,
                    description: dataStructure.description
                });
            }

            // Detectar funções recursivas
            if (this.isRecursiveFunction(line, language)) {
                recursiveFunctions.push({
                    line: lineNumber,
                    code: line,
                    spaceComplexity: 'O(n)', // Stack space
                    description: 'Recursive function - uses stack space'
                });
            }
        }

        // Calcular complexidade espacial total
        totalSpaceComplexity = this.calculateTotalSpaceComplexity(variables, dataStructures, recursiveFunctions);

        // Gerar análise de memória
        const memoryAnalysis = this.analyzeMemoryUsage(variables, dataStructures);

        // Gerar recomendações
        const recommendations = this.generateSpaceOptimizationRecommendations(variables, dataStructures, recursiveFunctions);

        return {
            totalSpaceComplexity,
            variables,
            dataStructures,
            recursiveFunctions,
            memoryAnalysis,
            recommendations,
            metrics: {
                totalVariables: variables.length,
                totalDataStructures: dataStructures.length,
                recursiveFunctions: recursiveFunctions.length,
                constantSpace: variables.filter(v => v.isConstant).length
            }
        };
    }

    static detectVariableDeclaration(line, language) {
        const patterns = {
            javascript: {
                array: /(?:let|const|var)\s+(\w+)\s*=\s*\[\]/,
                object: /(?:let|const|var)\s+(\w+)\s*=\s*\{\}/,
                variable: /(?:let|const|var)\s+(\w+)/,
                string: /(?:let|const|var)\s+(\w+)\s*=\s*["'`]/
            },
            python: {
                array: /(\w+)\s*=\s*\[\]/,
                dict: /(\w+)\s*=\s*\{\}/,
                variable: /(\w+)\s*=/,
                string: /(\w+)\s*=\s*["']/
            },
            java: {
                array: /\w+\[\]\s+(\w+)|List<\w+>\s+(\w+)|ArrayList<\w+>\s+(\w+)/,
                variable: /\w+\s+(\w+)\s*=/
            }
        };

        const langPatterns = patterns[language] || patterns.javascript;

        for (const [type, pattern] of Object.entries(langPatterns)) {
            const match = line.match(pattern);
            if (match) {
                const name = match[1] || match[2] || match[3];
                let complexity = 'O(1)';
                let isConstant = true;

                if (type === 'array' || type === 'dict') {
                    complexity = 'O(n)';
                    isConstant = false;
                } else if (line.includes('new Array') || line.includes('new Object')) {
                    complexity = 'O(n)';
                    isConstant = false;
                }

                return {
                    name,
                    type,
                    complexity,
                    isConstant: line.includes('const') || isConstant
                };
            }
        }
        return null;
    }

    static detectDataStructure(line, language) {
        const structures = {
            'Array': { complexity: 'O(n)', description: 'Linear array structure' },
            'List': { complexity: 'O(n)', description: 'Dynamic list structure' },
            'ArrayList': { complexity: 'O(n)', description: 'Resizable array structure' },
            'LinkedList': { complexity: 'O(n)', description: 'Linked list structure' },
            'HashMap': { complexity: 'O(n)', description: 'Hash table structure' },
            'HashSet': { complexity: 'O(n)', description: 'Hash set structure' },
            'Map': { complexity: 'O(n)', description: 'Key-value mapping structure' },
            'Set': { complexity: 'O(n)', description: 'Unique elements collection' },
            'Stack': { complexity: 'O(n)', description: 'LIFO stack structure' },
            'Queue': { complexity: 'O(n)', description: 'FIFO queue structure' },
            'Tree': { complexity: 'O(n)', description: 'Tree data structure' },
            'Graph': { complexity: 'O(V + E)', description: 'Graph data structure' }
        };

        for (const [structName, structInfo] of Object.entries(structures)) {
            if (line.includes(structName)) {
                const nameMatch = line.match(/(\w+)\s*=\s*new\s+\w+|(\w+)\s*:\s*\w+/);
                return {
                    name: nameMatch ? (nameMatch[1] || nameMatch[2]) : structName,
                    type: structName,
                    complexity: structInfo.complexity,
                    description: structInfo.description
                };
            }
        }
        return null;
    }

    static isRecursiveFunction(line, language) {
        const functionPatterns = {
            javascript: /function\s+(\w+)|(\w+)\s*=\s*function/,
            python: /def\s+(\w+)/,
            java: /(?:public|private|protected)?\s*(?:static)?\s*\w+\s+(\w+)\s*\(/
        };

        const pattern = functionPatterns[language] || functionPatterns.javascript;
        return pattern.test(line);
    }

    static calculateTotalSpaceComplexity(variables, dataStructures, recursiveFunctions) {
        const hasDataStructures = dataStructures.length > 0;
        const hasNonConstantVars = variables.some(v => !v.isConstant);
        const hasRecursion = recursiveFunctions.length > 0;

        if (hasDataStructures && hasRecursion) {
            return 'O(n + h)'; // n for data structures, h for recursion stack
        } else if (hasDataStructures) {
            const maxComplexity = dataStructures.reduce((max, ds) => {
                const complexity = ds.spaceComplexity;
                if (complexity && complexity.includes('V + E')) return complexity; // Graph
                if (complexity === 'O(n)' && max === 'O(1)') return complexity;
                return max;
            }, 'O(1)');
            return maxComplexity;
        } else if (hasRecursion) {
            return 'O(h)'; // h for recursion stack height
        } else if (hasNonConstantVars) {
            return 'O(n)';
        }

        return 'O(1)';
    }

    static analyzeMemoryUsage(variables, dataStructures) {
        const constantMemory = variables.filter(v => v.isConstant).length * 4; // Assume 4 bytes per variable
        const dynamicMemory = dataStructures.length; // Simplified

        return {
            constantMemoryBytes: constantMemory,
            dynamicMemoryStructures: dynamicMemory,
            totalStructures: dataStructures.length,
            memoryEfficiency: dynamicMemory === 0 ? 'Excellent' :
                             dynamicMemory <= 2 ? 'Good' :
                             dynamicMemory <= 5 ? 'Fair' : 'Poor'
        };
    }

    static generateSpaceOptimizationRecommendations(variables, dataStructures, recursiveFunctions) {
        const recommendations = [];

        if (dataStructures.length > 3) {
            recommendations.push('💡 Consider reducing the number of data structures');
            recommendations.push('🔄 Reuse existing data structures when possible');
        }

        if (recursiveFunctions.length > 0) {
            recommendations.push('📚 Consider iterative alternatives to reduce stack space');
            recommendations.push('🎯 Implement tail recursion optimization if available');
        }

        const arrays = dataStructures.filter(ds => ds.type.includes('Array') || ds.type.includes('List'));
        if (arrays.length > 2) {
            recommendations.push('📊 Multiple arrays detected - consider data structure consolidation');
        }

        const maps = dataStructures.filter(ds => ds.type.includes('Map') || ds.type.includes('Hash'));
        if (maps.length > 1) {
            recommendations.push('🗺️ Multiple hash structures - analyze if consolidation is possible');
        }

        if (variables.filter(v => !v.isConstant).length > 10) {
            recommendations.push('📝 High number of variables - consider object grouping');
        }

        if (recommendations.length === 0) {
            recommendations.push('✅ Good space complexity! Code is memory efficient');
            recommendations.push('💡 Continue following memory-conscious programming practices');
        }

        return recommendations;
    }

    static getWebviewContent(code, language) {
        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Space Complexity Analyzer</title>
            <style>
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: #ffffff;
                    margin: 0;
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
                }
                .header h1 {
                    color: #9c27b0;
                    font-size: 2.5em;
                    margin-bottom: 10px;
                }
                .input-section {
                    background: rgba(255, 255, 255, 0.1);
                    padding: 20px;
                    border-radius: 10px;
                    margin-bottom: 20px;
                    backdrop-filter: blur(10px);
                }
                .code-input {
                    width: 100%;
                    height: 200px;
                    background: #1e1e1e;
                    border: 1px solid #9c27b0;
                    border-radius: 5px;
                    color: #ffffff;
                    padding: 10px;
                    font-family: 'Courier New', monospace;
                    resize: vertical;
                }
                .analyze-btn {
                    background: linear-gradient(45deg, #9c27b0, #673ab7);
                    border: none;
                    padding: 12px 24px;
                    border-radius: 6px;
                    color: white;
                    font-weight: bold;
                    cursor: pointer;
                    margin-top: 10px;
                    transition: all 0.3s ease;
                }
                .analyze-btn:hover {
                    background: linear-gradient(45deg, #673ab7, #3f51b5);
                    transform: translateY(-2px);
                }
                .results-section {
                    background: rgba(255, 255, 255, 0.1);
                    padding: 20px;
                    border-radius: 10px;
                    margin-top: 20px;
                    display: none;
                    backdrop-filter: blur(10px);
                }
                .analysis-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 15px;
                    margin-top: 20px;
                }
                .analysis-item {
                    background: rgba(156, 39, 176, 0.2);
                    padding: 15px;
                    border-radius: 8px;
                    border-left: 4px solid #9c27b0;
                }
                .complexity-badge {
                    background: linear-gradient(45deg, #9c27b0, #673ab7);
                    color: white;
                    padding: 5px 10px;
                    border-radius: 15px;
                    font-weight: bold;
                    display: inline-block;
                    margin: 5px 0;
                }
                .metrics-grid {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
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
                .variable-list, .structure-list {
                    list-style: none;
                    padding: 0;
                }
                .variable-list li, .structure-list li {
                    background: rgba(255, 255, 255, 0.1);
                    margin: 5px 0;
                    padding: 10px;
                    border-radius: 5px;
                    border-left: 3px solid #9c27b0;
                }
                .error-message {
                    background: #f44336;
                    color: white;
                    padding: 15px;
                    border-radius: 5px;
                    margin: 10px 0;
                    display: none;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>💾 Space Complexity Analyzer</h1>
                    <p>Deep analysis of space complexity and memory allocation</p>
                </div>

                <div class="input-section">
                    <h3>Input Code</h3>
                    <textarea id="codeInput" class="code-input" placeholder="Paste your code here for space complexity analysis...">${code}</textarea>
                    <button class="analyze-btn" onclick="analyzeSpaceComplexity()">💾 Analyze Space Complexity</button>
                </div>

                <div id="errorMessage" class="error-message"></div>

                <div id="resultsSection" class="results-section">
                    <h3>Space Complexity Analysis Results</h3>
                    <div id="analysisResults">
                        <!-- Results will be displayed here -->
                    </div>
                </div>
            </div>

            <script>
                const vscode = acquireVsCodeApi();

                function analyzeSpaceComplexity() {
                    const code = document.getElementById('codeInput').value;
                    if (!code.trim()) {
                        showError('Please enter some code to analyze!');
                        return;
                    }

                    vscode.postMessage({
                        command: 'analyzeSpaceComplexity',
                        code: code,
                        language: '${language}'
                    });

                    document.getElementById('resultsSection').style.display = 'block';
                    document.getElementById('analysisResults').innerHTML = '<p>Analyzing space complexity... 🔄</p>';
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
                    if (message.command === 'displayResults') {
                        displayResults(message.data);
                    } else if (message.command === 'displayError') {
                        showError(message.error);
                    }
                });

                function displayResults(data) {
                    const resultsDiv = document.getElementById('analysisResults');
                    resultsDiv.innerHTML = \`
                        <div class="analysis-grid">
                            <div class="analysis-item">
                                <h4>📊 Overall Space Complexity</h4>
                                <div class="complexity-badge">\${data.totalSpaceComplexity}</div>
                                <div class="metrics-grid">
                                    <div class="metric-item">
                                        <strong>\${data.metrics.totalVariables}</strong><br>Variables
                                    </div>
                                    <div class="metric-item">
                                        <strong>\${data.metrics.totalDataStructures}</strong><br>Data Structures
                                    </div>
                                    <div class="metric-item">
                                        <strong>\${data.metrics.recursiveFunctions}</strong><br>Recursive Functions
                                    </div>
                                    <div class="metric-item">
                                        <strong>\${data.metrics.constantSpace}</strong><br>Constants
                                    </div>
                                </div>
                            </div>

                            <div class="analysis-item">
                                <h4>💾 Memory Analysis</h4>
                                <p><strong>Efficiency:</strong> \${data.memoryAnalysis.memoryEfficiency}</p>
                                <p><strong>Constant Memory:</strong> \${data.memoryAnalysis.constantMemoryBytes} bytes</p>
                                <p><strong>Dynamic Structures:</strong> \${data.memoryAnalysis.dynamicMemoryStructures}</p>
                            </div>
                        </div>

                        \${data.variables.length > 0 ? \`
                        <div class="analysis-item">
                            <h4>📝 Variables Analysis</h4>
                            <ul class="variable-list">
                                \${data.variables.map(variable => \`
                                    <li>
                                        <strong>\${variable.name}</strong> (Line \${variable.line})
                                        <br>Type: \${variable.type} | Space: \${variable.spaceComplexity}
                                        \${variable.isConstant ? ' | <span style="color: #4caf50;">Constant</span>' : ''}
                                    </li>
                                \`).join('')}
                            </ul>
                        </div>
                        \` : ''}

                        \${data.dataStructures.length > 0 ? \`
                        <div class="analysis-item">
                            <h4>🏗️ Data Structures</h4>
                            <ul class="structure-list">
                                \${data.dataStructures.map(structure => \`
                                    <li>
                                        <strong>\${structure.name}</strong> (Line \${structure.line})
                                        <br>Type: \${structure.type} | Space: \${structure.spaceComplexity}
                                        <br><em>\${structure.description}</em>
                                    </li>
                                \`).join('')}
                            </ul>
                        </div>
                        \` : ''}

                        \${data.recursiveFunctions.length > 0 ? \`
                        <div class="analysis-item">
                            <h4>🔄 Recursive Functions</h4>
                            <ul class="structure-list">
                                \${data.recursiveFunctions.map(func => \`
                                    <li>
                                        Line \${func.line}: \${func.description}
                                        <br>Stack Space: \${func.spaceComplexity}
                                    </li>
                                \`).join('')}
                            </ul>
                        </div>
                        \` : ''}

                        <div class="recommendations">
                            <h4>💡 Space Optimization Recommendations</h4>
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

module.exports = SpaceComplexityAnalyzerPanel;