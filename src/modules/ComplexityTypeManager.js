const vscode = require('vscode');
const SupabaseConnection = require('../database/SupabaseConnection');

class ComplexityTypeManager {
    constructor() {
        this.db = new SupabaseConnection();
        this.defaultComplexityTypes = this.initializeDefaultComplexityTypes();
        this.defaultAlgorithmCategories = this.initializeDefaultAlgorithmCategories();
    }

    initializeDefaultComplexityTypes() {
        return [
            {
                name: 'O(1)',
                display_name: 'Constante',
                description: 'Tempo de execução constante - não depende do tamanho da entrada',
                color: '#28a745',
                order_index: 1,
                examples: [
                    'Acesso a array por índice: arr[0]',
                    'Operações aritméticas: a + b',
                    'Inserção/remoção no início de lista ligada',
                    'Operações em hash table (caso médio)',
                    'Acesso a propriedades de objetos'
                ],
                use_cases: [
                    'Cache e memoização',
                    'Estruturas de dados com acesso direto',
                    'Operações matemáticas simples',
                    'Verificações booleanas',
                    'Configurações e constantes'
                ],
                best_practices: [
                    'Use hash tables para buscas rápidas',
                    'Pre-compute valores quando possível',
                    'Evite loops desnecessários',
                    'Utilize indexação direta',
                    'Mantenha estruturas simples'
                ]
            },
            {
                name: 'O(log n)',
                display_name: 'Logarítmica',
                description: 'Tempo cresce logaritmicamente - divide o problema pela metade a cada passo',
                color: '#17a2b8',
                order_index: 2,
                examples: [
                    'Busca binária em array ordenado',
                    'Inserção/busca em árvore binária balanceada',
                    'Operações em heap (inserir, remover)',
                    'Algoritmos divide-and-conquer',
                    'Busca em estruturas hierárquicas'
                ],
                use_cases: [
                    'Busca em grandes datasets ordenados',
                    'Estruturas de dados hierárquicas',
                    'Algoritmos de divisão e conquista',
                    'Indexação de bancos de dados',
                    'Sistemas de navegação e árvores'
                ],
                best_practices: [
                    'Mantenha dados ordenados quando possível',
                    'Use árvores balanceadas (AVL, Red-Black)',
                    'Implemente busca binária corretamente',
                    'Divida problemas recursivamente',
                    'Evite busca linear em dados ordenados'
                ]
            },
            {
                name: 'O(n)',
                display_name: 'Linear',
                description: 'Tempo cresce proporcionalmente ao tamanho da entrada',
                color: '#ffc107',
                order_index: 3,
                examples: [
                    'Busca linear em array',
                    'Percorrer todos elementos de uma lista',
                    'Soma de elementos de array',
                    'Encontrar máximo/mínimo',
                    'Algoritmos de parsing simples'
                ],
                use_cases: [
                    'Processamento de listas/arrays',
                    'Algoritmos de busca em dados não ordenados',
                    'Operações que requerem visitar todos elementos',
                    'Validação de entrada',
                    'Transformações simples de dados'
                ],
                best_practices: [
                    'Faça apenas uma passada quando possível',
                    'Evite loops aninhados desnecessários',
                    'Use algoritmos de streaming para grandes datasets',
                    'Combine operações em uma única iteração',
                    'Considere paralelização para grandes volumes'
                ]
            },
            {
                name: 'O(n log n)',
                display_name: 'Linearítmica',
                description: 'Combinação de operações lineares e logarítmicas - algoritmos eficientes',
                color: '#fd7e14',
                order_index: 4,
                examples: [
                    'Merge Sort',
                    'Quick Sort (caso médio)',
                    'Heap Sort',
                    'Algoritmos de divisão e conquista',
                    'FFT (Fast Fourier Transform)'
                ],
                use_cases: [
                    'Algoritmos de ordenação eficientes',
                    'Processamento de sinais',
                    'Algoritmos geométricos',
                    'Operações em estruturas de dados complexas',
                    'Algorithms de multiplicação eficiente'
                ],
                best_practices: [
                    'Use para ordenação de grandes datasets',
                    'Implemente divide-and-conquer corretamente',
                    'Considere estabilidade na ordenação',
                    'Otimize caso base da recursão',
                    'Balance divisão do problema'
                ]
            },
            {
                name: 'O(n²)',
                display_name: 'Quadrática',
                description: 'Tempo cresce quadraticamente - adequado apenas para pequenos datasets',
                color: '#dc3545',
                order_index: 5,
                examples: [
                    'Bubble Sort',
                    'Selection Sort',
                    'Insertion Sort',
                    'Algoritmos de força bruta',
                    'Comparação de todos pares'
                ],
                use_cases: [
                    'Pequenos datasets (n < 100)',
                    'Algoritmos simples de implementar',
                    'Casos onde simplicidade é mais importante que eficiência',
                    'Problemas com restrições específicas',
                    'Protótipos e validação de conceitos'
                ],
                best_practices: [
                    'Use apenas para datasets pequenos',
                    'Considere otimizações para casos médios',
                    'Adicione early termination quando possível',
                    'Profile performance regularmente',
                    'Tenha plano de migração para algoritmos melhores'
                ]
            },
            {
                name: 'O(n³)',
                display_name: 'Cúbica',
                description: 'Tempo cresce cubicamente - evitar para todos exceto datasets muito pequenos',
                color: '#6f42c1',
                order_index: 6,
                examples: [
                    'Multiplicação ingênua de matrizes',
                    'Floyd-Warshall (shortest paths)',
                    'Alguns algoritmos de programação dinâmica',
                    'Algoritmos de três loops aninhados',
                    'Certas operações em grafos'
                ],
                use_cases: [
                    'Datasets extremamente pequenos (n < 50)',
                    'Algoritmos matemáticos específicos',
                    'Casos onde não há alternativa conhecida',
                    'Protótipos para validação teórica',
                    'Problemas com restrições muito específicas'
                ],
                best_practices: [
                    'Evitar sempre que possível',
                    'Use técnicas de programação dinâmica',
                    'Considere aproximações',
                    'Limite o tamanho de entrada',
                    'Documente limitações claramente'
                ]
            },
            {
                name: 'O(2^n)',
                display_name: 'Exponencial',
                description: 'Tempo cresce exponencialmente - apenas para problemas muito específicos',
                color: '#495057',
                order_index: 7,
                examples: [
                    'Problema da mochila (força bruta)',
                    'Torres de Hanói',
                    'Enumerar todos subconjuntos',
                    'Algoritmos de backtracking ingênuos',
                    'Alguns problemas NP-completos'
                ],
                use_cases: [
                    'Problemas muito pequenos (n < 20)',
                    'Casos onde solução exata é crítica',
                    'Algoritmos de backtracking para validação',
                    'Problemas teóricos',
                    'Benchmarking de heurísticas'
                ],
                best_practices: [
                    'Use apenas para entradas muito pequenas',
                    'Implemente memoização quando possível',
                    'Considere heurísticas e aproximações',
                    'Use poda (pruning) extensivamente',
                    'Documente limitações de escala'
                ]
            }
        ];
    }

