const vscode = require('vscode');

class LanguageSelectorProvider {
    constructor() {
        this._onDidChangeTreeData = new vscode.EventEmitter();
        this.onDidChangeTreeData = this._onDidChangeTreeData.event;

        this.languages = [
            {
                category: 'Linguagens Web',
                items: [
                    { name: 'JavaScript', id: 'javascript', icon: '🟨', complexity: 'Média', frameworks: ['React', 'Vue', 'Angular', 'Node.js'] },
                    { name: 'TypeScript', id: 'typescript', icon: '🔷', complexity: 'Média', frameworks: ['Angular', 'React', 'NestJS'] },
                    { name: 'HTML', id: 'html', icon: '🌐', complexity: 'Baixa', frameworks: ['Bootstrap', 'Tailwind'] },
                    { name: 'CSS', id: 'css', icon: '🎨', complexity: 'Baixa', frameworks: ['Sass', 'Less', 'Styled Components'] },
                    { name: 'PHP', id: 'php', icon: '🐘', complexity: 'Média', frameworks: ['Laravel', 'Symfony', 'CodeIgniter'] }
                ]
            },
            {
                category: 'Linguagens de Sistema',
                items: [
                    { name: 'C', id: 'c', icon: '⚡', complexity: 'Alta', frameworks: ['GNU', 'POSIX'] },
                    { name: 'C++', id: 'cpp', icon: '🔥', complexity: 'Alta', frameworks: ['Qt', 'Boost', 'STL'] },
                    { name: 'Rust', id: 'rust', icon: '🦀', complexity: 'Alta', frameworks: ['Tokio', 'Actix', 'Rocket'] },
                    { name: 'Go', id: 'go', icon: '🐹', complexity: 'Média', frameworks: ['Gin', 'Echo', 'Fiber'] },
                    { name: 'Assembly', id: 'assembly', icon: '⚙️', complexity: 'Muito Alta', frameworks: ['NASM', 'MASM'] }
                ]
            },
            {
                category: 'Linguagens de Alto Nível',
                items: [
                    { name: 'Python', id: 'python', icon: '🐍', complexity: 'Baixa', frameworks: ['Django', 'Flask', 'FastAPI'] },
                    { name: 'Java', id: 'java', icon: '☕', complexity: 'Média', frameworks: ['Spring', 'Hibernate', 'JSF'] },
                    { name: 'C#', id: 'csharp', icon: '💜', complexity: 'Média', frameworks: ['.NET Core', 'ASP.NET', 'Entity Framework'] },
                    { name: 'Ruby', id: 'ruby', icon: '💎', complexity: 'Baixa', frameworks: ['Rails', 'Sinatra', 'Hanami'] },
                    { name: 'Kotlin', id: 'kotlin', icon: '🎯', complexity: 'Média', frameworks: ['Spring Boot', 'Ktor'] }
                ]
            },
            {
                category: 'Linguagens Mobile',
                items: [
                    { name: 'Swift', id: 'swift', icon: '🍎', complexity: 'Média', frameworks: ['SwiftUI', 'UIKit', 'Vapor'] },
                    { name: 'Dart', id: 'dart', icon: '🎯', complexity: 'Média', frameworks: ['Flutter', 'AngularDart'] },
                    { name: 'Objective-C', id: 'objc', icon: '📱', complexity: 'Alta', frameworks: ['Cocoa', 'UIKit'] }
                ]
            },
            {
                category: 'Linguagens Funcionais',
                items: [
                    { name: 'Haskell', id: 'haskell', icon: '🔬', complexity: 'Muito Alta', frameworks: ['Yesod', 'Snap'] },
                    { name: 'Clojure', id: 'clojure', icon: '🌊', complexity: 'Alta', frameworks: ['Ring', 'Compojure'] },
                    { name: 'Elixir', id: 'elixir', icon: '💧', complexity: 'Alta', frameworks: ['Phoenix', 'Nerves'] },
                    { name: 'Erlang', id: 'erlang', icon: '🎭', complexity: 'Alta', frameworks: ['OTP', 'Cowboy'] },
                    { name: 'F#', id: 'fsharp', icon: '🔷', complexity: 'Alta', frameworks: ['Giraffe', 'Saturn'] }
                ]
            },
            {
                category: 'Linguagens Científicas',
                items: [
                    { name: 'R', id: 'r', icon: '📊', complexity: 'Média', frameworks: ['Shiny', 'ggplot2', 'dplyr'] },
                    { name: 'MATLAB', id: 'matlab', icon: '🔢', complexity: 'Média', frameworks: ['Simulink', 'Bioinformatics'] },
                    { name: 'Julia', id: 'julia', icon: '🔴', complexity: 'Média', frameworks: ['Flux.jl', 'MLJ.jl'] },
                    { name: 'Fortran', id: 'fortran', icon: '🧮', complexity: 'Alta', frameworks: ['OpenMP', 'MPI'] }
                ]
            },
            {
                category: 'Linguagens de Script',
                items: [
                    { name: 'Bash', id: 'bash', icon: '💻', complexity: 'Média', frameworks: ['GNU Coreutils'] },
                    { name: 'PowerShell', id: 'powershell', icon: '🔷', complexity: 'Média', frameworks: ['PowerShell Core'] },
                    { name: 'Perl', id: 'perl', icon: '🐪', complexity: 'Alta', frameworks: ['Catalyst', 'Mojolicious'] },
                    { name: 'Lua', id: 'lua', icon: '🌙', complexity: 'Baixa', frameworks: ['OpenResty', 'LÖVE'] }
                ]
            },
            {
                category: 'Linguagens de Dados',
                items: [
                    { name: 'SQL', id: 'sql', icon: '🗄️', complexity: 'Média', frameworks: ['PostgreSQL', 'MySQL', 'SQLite'] },
                    { name: 'GraphQL', id: 'graphql', icon: '📊', complexity: 'Média', frameworks: ['Apollo', 'Relay'] },
                    { name: 'JSON', id: 'json', icon: '📋', complexity: 'Baixa', frameworks: ['JSON Schema'] },
                    { name: 'XML', id: 'xml', icon: '📄', complexity: 'Média', frameworks: ['XSLT', 'XPath'] },
                    { name: 'YAML', id: 'yaml', icon: '📝', complexity: 'Baixa', frameworks: ['Kubernetes'] }
                ]
            }
        ];
    }

