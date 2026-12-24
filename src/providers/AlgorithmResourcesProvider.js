const vscode = require('vscode');
const path = require('path');
const fs = require('fs');

class AlgorithmResourcesProvider {
    constructor() {
        this._onDidChangeTreeData = new vscode.EventEmitter();
        this.onDidChangeTreeData = this._onDidChangeTreeData.event;
        this.extensionPath = '';
    }

    setExtensionPath(extensionPath) {
        this.extensionPath = extensionPath;
    }

    refresh() {
        this._onDidChangeTreeData.fire();
    }

    getTreeItem(element) {
        return element;
    }

    getChildren(element) {
        if (!element) {
            return this.getResourceCategories();
        }

        switch (element.contextValue) {
            case 'learning':
                return this.getLearningResources();
            case 'algorithms':
                return this.getAlgorithmLibrary();
            case 'books':
                return this.getBooks();
            case 'websites':
                return this.getWebsites();
            case 'tools':
                return this.getTools();
            default:
                return [];
        }
    }

    getResourceCategories() {
        return [
            new ResourceItem(
                '🎓 Aprendizado',
                'Conceitos básicos e materiais de estudo',
                vscode.TreeItemCollapsibleState.Collapsed,
                'learning'
            ),
            new ResourceItem(
                '📚 Biblioteca de Algoritmos',
                'Exemplos e implementações de algoritmos',
                vscode.TreeItemCollapsibleState.Collapsed,
                'algorithms'
            ),
            new ResourceItem(
                '📖 Livros',
                'Livros e materiais de estudo sobre algoritmos',
                vscode.TreeItemCollapsibleState.Collapsed,
                'books'
            ),
            new ResourceItem(
                '🌐 Sites Úteis',
                'Sites e plataformas online para estudo',
                vscode.TreeItemCollapsibleState.Collapsed,
                'websites'
            ),
            new ResourceItem(
                '🛠️ Ferramentas',
                'Ferramentas auxiliares para análise',
                vscode.TreeItemCollapsibleState.Collapsed,
                'tools'
            )
        ];
    }

    getLearningResources() {
        const learningTopics = [
            {
                title: '📖 What is Big O?',
                description: 'Introduction to algorithm complexity analysis',
                command: 'algorithmAnalyzer.learningLesson',
                args: ['what-is-big-o']
            },
            {
                title: '⏱️ Time vs Space Complexity',
                description: 'Understanding different types of complexity',
                command: 'algorithmAnalyzer.learningLesson',
                args: ['time-vs-space']
            },
            {
                title: '📊 Best, Average, Worst Case',
                description: 'Different scenarios in algorithm analysis',
                command: 'algorithmAnalyzer.learningLesson',
                args: ['best-worst-case']
            },
            {
                title: '🔢 Common Complexity Classes',
                description: 'O(1), O(log n), O(n), O(n²), etc.',
                command: 'algorithmAnalyzer.learningLesson',
                args: ['complexity-classes']
            },
            {
                title: '🎯 Interactive Lessons',
                description: 'Step-by-step learning with examples',
                command: 'algorithmAnalyzer.startLesson',
                args: ['interactive']
            },
            {
                title: '🧩 Practice Exercises',
                description: 'Test your knowledge with code examples',
                command: 'algorithmAnalyzer.startQuiz',
                args: ['practice']
            },
            {
                title: '📚 Big O Guide',
                description: 'Complete guide to Big O notation',
                command: 'algorithmAnalyzer.showBigOGuide',
                args: []
            }
        ];

        return learningTopics.map(topic => {
            const item = new ResourceItem(
                topic.title,
                topic.description,
                vscode.TreeItemCollapsibleState.None,
                'learning-topic'
            );

            item.command = {
                command: topic.command,
                title: topic.title,
                arguments: topic.args
            };

            return item;
        });
    }

    getAlgorithmLibrary() {
        const algorithms = [
            {
                title: '🔄 Sorting Algorithms',
                description: 'Bubble Sort, Quick Sort, Merge Sort, etc.',
                command: 'algorithmAnalyzer.showAlgorithm',
                args: ['sorting']
            },
            {
                title: '🔍 Search Algorithms',
                description: 'Binary Search, Linear Search, etc.',
                command: 'algorithmAnalyzer.showAlgorithm',
                args: ['search']
            },
            {
                title: '🌲 Tree Algorithms',
                description: 'Tree traversal, BST operations, etc.',
                command: 'algorithmAnalyzer.showAlgorithm',
                args: ['tree']
            },
            {
                title: '📈 Graph Algorithms',
                description: 'DFS, BFS, Dijkstra, etc.',
                command: 'algorithmAnalyzer.showAlgorithm',
                args: ['graph']
            },
            {
                title: '🧮 Dynamic Programming',
                description: 'Fibonacci, LCS, Knapsack, etc.',
                command: 'algorithmAnalyzer.showAlgorithm',
                args: ['dp']
            },
            {
                title: '🔁 Recursion Examples',
                description: 'Classic recursive algorithms',
                command: 'algorithmAnalyzer.showAlgorithm',
                args: ['recursion']
            }
        ];

        return algorithms.map(algo => {
            const item = new ResourceItem(
                algo.title,
                algo.description,
                vscode.TreeItemCollapsibleState.None,
                'algorithm-category'
            );

            item.command = {
                command: algo.command,
                title: algo.title,
                arguments: algo.args
            };

            return item;
        });
    }