    initializeDefaultAlgorithmCategories() {
        return [
            // Lógica de algoritmos
            {
                name: 'basic_operations',
                display_name: 'Operações Básicas',
                description: 'Operações fundamentais e sintaxe básica',
                icon: '⚡',
                color: '#28a745',
                course: 'Logica de algoritmos'
            },
            {
                name: 'conditionals',
                display_name: 'Estruturas Condicionais',
                description: 'If/else, switch case, operadores lógicos',
                icon: '🔀',
                color: '#17a2b8',
                course: 'Logica de algoritmos'
            },
            {
                name: 'loops',
                display_name: 'Estruturas de Repetição',
                description: 'For, while, do-while, loops aninhados',
                icon: '🔄',
                color: '#ffc107',
                course: 'Logica de algoritmos'
            },
            {
                name: 'functions',
                display_name: 'Funções e Procedimentos',
                description: 'Definição, chamada, parâmetros, retorno',
                icon: '📦',
                color: '#fd7e14',
                course: 'Logica de algoritmos'
            },

            // Estruturas de dados 1
            {
                name: 'arrays',
                display_name: 'Arrays e Listas',
                description: 'Estruturas lineares básicas',
                icon: '📋',
                color: '#dc3545',
                course: 'Estruturas de dados 1'
            },
            {
                name: 'stacks',
                display_name: 'Pilhas (Stacks)',
                description: 'Estrutura LIFO - Last In, First Out',
                icon: '📚',
                color: '#6f42c1',
                course: 'Estruturas de dados 1'
            },
            {
                name: 'queues',
                display_name: 'Filas (Queues)',
                description: 'Estrutura FIFO - First In, First Out',
                icon: '🚶‍♂️',
                color: '#e83e8c',
                course: 'Estruturas de dados 1'
            },
            {
                name: 'linked_lists',
                display_name: 'Listas Ligadas',
                description: 'Estruturas dinâmicas com ponteiros',
                icon: '🔗',
                color: '#20c997',
                course: 'Estruturas de dados 1'
            },

            // Estruturas de dados 2
            {
                name: 'trees',
                display_name: 'Árvores',
                description: 'Estruturas hierárquicas',
                icon: '🌳',
                color: '#28a745',
                course: 'Estruturas de dados 2'
            },
            {
                name: 'binary_trees',
                display_name: 'Árvores Binárias',
                description: 'Árvores com no máximo 2 filhos',
                icon: '🌲',
                color: '#17a2b8',
                course: 'Estruturas de dados 2'
            },
            {
                name: 'heaps',
                display_name: 'Heaps',
                description: 'Árvores com propriedade de heap',
                icon: '⛰️',
                color: '#ffc107',
                course: 'Estruturas de dados 2'
            },
            {
                name: 'hash_tables',
                display_name: 'Tabelas Hash',
                description: 'Estruturas de acesso rápido',
                icon: '#️⃣',
                color: '#fd7e14',
                course: 'Estruturas de dados 2'
            },

            // Algoritmos e complexidade 1
            {
                name: 'searching',
                display_name: 'Algoritmos de Busca',
                description: 'Busca linear, binária e variações',
                icon: '🔍',
                color: '#dc3545',
                course: 'Algoritmos e complexidade 1'
            },
            {
                name: 'sorting',
                display_name: 'Algoritmos de Ordenação',
                description: 'Bubble, selection, insertion, quick, merge sort',
                icon: '📊',
                color: '#6f42c1',
                course: 'Algoritmos e complexidade 1'
            },
            {
                name: 'recursion',
                display_name: 'Recursão',
                description: 'Algoritmos recursivos e análise',
                icon: '🌀',
                color: '#e83e8c',
                course: 'Algoritmos e complexidade 1'
            },
            {
                name: 'divide_conquer',
                display_name: 'Divisão e Conquista',
                description: 'Estratégia de dividir para conquistar',
                icon: '⚔️',
                color: '#20c997',
                course: 'Algoritmos e complexidade 1'
            },

            // Algoritmos e complexidade 2
            {
                name: 'dynamic_programming',
                display_name: 'Programação Dinâmica',
                description: 'Otimização com memoização',
                icon: '🧠',
                color: '#28a745',
                course: 'Algoritmos e complexidade 2'
            },
            {
                name: 'greedy',
                display_name: 'Algoritmos Gulosos',
                description: 'Estratégia de escolha local ótima',
                icon: '🎯',
                color: '#17a2b8',
                course: 'Algoritmos e complexidade 2'
            },
            {
                name: 'graph_algorithms',
                display_name: 'Algoritmos em Grafos',
                description: 'BFS, DFS, Dijkstra, Floyd-Warshall',
                icon: '🕸️',
                color: '#ffc107',
                course: 'Algoritmos e complexidade 2'
            },
            {
                name: 'string_algorithms',
                display_name: 'Algoritmos em Strings',
                description: 'Pattern matching, suffix arrays',
                icon: '📝',
                color: '#fd7e14',
                course: 'Algoritmos e complexidade 2'
            },
            {
                name: 'optimization',
                display_name: 'Otimização Avançada',
                description: 'Técnicas de otimização e heurísticas',
                icon: '🚀',
                color: '#dc3545',
                course: 'Algoritmos e complexidade 2'
            }
        ];
    }

