const vscode = require('vscode');

class AlgorithmCodeLensProvider {
    constructor() {
        this._onDidChangeCodeLenses = new vscode.EventEmitter();
        this.onDidChangeCodeLenses = this._onDidChangeCodeLenses.event;
        this.codeLenses = [];
    }

    provideCodeLenses(document, token) {
        this.codeLenses = [];
        const text = document.getText();
        const lines = text.split('\n');

        // Detectar funções em diferentes linguagens
        const functionPatterns = this.getFunctionPatterns(document.languageId);

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            const trimmedLine = line.trim();

            // Pular linhas vazias e comentários
            if (!trimmedLine || this.isComment(trimmedLine, document.languageId)) {
                continue;
            }

            // Verificar se é uma função
            for (const pattern of functionPatterns) {
                const match = trimmedLine.match(pattern.regex);
                if (match) {
                    // Adicionar CodeLens para análise de performance
                    this.addPerformanceCodeLens(document, i, match, pattern.type);

                    // Adicionar CodeLens para otimização com IA
                    this.addOptimizationCodeLens(document, i, match, pattern.type);

                    // Adicionar CodeLens para sugestão de código eficiente
                    this.addEfficientCodeSuggestionCodeLens(document, i, match, pattern.type);

                    // Adicionar CodeLens para benchmark
                    this.addBenchmarkCodeLens(document, i, match, pattern.type);

                    // Adicionar CodeLens para análise de complexidade automática
                    this.addComplexityAnalysisCodeLens(document, i, match, pattern.type);

                    // Adicionar separador visual
                    this.addSeparatorCodeLens(document, i + 1);
                    break;
                }
            }

            // Detectar loops para análise de complexidade
            const loopPatterns = this.getLoopPatterns(document.languageId);
            for (const pattern of loopPatterns) {
                if (trimmedLine.match(pattern.regex)) {
                    this.addComplexityCodeLens(document, i, pattern.type);
                    break;
                }
            }
        }

