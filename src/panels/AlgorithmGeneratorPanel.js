const { chaveGemini } = require('../config/chave');
const vscode = require('vscode');

class AlgorithmGeneratorPanel {
    static currentPanel = undefined;

    static createOrShow(extensionUri) {
        if (AlgorithmGeneratorPanel.currentPanel) {
            AlgorithmGeneratorPanel.currentPanel.reveal();
        } else {
            const panel = vscode.window.createWebviewPanel(
                'algorithmGenerator',
                '🎲 Algorithm Generator',
                vscode.ViewColumn.One,
                {
                    enableScripts: true,
                    retainContextWhenHidden: true
                }
            );

            AlgorithmGeneratorPanel.currentPanel = panel;
            panel.webview.html = AlgorithmGeneratorPanel.getWebviewContent();

            panel.onDidDispose(() => {
                AlgorithmGeneratorPanel.currentPanel = undefined;
            });

            panel.webview.onDidReceiveMessage(async message => {
                switch (message.command) {
                    case 'generateAlgorithm':
                        await AlgorithmGeneratorPanel.generateAlgorithm(message.data || { problemType: 'sorting', language: 'javascript', requirements: message.requirements });
                        break;
                    case 'generateFromTemplate':
                        await AlgorithmGeneratorPanel.generateFromTemplate(message.template, message.customizations);
                        break;
                    case 'optimizeAlgorithm':
                        await AlgorithmGeneratorPanel.optimizeAlgorithm(message.code, message.language);
                        break;
                }
            });
        }
        return AlgorithmGeneratorPanel.currentPanel;
    }

    static async generateAlgorithm(data) {
        try {
            const { problemType, language, constraints, requirements } = data;

            // Enviar notificação de progresso
            if (AlgorithmGeneratorPanel.currentPanel) {
                AlgorithmGeneratorPanel.currentPanel.webview.postMessage({
                    command: 'showProgress',
                    message: '🎲 Gerando algoritmo personalizado...'
                });
            }

            const generatedAlgorithm = await this.generateSmartAlgorithm(problemType, language, constraints, requirements);

            if (AlgorithmGeneratorPanel.currentPanel) {
                AlgorithmGeneratorPanel.currentPanel.webview.postMessage({
                    command: 'displayGenerated',
                    algorithm: generatedAlgorithm
                });
            }
        } catch (error) {
            console.error('Error generating algorithm:', error);
            if (AlgorithmGeneratorPanel.currentPanel) {
                AlgorithmGeneratorPanel.currentPanel.webview.postMessage({
                    command: 'showError',
                    error: error.message
                });
            }
        }
    }

