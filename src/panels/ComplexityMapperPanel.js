const vscode = require('vscode');

class ComplexityMapperPanel {
    static currentPanel = undefined;

    static createOrShow(extensionUri, code = '', language = '') {
        if (ComplexityMapperPanel.currentPanel) {
            ComplexityMapperPanel.currentPanel.reveal();
        } else {
            const panel = vscode.window.createWebviewPanel(
                'complexityMapper',
                '🗺️ Code Complexity Mapper',
                vscode.ViewColumn.One,
                {
                    enableScripts: true,
                    retainContextWhenHidden: true
                }
            );

            ComplexityMapperPanel.currentPanel = panel;
            panel.webview.html = this.getWebviewContent(code, language);

            panel.onDidDispose(() => {
                ComplexityMapperPanel.currentPanel = undefined;
            });

            panel.webview.onDidReceiveMessage(message => {
                switch (message.command) {
                    case 'analyzeComplexity':
                        this.analyzeComplexity(message.code, message.language);
                        break;
                }
            });
        }
        return ComplexityMapperPanel.currentPanel;
    }

    static async analyzeComplexity(code, language) {
        try {
            const analysis = await this.performDetailedComplexityMapping(code, language);

            if (ComplexityMapperPanel.currentPanel) {
                ComplexityMapperPanel.currentPanel.webview.postMessage({
                    command: 'displayResults',
                    data: analysis
                });
            }
        } catch (error) {
            console.error('Error analyzing complexity:', error);
            if (ComplexityMapperPanel.currentPanel) {
                ComplexityMapperPanel.currentPanel.webview.postMessage({
                    command: 'displayError',
                    error: error.message
                });
            }
        }
    }

    static async performDetailedComplexityMapping(code, language) {
        const lines = code.split('\n');
        const functions = [];
        const loops = [];
        const conditionals = [];
        const complexityMap = new Map();

        // Análise linha por linha
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();
            const lineNumber = i + 1;

            // Detectar funções
            const functionMatch = this.detectFunction(line, language);
            if (functionMatch) {
                const functionAnalysis = await this.analyzeFunctionComplexity(code, functionMatch.name, lineNumber);
                functions.push({
                    name: functionMatch.name,
                    line: lineNumber,
                    complexity: functionAnalysis.complexity,
                    type: functionAnalysis.type,
                    parameters: functionMatch.parameters,
                    bodyLines: functionAnalysis.bodyLines
                });
            }

            // Detectar loops
            const loopMatch = this.detectLoop(line, language);
            if (loopMatch) {
                loops.push({
                    type: loopMatch.type,
                    line: lineNumber,
                    complexity: loopMatch.complexity,
                    variable: loopMatch.variable,
                    condition: loopMatch.condition
                });
            }

            // Detectar condicionais
            const conditionalMatch = this.detectConditional(line, language);
            if (conditionalMatch) {
                conditionals.push({
                    type: conditionalMatch.type,
                    line: lineNumber,
                    complexity: 'O(1)',
                    condition: conditionalMatch.condition
                });
            }

            // Mapear complexidade da linha
            const lineComplexity = this.analyzeLineComplexity(line, language);
            complexityMap.set(lineNumber, lineComplexity);
        }

        // Calcular complexidade geral
        const overallComplexity = this.calculateOverallComplexity(functions, loops);

        // Gerar recomendações
        const recommendations = this.generateRecommendations(functions, loops, conditionals);

        // Detectar padrões de algoritmos
        const algorithmPatterns = this.detectAlgorithmPatterns(code, language);

        // Análise de estruturas de dados
        const dataStructures = this.analyzeDataStructures(code, language);

