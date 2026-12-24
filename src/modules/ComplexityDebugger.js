const vscode = require('vscode');

class ComplexityDebugger {
    constructor() {
        this.isDebugModeActive = false;
        this.debugDecorations = [];
        this.codeLensProvider = null;
        this.currentEditor = null;
        this.lineComplexityData = new Map();
    }

    async toggleDebugMode() {
        this.isDebugModeActive = !this.isDebugModeActive;

        if (this.isDebugModeActive) {
            await this.activateDebugMode();
        } else {
            this.deactivateDebugMode();
        }

        const message = `🐛 Complexity Debug Mode ${this.isDebugModeActive ? 'ATIVADO' : 'DESATIVADO'}`;
        vscode.window.showInformationMessage(message);

        return this.isDebugModeActive;
    }

    async activateDebugMode() {
        const activeEditor = vscode.window.activeTextEditor;
        if (!activeEditor) {
            vscode.window.showWarningMessage('❌ Abra um arquivo para ativar o modo debug');
            return;
        }

        this.currentEditor = activeEditor;

        // Analisar cada linha do código
        await this.analyzeCodeLines(activeEditor);

        // Registrar CodeLens provider para botões inline
        this.registerCodeLensProvider();

        // Aplicar decorações debug
        this.applyDebugDecorations(activeEditor);

        vscode.window.showInformationMessage('🐛 Modo Debug ativado! Clique nos botões 🔍 para analisar linhas específicas');
    }

    deactivateDebugMode() {
        // Limpar decorações
        this.clearDebugDecorations();

        // Desregistrar CodeLens provider
        if (this.codeLensProvider) {
            this.codeLensProvider.dispose();
            this.codeLensProvider = null;
        }

        // Limpar dados
        this.lineComplexityData.clear();
        this.currentEditor = null;
    }