    static async generateSmartAlgorithm(problemType, language, constraints, requirements) {
        try {
            // Tentar usar Gemini AI para gerar algoritmo personalizado
            const aiGenerated = await this.generateWithGeminiAI(problemType, language, constraints, requirements);
            if (aiGenerated) {
                return aiGenerated;
            }
        } catch (error) {
            console.warn('Gemini AI não disponível, usando algoritmos template:', error);
        }

        // Fallback para algoritmos template se IA não disponível
        const algorithms = {
            sorting: {
                bubble_sort: {
                    complexity: 'O(n²)',
                    spaceComplexity: 'O(1)',
                    description: 'Algoritmo de ordenação simples por bolha',
                    code: this.getBubbleSortCode(language),
                    bestFor: 'Datasets pequenos, didático',
                    pros: ['Simples de entender', 'In-place', 'Estável'],
                    cons: ['Muito lento para datasets grandes', 'O(n²) sempre']
                },
                quick_sort: {
                    complexity: 'O(n log n)',
                    spaceComplexity: 'O(log n)',
                    description: 'Algoritmo de ordenação divide e conquista',
                    code: this.getQuickSortCode(language),
                    bestFor: 'Datasets grandes, uso geral',
                    pros: ['Muito rápido na média', 'In-place', 'Cache-friendly'],
                    cons: ['Pior caso O(n²)', 'Não estável']
                },
                merge_sort: {
                    complexity: 'O(n log n)',
                    spaceComplexity: 'O(n)',
                    description: 'Algoritmo de ordenação estável divide e conquista',
                    code: this.getMergeSortCode(language),
                    bestFor: 'Quando estabilidade é importante',
                    pros: ['Sempre O(n log n)', 'Estável', 'Paralelo'],
                    cons: ['Usa O(n) espaço extra']
                },
                heap_sort: {
                    complexity: 'O(n log n)',
                    spaceComplexity: 'O(1)',
                    description: 'Algoritmo usando heap',
                    code: this.getHeapSortCode(language),
                    bestFor: 'Memória limitada',
                    pros: ['Sempre O(n log n)', 'In-place'],
                    cons: ['Não estável', 'Constante alta']
                }
            },
            searching: {
                linear_search: {
                    complexity: 'O(n)',
                    spaceComplexity: 'O(1)',
                    description: 'Busca sequencial simples',
                    code: this.getLinearSearchCode(language),
                    bestFor: 'Arrays não ordenados',
                    pros: ['Simples', 'Funciona em qualquer array'],
                    cons: ['Lento para arrays grandes']
                },
                binary_search: {
                    complexity: 'O(log n)',
                    spaceComplexity: 'O(1)',
                    description: 'Busca binária em array ordenado',
                    code: this.getBinarySearchCode(language),
                    bestFor: 'Arrays ordenados',
                    pros: ['Muito rápido', 'Logarítmico'],
                    cons: ['Precisa array ordenado']
                },
                hash_search: {
                    complexity: 'O(1)',
                    spaceComplexity: 'O(n)',
                    description: 'Busca usando hash table',
                    code: this.getHashSearchCode(language),
                    bestFor: 'Múltiplas buscas',
                    pros: ['O(1) médio', 'Muito rápido'],
                    cons: ['Usa mais memória']
                }
            },
            graph: {
                dfs: {
                    complexity: 'O(V + E)',
                    spaceComplexity: 'O(V)',
                    description: 'Busca em profundidade',
                    code: this.getDFSCode(language),
                    bestFor: 'Detectar ciclos, caminhos',
                    pros: ['Memória eficiente', 'Encontra ciclos'],
                    cons: ['Pode ser lento em grafos largos']
                },
                bfs: {
                    complexity: 'O(V + E)',
                    spaceComplexity: 'O(V)',
                    description: 'Busca em largura',
                    code: this.getBFSCode(language),
                    bestFor: 'Menor caminho, nível por nível',
                    pros: ['Encontra menor caminho', 'Ótimo para árvores'],
                    cons: ['Usa mais memória']
                },
                dijkstra: {
                    complexity: 'O((V + E) log V)',
                    spaceComplexity: 'O(V)',
                    description: 'Menor caminho com pesos',
                    code: this.getDijkstraCode(language),
                    bestFor: 'Grafos com pesos positivos',
                    pros: ['Encontra menor caminho', 'Ótimo para roteamento'],
                    cons: ['Não funciona com pesos negativos']
                }
            },
            dynamic_programming: {
                fibonacci: {
                    complexity: 'O(n)',
                    spaceComplexity: 'O(n)',
                    description: 'Fibonacci com programação dinâmica',
                    code: this.getFibonacciDPCode(language),
                    bestFor: 'Problemas com sobreposição',
                    pros: ['Evita recálculos', 'Muito mais rápido'],
                    cons: ['Usa mais memória']
                },
                knapsack: {
                    complexity: 'O(nW)',
                    spaceComplexity: 'O(nW)',
                    description: 'Problema da mochila',
                    code: this.getKnapsackCode(language),
                    bestFor: 'Otimização com restrições',
                    pros: ['Solução ótima', 'Escalável'],
                    cons: ['Complexidade alta para W grande']
                }
            }
        };

        // Determinar melhor algoritmo baseado nos requisitos
        const category = algorithms[problemType];
        if (!category) {
            throw new Error(`Tipo de problema '${problemType}' não suportado`);
        }

        // Analisar constraints para escolher algoritmo
        let selectedAlgorithm;
        if (constraints.includes('memory_limited')) {
            // Priorizar algoritmos in-place
            selectedAlgorithm = Object.values(category).find(alg => alg.spaceComplexity === 'O(1)') || Object.values(category)[0];
        } else if (constraints.includes('time_critical')) {
            // Priorizar algoritmos mais rápidos
            selectedAlgorithm = Object.values(category).reduce((best, current) => {
                const bestComplexity = this.complexityToNumber(best.complexity);
                const currentComplexity = this.complexityToNumber(current.complexity);
                return currentComplexity < bestComplexity ? current : best;
            });
        } else if (constraints.includes('stable_sort')) {
            // Para ordenação estável
            selectedAlgorithm = category.merge_sort || Object.values(category)[0];
        } else {
            // Algoritmo balanceado (quick_sort para ordenação, binary_search para busca)
            selectedAlgorithm = category.quick_sort || category.binary_search || Object.values(category)[0];
        }

        // Gerar análise detalhada
        const analysis = {
            algorithmName: Object.keys(category).find(key => category[key] === selectedAlgorithm),
            ...selectedAlgorithm,
            language,
            constraints,
            requirements,
            alternatives: Object.keys(category).filter(key => category[key] !== selectedAlgorithm).map(key => ({
                name: key,
                complexity: category[key].complexity,
                spaceComplexity: category[key].spaceComplexity,
                description: category[key].description
            })),
            optimizationTips: this.getOptimizationTips(selectedAlgorithm, constraints),
            testCases: this.generateTestCases(problemType),
            benchmark: this.generateBenchmarkData(selectedAlgorithm.complexity)
        };

        return analysis;
    }