        return {
            overallComplexity,
            functions,
            loops,
            conditionals,
            complexityMap: Object.fromEntries(complexityMap),
            recommendations,
            algorithmPatterns,
            dataStructures,
            codeMetrics: {
                totalLines: lines.length,
                codeLines: lines.filter(l => l.trim() && !l.trim().startsWith('//')).length,
                functionCount: functions.length,
                loopCount: loops.length,
                conditionalCount: conditionals.length
            }
        };
    }

    static detectFunction(line, language) {
        const patterns = {
            javascript: /function\s+(\w+)\s*\(([^)]*)\)/,
            typescript: /(?:function\s+(\w+)|(\w+)\s*:\s*\([^)]*\)\s*=>|(\w+)\s*\([^)]*\))/,
            python: /def\s+(\w+)\s*\(([^)]*)\)/,
            java: /(?:public|private|protected)?\s*(?:static)?\s*\w+\s+(\w+)\s*\(([^)]*)\)/,
            cpp: /(?:\w+\s+)?(\w+)\s*\(([^)]*)\)\s*{?/,
            c: /(?:\w+\s+)?(\w+)\s*\(([^)]*)\)\s*{?/
        };

        const pattern = patterns[language] || patterns.javascript;
        const match = line.match(pattern);

        if (match) {
            return {
                name: match[1] || match[2] || match[3],
                parameters: match[2] || ''
            };
        }
        return null;
    }

    static detectLoop(line, language) {
        const forPattern = /for\s*\([^)]*\)/;
        const whilePattern = /while\s*\([^)]*\)/;
        const forEachPattern = /(?:for|forEach|map|filter|reduce)/;

        if (forPattern.test(line)) {
            return {
                type: 'for',
                complexity: 'O(n)',
                variable: this.extractLoopVariable(line),
                condition: line
            };
        } else if (whilePattern.test(line)) {
            return {
                type: 'while',
                complexity: 'O(n)',
                variable: this.extractLoopVariable(line),
                condition: line
            };
        } else if (forEachPattern.test(line)) {
            return {
                type: 'forEach',
                complexity: 'O(n)',
                variable: '',
                condition: line
            };
        }
        return null;
    }

    static detectConditional(line, language) {
        const ifPattern = /if\s*\([^)]*\)/;
        const switchPattern = /switch\s*\([^)]*\)/;
        const ternaryPattern = /\?.*:/;

        if (ifPattern.test(line)) {
            return {
                type: 'if',
                condition: line
            };
        } else if (switchPattern.test(line)) {
            return {
                type: 'switch',
                condition: line
            };
        } else if (ternaryPattern.test(line)) {
            return {
                type: 'ternary',
                condition: line
            };
        }
        return null;
    }

    static extractLoopVariable(line) {
        const match = line.match(/\b([a-zA-Z_]\w*)\s*[<>=]/);
        return match ? match[1] : '';
    }

    static analyzeLineComplexity(line, language) {
        // Análise básica de complexidade por linha
        if (/for|while|forEach/.test(line)) return 'O(n)';
        if (/sort|\.sort/.test(line)) return 'O(n log n)';
        if (/nested.*loop|for.*for/.test(line)) return 'O(n²)';
        if (/recursive|recursion/.test(line)) return 'O(2^n)';
        return 'O(1)';
    }

    static async analyzeFunctionComplexity(code, functionName, startLine) {
        // Análise mais detalhada da função
        const lines = code.split('\n');
        const functionLines = [];
        let braceCount = 0;
        let inFunction = false;

        for (let i = startLine - 1; i < lines.length; i++) {
            const line = lines[i];
            if (line.includes(functionName) && !inFunction) {
                inFunction = true;
            }

            if (inFunction) {
                functionLines.push(line);
                braceCount += (line.match(/{/g) || []).length;
                braceCount -= (line.match(/}/g) || []).length;

                if (braceCount === 0 && inFunction && line.includes('}')) {
                    break;
                }
            }
        }

        // Analisar complexidade da função
        const hasNestedLoops = functionLines.some(line =>
            functionLines.some(otherLine =>
                (line.includes('for') || line.includes('while')) &&
                (otherLine.includes('for') || otherLine.includes('while')) &&
                line !== otherLine
            )
        );

        const hasRecursion = functionLines.some(line => line.includes(functionName));
        const hasSort = functionLines.some(line => line.includes('sort'));
        const hasLoop = functionLines.some(line => /for|while|forEach/.test(line));

        let complexity = 'O(1)';
        let type = 'constant';

        if (hasRecursion) {
            complexity = 'O(2^n)';
            type = 'exponential';
        } else if (hasNestedLoops) {
            complexity = 'O(n²)';
            type = 'quadratic';
        } else if (hasSort) {
            complexity = 'O(n log n)';
            type = 'logarithmic';
        } else if (hasLoop) {
            complexity = 'O(n)';
            type = 'linear';
        }

        return {
            complexity,
            type,
            bodyLines: functionLines.length
        };
    }

    static calculateOverallComplexity(functions, loops) {
        const complexities = functions.map(f => f.complexity);

        if (complexities.includes('O(2^n)')) return 'O(2^n)';
        if (complexities.includes('O(n!)')) return 'O(n!)';
        if (complexities.includes('O(n³)')) return 'O(n³)';
        if (complexities.includes('O(n²)')) return 'O(n²)';
        if (complexities.includes('O(n log n)')) return 'O(n log n)';
        if (complexities.includes('O(n)') || loops.length > 0) return 'O(n)';
        if (complexities.includes('O(log n)')) return 'O(log n)';

        return 'O(1)';
    }

    static generateRecommendations(functions, loops, conditionals) {
        const recommendations = [];

        // Recomendações baseadas em funções
        const exponentialFunctions = functions.filter(f => f.complexity === 'O(2^n)');
        if (exponentialFunctions.length > 0) {
            recommendations.push(`🔴 Otimize funções exponenciais: ${exponentialFunctions.map(f => f.name).join(', ')}`);
            recommendations.push('💡 Considere usar programação dinâmica ou memoização');
        }

        const quadraticFunctions = functions.filter(f => f.complexity === 'O(n²)');
        if (quadraticFunctions.length > 0) {
            recommendations.push(`⚠️ Otimize loops aninhados em: ${quadraticFunctions.map(f => f.name).join(', ')}`);
            recommendations.push('💡 Considere usar estruturas de dados mais eficientes (HashMap, Set)');
        }

        // Recomendações baseadas em loops
        if (loops.length > 3) {
            recommendations.push('📊 Muitos loops detectados - considere refatoração');
        }

        // Recomendações gerais
        if (functions.length > 10) {
            recommendations.push('🏗️ Considere dividir o código em módulos menores');
        }

        if (recommendations.length === 0) {
            recommendations.push('✅ Código com boa performance algorítmica!');
            recommendations.push('💡 Continue seguindo boas práticas');
        }

        return recommendations;
    }

    static detectAlgorithmPatterns(code, language) {
        const patterns = [];

        if (/binary.*search|left.*right.*mid/i.test(code)) {
            patterns.push({ name: 'Binary Search', complexity: 'O(log n)', confidence: 0.8 });
        }

        if (/merge.*sort|divide.*conquer/i.test(code)) {
            patterns.push({ name: 'Merge Sort', complexity: 'O(n log n)', confidence: 0.7 });
        }

        if (/quick.*sort|partition|pivot/i.test(code)) {
            patterns.push({ name: 'Quick Sort', complexity: 'O(n log n)', confidence: 0.7 });
        }

        if (/bubble.*sort|swap.*adjacent/i.test(code)) {
            patterns.push({ name: 'Bubble Sort', complexity: 'O(n²)', confidence: 0.9 });
        }

        if (/depth.*first|dfs|stack/i.test(code)) {
            patterns.push({ name: 'Depth-First Search', complexity: 'O(V + E)', confidence: 0.6 });
        }

        if (/breadth.*first|bfs|queue/i.test(code)) {
            patterns.push({ name: 'Breadth-First Search', complexity: 'O(V + E)', confidence: 0.6 });
        }

        if (/dynamic.*programming|dp\[|memo/i.test(code)) {
            patterns.push({ name: 'Dynamic Programming', complexity: 'O(n²)', confidence: 0.7 });
        }

        return patterns;
    }

    static analyzeDataStructures(code, language) {
        const structures = [];

        if (/Array|list|\[\]/.test(code)) {
            structures.push({ name: 'Array/List', operations: 'Access: O(1), Search: O(n), Insert: O(n)' });
        }

        if (/Map|HashMap|dictionary|dict/.test(code)) {
            structures.push({ name: 'Hash Map', operations: 'Access: O(1), Search: O(1), Insert: O(1)' });
        }

        if (/Set|HashSet/.test(code)) {
            structures.push({ name: 'Hash Set', operations: 'Search: O(1), Insert: O(1), Delete: O(1)' });
        }

        if (/Tree|BST|Binary/.test(code)) {
            structures.push({ name: 'Tree/BST', operations: 'Search: O(log n), Insert: O(log n), Delete: O(log n)' });
        }

        if (/Stack|push|pop/.test(code)) {
            structures.push({ name: 'Stack', operations: 'Push: O(1), Pop: O(1), Peek: O(1)' });
        }

        if (/Queue|enqueue|dequeue/.test(code)) {
            structures.push({ name: 'Queue', operations: 'Enqueue: O(1), Dequeue: O(1), Front: O(1)' });
        }

        return structures;
    }

    static getWebviewContent(code, language) {
        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Code Complexity Mapper</title>
            <style>
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(135deg, #1e1e1e 0%, #2d2d30 100%);
                    color: #ffffff;
                    margin: 0;
                    padding: 20px;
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
                    color: #4fc3f7;
                    margin-bottom: 10px;
                }
                .input-section {
                    background: rgba(255, 255, 255, 0.1);
                    padding: 20px;
                    border-radius: 10px;
                    margin-bottom: 20px;
                }
                .code-input {
                    width: 100%;
                    height: 200px;
                    background: #1e1e1e;
                    border: 1px solid #4fc3f7;
                    border-radius: 5px;
                    color: #ffffff;
                    padding: 10px;
                    font-family: 'Courier New', monospace;
                }
                .analyze-btn {
                    background: linear-gradient(45deg, #4fc3f7, #29b6f6);
                    border: none;
                    padding: 12px 24px;
                    border-radius: 6px;
                    color: white;
                    font-weight: bold;
                    cursor: pointer;
                    margin-top: 10px;
                }
                .analyze-btn:hover {
                    background: linear-gradient(45deg, #29b6f6, #0288d1);
                }
                .results-section {
                    background: rgba(255, 255, 255, 0.1);
                    padding: 20px;
                    border-radius: 10px;
                    margin-top: 20px;
                    display: none;
                }
                .complexity-map {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 15px;
                    margin-top: 20px;
                }
                .complexity-item {
                    background: rgba(79, 195, 247, 0.2);
                    padding: 15px;
                    border-radius: 8px;
                    border-left: 4px solid #4fc3f7;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🗺️ Code Complexity Mapper</h1>
                    <p>Create detailed complexity maps of your code structure</p>
                </div>

                <div class="input-section">
                    <h3>Input Code</h3>
                    <textarea id="codeInput" class="code-input" placeholder="Paste your code here for complexity mapping...">${code}</textarea>
                    <button class="analyze-btn" onclick="analyzeComplexity()">🗺️ Map Complexity</button>
                </div>

                <div id="resultsSection" class="results-section">
                    <h3>Complexity Map Results</h3>
                    <div id="complexityMap" class="complexity-map">
                        <!-- Results will be displayed here -->
                    </div>
                </div>
            </div>

            <script>
                const vscode = acquireVsCodeApi();

                function analyzeComplexity() {
                    const code = document.getElementById('codeInput').value;
                    if (!code.trim()) {
                        alert('Please enter some code to analyze!');
                        return;
                    }

                    vscode.postMessage({
                        command: 'analyzeComplexity',
                        code: code,
                        language: '${language}'
                    });

                    document.getElementById('resultsSection').style.display = 'block';
                    document.getElementById('complexityMap').innerHTML = '<p>Analyzing complexity... 🔄</p>';
                }

                window.addEventListener('message', event => {
                    const message = event.data;
                    if (message.command === 'displayResults') {
                        displayResults(message.data);
                    }
                });

                function displayResults(data) {
                    const mapDiv = document.getElementById('complexityMap');
                    mapDiv.innerHTML = \`
                        <div class="complexity-item">
                            <h4>📊 Overall Complexity</h4>
                            <p><strong>\${data.overallComplexity}</strong></p>
                        </div>

                        <div class="complexity-item">
                            <h4>📈 Code Metrics</h4>
                            <p>Total Lines: <strong>\${data.codeMetrics.totalLines}</strong></p>
                            <p>Code Lines: <strong>\${data.codeMetrics.codeLines}</strong></p>
                            <p>Functions: <strong>\${data.codeMetrics.functionCount}</strong></p>
                            <p>Loops: <strong>\${data.codeMetrics.loopCount}</strong></p>
                            <p>Conditionals: <strong>\${data.codeMetrics.conditionalCount}</strong></p>
                        </div>

                        <div class="complexity-item">
                            <h4>🔧 Functions Analysis</h4>
                            \${data.functions.length > 0 ?
                                data.functions.map(func => \`
                                    <div style="margin: 10px 0; padding: 10px; background: rgba(0,0,0,0.2); border-radius: 5px;">
                                        <strong>\${func.name}</strong> (Line \${func.line})
                                        <br>Complexity: <span style="color: \${getComplexityColor(func.complexity)};">\${func.complexity}</span>
                                        <br>Type: \${func.type}
                                        <br>Body Lines: \${func.bodyLines}
                                    </div>
                                \`).join('')
                                : '<p>No functions detected</p>'
                            }
                        </div>

                        <div class="complexity-item">
                            <h4>🔄 Loops Analysis</h4>
                            \${data.loops.length > 0 ?
                                data.loops.map(loop => \`
                                    <div style="margin: 10px 0; padding: 10px; background: rgba(0,0,0,0.2); border-radius: 5px;">
                                        <strong>\${loop.type}</strong> loop (Line \${loop.line})
                                        <br>Complexity: <span style="color: \${getComplexityColor(loop.complexity)};">\${loop.complexity}</span>
                                        <br>Variable: \${loop.variable || 'N/A'}
                                    </div>
                                \`).join('')
                                : '<p>No loops detected</p>'
                            }
                        </div>

                        <div class="complexity-item">
                            <h4>🎯 Algorithm Patterns</h4>
                            \${data.algorithmPatterns.length > 0 ?
                                data.algorithmPatterns.map(pattern => \`
                                    <div style="margin: 10px 0; padding: 10px; background: rgba(0,0,0,0.2); border-radius: 5px;">
                                        <strong>\${pattern.name}</strong>
                                        <br>Complexity: <span style="color: \${getComplexityColor(pattern.complexity)};">\${pattern.complexity}</span>
                                        <br>Confidence: \${Math.round(pattern.confidence * 100)}%
                                    </div>
                                \`).join('')
                                : '<p>No specific algorithm patterns detected</p>'
                            }
                        </div>

                        <div class="complexity-item">
                            <h4>🏗️ Data Structures</h4>
                            \${data.dataStructures.length > 0 ?
                                data.dataStructures.map(struct => \`
                                    <div style="margin: 10px 0; padding: 10px; background: rgba(0,0,0,0.2); border-radius: 5px;">
                                        <strong>\${struct.name}</strong>
                                        <br>\${struct.operations}
                                    </div>
                                \`).join('')
                                : '<p>No specific data structures detected</p>'
                            }
                        </div>

                        <div class="complexity-item">
                            <h4>💡 Recommendations</h4>
                            <ul>
                                \${data.recommendations.map(rec => \`<li>\${rec}</li>\`).join('')}
                            </ul>
                        </div>
                    \`;
                }

                function getComplexityColor(complexity) {
                    const colors = {
                        'O(1)': '#4CAF50',
                        'O(log n)': '#8BC34A',
                        'O(n)': '#FFA000',
                        'O(n log n)': '#FF9800',
                        'O(n²)': '#FF5722',
                        'O(n³)': '#9C27B0',
                        'O(2^n)': '#F44336',
                        'O(n!)': '#8B0000'
                    };
                    return colors[complexity] || '#ffffff';
                }
            </script>
        </body>
        </html>`;
    }
}

module.exports = ComplexityMapperPanel;