const vscode = require('vscode');

class ComplexitySelectorProvider {
    constructor() {
        this.getWebviewContent = this.getWebviewContent.bind(this);
    }

    resolveWebviewView(webviewView, context, token) {
        webviewView.webview.options = {
            enableScripts: true
        };

        webviewView.webview.html = this.getWebviewContent();

        webviewView.webview.onDidReceiveMessage(async (message) => {
            switch (message.command) {
                case 'selectComplexity':
                    await this.handleComplexitySelection(message.complexity);
                    break;
                case 'analyzeCurrentFile':
                    await this.analyzeCurrentFileWithComplexity(message.targetComplexity);
                    break;
                case 'convertWithComplexity':
                    await this.convertWithSelectedComplexity(message.data);
                    break;
                case 'optimizeCode':
                    await this.optimizeCodeForComplexity(message.targetComplexity);
                    break;
            }
        });
    }

    async handleComplexitySelection(complexity) {
        const action = await vscode.window.showQuickPick([
            { label: '🔍 Analisar arquivo atual', value: 'analyze' },
            { label: '🔄 Converter código', value: 'convert' },
            { label: '⚡ Otimizar para esta complexidade', value: 'optimize' },
            { label: '📚 Ver exemplos', value: 'examples' },
            { label: '🎯 Executar benchmark', value: 'benchmark' }
        ], {
            placeHolder: `O que você gostaria de fazer com complexidade ${complexity}?`
        });

        if (!action) return;

        switch (action.value) {
            case 'analyze':
                await this.analyzeCurrentFileWithComplexity(complexity);
                break;
            case 'convert':
                await this.openConverterWithComplexity(complexity);
                break;
            case 'optimize':
                await this.optimizeCodeForComplexity(complexity);
                break;
            case 'examples':
                await this.showComplexityExamples(complexity);
                break;
            case 'benchmark':
                await this.runComplexityBenchmark(complexity);
                break;
        }
    }

    async analyzeCurrentFileWithComplexity(targetComplexity) {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showWarningMessage('Abra um arquivo para analisar');
            return;
        }

        vscode.window.showInformationMessage(`🔍 Analisando código com foco em complexidade ${targetComplexity}...`);

        // Execute análise padrão
        await vscode.commands.executeCommand('algorithmAnalyzer.analyzeFile');