        return this.codeLenses;
    }

    getFunctionPatterns(languageId) {
        const patterns = {
            javascript: [
                { regex: /^function\s+(\w+)\s*\(/, type: 'function' },
                { regex: /^const\s+(\w+)\s*=\s*\(.*\)\s*=>/, type: 'arrow' },
                { regex: /^(\w+)\s*:\s*function\s*\(/, type: 'method' },
                { regex: /^(\w+)\s*\(.*\)\s*\{/, type: 'method' }
            ],
            typescript: [
                { regex: /^function\s+(\w+)\s*\(/, type: 'function' },
                { regex: /^const\s+(\w+)\s*=\s*\(.*\)\s*=>/, type: 'arrow' },
                { regex: /^(\w+)\s*\(.*\):\s*\w+\s*\{/, type: 'method' },
                { regex: /^public\s+(\w+)\s*\(/, type: 'method' },
                { regex: /^private\s+(\w+)\s*\(/, type: 'method' }
            ],
            python: [
                { regex: /^def\s+(\w+)\s*\(/, type: 'function' },
                { regex: /^class\s+(\w+).*:/, type: 'class' }
            ],
            java: [
                { regex: /^public\s+.*\s+(\w+)\s*\(/, type: 'method' },
                { regex: /^private\s+.*\s+(\w+)\s*\(/, type: 'method' },
                { regex: /^protected\s+.*\s+(\w+)\s*\(/, type: 'method' }
            ],
            cpp: [
                { regex: /^.*\s+(\w+)\s*\(.*\)\s*\{/, type: 'function' },
                { regex: /^(\w+)::\w+\s*\(/, type: 'method' }
            ]
        };

        return patterns[languageId] || patterns.javascript;
    }

    getLoopPatterns(languageId) {
        const patterns = {
            javascript: [
                { regex: /^for\s*\(/, type: 'for' },
                { regex: /^while\s*\(/, type: 'while' },
                { regex: /\.forEach\s*\(/, type: 'forEach' },
                { regex: /\.map\s*\(/, type: 'map' },
                { regex: /\.filter\s*\(/, type: 'filter' }
            ],
            python: [
                { regex: /^for\s+\w+\s+in/, type: 'for' },
                { regex: /^while\s+/, type: 'while' }
            ],
            java: [
                { regex: /^for\s*\(/, type: 'for' },
                { regex: /^while\s*\(/, type: 'while' },
                { regex: /^for\s*\(.*:\s*/, type: 'enhanced-for' }
            ]
        };

        return patterns[languageId] || patterns.javascript;
    }

    isComment(line, languageId) {
        const commentPatterns = {
            javascript: [/^\s*\/\//, /^\s*\/\*/, /^\s*\*/],
            typescript: [/^\s*\/\//, /^\s*\/\*/, /^\s*\*/],
            python: [/^\s*#/],
            java: [/^\s*\/\//, /^\s*\/\*/, /^\s*\*/],
            cpp: [/^\s*\/\//, /^\s*\/\*/, /^\s*\*/]
        };

        const patterns = commentPatterns[languageId] || commentPatterns.javascript;
        return patterns.some(pattern => pattern.test(line));
    }

    addPerformanceCodeLens(document, lineNumber, match, type) {
        const range = new vscode.Range(lineNumber, 0, lineNumber, 0);
        const functionName = match[1] || 'function';

        const codeLens = new vscode.CodeLens(range, {
            title: `⚡ Super Performance Test`,
            tooltip: `Análise super completa de performance com 15 ferramentas de IA para ${functionName} (Google Gemini AI)`,
            command: 'algorithmAnalyzer.runInlinePerformanceTest',
            arguments: [document.uri, lineNumber, functionName, type]
        });

        this.codeLenses.push(codeLens);
    }

    addOptimizationCodeLens(document, lineNumber, match, type) {
        const range = new vscode.Range(lineNumber, 0, lineNumber, 0);
        const functionName = match[1] || 'function';

        const codeLens = new vscode.CodeLens(range, {
            title: `🤖 AI Optimize`,
            tooltip: `Get AI-powered optimization suggestions for ${functionName}`,
            command: 'algorithmAnalyzer.getAIOptimization',
            arguments: [document.uri, lineNumber, functionName, type]
        });

        this.codeLenses.push(codeLens);
    }

    addEfficientCodeSuggestionCodeLens(document, lineNumber, match, type) {
        const range = new vscode.Range(lineNumber, 0, lineNumber, 0);
        const functionName = match[1] || 'function';

        const codeLens = new vscode.CodeLens(range, {
            title: `⚡ Super Optimization AI`,
            tooltip: `Análise super completa com redução de complexidade polinomial para ${functionName} (Google Gemini AI)`,
            command: 'algorithmAnalyzer.suggestEfficientCode',
            arguments: [document.uri, lineNumber, functionName, type]
        });

        this.codeLenses.push(codeLens);
    }

    addBenchmarkCodeLens(document, lineNumber, match, type) {
        const range = new vscode.Range(lineNumber, 0, lineNumber, 0);
        const functionName = match[1] || 'function';

        const codeLens = new vscode.CodeLens(range, {
            title: `📊 Benchmark`,
            tooltip: `Run detailed benchmark for ${functionName}`,
            command: 'algorithmAnalyzer.runBenchmark',
            arguments: [document.uri, lineNumber, functionName, type]
        });

        this.codeLenses.push(codeLens);
    }

    addComplexityAnalysisCodeLens(document, lineNumber, match, type) {
        const range = new vscode.Range(lineNumber, 0, lineNumber, 0);
        const functionName = match[1] || 'function';

        const codeLens = new vscode.CodeLens(range, {
            title: `🎯 AI Complexity Analysis`,
            tooltip: `Análise completa de complexidade do arquivo inteiro com Google Gemini AI`,
            command: 'algorithmAnalyzer.runCompleteFileAnalysis',
            arguments: [document.uri, lineNumber, functionName, type]
        });

        this.codeLenses.push(codeLens);
    }

    addComplexityCodeLens(document, lineNumber, type) {
        const range = new vscode.Range(lineNumber, 0, lineNumber, 0);

        const codeLens = new vscode.CodeLens(range, {
            title: `🧮 Analyze Loop`,
            tooltip: `Analyze time complexity of this ${type} loop`,
            command: 'algorithmAnalyzer.analyzeLoopComplexity',
            arguments: [document.uri, lineNumber, type]
        });

        this.codeLenses.push(codeLens);
    }

    addSeparatorCodeLens(document, lineNumber) {
        // Only add separator if line exists and is not at the end
        if (lineNumber < document.lineCount) {
            const range = new vscode.Range(lineNumber, 0, lineNumber, 0);

            const codeLens = new vscode.CodeLens(range, {
                title: `─────────────────────────────────────────`,
                tooltip: 'Function analysis separator',
                command: null // No command, just visual separator
            });

            this.codeLenses.push(codeLens);
        }
    }

    refresh() {
        this._onDidChangeCodeLenses.fire();
    }
}

module.exports = AlgorithmCodeLensProvider;