    async initializeComplexityTypesInDatabase() {
        try {
            let createdCount = 0;

            for (const complexityType of this.defaultComplexityTypes) {
                const existing = await this.db.getComplexityTypeByName(complexityType.name);

                if (!existing) {
                    await this.db.createComplexityType({
                        ...complexityType,
                        created_at: new Date().toISOString()
                    });
                    createdCount++;
                    console.log(`Complexity type created: ${complexityType.name}`);
                } else {
                    console.log(`Complexity type already exists: ${complexityType.name}`);
                }
            }

            return createdCount;
        } catch (error) {
            console.error('Failed to initialize complexity types:', error);
            throw error;
        }
    }

    async initializeAlgorithmCategoriesInDatabase() {
        try {
            let createdCount = 0;

            for (const category of this.defaultAlgorithmCategories) {
                const existing = await this.db.request(`algorithm_categories?name=eq.${category.name}&course=eq.${encodeURIComponent(category.course)}`);

                if (existing.length === 0) {
                    await this.db.createAlgorithmCategory({
                        ...category,
                        created_at: new Date().toISOString()
                    });
                    createdCount++;
                    console.log(`Algorithm category created: ${category.name} - ${category.course}`);
                } else {
                    console.log(`Algorithm category already exists: ${category.name} - ${category.course}`);
                }
            }

            return createdCount;
        } catch (error) {
            console.error('Failed to initialize algorithm categories:', error);
            throw error;
        }
    }