    getBooks() {
        const books = [
            {
                title: '📖 Entendendo Algoritmos',
                description: 'Um guia ilustrado para programadores e outros curiosos',
                author: 'Aditya Bhargava',
                file: 'doc/livro/EntendendoAlgoritmos.pdf',
                available: true
            },
            {
                title: '📘 Introduction to Algorithms (CLRS)',
                description: 'O livro clássico de algoritmos e estruturas de dados',
                author: 'Cormen, Leiserson, Rivest, Stein',
                file: null,
                available: false,
                url: 'https://mitpress.mit.edu/books/introduction-algorithms-third-edition'
            },
            {
                title: '📗 Algorithms (Sedgewick)',
                description: 'Algoritmos em Java com foco em implementação',
                author: 'Robert Sedgewick',
                file: null,
                available: false,
                url: 'https://algs4.cs.princeton.edu/home/'
            }
        ];

        return books.map(book => {
            const item = new ResourceItem(
                book.title,
                `${book.description}\nAutor: ${book.author}`,
                vscode.TreeItemCollapsibleState.None,
                book.available ? 'book-available' : 'book-unavailable'
            );

            if (book.available && book.file) {
                item.command = {
                    command: 'algorithmResources.openBook',
                    title: 'Abrir Livro',
                    arguments: [book.file]
                };
                item.tooltip = `Clique para abrir: ${book.title}`;
            } else if (book.url) {
                item.command = {
                    command: 'algorithmResources.openWebsite',
                    title: 'Abrir Site',
                    arguments: [book.url]
                };
                item.tooltip = `Clique para visitar: ${book.title}`;
            }

            return item;
        });
    }

    getWebsites() {
        const websites = [
            {
                title: '🚀 Algoritmos e Complexidade',
                description: 'Site completo sobre algoritmos e análise de complexidade',
                url: 'https://algoritimos-e-complexidade.vercel.app/'
            },
            {
                title: '🎯 LeetCode',
                description: 'Plataforma para prática de algoritmos',
                url: 'https://leetcode.com'
            },
            {
                title: '🏆 HackerRank',
                description: 'Desafios de programação e algoritmos',
                url: 'https://www.hackerrank.com'
            },
            {
                title: '📊 Big-O Cheat Sheet',
                description: 'Referência rápida de complexidades',
                url: 'https://www.bigocheatsheet.com'
            },
            {
                title: '🎓 GeeksforGeeks',
                description: 'Tutoriais e explicações detalhadas',
                url: 'https://www.geeksforgeeks.org'
            },
            {
                title: '🔍 VisuAlgo',
                description: 'Visualização de algoritmos e estruturas de dados',
                url: 'https://visualgo.net'
            },
            {
                title: '📝 Algorithm Visualizer',
                description: 'Visualizador interativo de algoritmos',
                url: 'https://algorithm-visualizer.org'
            }
        ];

        return websites.map(site => {
            const item = new ResourceItem(
                site.title,
                site.description,
                vscode.TreeItemCollapsibleState.None,
                'website'
            );

            item.command = {
                command: 'algorithmResources.openWebsite',
                title: 'Abrir Site',
                arguments: [site.url]
            };

            console.log(`🔗 Site configurado: ${site.title} -> ${site.url}`);
            item.tooltip = `Clique para visitar: ${site.title}`;

            return item;
        });
    }

    getTools() {
        const tools = [
            {
                title: '⏱️ Time Complexity Calculator',
                description: 'Calculadora de complexidade temporal',
                action: 'timeComplexity'
            },
            {
                title: '💾 Space Complexity Analyzer',
                description: 'Analisador de complexidade espacial',
                action: 'spaceComplexity'
            },
            {
                title: '📈 Performance Benchmarks',
                description: 'Benchmarks de performance comparativos',
                action: 'benchmarks'
            }
        ];

        return tools.map(tool => {
            const item = new ResourceItem(
                tool.title,
                tool.description,
                vscode.TreeItemCollapsibleState.None,
                'tool'
            );

            item.command = {
                command: 'algorithmAnalyzer.runPerformanceTest',
                title: 'Executar Ferramenta',
                arguments: [tool.action]
            };
            item.tooltip = `Clique para usar: ${tool.title}`;

            return item;
        });
    }
}

class ResourceItem extends vscode.TreeItem {
    constructor(label, tooltip, collapsibleState, contextValue) {
        super(label, collapsibleState);
        this.tooltip = tooltip;
        this.contextValue = contextValue;

        // Ícones específicos para cada tipo
        switch (contextValue) {
            case 'learning':
                this.iconPath = new vscode.ThemeIcon('mortar-board');
                break;
            case 'algorithms':
                this.iconPath = new vscode.ThemeIcon('symbol-class');
                break;
            case 'books':
                this.iconPath = new vscode.ThemeIcon('book');
                break;
            case 'websites':
                this.iconPath = new vscode.ThemeIcon('globe');
                break;
            case 'tools':
                this.iconPath = new vscode.ThemeIcon('tools');
                break;
            case 'learning-topic':
                this.iconPath = new vscode.ThemeIcon('question');
                break;
            case 'algorithm-category':
                this.iconPath = new vscode.ThemeIcon('symbol-method');
                break;
            case 'book-available':
                this.iconPath = new vscode.ThemeIcon('file-pdf');
                break;
            case 'book-unavailable':
                this.iconPath = new vscode.ThemeIcon('link-external');
                break;
            case 'website':
                this.iconPath = new vscode.ThemeIcon('link');
                break;
            case 'tool':
                this.iconPath = new vscode.ThemeIcon('gear');
                break;
        }
    }
}

module.exports = AlgorithmResourcesProvider;