    static complexityToNumber(complexity) {
        const map = {
            'O(1)': 1,
            'O(log n)': 2,
            'O(n)': 3,
            'O(n log n)': 4,
            'O(n²)': 5,
            'O(2^n)': 6,
            'O(n!)': 7
        };
        return map[complexity] || 999;
    }

    static getBubbleSortCode(language) {
        const codes = {
            javascript: `function bubbleSort(arr) {
    const n = arr.length;
    let swapped;

    for (let i = 0; i < n - 1; i++) {
        swapped = false;
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                // Trocar elementos
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                swapped = true;
            }
        }
        // Se não houve troca, array está ordenado
        if (!swapped) break;
    }
    return arr;
}`,
            python: `def bubble_sort(arr):
    n = len(arr)

    for i in range(n - 1):
        swapped = False
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                # Trocar elementos
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True

        # Se não houve troca, array está ordenado
        if not swapped:
            break

    return arr`,
            java: `public static void bubbleSort(int[] arr) {
    int n = arr.length;
    boolean swapped;

    for (int i = 0; i < n - 1; i++) {
        swapped = false;
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                // Trocar elementos
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = true;
            }
        }
        // Se não houve troca, array está ordenado
        if (!swapped) break;
    }
}`
        };
        return codes[language] || codes.javascript;
    }

    static getQuickSortCode(language) {
        const codes = {
            javascript: `function quickSort(arr, low = 0, high = arr.length - 1) {
    if (low < high) {
        // Particionar o array
        const pivotIndex = partition(arr, low, high);

        // Recursivamente ordenar elementos antes e depois da partição
        quickSort(arr, low, pivotIndex - 1);
        quickSort(arr, pivotIndex + 1, high);
    }
    return arr;
}

function partition(arr, low, high) {
    // Escolher o último elemento como pivot
    const pivot = arr[high];
    let i = low - 1; // Índice do menor elemento

    for (let j = low; j < high; j++) {
        // Se elemento atual é menor ou igual ao pivot
        if (arr[j] <= pivot) {
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
    }

    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    return i + 1;
}`,
            python: `def quick_sort(arr, low=0, high=None):
    if high is None:
        high = len(arr) - 1

    if low < high:
        # Particionar o array
        pivot_index = partition(arr, low, high)

        # Recursivamente ordenar elementos antes e depois da partição
        quick_sort(arr, low, pivot_index - 1)
        quick_sort(arr, pivot_index + 1, high)

    return arr

def partition(arr, low, high):
    # Escolher o último elemento como pivot
    pivot = arr[high]
    i = low - 1  # Índice do menor elemento

    for j in range(low, high):
        # Se elemento atual é menor ou igual ao pivot
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]

    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1`,
            java: `public static void quickSort(int[] arr, int low, int high) {
    if (low < high) {
        // Particionar o array
        int pivotIndex = partition(arr, low, high);

        // Recursivamente ordenar elementos antes e depois da partição
        quickSort(arr, low, pivotIndex - 1);
        quickSort(arr, pivotIndex + 1, high);
    }
}

public static int partition(int[] arr, int low, int high) {
    // Escolher o último elemento como pivot
    int pivot = arr[high];
    int i = low - 1; // Índice do menor elemento

    for (int j = low; j < high; j++) {
        // Se elemento atual é menor ou igual ao pivot
        if (arr[j] <= pivot) {
            i++;
            // Trocar arr[i] e arr[j]
            int temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }

    // Trocar arr[i+1] e arr[high] (ou pivot)
    int temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;

    return i + 1;
}`
        };
        return codes[language] || codes.javascript;
    }