    refresh() {
        this._onDidChangeTreeData.fire();
    }

    getTreeItem(element) {
        if (element.category) {
            // Categoria
            const item = new vscode.TreeItem(element.category, vscode.TreeItemCollapsibleState.Expanded);
            item.iconPath = new vscode.ThemeIcon('folder');
            item.contextValue = 'category';
            return item;
        } else {
            // Linguagem
            const item = new vscode.TreeItem(element.name, vscode.TreeItemCollapsibleState.None);
            item.description = `${element.icon} Complexidade: ${element.complexity}`;
            item.tooltip = `${element.name}\nComplexidade: ${element.complexity}\nFrameworks: ${element.frameworks.join(', ')}`;
            item.command = {
                command: 'algorithmAnalyzer.selectLanguage',
                title: 'Selecionar Linguagem',
                arguments: [element]
            };
            item.contextValue = 'language';
            item.iconPath = new vscode.ThemeIcon('code');
            return item;
        }
    }

    getChildren(element) {
        if (!element) {
            // Retorna categorias
            return this.languages.map(cat => ({ category: cat.category, items: cat.items }));
        } else if (element.category) {
            // Retorna linguagens da categoria
            return element.items;
        }
        return [];
    }

    async selectLanguage(language) {
        const action = await vscode.window.showQuickPick([
            { label: '🔄 Converter Código', value: 'convert' },
            { label: '📊 Analisar Complexidade', value: 'analyze' },
            { label: '📚 Ver Exemplos', value: 'examples' },
            { label: '🏗️ Ver Frameworks', value: 'frameworks' },
            { label: '📖 Documentação', value: 'docs' }
        ], {
            placeHolder: `O que você gostaria de fazer com ${language.name}?`
        });

        if (!action) return;

        switch (action.value) {
            case 'convert':
                await this.openConverter(language);
                break;
            case 'analyze':
                await this.analyzeWithLanguage(language);
                break;
            case 'examples':
                await this.showExamples(language);
                break;
            case 'frameworks':
                await this.showFrameworks(language);
                break;
            case 'docs':
                await this.openDocumentation(language);
                break;
        }
    }