    async analyzeCodeLines(editor) {
        const document = editor.document;
        const text = document.getText();
        const lines = text.split('\n');

        this.lineComplexityData.clear();

        // Analisar cada linha individualmente
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();

            if (line.length > 0 && !line.startsWith('//') && !line.startsWith('/*')) {
                const complexity = await this.analyzeLineComplexity(line, i, lines);

                this.lineComplexityData.set(i, {
                    line: line,
                    complexity: complexity,
                    suggestions: await this.getLineSuggestions(line, complexity),
                    canOptimize: this.canOptimizeLine(line, complexity)
                });
            }
        }
    }

    async analyzeLineComplexity(line, lineNumber, allLines) {
        // Análise básica de complexidade por linha
        if (line.includes('for') || line.includes('while')) {
            // Verificar se está dentro de outro loop
            const indentLevel = this.getIndentLevel(line);
            let isNested = false;

            for (let i = lineNumber - 1; i >= 0; i--) {
                const prevLine = allLines[i];
                const prevIndent = this.getIndentLevel(prevLine);

                if (prevIndent < indentLevel && (prevLine.includes('for') || prevLine.includes('while'))) {
                    isNested = true;
                    break;
                }
                if (prevIndent <= indentLevel && prevLine.includes('}')) {
                    break;
                }
            }

            return isNested ? 'O(n²)' : 'O(n)';
        }

        if (line.includes('indexOf') || line.includes('find') || line.includes('includes')) {
            return 'O(n)';
        }

        if (line.includes('sort')) {
            return 'O(n log n)';
        }

        if (line.includes('Math.') || line.includes('return') || line.includes('console.')) {
            return 'O(1)';
        }

        // Recursão
        const functionName = this.extractFunctionNameFromContext(allLines);
        if (functionName && line.includes(functionName + '(')) {
            return 'O(2ⁿ)';
        }

        return 'O(1)';
    }

    getIndentLevel(line) {
        const match = line.match(/^(\s*)/);
        return match ? match[1].length : 0;
    }

    extractFunctionNameFromContext(lines) {
        for (const line of lines) {
            const match = line.match(/function\s+(\w+)/);
            if (match) return match[1];
        }
        return null;
    }

    async getLineSuggestions(line, complexity) {
        const suggestions = [];

        if (complexity === 'O(n)' && line.includes('indexOf')) {
            suggestions.push('🔧 Substitua indexOf por Map/Set para O(1)');
        }

        if (complexity === 'O(n²)' && line.includes('for')) {
            suggestions.push('⚡ Considere usar algoritmos mais eficientes');
            suggestions.push('💡 Evite loops aninhados quando possível');
        }

        if (complexity === 'O(2ⁿ)') {
            suggestions.push('🧠 Adicione memoização para melhorar performance');
            suggestions.push('🔄 Considere abordagem iterativa');
        }

        if (line.includes('sort')) {
            suggestions.push('📊 Verifique se a ordenação é realmente necessária');
        }

        return suggestions;
    }

    canOptimizeLine(line, complexity) {
        return complexity !== 'O(1)' && (
            line.includes('indexOf') ||
            line.includes('for') ||
            line.includes('while') ||
            line.includes('find') ||
            line.includes('includes')
        );
    }

    registerCodeLensProvider() {
        this.codeLensProvider = vscode.languages.registerCodeLensProvider(
            ['javascript', 'typescript', 'python', 'java', 'cpp', 'c'],
            {
                provideCodeLenses: (document) => {
                    const lenses = [];

                    for (const [lineNumber, data] of this.lineComplexityData) {
                        if (data.canOptimize) {
                            const range = new vscode.Range(lineNumber, 0, lineNumber, 0);

                            lenses.push(new vscode.CodeLens(range, {
                                title: `🔍 ${data.complexity} - Debug`,
                                command: 'algorithmAnalyzer.debugLine',
                                arguments: [lineNumber, data]
                            }));

                            if (data.canOptimize) {
                                lenses.push(new vscode.CodeLens(range, {
                                    title: '🤖 Optimize',
                                    command: 'algorithmAnalyzer.optimizeLine',
                                    arguments: [lineNumber, data]
                                }));
                            }
                        }
                    }

                    return lenses;
                }
            }
        );
    }

    applyDebugDecorations(editor) {
        const decorations = [];

        for (const [lineNumber, data] of this.lineComplexityData) {
            const range = new vscode.Range(lineNumber, 0, lineNumber, editor.document.lineAt(lineNumber).text.length);

            let backgroundColor = 'rgba(76, 175, 80, 0.1)'; // Verde para O(1)
            let borderColor = '#4CAF50';

            if (data.complexity === 'O(n)') {
                backgroundColor = 'rgba(255, 152, 0, 0.1)';
                borderColor = '#FF9800';
            } else if (data.complexity === 'O(n²)') {
                backgroundColor = 'rgba(244, 67, 54, 0.1)';
                borderColor = '#F44336';
            } else if (data.complexity === 'O(2ⁿ)') {
                backgroundColor = 'rgba(156, 39, 176, 0.1)';
                borderColor = '#9C27B0';
            }

            const decorationType = vscode.window.createTextEditorDecorationType({
                backgroundColor: backgroundColor,
                borderLeft: `3px solid ${borderColor}`,
                after: {
                    contentText: ` 🐛 ${data.complexity}`,
                    color: borderColor,
                    fontWeight: 'bold'
                }
            });

            decorations.push({
                type: decorationType,
                ranges: [range]
            });
        }

        // Aplicar todas as decorações
        decorations.forEach(decoration => {
            editor.setDecorations(decoration.type, decoration.ranges);
            this.debugDecorations.push(decoration.type);
        });
    }

    clearDebugDecorations() {
        if (this.currentEditor) {
            this.debugDecorations.forEach(decoration => {
                this.currentEditor.setDecorations(decoration, []);
                decoration.dispose();
            });
        }
        this.debugDecorations = [];
    }

    async debugSpecificLine(lineNumber, data) {
        const panel = vscode.window.createWebviewPanel(
            'complexityDebug',
            `🐛 Debug Line ${lineNumber + 1}`,
            vscode.ViewColumn.Beside,
            { enableScripts: true }
        );

        panel.webview.html = this.getDebugLineHTML(lineNumber, data);
    }

    getDebugLineHTML(lineNumber, data) {
        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Complexity Debug</title>
            <style>
                body {
                    font-family: 'Segoe UI', sans-serif;
                    background: #1e1e1e;
                    color: #ffffff;
                    padding: 20px;
                    line-height: 1.6;
                }
                .debug-container {
                    background: #2d2d2d;
                    padding: 20px;
                    border-radius: 10px;
                    border-left: 4px solid #FF9800;
                }
                .complexity-badge {
                    display: inline-block;
                    padding: 5px 15px;
                    background: #FF5722;
                    color: white;
                    border-radius: 20px;
                    font-weight: bold;
                    margin: 10px 0;
                }
                .code-line {
                    background: #1a1a1a;
                    padding: 15px;
                    border-radius: 5px;
                    font-family: 'Courier New', monospace;
                    font-size: 14px;
                    margin: 10px 0;
                    border-left: 3px solid #4CAF50;
                }
                .suggestions {
                    background: #2a2a2a;
                    padding: 15px;
                    border-radius: 5px;
                    margin: 10px 0;
                }
                .suggestion-item {
                    padding: 8px 0;
                    border-bottom: 1px solid #444;
                }
                .suggestion-item:last-child {
                    border-bottom: none;
                }
                .optimization-btn {
                    background: #4CAF50;
                    color: white;
                    border: none;
                    padding: 10px 20px;
                    border-radius: 5px;
                    cursor: pointer;
                    font-size: 14px;
                    margin: 10px 5px;
                }
                .optimization-btn:hover {
                    background: #45a049;
                }
            </style>
        </head>
        <body>
            <div class="debug-container">
                <h2>🐛 Complexity Debug - Linha ${lineNumber + 1}</h2>

                <div class="complexity-badge">${data.complexity}</div>

                <h3>📝 Código:</h3>
                <div class="code-line">${data.line}</div>

                <h3>💡 Sugestões de Otimização:</h3>
                <div class="suggestions">
                    ${data.suggestions.map(suggestion =>
                        `<div class="suggestion-item">${suggestion}</div>`
                    ).join('')}
                </div>

                ${data.canOptimize ? `
                    <h3>🚀 Ações Disponíveis:</h3>
                    <button class="optimization-btn" onclick="optimizeCode()">
                        🤖 Otimizar com IA
                    </button>
                    <button class="optimization-btn" onclick="showAlternatives()">
                        🔄 Ver Alternativas
                    </button>
                ` : ''}
            </div>

            <script>
                function optimizeCode() {
                    vscode.postMessage({
                        command: 'optimize',
                        line: ${lineNumber}
                    });
                }

                function showAlternatives() {
                    vscode.postMessage({
                        command: 'alternatives',
                        line: ${lineNumber}
                    });
                }

                const vscode = acquireVsCodeApi();
            </script>
        </body>
        </html>`;
    }

    async optimizeLineWithAI(lineNumber, data) {
        try {
            vscode.window.showInformationMessage('🤖 Otimizando código com IA Gemini...');

            const CodeQualityRefactorer = require('./CodeQualityRefactorer');
            const refactorer = new CodeQualityRefactorer();

            const result = await refactorer.refactorCodeWithAI(
                data.line,
                this.currentEditor.document.languageId,
                data.complexity
            );

            this.showOptimizationResult(lineNumber, result);

        } catch (error) {
            vscode.window.showErrorMessage(`❌ Erro na otimização: ${error.message}`);
        }
    }

    showOptimizationResult(lineNumber, result) {
        const panel = vscode.window.createWebviewPanel(
            'optimizationResult',
            `🤖 Otimização - Linha ${lineNumber + 1}`,
            vscode.ViewColumn.Beside,
            { enableScripts: true }
        );

        panel.webview.html = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Optimization Result</title>
            <style>
                body {
                    font-family: 'Segoe UI', sans-serif;
                    background: #1e1e1e;
                    color: #ffffff;
                    padding: 20px;
                }
                .result-container {
                    background: #2d2d2d;
                    padding: 20px;
                    border-radius: 10px;
                    margin: 10px 0;
                }
                .code-comparison {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 20px;
                    margin: 20px 0;
                }
                .code-block {
                    background: #1a1a1a;
                    padding: 15px;
                    border-radius: 5px;
                    font-family: 'Courier New', monospace;
                }
                .before { border-left: 3px solid #f44336; }
                .after { border-left: 3px solid #4caf50; }
                .complexity-improvement {
                    background: linear-gradient(90deg, #f44336, #4caf50);
                    padding: 15px;
                    border-radius: 10px;
                    text-align: center;
                    font-weight: bold;
                    margin: 20px 0;
                }
                .apply-btn {
                    background: #4CAF50;
                    color: white;
                    border: none;
                    padding: 15px 30px;
                    border-radius: 5px;
                    cursor: pointer;
                    font-size: 16px;
                    margin: 10px;
                }
            </style>
        </head>
        <body>
            <div class="result-container">
                <h2>🤖 Resultado da Otimização</h2>

                <div class="complexity-improvement">
                    ${result.originalComplexity} ➜ ${result.newComplexity}
                    <br>
                    <small>Ganho: ${result.performanceGain}</small>
                </div>

                <div class="code-comparison">
                    <div>
                        <h3>❌ Antes:</h3>
                        <div class="code-block before">${result.originalCode}</div>
                    </div>
                    <div>
                        <h3>✅ Depois:</h3>
                        <div class="code-block after">${result.optimizedCode}</div>
                    </div>
                </div>

                <h3>💡 Melhorias Aplicadas:</h3>
                <ul>
                    ${result.improvements.map(imp => `<li>${imp}</li>`).join('')}
                </ul>

                <p><strong>Explicação:</strong> ${result.explanation}</p>

                <button class="apply-btn" onclick="applyOptimization()">
                    ✅ Aplicar Otimização
                </button>
                <button class="apply-btn" onclick="showMoreOptions()">
                    🔍 Mais Opções
                </button>
            </div>

            <script>
                const vscode = acquireVsCodeApi();

                function applyOptimization() {
                    vscode.postMessage({
                        command: 'apply',
                        lineNumber: ${lineNumber},
                        optimizedCode: '${result.optimizedCode.replace(/'/g, "\\'")}''
                    });
                }
            </script>
        </body>
        </html>`;
    }
}

module.exports = ComplexityDebugger;