    static getBinarySearchCode(language) {
        const codes = {
            javascript: `function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        if (arr[mid] === target) {
            return mid; // Elemento encontrado
        } else if (arr[mid] < target) {
            left = mid + 1; // Buscar na metade direita
        } else {
            right = mid - 1; // Buscar na metade esquerda
        }
    }

    return -1; // Elemento não encontrado
}`,
            python: `def binary_search(arr, target):
    left = 0
    right = len(arr) - 1

    while left <= right:
        mid = (left + right) // 2

        if arr[mid] == target:
            return mid  # Elemento encontrado
        elif arr[mid] < target:
            left = mid + 1  # Buscar na metade direita
        else:
            right = mid - 1  # Buscar na metade esquerda

    return -1  # Elemento não encontrado`,
            java: `public static int binarySearch(int[] arr, int target) {
    int left = 0;
    int right = arr.length - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (arr[mid] == target) {
            return mid; // Elemento encontrado
        } else if (arr[mid] < target) {
            left = mid + 1; // Buscar na metade direita
        } else {
            right = mid - 1; // Buscar na metade esquerda
        }
    }

    return -1; // Elemento não encontrado
}`
        };
        return codes[language] || codes.javascript;
    }

    // Métodos auxiliares para outros algoritmos
    static getMergeSortCode(language) {
        return `// Merge Sort implementation for ${language}`;
    }

    static getHeapSortCode(language) {
        return `// Heap Sort implementation for ${language}`;
    }

    static getLinearSearchCode(language) {
        return `// Linear Search implementation for ${language}`;
    }

    static getHashSearchCode(language) {
        return `// Hash Search implementation for ${language}`;
    }

    static getDFSCode(language) {
        return `// DFS implementation for ${language}`;
    }

    static getBFSCode(language) {
        return `// BFS implementation for ${language}`;
    }

    static getDijkstraCode(language) {
        return `// Dijkstra implementation for ${language}`;
    }

    static getFibonacciDPCode(language) {
        return `// Fibonacci DP implementation for ${language}`;
    }

    static getKnapsackCode(language) {
        return `// Knapsack implementation for ${language}`;
    }

    static getOptimizationTips(algorithm, constraints) {
        const tips = [
            '💡 Use algoritmos in-place quando memória for limitada',
            '⚡ Considere paralelização para datasets grandes',
            '🔄 Implemente early termination quando possível',
            '📊 Use estruturas de dados apropriadas para o problema',
            '🧮 Considere trade-offs entre tempo e espaço'
        ];

        if (constraints.includes('memory_limited')) {
            tips.push('🎯 Priorize algoritmos O(1) em espaço');
        }

        if (constraints.includes('time_critical')) {
            tips.push('🚀 Otimize para menor complexidade temporal');
        }

        return tips;
    }

    static generateTestCases(problemType) {
        const testCases = {
            sorting: [
                { input: [64, 34, 25, 12, 22, 11, 90], expected: [11, 12, 22, 25, 34, 64, 90] },
                { input: [5, 2, 8, 1, 9], expected: [1, 2, 5, 8, 9] },
                { input: [1], expected: [1] },
                { input: [], expected: [] }
            ],
            searching: [
                { input: { arr: [1, 3, 5, 7, 9], target: 5 }, expected: 2 },
                { input: { arr: [1, 3, 5, 7, 9], target: 4 }, expected: -1 },
                { input: { arr: [10], target: 10 }, expected: 0 }
            ]
        };

        return testCases[problemType] || [];
    }