    async openConverter(language) {
        const GeminiCodeConverter = require('../modules/GeminiCodeConverter');
        const converter = new GeminiCodeConverter();
        const panel = await converter.openCodeConverter();

        // Pre-selecionar a linguagem
        panel.webview.postMessage({
            command: 'preSelectLanguage',
            language: language.id
        });
    }

    async analyzeWithLanguage(language) {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showInformationMessage('Abra um arquivo para analisar.');
            return;
        }

        if (editor.document.languageId !== language.id) {
            const confirm = await vscode.window.showWarningMessage(
                `O arquivo atual é ${editor.document.languageId}, mas você selecionou ${language.name}. Continuar?`,
                'Sim', 'Não'
            );
            if (confirm !== 'Sim') return;
        }

        vscode.commands.executeCommand('algorithmAnalyzer.analyzeFile');
    }

    async showExamples(language) {
        const panel = vscode.window.createWebviewPanel(
            'languageExamples',
            `📚 Exemplos - ${language.name}`,
            vscode.ViewColumn.One,
            { enableScripts: true }
        );

        panel.webview.html = this.getExamplesHTML(language);
    }

    async showFrameworks(language) {
        if (language.frameworks.length === 0) {
            vscode.window.showInformationMessage(`Nenhum framework encontrado para ${language.name}.`);
            return;
        }

        const selected = await vscode.window.showQuickPick(
            language.frameworks.map(fw => ({
                label: fw,
                description: `Framework para ${language.name}`
            })),
            { placeHolder: `Selecione um framework para ${language.name}` }
        );

        if (selected) {
            vscode.window.showInformationMessage(`Framework selecionado: ${selected.label}`);
        }
    }

    async openDocumentation(language) {
        const urls = {
            'javascript': 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
            'python': 'https://docs.python.org/',
            'java': 'https://docs.oracle.com/en/java/',
            'cpp': 'https://en.cppreference.com/',
            'csharp': 'https://docs.microsoft.com/en-us/dotnet/csharp/',
            'rust': 'https://doc.rust-lang.org/',
            'go': 'https://golang.org/doc/',
            'swift': 'https://swift.org/documentation/',
            'kotlin': 'https://kotlinlang.org/docs/'
        };

        const url = urls[language.id];
        if (url) {
            vscode.env.openExternal(vscode.Uri.parse(url));
        } else {
            vscode.window.showInformationMessage(`Documentação para ${language.name} não disponível.`);
        }
    }

    getExamplesHTML(language) {
        const examples = this.getLanguageExamples(language);

        return `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Exemplos - ${language.name}</title>
            <style>
                body {
                    font-family: 'Segoe UI', sans-serif;
                    margin: 20px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: #333;
                }
                .container {
                    background: white;
                    border-radius: 15px;
                    padding: 30px;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.1);
                }
                .header {
                    text-align: center;
                    margin-bottom: 30px;
                }
                .example {
                    background: #f8f9fa;
                    border-left: 4px solid #007acc;
                    padding: 20px;
                    margin: 20px 0;
                    border-radius: 5px;
                }
                .example h3 {
                    margin-top: 0;
                    color: #007acc;
                }
                .code {
                    background: #282c34;
                    color: #abb2bf;
                    padding: 15px;
                    border-radius: 5px;
                    font-family: 'Courier New', monospace;
                    overflow-x: auto;
                    margin: 10px 0;
                }
                .complexity {
                    display: inline-block;
                    padding: 5px 10px;
                    border-radius: 15px;
                    font-size: 12px;
                    font-weight: bold;
                    margin: 5px;
                }
                .complexity-o1 { background: #d4edda; color: #155724; }
                .complexity-ologn { background: #d1ecf1; color: #0c5460; }
                .complexity-on { background: #fff3cd; color: #856404; }
                .complexity-on2 { background: #f8d7da; color: #721c24; }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>${language.icon} Exemplos de ${language.name}</h1>
                    <p>Complexidade de Aprendizado: <strong>${language.complexity}</strong></p>
                </div>

                ${examples.map(example => `
                    <div class="example">
                        <h3>${example.title}</h3>
                        <p>${example.description}</p>
                        <div class="code">${example.code}</div>
                        <div>
                            <span class="complexity complexity-${example.complexity.toLowerCase().replace(/[^a-z0-9]/g, '')}">${example.complexity}</span>
                            <span style="margin-left: 10px;">⏱️ ${example.explanation}</span>
                        </div>
                    </div>
                `).join('')}

                <div style="text-align: center; margin-top: 30px;">
                    <button onclick="window.open('vscode://command/algorithmAnalyzer.geminiCodeConverter')"
                            style="background: #007acc; color: white; border: none; padding: 12px 24px; border-radius: 25px; cursor: pointer;">
                        🌐 Converter para outra linguagem
                    </button>
                </div>
            </div>
        </body>
        </html>
        `;
    }

    getLanguageExamples(language) {
        const examples = {
            'javascript': [
                {
                    title: 'Busca Linear',
                    description: 'Busca um elemento em um array',
                    code: `function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }
    return -1;
}`,
                    complexity: 'O(n)',
                    explanation: 'Percorre todo o array no pior caso'
                },
                {
                    title: 'Busca Binária',
                    description: 'Busca eficiente em array ordenado',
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
                    complexity: 'O(log n)',
                    explanation: 'Divide o espaço de busca pela metade a cada iteração'
                }
            ],
            'python': [
                {
                    title: 'Lista Comprehension',
                    description: 'Criação eficiente de listas',
                    code: `# Quadrados dos números pares
squares = [x**2 for x in range(10) if x % 2 == 0]
print(squares)  # [0, 4, 16, 36, 64]`,
                    complexity: 'O(n)',
                    explanation: 'Itera uma vez sobre o range'
                },
                {
                    title: 'Algoritmo de Fibonacci com Memoização',
                    description: 'Fibonacci otimizado',
                    code: `def fibonacci(n, memo={}):
    if n in memo:
        return memo[n]
    if n <= 2:
        return 1
    memo[n] = fibonacci(n-1, memo) + fibonacci(n-2, memo)
    return memo[n]`,
                    complexity: 'O(n)',
                    explanation: 'Memoização evita recálculos'
                }
            ],
            'java': [
                {
                    title: 'Merge Sort',
                    description: 'Algoritmo de ordenação eficiente',
                    code: `public static void mergeSort(int[] arr, int left, int right) {
    if (left < right) {
        int mid = left + (right - left) / 2;
        mergeSort(arr, left, mid);
        mergeSort(arr, mid + 1, right);
        merge(arr, left, mid, right);
    }
}`,
                    complexity: 'O(n log n)',
                    explanation: 'Divide e conquista com merge eficiente'
                }
            ]
        };

        return examples[language.id] || [
            {
                title: 'Exemplo Básico',
                description: `Exemplo simples em ${language.name}`,
                code: `// Exemplo de código em ${language.name}
// Implement your algorithm here`,
                complexity: 'O(1)',
                explanation: 'Exemplo placeholder'
            }
        ];
    }
}

module.exports = LanguageSelectorProvider;