    async getComplexityTypeForNotation(notation) {
        try {
            return await this.db.getComplexityTypeByName(notation);
        } catch (error) {
            console.error('Failed to get complexity type for notation:', error);
            return null;
        }
    }

    async getCategoriesForCourse(course) {
        try {
            return await this.db.getAlgorithmCategoriesByCourse(course);
        } catch (error) {
            console.error('Failed to get categories for course:', error);
            return [];
        }
    }

    async analyzeCodeComplexity(code, language) {
        try {
            // Integrar com o analisador existente
            const AdvancedComplexityAnalyzer = require('../analyzers/AdvancedComplexityAnalyzer');
            const analyzer = new AdvancedComplexityAnalyzer();

            const analysis = analyzer.analyze(code, language);

            // Determinar categoria baseada no código
            const category = this.detectAlgorithmCategory(code, analysis);

            // Encontrar tipo de complexidade correspondente
            const complexityType = await this.getComplexityTypeForNotation(analysis.overallComplexity || 'O(n)');

            return {
                analysis,
                category,
                complexityType,
                metadata: {
                    lines_of_code: code.split('\n').length,
                    has_loops: /for\s*\(|while\s*\(|do\s*{/.test(code),
                    has_recursion: /function\s+\w+.*{\s*.*\1\s*\(/.test(code),
                    has_conditionals: /if\s*\(|switch\s*\(/.test(code)
                }
            };
        } catch (error) {
            console.error('Failed to analyze code complexity:', error);
            return null;
        }
    }

    detectAlgorithmCategory(code, analysis) {
        // Detecção básica de categoria baseada em padrões no código
        const codeText = code.toLowerCase();

        // Busca
        if (codeText.includes('binary') && codeText.includes('search')) {
            return 'searching';
        }
        if (codeText.includes('linear') && codeText.includes('search')) {
            return 'searching';
        }

        // Ordenação
        if (codeText.includes('sort') || codeText.includes('ordenar')) {
            if (codeText.includes('bubble')) return 'sorting';
            if (codeText.includes('quick')) return 'sorting';
            if (codeText.includes('merge')) return 'sorting';
            return 'sorting';
        }

        // Estruturas de dados
        if (codeText.includes('stack') || codeText.includes('pilha')) {
            return 'stacks';
        }
        if (codeText.includes('queue') || codeText.includes('fila')) {
            return 'queues';
        }
        if (codeText.includes('tree') || codeText.includes('arvore')) {
            return 'trees';
        }
        if (codeText.includes('heap')) {
            return 'heaps';
        }
        if (codeText.includes('hash') || codeText.includes('map')) {
            return 'hash_tables';
        }

        // Padrões algorítmicos
        if (codeText.includes('recursive') || analysis.hasRecursion) {
            return 'recursion';
        }
        if (codeText.includes('dynamic') && codeText.includes('programming')) {
            return 'dynamic_programming';
        }
        if (codeText.includes('greedy') || codeText.includes('guloso')) {
            return 'greedy';
        }
        if (codeText.includes('graph') || codeText.includes('grafo')) {
            return 'graph_algorithms';
        }

        // Estruturas básicas
        if (codeText.includes('if') || codeText.includes('else')) {
            return 'conditionals';
        }
        if (codeText.includes('for') || codeText.includes('while')) {
            return 'loops';
        }
        if (codeText.includes('function') || codeText.includes('def')) {
            return 'functions';
        }

        // Default
        return 'basic_operations';
    }

    getComplexityColorByNotation(notation) {
        const complexityType = this.defaultComplexityTypes.find(ct => ct.name === notation);
        return complexityType ? complexityType.color : '#6c757d';
    }

    getComplexityDisplayName(notation) {
        const complexityType = this.defaultComplexityTypes.find(ct => ct.name === notation);
        return complexityType ? complexityType.display_name : notation;
    }

    getAllComplexityNotations() {
        return this.defaultComplexityTypes.map(ct => ct.name);
    }

    getComplexityRecommendations(notation) {
        const complexityType = this.defaultComplexityTypes.find(ct => ct.name === notation);
        return complexityType ? {
            bestPractices: complexityType.best_practices,
            useCases: complexityType.use_cases,
            examples: complexityType.examples
        } : null;
    }

    getCategoryIcon(categoryName) {
        const category = this.defaultAlgorithmCategories.find(cat => cat.name === categoryName);
        return category ? category.icon : '📝';
    }

    getCategoryDisplayName(categoryName) {
        const category = this.defaultAlgorithmCategories.find(cat => cat.name === categoryName);
        return category ? category.display_name : categoryName;
    }

    async generateComplexityReport() {
        try {
            const complexityTypes = await this.db.getAllComplexityTypes();
            const report = {
                totalTypes: complexityTypes.length,
                types: complexityTypes.map(ct => ({
                    name: ct.name,
                    displayName: ct.display_name,
                    description: ct.description,
                    color: ct.color,
                    exampleCount: ct.examples?.length || 0,
                    useCaseCount: ct.use_cases?.length || 0
                })),
                recommendations: this.generateComplexityRecommendations()
            };

            return report;
        } catch (error) {
            console.error('Failed to generate complexity report:', error);
            return null;
        }
    }

    generateComplexityRecommendations() {
        return {
            beginners: [
                'Comece com algoritmos O(1) e O(n)',
                'Pratique busca linear antes de busca binária',
                'Entenda loops simples antes de loops aninhados'
            ],
            intermediate: [
                'Domine busca binária (O(log n))',
                'Aprenda algoritmos de ordenação O(n log n)',
                'Pratique recursão com análise de complexidade'
            ],
            advanced: [
                'Implemente programação dinâmica',
                'Otimize algoritmos quadráticos',
                'Estude complexidade de espaço além de tempo'
            ]
        };
    }
}

module.exports = ComplexityTypeManager;