    static generateBenchmarkData(complexity) {
        const sizes = [100, 1000, 10000, 100000];
        return sizes.map(size => ({
            inputSize: size,
            estimatedTime: this.calculateEstimatedTime(complexity, size),
            complexity
        }));
    }

    static calculateEstimatedTime(complexity, size) {
        const base = 0.001; // 1ms base
        switch (complexity) {
            case 'O(1)': return base;
            case 'O(log n)': return base * Math.log2(size);
            case 'O(n)': return base * size;
            case 'O(n log n)': return base * size * Math.log2(size);
            case 'O(n²)': return base * size * size;
            default: return base * size;
        }
    }

    static async generateFromTemplate(template, customizations) {
        // Implementação para gerar a partir de templates
        const generatedCode = `// Template: ${template}\n// Customizations applied`;

        if (AlgorithmGeneratorPanel.currentPanel) {
            AlgorithmGeneratorPanel.currentPanel.webview.postMessage({
                command: 'displayGenerated',
                algorithm: { code: generatedCode, description: 'Generated from template' }
            });
        }
    }

    static async optimizeAlgorithm(code, language) {
        // Implementação para otimizar algoritmo existente
        const optimizedCode = `// Optimized version of the algorithm\n${code}`;

        if (AlgorithmGeneratorPanel.currentPanel) {
            AlgorithmGeneratorPanel.currentPanel.webview.postMessage({
                command: 'displayOptimized',
                code: optimizedCode
            });
        }
    }

    static async generateWithGeminiAI(problemType, language, constraints, requirements) {
        try {
            const { GoogleGenerativeAI } = require('@google/generative-ai');
            const vscode = require('vscode');

            // Obter API key das configurações
            const config = vscode.workspace.getConfiguration('algorithmAnalyzer');
            const apiKey = config.get('geminiApiKey') || process.env.GEMINI_API_KEY || chaveGemini();

            if (!apiKey) {
                throw new Error('API Key do Gemini não configurada');
            }

            const genAI = new GoogleGenerativeAI(apiKey);
            const model = genAI.getGenerativeModel({ model: "gemini-pro" });

            const prompt = `
            Você é um especialista em algoritmos e programação. Gere um algoritmo otimizado com base nas seguintes especificações:

            **Tipo de Problema:** ${problemType}
            **Linguagem:** ${language}
            **Restrições:** ${constraints || 'Nenhuma restrição específica'}
            **Requisitos:** ${requirements || 'Requisitos padrão de performance'}

            **Por favor, forneça:**
            1. Código completo e funcional na linguagem ${language}
            2. Análise de complexidade temporal e espacial
            3. Explicação do algoritmo
            4. Casos de uso ideais
            5. Vantagens e desvantagens

            **Formato de resposta JSON:**
            {
                "algorithm": {
                    "name": "Nome do Algoritmo",
                    "code": "Código completo aqui",
                    "complexity": "O(n)",
                    "spaceComplexity": "O(1)",
                    "description": "Descrição detalhada",
                    "pros": ["vantagem1", "vantagem2"],
                    "cons": ["desvantagem1", "desvantagem2"],
                    "bestFor": "Cenário ideal de uso",
                    "explanation": "Explicação passo a passo do funcionamento"
                }
            }

            Gere um algoritmo específico e otimizado para o problema solicitado.
            `;

            const result = await model.generateContent(prompt);
            const response = await result.response;
            const text = response.text();

            // Tentar extrair JSON da resposta
            let algorithmData;
            try {
                const jsonMatch = text.match(/\{[\s\S]*\}/);
                if (jsonMatch) {
                    algorithmData = JSON.parse(jsonMatch[0]);
                } else {
                    // Se não conseguir extrair JSON, criar estrutura padrão
                    algorithmData = {
                        algorithm: {
                            name: `${problemType} Algorithm`,
                            code: text.includes('```') ? text.split('```')[1].replace(/^[a-z]*\n/, '') : text,
                            complexity: 'O(n)',
                            spaceComplexity: 'O(1)',
                            description: `Algoritmo gerado por IA para ${problemType}`,
                            pros: ['Gerado por IA', 'Otimizado para o problema'],
                            cons: ['Pode necessitar ajustes'],
                            bestFor: problemType,
                            explanation: text
                        }
                    };
                }
            } catch (parseError) {
                console.warn('Erro ao parsear JSON da resposta da IA:', parseError);
                algorithmData = {
                    algorithm: {
                        name: `${problemType} Algorithm`,
                        code: text,
                        complexity: 'O(n)',
                        spaceComplexity: 'O(1)',
                        description: `Algoritmo gerado por IA para ${problemType}`,
                        pros: ['Gerado por IA', 'Personalizado'],
                        cons: ['Pode necessitar validação'],
                        bestFor: problemType,
                        explanation: 'Algoritmo gerado usando Google Gemini AI'
                    }
                };
            }

            return algorithmData.algorithm;

        } catch (error) {
            console.error('Erro ao gerar algoritmo com Gemini AI:', error);
            throw error;
        }
    }