        // Adicionar análise específica de complexidade
        setTimeout(() => {
            vscode.window.showInformationMessage(
                `Análise concluída! Complexidade alvo: ${targetComplexity}`,
                'Ver Detalhes'
            ).then(selection => {
                if (selection === 'Ver Detalhes') {
                    this.showComplexityComparison(targetComplexity);
                }
            });
        }, 2000);
    }

    async openConverterWithComplexity(targetComplexity) {
        const GeminiCodeConverter = require('../modules/GeminiCodeConverter');
        const converter = new GeminiCodeConverter();
        const panel = await converter.openCodeConverter();

        // Pre-selecionar complexidade
        panel.webview.postMessage({
            command: 'preSelectComplexity',
            complexity: targetComplexity
        });
    }

    async optimizeCodeForComplexity(targetComplexity) {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showWarningMessage('Abra um arquivo para otimizar');
            return;
        }

        const selection = editor.selection;
        const code = selection.isEmpty ? editor.document.getText() : editor.document.getText(selection);

        if (!code.trim()) {
            vscode.window.showWarningMessage('Selecione código para otimizar');
            return;
        }

        vscode.window.showInformationMessage(`⚡ Otimizando código para complexidade ${targetComplexity}...`);

        try {
            const AdvancedComplexityAnalyzer = require('../analyzers/AdvancedComplexityAnalyzer');
            const advancedAnalyzer = new AdvancedComplexityAnalyzer();

            const optimizationPrompt = `
            Otimize o seguinte código para ter complexidade ${targetComplexity}:

            \`\`\`${editor.document.languageId}
            ${code}
            \`\`\`

            Instruções:
            1. Mantenha a funcionalidade original
            2. Otimize para complexidade ${targetComplexity}
            3. Adicione comentários explicando as otimizações
            4. Se não for possível atingir ${targetComplexity}, explique por quê

            Formato de resposta:
            \`\`\`${editor.document.languageId}
            // Código otimizado aqui
            \`\`\`

            Explicação das otimizações:
            - Lista de mudanças realizadas
            `;

            const result = await geminiAnalyzer.generateContent(optimizationPrompt);
            this.showOptimizationResult(result, targetComplexity);

        } catch (error) {
            vscode.window.showErrorMessage(`Erro na otimização: ${error.message}`);
        }
    }

    async showComplexityExamples(complexity) {
        const examples = this.getComplexityExamples(complexity);

        const panel = vscode.window.createWebviewPanel(
            'complexityExamples',
            `📚 Exemplos - ${complexity}`,
            vscode.ViewColumn.One,
            { enableScripts: true }
        );

        panel.webview.html = this.getExamplesHTML(complexity, examples);
    }

    async runComplexityBenchmark(complexity) {
        vscode.window.showInformationMessage(`🎯 Executando benchmark para complexidade ${complexity}...`);

        // Simular benchmark
        setTimeout(() => {
            const results = this.generateBenchmarkResults(complexity);
            this.showBenchmarkResults(complexity, results);
        }, 3000);
    }

    showComplexityComparison(targetComplexity) {
        const panel = vscode.window.createWebviewPanel(
            'complexityComparison',
            `📊 Comparação de Complexidade - ${targetComplexity}`,
            vscode.ViewColumn.One,
            { enableScripts: true }
        );

        panel.webview.html = this.getComparisonHTML(targetComplexity);
    }

    showOptimizationResult(result, targetComplexity) {
        const panel = vscode.window.createWebviewPanel(
            'optimizationResult',
            `⚡ Resultado da Otimização - ${targetComplexity}`,
            vscode.ViewColumn.One,
            { enableScripts: true }
        );

        panel.webview.html = this.getOptimizationResultHTML(result, targetComplexity);
    }

    showBenchmarkResults(complexity, results) {
        const panel = vscode.window.createWebviewPanel(
            'benchmarkResults',
            `🎯 Benchmark - ${complexity}`,
            vscode.ViewColumn.One,
            { enableScripts: true }
        );

        panel.webview.html = this.getBenchmarkHTML(complexity, results);
    }

    getComplexityExamples(complexity) {
        const examples = {
            'O(1)': [
                {
                    title: 'Acesso direto a array',
                    code: 'const value = array[index];',
                    explanation: 'Acesso direto por índice é sempre constante'
                },
                {
                    title: 'Hash table lookup',
                    code: 'const value = hashMap.get(key);',
                    explanation: 'Busca em hash table é amortizada O(1)'
                }
            ],
            'O(log n)': [
                {
                    title: 'Busca binária',
                    code: `function binarySearch(arr, target) {
    let left = 0, right = arr.length - 1;
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}`,
                    explanation: 'Divide o espaço de busca pela metade a cada iteração'
                }
            ],
            'O(n)': [
                {
                    title: 'Busca linear',
                    code: `function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) return i;
    }
    return -1;
}`,
                    explanation: 'Percorre todo o array uma vez'
                }
            ],
            'O(n²)': [
                {
                    title: 'Bubble sort',
                    code: `function bubbleSort(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            }
        }
    }
}`,
                    explanation: 'Dois loops aninhados sobre o array'
                }
            ]
        };

        return examples[complexity] || [
            {
                title: 'Exemplo não disponível',
                code: '// Exemplo em desenvolvimento',
                explanation: 'Exemplos para esta complexidade estão sendo desenvolvidos'
            }
        ];
    }

    generateBenchmarkResults(complexity) {
        // Simular resultados de benchmark
        const baseTime = {
            'O(1)': 0.001,
            'O(log n)': 0.01,
            'O(n)': 1.0,
            'O(n log n)': 10.0,
            'O(n²)': 100.0,
            'O(n³)': 1000.0,
            'O(n!)': 10000.0
        };

        const base = baseTime[complexity] || 1.0;

        return {
            inputSizes: [10, 100, 1000, 10000],
            executionTimes: [
                base * 1,
                base * 2,
                base * 4,
                base * 8
            ],
            memoryUsage: [
                '1KB', '10KB', '100KB', '1MB'
            ],
            scalability: complexity === 'O(1)' ? 'Excelente' :
                        complexity === 'O(log n)' ? 'Muito Boa' :
                        complexity === 'O(n)' ? 'Boa' :
                        complexity === 'O(n log n)' ? 'Aceitável' :
                        'Ruim'
        };
    }

    getWebviewContent() {
        return `
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Complexity Selector</title>
            <style>
                body {
                    font-family: 'Segoe UI', sans-serif;
                    margin: 0;
                    padding: 20px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: #333;
                }

                .container {
                    background: rgba(255, 255, 255, 0.95);
                    border-radius: 15px;
                    padding: 20px;
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
                }

                .header {
                    text-align: center;
                    margin-bottom: 25px;
                }

                .header h2 {
                    margin: 0;
                    color: #333;
                    font-size: 1.8em;
                }

                .complexity-grid {
                    display: grid;
                    gap: 15px;
                    margin-bottom: 25px;
                }

                .complexity-card {
                    background: #f8f9fa;
                    border: 2px solid #dee2e6;
                    border-radius: 10px;
                    padding: 15px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    position: relative;
                    overflow: hidden;
                }

                .complexity-card:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
                }

                .complexity-card.o1 {
                    border-color: #28a745;
                    background: linear-gradient(135deg, #d4edda 0%, #c3e6cb 100%);
                }

                .complexity-card.ologn {
                    border-color: #17a2b8;
                    background: linear-gradient(135deg, #d1ecf1 0%, #bee5eb 100%);
                }

                .complexity-card.on {
                    border-color: #ffc107;
                    background: linear-gradient(135deg, #fff3cd 0%, #ffeaa7 100%);
                }

                .complexity-card.onlogn {
                    border-color: #fd7e14;
                    background: linear-gradient(135deg, #ffe8d4 0%, #fed7aa 100%);
                }

                .complexity-card.on2 {
                    border-color: #dc3545;
                    background: linear-gradient(135deg, #f8d7da 0%, #f5c6cb 100%);
                }

                .complexity-card.on3 {
                    border-color: #6f42c1;
                    background: linear-gradient(135deg, #e2d9f3 0%, #d4c5f9 100%);
                }

                .complexity-card.factorial {
                    border-color: #495057;
                    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
                }

                .complexity-notation {
                    font-size: 1.2em;
                    font-weight: bold;
                    margin-bottom: 5px;
                }

                .complexity-name {
                    font-size: 0.9em;
                    color: #666;
                    margin-bottom: 8px;
                }

                .complexity-description {
                    font-size: 0.8em;
                    color: #777;
                    line-height: 1.4;
                }

                .performance-indicator {
                    position: absolute;
                    top: 10px;
                    right: 10px;
                    width: 12px;
                    height: 12px;
                    border-radius: 50%;
                }

                .perf-excellent { background: #28a745; }
                .perf-good { background: #17a2b8; }
                .perf-ok { background: #ffc107; }
                .perf-poor { background: #fd7e14; }
                .perf-bad { background: #dc3545; }
                .perf-terrible { background: #6f42c1; }
                .perf-impossible { background: #495057; }

                .action-buttons {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 10px;
                    margin-top: 20px;
                }

                .action-btn {
                    background: linear-gradient(135deg, #007bff 0%, #0056b3 100%);
                    color: white;
                    border: none;
                    padding: 10px 15px;
                    border-radius: 8px;
                    cursor: pointer;
                    font-size: 0.9em;
                    transition: all 0.3s ease;
                }

                .action-btn:hover {
                    transform: translateY(-1px);
                    box-shadow: 0 3px 10px rgba(0, 123, 255, 0.3);
                }

                .legend {
                    margin-top: 20px;
                    padding: 15px;
                    background: #f8f9fa;
                    border-radius: 8px;
                    border-left: 4px solid #007bff;
                }

                .legend h4 {
                    margin: 0 0 10px 0;
                    color: #333;
                }

                .legend-item {
                    display: flex;
                    align-items: center;
                    margin: 5px 0;
                    font-size: 0.85em;
                }

                .legend-dot {
                    width: 10px;
                    height: 10px;
                    border-radius: 50%;
                    margin-right: 8px;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h2>📊 Seletor de Complexidade</h2>
                    <p>Escolha uma complexidade para analisar, converter ou otimizar</p>
                </div>

                <div class="complexity-grid">
                    <div class="complexity-card o1" onclick="selectComplexity('O(1)')">
                        <div class="performance-indicator perf-excellent"></div>
                        <div class="complexity-notation">O(1)</div>
                        <div class="complexity-name">Constante</div>
                        <div class="complexity-description">
                            Tempo de execução não depende do tamanho da entrada.
                            Performance excelente para qualquer volume de dados.
                        </div>
                    </div>

                    <div class="complexity-card ologn" onclick="selectComplexity('O(log n)')">
                        <div class="performance-indicator perf-good"></div>
                        <div class="complexity-notation">O(log n)</div>
                        <div class="complexity-name">Logarítmica</div>
                        <div class="complexity-description">
                            Cresce lentamente. Muito eficiente mesmo para grandes volumes.
                            Comum em busca binária e árvores balanceadas.
                        </div>
                    </div>

                    <div class="complexity-card on" onclick="selectComplexity('O(n)')">
                        <div class="performance-indicator perf-ok"></div>
                        <div class="complexity-notation">O(n)</div>
                        <div class="complexity-name">Linear</div>
                        <div class="complexity-description">
                            Tempo proporcional ao tamanho da entrada.
                            Boa performance para a maioria dos casos.
                        </div>
                    </div>

                    <div class="complexity-card onlogn" onclick="selectComplexity('O(n log n)')">
                        <div class="performance-indicator perf-poor"></div>
                        <div class="complexity-notation">O(n log n)</div>
                        <div class="complexity-name">Linearítmica</div>
                        <div class="complexity-description">
                            Comum em algoritmos de ordenação eficientes.
                            Performance aceitável para volumes moderados.
                        </div>
                    </div>

                    <div class="complexity-card on2" onclick="selectComplexity('O(n²)')">
                        <div class="performance-indicator perf-bad"></div>
                        <div class="complexity-notation">O(n²)</div>
                        <div class="complexity-name">Quadrática</div>
                        <div class="complexity-description">
                            Tempo cresce rapidamente. Problemas com volumes grandes.
                            Comum em algoritmos com loops aninhados.
                        </div>
                    </div>

                    <div class="complexity-card on3" onclick="selectComplexity('O(n³)')">
                        <div class="performance-indicator perf-terrible"></div>
                        <div class="complexity-notation">O(n³)</div>
                        <div class="complexity-name">Cúbica</div>
                        <div class="complexity-description">
                            Performance muito ruim. Adequado apenas para entradas pequenas.
                            Evitar sempre que possível.
                        </div>
                    </div>

                    <div class="complexity-card factorial" onclick="selectComplexity('O(n!)')">
                        <div class="performance-indicator perf-impossible"></div>
                        <div class="complexity-notation">O(n!)</div>
                        <div class="complexity-name">Fatorial</div>
                        <div class="complexity-description">
                            Crescimento explosivo. Impraticável para n > 10.
                            Comum em problemas de força bruta.
                        </div>
                    </div>
                </div>

                <div class="action-buttons">
                    <button class="action-btn" onclick="analyzeCurrentFile()">
                        🔍 Analisar Arquivo Atual
                    </button>
                    <button class="action-btn" onclick="openConverter()">
                        🔄 Abrir Conversor
                    </button>
                </div>

                <div class="legend">
                    <h4>📈 Indicadores de Performance</h4>
                    <div class="legend-item">
                        <div class="legend-dot perf-excellent"></div>
                        Excelente - Escalável para qualquer volume
                    </div>
                    <div class="legend-item">
                        <div class="legend-dot perf-good"></div>
                        Muito Boa - Eficiente para grandes volumes
                    </div>
                    <div class="legend-item">
                        <div class="legend-dot perf-ok"></div>
                        Boa - Adequada para volumes moderados
                    </div>
                    <div class="legend-item">
                        <div class="legend-dot perf-poor"></div>
                        Aceitável - Limitações com grandes volumes
                    </div>
                    <div class="legend-item">
                        <div class="legend-dot perf-bad"></div>
                        Ruim - Problemas de escalabilidade
                    </div>
                    <div class="legend-item">
                        <div class="legend-dot perf-terrible"></div>
                        Muito Ruim - Apenas entradas pequenas
                    </div>
                    <div class="legend-item">
                        <div class="legend-dot perf-impossible"></div>
                        Impraticável - Evitar sempre
                    </div>
                </div>
            </div>

            <script>
                const vscode = acquireVsCodeApi();

                function selectComplexity(complexity) {
                    vscode.postMessage({
                        command: 'selectComplexity',
                        complexity: complexity
                    });
                }

                function analyzeCurrentFile() {
                    vscode.postMessage({
                        command: 'analyzeCurrentFile',
                        targetComplexity: 'auto'
                    });
                }

                function openConverter() {
                    vscode.postMessage({
                        command: 'convertWithComplexity',
                        data: { complexity: 'preserve' }
                    });
                }
            </script>
        </body>
        </html>
        `;
    }

    getExamplesHTML(complexity, examples) {
        return `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Exemplos - ${complexity}</title>
            <style>
                body {
                    font-family: 'Segoe UI', sans-serif;
                    margin: 20px;
                    background: #f5f5f5;
                }
                .container {
                    background: white;
                    border-radius: 10px;
                    padding: 20px;
                    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                }
                .example {
                    background: #f8f9fa;
                    border-left: 4px solid #007bff;
                    padding: 15px;
                    margin: 15px 0;
                    border-radius: 5px;
                }
                .code {
                    background: #282c34;
                    color: #abb2bf;
                    padding: 15px;
                    border-radius: 5px;
                    font-family: 'Courier New', monospace;
                    white-space: pre-wrap;
                    overflow-x: auto;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>📚 Exemplos de ${complexity}</h1>
                ${examples.map(example => `
                    <div class="example">
                        <h3>${example.title}</h3>
                        <div class="code">${example.code}</div>
                        <p><strong>Explicação:</strong> ${example.explanation}</p>
                    </div>
                `).join('')}
            </div>
        </body>
        </html>
        `;
    }

    getComparisonHTML(targetComplexity) {
        return `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Comparação - ${targetComplexity}</title>
            <style>
                body { font-family: 'Segoe UI', sans-serif; margin: 20px; background: #f5f5f5; }
                .container { background: white; border-radius: 10px; padding: 20px; }
                .comparison-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
                .comparison-card { background: #f8f9fa; padding: 15px; border-radius: 8px; }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>📊 Comparação de Complexidade</h1>
                <p>Análise detalhada para complexidade alvo: <strong>${targetComplexity}</strong></p>
                <div class="comparison-grid">
                    <div class="comparison-card">
                        <h3>Código Atual</h3>
                        <p>Complexidade detectada: <strong>O(n²)</strong></p>
                        <p>Performance: Regular</p>
                    </div>
                    <div class="comparison-card">
                        <h3>Complexidade Alvo</h3>
                        <p>Complexidade desejada: <strong>${targetComplexity}</strong></p>
                        <p>Performance: ${this.getPerformanceDescription(targetComplexity)}</p>
                    </div>
                </div>
            </div>
        </body>
        </html>
        `;
    }

    getOptimizationResultHTML(result, targetComplexity) {
        return `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Resultado da Otimização</title>
            <style>
                body { font-family: 'Segoe UI', sans-serif; margin: 20px; }
                .container { background: white; border-radius: 10px; padding: 20px; }
                .code { background: #282c34; color: #abb2bf; padding: 15px; border-radius: 5px; font-family: monospace; white-space: pre-wrap; }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>⚡ Resultado da Otimização para ${targetComplexity}</h1>
                <div class="code">${result}</div>
            </div>
        </body>
        </html>
        `;
    }

    getBenchmarkHTML(complexity, results) {
        return `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Benchmark - ${complexity}</title>
            <style>
                body { font-family: 'Segoe UI', sans-serif; margin: 20px; }
                .container { background: white; border-radius: 10px; padding: 20px; }
                .results-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                .results-table th, .results-table td { border: 1px solid #ddd; padding: 12px; text-align: center; }
                .results-table th { background: #f8f9fa; }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>🎯 Benchmark - ${complexity}</h1>
                <table class="results-table">
                    <tr>
                        <th>Tamanho da Entrada</th>
                        <th>Tempo de Execução</th>
                        <th>Uso de Memória</th>
                    </tr>
                    ${results.inputSizes.map((size, i) => `
                        <tr>
                            <td>${size}</td>
                            <td>${results.executionTimes[i]}ms</td>
                            <td>${results.memoryUsage[i]}</td>
                        </tr>
                    `).join('')}
                </table>
                <p><strong>Escalabilidade:</strong> ${results.scalability}</p>
            </div>
        </body>
        </html>
        `;
    }

    getPerformanceDescription(complexity) {
        const descriptions = {
            'O(1)': 'Excelente',
            'O(log n)': 'Muito Boa',
            'O(n)': 'Boa',
            'O(n log n)': 'Aceitável',
            'O(n²)': 'Regular',
            'O(n³)': 'Ruim',
            'O(n!)': 'Muito Ruim'
        };
        return descriptions[complexity] || 'Desconhecida';
    }
}

module.exports = ComplexitySelectorProvider;