    static getWebviewContent() {
        return `
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body {
                    font-family: 'Segoe UI', sans-serif;
                    background: linear-gradient(135deg, #1e1e1e 0%, #2d2d30 100%);
                    color: #fff;
                    padding: 20px;
                    margin: 0;
                }
                .container { max-width: 1200px; margin: 0 auto; }
                .header {
                    text-align: center;
                    margin-bottom: 30px;
                    padding: 20px;
                    background: rgba(255, 152, 0, 0.1);
                    border-radius: 15px;
                    border: 1px solid #ff9800;
                }
                .header h1 {
                    color: #ff9800;
                    margin: 0;
                    font-size: 2.5rem;
                    text-shadow: 0 0 10px rgba(255, 152, 0, 0.3);
                }
                .header p {
                    color: #ccc;
                    margin: 10px 0 0 0;
                    font-size: 1.1rem;
                }
                .input-section {
                    background: rgba(255, 255, 255, 0.1);
                    padding: 25px;
                    border-radius: 15px;
                    margin-bottom: 20px;
                    border: 1px solid rgba(255, 152, 0, 0.3);
                    backdrop-filter: blur(10px);
                }
                .form-group {
                    margin-bottom: 20px;
                }
                .form-group label {
                    display: block;
                    margin-bottom: 8px;
                    color: #ff9800;
                    font-weight: bold;
                }
                .form-control {
                    width: 100%;
                    background: #2d2d30;
                    color: #fff;
                    border: 2px solid #ff9800;
                    padding: 12px;
                    border-radius: 8px;
                    font-size: 14px;
                    transition: all 0.3s ease;
                }
                .form-control:focus {
                    outline: none;
                    border-color: #ffb74d;
                    box-shadow: 0 0 10px rgba(255, 152, 0, 0.3);
                }
                select.form-control {
                    cursor: pointer;
                }
                .generate-btn {
                    background: linear-gradient(45deg, #ff9800, #f57c00);
                    border: none;
                    padding: 15px 30px;
                    border-radius: 8px;
                    color: white;
                    font-weight: bold;
                    cursor: pointer;
                    font-size: 16px;
                    transition: all 0.3s ease;
                    box-shadow: 0 4px 15px rgba(255, 152, 0, 0.3);
                }
                .generate-btn:hover {
                    background: linear-gradient(45deg, #ffb74d, #ff9800);
                    transform: translateY(-2px);
                    box-shadow: 0 6px 20px rgba(255, 152, 0, 0.4);
                }
                .generate-btn:disabled {
                    background: #666;
                    cursor: not-allowed;
                    transform: none;
                    box-shadow: none;
                }
                .progress {
                    background: rgba(255, 152, 0, 0.1);
                    border: 1px solid #ff9800;
                    border-radius: 8px;
                    padding: 15px;
                    margin: 20px 0;
                    text-align: center;
                    display: none;
                }
                .progress .spinner {
                    border: 3px solid rgba(255, 152, 0, 0.3);
                    border-top: 3px solid #ff9800;
                    border-radius: 50%;
                    width: 30px;
                    height: 30px;
                    animation: spin 1s linear infinite;
                    margin: 0 auto 10px;
                }
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
                .output-section {
                    background: rgba(255, 255, 255, 0.05);
                    border-radius: 15px;
                    padding: 25px;
                    margin-top: 20px;
                    border: 1px solid rgba(255, 152, 0, 0.3);
                    display: none;
                }
                .algorithm-info {
                    background: rgba(255, 152, 0, 0.1);
                    border: 1px solid #ff9800;
                    border-radius: 8px;
                    padding: 15px;
                    margin-bottom: 20px;
                }
                .algorithm-info h4 {
                    color: #ff9800;
                    margin: 0 0 10px 0;
                }
                .complexity-info {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 15px;
                    margin: 15px 0;
                }
                .complexity-item {
                    background: rgba(255, 255, 255, 0.1);
                    padding: 10px;
                    border-radius: 5px;
                    text-align: center;
                }
                .code-output {
                    background: #1a1a1a;
                    border: 2px solid #ff9800;
                    border-radius: 8px;
                    padding: 20px;
                    font-family: 'Courier New', monospace;
                    margin-top: 20px;
                    white-space: pre-wrap;
                    overflow-x: auto;
                    max-height: 500px;
                    overflow-y: auto;
                }
                .error {
                    background: rgba(244, 67, 54, 0.1);
                    border: 1px solid #f44336;
                    color: #ff6b6b;
                    padding: 15px;
                    border-radius: 8px;
                    margin: 20px 0;
                }
                .pros-cons {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 20px;
                    margin: 20px 0;
                }
                .pros, .cons {
                    background: rgba(255, 255, 255, 0.05);
                    padding: 15px;
                    border-radius: 8px;
                }
                .pros {
                    border: 1px solid #4caf50;
                }
                .cons {
                    border: 1px solid #f44336;
                }
                .pros h5 {
                    color: #4caf50;
                    margin-top: 0;
                }
                .cons h5 {
                    color: #f44336;
                    margin-top: 0;
                }
                .pros ul, .cons ul {
                    margin: 10px 0;
                    padding-left: 20px;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🎲 Algorithm Generator</h1>
                    <p>Gere algoritmos otimizados usando IA do Google Gemini</p>
                </div>

                <div class="input-section">
                    <h3>⚙️ Configurações do Algoritmo</h3>

                    <div class="form-group">
                        <label for="problemType">Tipo de Problema:</label>
                        <select id="problemType" class="form-control">
                            <option value="sorting">🔄 Ordenação</option>
                            <option value="searching">🔍 Busca</option>
                            <option value="graph">🌐 Grafos</option>
                            <option value="dynamic_programming">💡 Programação Dinâmica</option>
                            <option value="custom">🎯 Personalizado</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label for="language">Linguagem:</label>
                        <select id="language" class="form-control">
                            <option value="javascript">JavaScript</option>
                            <option value="python">Python</option>
                            <option value="java">Java</option>
                            <option value="cpp">C++</option>
                            <option value="csharp">C#</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label for="constraints">Restrições:</label>
                        <select id="constraints" class="form-control" multiple>
                            <option value="memory_limited">🧠 Memória Limitada</option>
                            <option value="time_critical">⚡ Tempo Crítico</option>
                            <option value="stable_sort">📊 Ordenação Estável</option>
                            <option value="parallel">🔄 Paralelizável</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label for="requirements">Requisitos Específicos:</label>
                        <textarea id="requirements" class="form-control" rows="4"
                                placeholder="Descreva requisitos específicos do algoritmo...

Exemplo:
- Ordenar array de números inteiros
- Minimizar uso de memória
- Suporte para arrays grandes (>100k elementos)"></textarea>
                    </div>

                    <button class="generate-btn" onclick="generateAlgorithm()" id="generateBtn">
                        🎲 Gerar Algoritmo com IA
                    </button>
                </div>

                <div class="progress" id="progressSection">
                    <div class="spinner"></div>
                    <div id="progressMessage">🤖 Gerando algoritmo com Google Gemini AI...</div>
                </div>

                <div class="output-section" id="outputSection">
                    <div class="algorithm-info" id="algorithmInfo" style="display: none;">
                        <h4 id="algorithmName"></h4>
                        <p id="algorithmDescription"></p>

                        <div class="complexity-info">
                            <div class="complexity-item">
                                <strong>⏱️ Complexidade Temporal</strong>
                                <div id="timeComplexity"></div>
                            </div>
                            <div class="complexity-item">
                                <strong>🧠 Complexidade Espacial</strong>
                                <div id="spaceComplexity"></div>
                            </div>
                        </div>

                        <div class="pros-cons">
                            <div class="pros">
                                <h5>✅ Vantagens</h5>
                                <ul id="prosList"></ul>
                            </div>
                            <div class="cons">
                                <h5>❌ Desvantagens</h5>
                                <ul id="consList"></ul>
                            </div>
                        </div>

                        <div>
                            <strong>🎯 Melhor Para:</strong> <span id="bestFor"></span>
                        </div>
                    </div>

                    <h3>📝 Código Gerado</h3>
                    <div id="generatedCode" class="code-output"></div>

                    <div id="errorSection" class="error" style="display: none;">
                        <strong>❌ Erro:</strong> <span id="errorMessage"></span>
                    </div>
                </div>
            </div>

            <script>
                const vscode = acquireVsCodeApi();

                function generateAlgorithm() {
                    const problemType = document.getElementById('problemType').value;
                    const language = document.getElementById('language').value;
                    const constraintsSelect = document.getElementById('constraints');
                    const constraints = Array.from(constraintsSelect.selectedOptions).map(option => option.value);
                    const requirements = document.getElementById('requirements').value;

                    // Mostrar progresso
                    document.getElementById('progressSection').style.display = 'block';
                    document.getElementById('outputSection').style.display = 'none';
                    document.getElementById('generateBtn').disabled = true;

                    // Enviar dados para o backend
                    vscode.postMessage({
                        command: 'generateAlgorithm',
                        data: {
                            problemType,
                            language,
                            constraints,
                            requirements
                        }
                    });
                }

                window.addEventListener('message', event => {
                    const { command, algorithm, error } = event.data;

                    // Esconder progresso
                    document.getElementById('progressSection').style.display = 'none';
                    document.getElementById('generateBtn').disabled = false;

                    if (command === 'displayGenerated') {
                        document.getElementById('outputSection').style.display = 'block';
                        document.getElementById('errorSection').style.display = 'none';

                        if (algorithm) {
                            // Mostrar informações do algoritmo
                            if (algorithm.name || algorithm.algorithmName) {
                                document.getElementById('algorithmInfo').style.display = 'block';
                                document.getElementById('algorithmName').textContent = algorithm.name || algorithm.algorithmName || 'Algoritmo Gerado';
                                document.getElementById('algorithmDescription').textContent = algorithm.description || 'Algoritmo gerado por IA';
                                document.getElementById('timeComplexity').textContent = algorithm.complexity || 'O(n)';
                                document.getElementById('spaceComplexity').textContent = algorithm.spaceComplexity || 'O(1)';
                                document.getElementById('bestFor').textContent = algorithm.bestFor || 'Uso geral';

                                // Preencher prós
                                const prosList = document.getElementById('prosList');
                                prosList.innerHTML = '';
                                if (algorithm.pros && Array.isArray(algorithm.pros)) {
                                    algorithm.pros.forEach(pro => {
                                        const li = document.createElement('li');
                                        li.textContent = pro;
                                        prosList.appendChild(li);
                                    });
                                }

                                // Preencher contras
                                const consList = document.getElementById('consList');
                                consList.innerHTML = '';
                                if (algorithm.cons && Array.isArray(algorithm.cons)) {
                                    algorithm.cons.forEach(con => {
                                        const li = document.createElement('li');
                                        li.textContent = con;
                                        consList.appendChild(li);
                                    });
                                }
                            }

                            // Mostrar código
                            document.getElementById('generatedCode').textContent = algorithm.code || algorithm.explanation || 'Código não disponível';
                        }
                    } else if (command === 'showError') {
                        document.getElementById('outputSection').style.display = 'block';
                        document.getElementById('errorSection').style.display = 'block';
                        document.getElementById('algorithmInfo').style.display = 'none';
                        document.getElementById('errorMessage').textContent = error || 'Erro desconhecido';
                    } else if (command === 'showProgress') {
                        document.getElementById('progressSection').style.display = 'block';
                        document.getElementById('progressMessage').textContent = event.data.message || 'Processando...';
                    }
                });
            </script>
        </body>
        </html>`;
    }
}

module.exports = AlgorithmGeneratorPanel;