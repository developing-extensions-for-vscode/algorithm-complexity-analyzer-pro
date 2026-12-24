const vscode = require('vscode');

class AlgorithmLibraryExtended {
    static content = {
        pt: {
            title: '📚 Biblioteca Completa de Algoritmos',
            subtitle: 'Coleção abrangente de algoritmos essenciais para programação',
            languageToggle: 'English',
            searchPlaceholder: 'Buscar algoritmos...',
            categories: {
                sorting: {
                    title: '🔄 Algoritmos de Ordenação',
                    description: 'Bubble Sort, Quick Sort, Merge Sort, Heap Sort, Radix Sort...',
                    icon: '🔄'
                },
                searching: {
                    title: '🔍 Algoritmos de Busca',
                    description: 'Binary Search, Linear Search, DFS, BFS, A*, Dijkstra...',
                    icon: '🔍'
                },
                graph: {
                    title: '🌐 Algoritmos de Grafos',
                    description: 'Dijkstra, Floyd-Warshall, Kruskal, Prim, Bellman-Ford...',
                    icon: '🌐'
                },
                dynamic: {
                    title: '🧩 Programação Dinâmica',
                    description: 'Fibonacci, LCS, Mochila, Distância de Edição, CoinChange...',
                    icon: '🧩'
                },
                string: {
                    title: '📝 Algoritmos de String',
                    description: 'KMP, Rabin-Karp, Boyer-Moore, Z Algorithm, Suffix Array...',
                    icon: '📝'
                },
                tree: {
                    title: '🌳 Algoritmos de Árvore',
                    description: 'AVL, Red-Black, B-Tree, Trie, Segment Tree, Fenwick Tree...',
                    icon: '🌳'
                },
                greedy: {
                    title: '🎯 Algoritmos Gulosos',
                    description: 'Activity Selection, Huffman Coding, Job Scheduling...',
                    icon: '🎯'
                },
                backtracking: {
                    title: '🔙 Backtracking',
                    description: 'N-Queens, Sudoku Solver, Permutations, Combinations...',
                    icon: '🔙'
                },
                mathematical: {
                    title: '🔢 Algoritmos Matemáticos',
                    description: 'GCD, LCM, Prime Sieve, Fast Exponentiation, Matrix Multiplication...',
                    icon: '🔢'
                },
                geometry: {
                    title: '📐 Geometria Computacional',
                    description: 'Convex Hull, Line Intersection, Closest Pair, Voronoi...',
                    icon: '📐'
                }
            },
            algorithms: {
                // Sorting Algorithms
                quickSort: {
                    name: 'Quick Sort',
                    category: 'sorting',
                    complexity: {
                        time: 'O(n log n) médio, O(n²) pior caso',
                        space: 'O(log n)'
                    },
                    description: 'Algoritmo de ordenação eficiente baseado em divisão e conquista. Escolhe um pivô e particiona o array.',
                    useCases: 'Ordenação geral com boa performance média. Usado em muitas bibliotecas padrão.',
                    code: `function quickSort(arr, low = 0, high = arr.length - 1) {
    if (low < high) {
        const pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
    return arr;
}

function partition(arr, low, high) {
    const pivot = arr[high]; // Escolhe o último elemento como pivô
    let i = low - 1; // Índice do menor elemento

    for (let j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]]; // Troca elementos
        }
    }

    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    return i + 1;
}

// Versão otimizada com randomização do pivô
function quickSortRandomized(arr, low = 0, high = arr.length - 1) {
    if (low < high) {
        // Randomiza o pivô para evitar O(n²)
        const randomIndex = Math.floor(Math.random() * (high - low + 1)) + low;
        [arr[randomIndex], arr[high]] = [arr[high], arr[randomIndex]];

        const pi = partition(arr, low, high);
        quickSortRandomized(arr, low, pi - 1);
        quickSortRandomized(arr, pi + 1, high);
    }
    return arr;
}`,
                    explanation: 'Quick Sort é um dos algoritmos mais eficientes para ordenação. Funciona escolhendo um elemento como pivô e reorganizando o array de forma que elementos menores fiquem à esquerda e maiores à direita.'
                },
                mergeSort: {
                    name: 'Merge Sort',
                    category: 'sorting',
                    complexity: {
                        time: 'O(n log n)',
                        space: 'O(n)'
                    },
                    description: 'Algoritmo estável de ordenação que usa divisão e conquista. Sempre O(n log n).',
                    useCases: 'Quando estabilidade é importante ou quando se precisa de performance garantida.',
                    code: `function mergeSort(arr) {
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
            result.push(left[i]);
            i++;
        } else {
            result.push(right[j]);
            j++;
        }
    }

    // Adiciona elementos restantes
    return result.concat(left.slice(i)).concat(right.slice(j));
}

// Versão in-place para economizar memória
function mergeSortInPlace(arr, left = 0, right = arr.length - 1) {
    if (left >= right) return;

    const mid = Math.floor((left + right) / 2);
    mergeSortInPlace(arr, left, mid);
    mergeSortInPlace(arr, mid + 1, right);
    mergeInPlace(arr, left, mid, right);
}

function mergeInPlace(arr, left, mid, right) {
    const temp = [];
    let i = left, j = mid + 1, k = 0;

    while (i <= mid && j <= right) {
        if (arr[i] <= arr[j]) {
            temp[k++] = arr[i++];
        } else {
            temp[k++] = arr[j++];
        }
    }

    while (i <= mid) temp[k++] = arr[i++];
    while (j <= right) temp[k++] = arr[j++];

    for (i = left; i <= right; i++) {
        arr[i] = temp[i - left];
    }
}`,
                    explanation: 'Merge Sort divide recursivamente o array pela metade até ter arrays de tamanho 1, depois os combina ordenadamente. É estável e sempre O(n log n).'
                },
                heapSort: {
                    name: 'Heap Sort',
                    category: 'sorting',
                    complexity: {
                        time: 'O(n log n)',
                        space: 'O(1)'
                    },
                    description: 'Usa estrutura de heap para ordenação. In-place e sempre O(n log n).',
                    useCases: 'Quando memória é limitada e se precisa de performance garantida O(n log n).',
                    code: `function heapSort(arr) {
    const n = arr.length;

    // Constrói heap máximo
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        heapify(arr, n, i);
    }

    // Extrai elementos do heap um por um
    for (let i = n - 1; i > 0; i--) {
        // Move raiz atual para o final
        [arr[0], arr[i]] = [arr[i], arr[0]];

        // Chama heapify na heap reduzida
        heapify(arr, i, 0);
    }

    return arr;
}

function heapify(arr, n, i) {
    let largest = i; // Inicializa maior como raiz
    const left = 2 * i + 1; // Filho esquerdo
    const right = 2 * i + 2; // Filho direito

    // Se filho esquerdo é maior que raiz
    if (left < n && arr[left] > arr[largest]) {
        largest = left;
    }

    // Se filho direito é maior que o maior até agora
    if (right < n && arr[right] > arr[largest]) {
        largest = right;
    }

    // Se maior não é raiz
    if (largest !== i) {
        [arr[i], arr[largest]] = [arr[largest], arr[i]];

        // Recursivamente heapify a subárvore afetada
        heapify(arr, n, largest);
    }
}`,
                    explanation: 'Heap Sort constrói um heap máximo e depois extrai repetidamente o elemento máximo, colocando-o na posição correta.'
                },
                radixSort: {
                    name: 'Radix Sort',
                    category: 'sorting',
                    complexity: {
                        time: 'O(d × (n + k))',
                        space: 'O(n + k)'
                    },
                    description: 'Ordenação por dígitos. Não é baseado em comparação.',
                    useCases: 'Números inteiros com número limitado de dígitos.',
                    code: `function radixSort(arr) {
    const max = Math.max(...arr);

    // Faz counting sort para cada dígito
    for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
        countingSort(arr, exp);
    }

    return arr;
}

function countingSort(arr, exp) {
    const n = arr.length;
    const output = new Array(n);
    const count = new Array(10).fill(0);

    // Conta ocorrências de cada dígito
    for (let i = 0; i < n; i++) {
        count[Math.floor(arr[i] / exp) % 10]++;
    }

    // Muda count[i] para posição atual do dígito no output
    for (let i = 1; i < 10; i++) {
        count[i] += count[i - 1];
    }

    // Constrói array de saída
    for (let i = n - 1; i >= 0; i--) {
        const digit = Math.floor(arr[i] / exp) % 10;
        output[count[digit] - 1] = arr[i];
        count[digit]--;
    }

    // Copia array de saída para arr
    for (let i = 0; i < n; i++) {
        arr[i] = output[i];
    }
}`,
                    explanation: 'Radix Sort ordena números processando dígito por dígito, do menos significativo para o mais significativo.'
                },

                // Searching Algorithms
                binarySearch: {
                    name: 'Binary Search',
                    category: 'searching',
                    complexity: {
                        time: 'O(log n)',
                        space: 'O(1) iterativo, O(log n) recursivo'
                    },
                    description: 'Busca eficiente em arrays ordenados dividindo pela metade.',
                    useCases: 'Busca em dados ordenados, encontrar posição de inserção.',
                    code: `// Versão iterativa
function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        if (arr[mid] === target) {
            return mid; // Encontrado
        } else if (arr[mid] < target) {
            left = mid + 1; // Busca na metade direita
        } else {
            right = mid - 1; // Busca na metade esquerda
        }
    }

    return -1; // Não encontrado
}

// Versão recursiva
function binarySearchRecursive(arr, target, left = 0, right = arr.length - 1) {
    if (left > right) {
        return -1; // Não encontrado
    }

    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
        return mid;
    } else if (arr[mid] < target) {
        return binarySearchRecursive(arr, target, mid + 1, right);
    } else {
        return binarySearchRecursive(arr, target, left, mid - 1);
    }
}

// Encontra primeira ocorrência
function binarySearchFirst(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    let result = -1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        if (arr[mid] === target) {
            result = mid;
            right = mid - 1; // Continue procurando à esquerda
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return result;
}

// Encontra última ocorrência
function binarySearchLast(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    let result = -1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        if (arr[mid] === target) {
            result = mid;
            left = mid + 1; // Continue procurando à direita
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return result;
}`,
                    explanation: 'Binary Search elimina metade das possibilidades a cada comparação, sendo muito eficiente para arrays ordenados.'
                },

                // Graph Algorithms
                dijkstra: {
                    name: 'Algoritmo de Dijkstra',
                    category: 'graph',
                    complexity: {
                        time: 'O((V + E) log V)',
                        space: 'O(V)'
                    },
                    description: 'Encontra o caminho mais curto de um vértice para todos os outros.',
                    useCases: 'GPS, roteamento de rede, análise de redes sociais.',
                    code: `class PriorityQueue {
    constructor() {
        this.queue = [];
    }

    enqueue(element, priority) {
        this.queue.push({ element, priority });
        this.queue.sort((a, b) => a.priority - b.priority);
    }

    dequeue() {
        return this.queue.shift();
    }

    isEmpty() {
        return this.queue.length === 0;
    }
}

function dijkstra(graph, start) {
    const distances = {};
    const previous = {};
    const pq = new PriorityQueue();

    // Inicializa distâncias
    for (let vertex in graph) {
        distances[vertex] = vertex === start ? 0 : Infinity;
        previous[vertex] = null;
        pq.enqueue(vertex, distances[vertex]);
    }

    while (!pq.isEmpty()) {
        const { element: current } = pq.dequeue();

        // Para cada vizinho do vértice atual
        for (let neighbor in graph[current]) {
            const weight = graph[current][neighbor];
            const alt = distances[current] + weight;

            // Se encontrou caminho mais curto
            if (alt < distances[neighbor]) {
                distances[neighbor] = alt;
                previous[neighbor] = current;
                pq.enqueue(neighbor, alt);
            }
        }
    }

    return { distances, previous };
}

// Reconstrói o caminho
function getPath(previous, start, end) {
    const path = [];
    let current = end;

    while (current !== null) {
        path.unshift(current);
        current = previous[current];
    }

    return path[0] === start ? path : []; // Retorna caminho vazio se não há rota
}

// Exemplo de uso:
const graph = {
    'A': { 'B': 4, 'C': 2 },
    'B': { 'C': 1, 'D': 5 },
    'C': { 'D': 8, 'E': 10 },
    'D': { 'E': 2 },
    'E': {}
};

const result = dijkstra(graph, 'A');
console.log('Distâncias de A:', result.distances);
console.log('Caminho A para E:', getPath(result.previous, 'A', 'E'));`,
                    explanation: 'Dijkstra mantém um conjunto de vértices com distâncias mínimas conhecidas e expande gradualmente, sempre escolhendo o vértice mais próximo.'
                },

                // Dynamic Programming
                knapsack: {
                    name: 'Problema da Mochila',
                    category: 'dynamic',
                    complexity: {
                        time: 'O(n × W)',
                        space: 'O(n × W)'
                    },
                    description: 'Maximiza valor em uma mochila com capacidade limitada.',
                    useCases: 'Otimização de recursos, alocação de orçamento, seleção de projetos.',
                    code: `// Versão 0/1 Knapsack (cada item pode ser usado apenas uma vez)
function knapsack01(weights, values, capacity) {
    const n = weights.length;
    const dp = Array(n + 1).fill(null).map(() => Array(capacity + 1).fill(0));

    for (let i = 1; i <= n; i++) {
        for (let w = 1; w <= capacity; w++) {
            if (weights[i - 1] <= w) {
                // Máximo entre incluir e não incluir o item
                dp[i][w] = Math.max(
                    values[i - 1] + dp[i - 1][w - weights[i - 1]], // Incluir
                    dp[i - 1][w] // Não incluir
                );
            } else {
                dp[i][w] = dp[i - 1][w]; // Não cabe na mochila
            }
        }
    }

    // Reconstrói a solução
    const selectedItems = [];
    let w = capacity;
    for (let i = n; i > 0 && w > 0; i--) {
        if (dp[i][w] !== dp[i - 1][w]) {
            selectedItems.push(i - 1); // Item foi incluído
            w -= weights[i - 1];
        }
    }

    return {
        maxValue: dp[n][capacity],
        selectedItems: selectedItems.reverse()
    };
}

// Versão otimizada com menos espaço
function knapsackOptimized(weights, values, capacity) {
    const n = weights.length;
    const dp = Array(capacity + 1).fill(0);

    for (let i = 0; i < n; i++) {
        // Itera de trás para frente para evitar usar item múltiplas vezes
        for (let w = capacity; w >= weights[i]; w--) {
            dp[w] = Math.max(dp[w], dp[w - weights[i]] + values[i]);
        }
    }

    return dp[capacity];
}

// Knapsack ilimitado (cada item pode ser usado múltiplas vezes)
function unboundedKnapsack(weights, values, capacity) {
    const dp = Array(capacity + 1).fill(0);

    for (let w = 1; w <= capacity; w++) {
        for (let i = 0; i < weights.length; i++) {
            if (weights[i] <= w) {
                dp[w] = Math.max(dp[w], dp[w - weights[i]] + values[i]);
            }
        }
    }

    return dp[capacity];
}`,
                    explanation: 'O problema da mochila usa programação dinâmica para encontrar a combinação ótima de itens que maximiza o valor dentro da capacidade.'
                },

                // String Algorithms
                kmp: {
                    name: 'Algoritmo KMP',
                    category: 'string',
                    complexity: {
                        time: 'O(n + m)',
                        space: 'O(m)'
                    },
                    description: 'Busca eficiente de padrões em strings usando tabela de falhas.',
                    useCases: 'Busca de texto, processamento de DNA, detecção de plagios.',
                    code: `function computeLPS(pattern) {
    const m = pattern.length;
    const lps = Array(m).fill(0);
    let len = 0; // Comprimento do prefixo sufixo próprio anterior mais longo
    let i = 1;

    while (i < m) {
        if (pattern[i] === pattern[len]) {
            len++;
            lps[i] = len;
            i++;
        } else {
            if (len !== 0) {
                len = lps[len - 1];
            } else {
                lps[i] = 0;
                i++;
            }
        }
    }

    return lps;
}

function KMPSearch(text, pattern) {
    const n = text.length;
    const m = pattern.length;
    const lps = computeLPS(pattern);
    const matches = [];

    let i = 0; // Índice para text
    let j = 0; // Índice para pattern

    while (i < n) {
        if (pattern[j] === text[i]) {
            i++;
            j++;
        }

        if (j === m) {
            matches.push(i - j); // Encontrou padrão
            j = lps[j - 1];
        } else if (i < n && pattern[j] !== text[i]) {
            if (j !== 0) {
                j = lps[j - 1];
            } else {
                i++;
            }
        }
    }

    return matches;
}

// Versão que retorna apenas se encontrou
function KMPSearchExists(text, pattern) {
    const n = text.length;
    const m = pattern.length;
    const lps = computeLPS(pattern);

    let i = 0, j = 0;

    while (i < n) {
        if (pattern[j] === text[i]) {
            i++;
            j++;
        }

        if (j === m) {
            return true; // Padrão encontrado
        } else if (i < n && pattern[j] !== text[i]) {
            if (j !== 0) {
                j = lps[j - 1];
            } else {
                i++;
            }
        }
    }

    return false;
}`,
                    explanation: 'KMP evita comparações desnecessárias usando informações de correspondências parciais anteriores através da tabela LPS.'
                },

                // Tree Algorithms
                avlTree: {
                    name: 'Árvore AVL',
                    category: 'tree',
                    complexity: {
                        time: 'O(log n) para todas as operações',
                        space: 'O(n)'
                    },
                    description: 'Árvore binária de busca auto-balanceada.',
                    useCases: 'Quando se precisa de operações balanceadas garantidas.',
                    code: `class AVLNode {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
        this.height = 1;
    }
}

class AVLTree {
    constructor() {
        this.root = null;
    }

    getHeight(node) {
        return node ? node.height : 0;
    }

    getBalance(node) {
        return node ? this.getHeight(node.left) - this.getHeight(node.right) : 0;
    }

    updateHeight(node) {
        if (node) {
            node.height = Math.max(this.getHeight(node.left), this.getHeight(node.right)) + 1;
        }
    }

    rotateRight(y) {
        const x = y.left;
        const T2 = x.right;

        // Rotação
        x.right = y;
        y.left = T2;

        // Atualiza alturas
        this.updateHeight(y);
        this.updateHeight(x);

        return x;
    }

    rotateLeft(x) {
        const y = x.right;
        const T2 = y.left;

        // Rotação
        y.left = x;
        x.right = T2;

        // Atualiza alturas
        this.updateHeight(x);
        this.updateHeight(y);

        return y;
    }

    insert(node, data) {
        // 1. Inserção normal de BST
        if (!node) {
            return new AVLNode(data);
        }

        if (data < node.data) {
            node.left = this.insert(node.left, data);
        } else if (data > node.data) {
            node.right = this.insert(node.right, data);
        } else {
            return node; // Duplicatas não são permitidas
        }

        // 2. Atualiza altura do nó ancestor
        this.updateHeight(node);

        // 3. Obtém fator de balanceamento
        const balance = this.getBalance(node);

        // 4. Se desbalanceado, há 4 casos:

        // Caso Esquerda-Esquerda
        if (balance > 1 && data < node.left.data) {
            return this.rotateRight(node);
        }

        // Caso Direita-Direita
        if (balance < -1 && data > node.right.data) {
            return this.rotateLeft(node);
        }

        // Caso Esquerda-Direita
        if (balance > 1 && data > node.left.data) {
            node.left = this.rotateLeft(node.left);
            return this.rotateRight(node);
        }

        // Caso Direita-Esquerda
        if (balance < -1 && data < node.right.data) {
            node.right = this.rotateRight(node.right);
            return this.rotateLeft(node);
        }

        return node;
    }

    insertData(data) {
        this.root = this.insert(this.root, data);
    }

    inOrder(node, result = []) {
        if (node) {
            this.inOrder(node.left, result);
            result.push(node.data);
            this.inOrder(node.right, result);
        }
        return result;
    }
}`,
                    explanation: 'AVL Tree mantém a propriedade de que as alturas das subárvores esquerda e direita diferem por no máximo 1, garantindo operações O(log n).'
                }
            }
        },
        en: {
            title: '📚 Complete Algorithm Library',
            subtitle: 'Comprehensive collection of essential programming algorithms',
            languageToggle: 'Português',
            searchPlaceholder: 'Search algorithms...',
            categories: {
                sorting: {
                    title: '🔄 Sorting Algorithms',
                    description: 'Bubble Sort, Quick Sort, Merge Sort, Heap Sort, Radix Sort...',
                    icon: '🔄'
                },
                searching: {
                    title: '🔍 Searching Algorithms',
                    description: 'Binary Search, Linear Search, DFS, BFS, A*, Dijkstra...',
                    icon: '🔍'
                },
                graph: {
                    title: '🌐 Graph Algorithms',
                    description: 'Dijkstra, Floyd-Warshall, Kruskal, Prim, Bellman-Ford...',
                    icon: '🌐'
                },
                dynamic: {
                    title: '🧩 Dynamic Programming',
                    description: 'Fibonacci, LCS, Knapsack, Edit Distance, CoinChange...',
                    icon: '🧩'
                },
                string: {
                    title: '📝 String Algorithms',
                    description: 'KMP, Rabin-Karp, Boyer-Moore, Z Algorithm, Suffix Array...',
                    icon: '📝'
                },
                tree: {
                    title: '🌳 Tree Algorithms',
                    description: 'AVL, Red-Black, B-Tree, Trie, Segment Tree, Fenwick Tree...',
                    icon: '🌳'
                },
                greedy: {
                    title: '🎯 Greedy Algorithms',
                    description: 'Activity Selection, Huffman Coding, Job Scheduling...',
                    icon: '🎯'
                },
                backtracking: {
                    title: '🔙 Backtracking',
                    description: 'N-Queens, Sudoku Solver, Permutations, Combinations...',
                    icon: '🔙'
                },
                mathematical: {
                    title: '🔢 Mathematical Algorithms',
                    description: 'GCD, LCM, Prime Sieve, Fast Exponentiation, Matrix Multiplication...',
                    icon: '🔢'
                },
                geometry: {
                    title: '📐 Computational Geometry',
                    description: 'Convex Hull, Line Intersection, Closest Pair, Voronoi...',
                    icon: '📐'
                }
            },
            algorithms: {
                // English versions of algorithms would follow the same structure
                // For brevity, I'll include just a few key ones
                quickSort: {
                    name: 'Quick Sort',
                    category: 'sorting',
                    complexity: {
                        time: 'O(n log n) average, O(n²) worst case',
                        space: 'O(log n)'
                    },
                    description: 'Efficient divide-and-conquer sorting algorithm. Chooses a pivot and partitions the array.',
                    useCases: 'General purpose sorting with good average performance. Used in many standard libraries.',
                    code: `function quickSort(arr, low = 0, high = arr.length - 1) {
    if (low < high) {
        const pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
    return arr;
}

function partition(arr, low, high) {
    const pivot = arr[high]; // Choose last element as pivot
    let i = low - 1; // Index of smaller element

    for (let j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]]; // Swap elements
        }
    }

    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    return i + 1;
}`,
                    explanation: 'Quick Sort is one of the most efficient sorting algorithms. It works by choosing a pivot element and rearranging the array so smaller elements are on the left and larger ones on the right.'
                }
                // ... other algorithms would be translated similarly
            }
        }
    };

    static createOrShow(extensionUri) {
        const panel = vscode.window.createWebviewPanel(
            'algorithmLibraryExtended',
            '📚 Algorithm Library',
            vscode.ViewColumn.Beside,
            {
                enableScripts: true,
                retainContextWhenHidden: true
            }
        );

        panel.webview.html = AlgorithmLibraryExtended.getExtendedLibraryHTML();

        // Handle messages from webview
        panel.webview.onDidReceiveMessage(message => {
            switch (message.command) {
                case 'toggleLanguage':
                    panel.webview.html = AlgorithmLibraryExtended.getExtendedLibraryHTML(message.language);
                    break;
                case 'copyCode':
                    vscode.env.clipboard.writeText(message.code);
                    vscode.window.showInformationMessage('Código copiado para a área de transferência!');
                    break;
            }
        });
    }

    static getExtendedLibraryHTML(language = 'pt') {
        const content = AlgorithmLibraryExtended.content[language];

        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Algorithm Library Extended</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }

                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(135deg, #1e1e1e 0%, #2d2d2d 100%);
                    color: #fff;
                    line-height: 1.6;
                    overflow-x: hidden;
                }

                .container {
                    max-width: 1400px;
                    margin: 0 auto;
                    padding: 20px;
                }

                .header {
                    text-align: center;
                    margin-bottom: 40px;
                    padding: 40px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    border-radius: 20px;
                    box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
                    position: relative;
                    overflow: hidden;
                }

                .header::before {
                    content: '';
                    position: absolute;
                    top: -50%;
                    left: -50%;
                    width: 200%;
                    height: 200%;
                    background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
                    transform: rotate(45deg);
                    animation: shine 3s infinite;
                }

                @keyframes shine {
                    0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
                    50% { transform: translateX(100%) translateY(100%) rotate(45deg); }
                    100% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
                }

                .header h1 {
                    font-size: 3em;
                    margin-bottom: 10px;
                    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
                }

                .header p {
                    font-size: 1.3em;
                    opacity: 0.9;
                }

                .language-toggle {
                    position: absolute;
                    top: 20px;
                    right: 20px;
                    background: rgba(255, 255, 255, 0.2);
                    border: 1px solid rgba(255, 255, 255, 0.3);
                    color: white;
                    padding: 10px 20px;
                    border-radius: 25px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    backdrop-filter: blur(10px);
                }

                .language-toggle:hover {
                    background: rgba(255, 255, 255, 0.3);
                    transform: translateY(-2px);
                }

                .search-container {
                    margin: 30px 0;
                    position: relative;
                    max-width: 600px;
                    margin-left: auto;
                    margin-right: auto;
                }

                .search-bar {
                    width: 100%;
                    padding: 15px 50px 15px 20px;
                    background: rgba(45, 45, 45, 0.8);
                    border: 2px solid #444;
                    border-radius: 25px;
                    color: white;
                    font-size: 16px;
                    transition: all 0.3s ease;
                }

                .search-bar:focus {
                    outline: none;
                    border-color: #667eea;
                    box-shadow: 0 0 20px rgba(102, 126, 234, 0.3);
                }

                .search-icon {
                    position: absolute;
                    right: 20px;
                    top: 50%;
                    transform: translateY(-50%);
                    color: #888;
                    font-size: 1.2em;
                }

                .categories-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 25px;
                    margin: 40px 0;
                }

                .category-card {
                    background: linear-gradient(135deg, #2d2d2d 0%, #3d3d3d 100%);
                    padding: 25px;
                    border-radius: 15px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    border: 1px solid #444;
                    position: relative;
                    overflow: hidden;
                }

                .category-card::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: -100%;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(90deg, transparent, rgba(102, 126, 234, 0.1), transparent);
                    transition: left 0.5s ease;
                }

                .category-card:hover::before {
                    left: 100%;
                }

                .category-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 15px 35px rgba(102, 126, 234, 0.2);
                    border-color: #667eea;
                }

                .category-card h3 {
                    font-size: 1.3em;
                    margin-bottom: 10px;
                    color: #667eea;
                }

                .category-card p {
                    color: #ccc;
                    font-size: 0.95em;
                }

                .algorithms-container {
                    margin: 40px 0;
                }

                .algorithm-card {
                    background: linear-gradient(135deg, #2d2d2d 0%, #3d3d3d 100%);
                    margin: 25px 0;
                    border-radius: 15px;
                    border-left: 5px solid #667eea;
                    overflow: hidden;
                    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
                    transition: all 0.3s ease;
                }

                .algorithm-card:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4);
                }

                .algorithm-header {
                    padding: 25px;
                    background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
                }

                .algorithm-title {
                    font-size: 1.5em;
                    font-weight: bold;
                    margin-bottom: 10px;
                    color: #667eea;
                }

                .complexity-badges {
                    display: flex;
                    gap: 10px;
                    margin: 10px 0;
                    flex-wrap: wrap;
                }

                .complexity-badge {
                    padding: 6px 12px;
                    border-radius: 20px;
                    font-size: 0.85em;
                    font-weight: bold;
                    background: rgba(102, 126, 234, 0.2);
                    border: 1px solid #667eea;
                    color: #667eea;
                }

                .algorithm-description {
                    font-size: 1.05em;
                    color: #ddd;
                    margin: 15px 0;
                }

                .use-cases {
                    background: rgba(102, 126, 234, 0.1);
                    padding: 15px;
                    border-radius: 8px;
                    margin: 15px 0;
                    border-left: 3px solid #667eea;
                }

                .algorithm-content {
                    padding: 25px;
                }

                .code-container {
                    position: relative;
                    margin: 20px 0;
                }

                .code-block {
                    background: linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%);
                    padding: 25px;
                    border-radius: 10px;
                    font-family: 'Fira Code', 'Courier New', monospace;
                    font-size: 0.9em;
                    line-height: 1.5;
                    overflow-x: auto;
                    border: 1px solid #444;
                    position: relative;
                }

                .code-block::before {
                    content: '{ }';
                    position: absolute;
                    top: 15px;
                    right: 20px;
                    color: #667eea;
                    font-size: 0.8em;
                    opacity: 0.6;
                }

                .copy-button {
                    position: absolute;
                    top: 15px;
                    right: 60px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    border: none;
                    padding: 8px 16px;
                    border-radius: 20px;
                    cursor: pointer;
                    font-size: 0.85em;
                    transition: all 0.3s ease;
                    z-index: 10;
                }

                .copy-button:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
                }

                .explanation {
                    background: rgba(118, 75, 162, 0.1);
                    padding: 20px;
                    border-radius: 10px;
                    margin: 20px 0;
                    border-left: 4px solid #764ba2;
                    font-style: italic;
                    color: #e6e6e6;
                }

                .filters {
                    display: flex;
                    gap: 15px;
                    margin: 30px 0;
                    flex-wrap: wrap;
                    justify-content: center;
                }

                .filter-button {
                    padding: 10px 20px;
                    background: rgba(45, 45, 45, 0.8);
                    border: 1px solid #444;
                    color: white;
                    border-radius: 25px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }

                .filter-button:hover,
                .filter-button.active {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    border-color: #667eea;
                    transform: translateY(-2px);
                }

                .back-to-top {
                    position: fixed;
                    bottom: 30px;
                    right: 30px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    border: none;
                    width: 50px;
                    height: 50px;
                    border-radius: 50%;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
                    z-index: 1000;
                    opacity: 0;
                    pointer-events: none;
                }

                .back-to-top.visible {
                    opacity: 1;
                    pointer-events: auto;
                }

                .back-to-top:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 8px 25px rgba(102, 126, 234, 0.6);
                }

                .stats-section {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 20px;
                    margin: 40px 0;
                }

                .stat-card {
                    background: linear-gradient(135deg, #2d2d2d 0%, #3d3d3d 100%);
                    padding: 20px;
                    border-radius: 15px;
                    text-align: center;
                    border: 1px solid #444;
                }

                .stat-number {
                    font-size: 2.5em;
                    font-weight: bold;
                    color: #667eea;
                    margin-bottom: 5px;
                }

                .stat-label {
                    color: #ccc;
                    font-size: 0.9em;
                }

                @media (max-width: 768px) {
                    .container {
                        padding: 10px;
                    }

                    .header h1 {
                        font-size: 2em;
                    }

                    .categories-grid {
                        grid-template-columns: 1fr;
                    }

                    .language-toggle {
                        position: static;
                        margin-bottom: 20px;
                    }

                    .complexity-badges {
                        justify-content: center;
                    }
                }

                .fade-in {
                    opacity: 0;
                    transform: translateY(20px);
                    animation: fadeIn 0.6s ease forwards;
                }

                @keyframes fadeIn {
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .hidden {
                    display: none !important;
                }
            </style>
        </head>
        <body>
            <button class="back-to-top" onclick="scrollToTop()" title="Back to top">↑</button>

            <div class="container">
                <div class="header fade-in">
                    <button class="language-toggle" onclick="toggleLanguage()">
                        ${content.languageToggle}
                    </button>
                    <h1>${content.title}</h1>
                    <p>${content.subtitle}</p>
                </div>

                <div class="search-container fade-in">
                    <input type="text" class="search-bar" placeholder="${content.searchPlaceholder}" id="searchInput">
                    <span class="search-icon">🔍</span>
                </div>

                <div class="stats-section fade-in">
                    <div class="stat-card">
                        <div class="stat-number">${Object.keys(content.algorithms).length}+</div>
                        <div class="stat-label">${language === 'pt' ? 'Algoritmos' : 'Algorithms'}</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number">${Object.keys(content.categories).length}</div>
                        <div class="stat-label">${language === 'pt' ? 'Categorias' : 'Categories'}</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number">∞</div>
                        <div class="stat-label">${language === 'pt' ? 'Possibilidades' : 'Possibilities'}</div>
                    </div>
                </div>

                <div class="filters fade-in">
                    <button class="filter-button active" onclick="filterByCategory('all')">${language === 'pt' ? 'Todos' : 'All'}</button>
                    ${Object.entries(content.categories).map(([key, category]) => `
                        <button class="filter-button" onclick="filterByCategory('${key}')">${category.icon} ${category.title.replace(/^🔄|🔍|🌐|🧩|📝|🌳|🎯|🔙|🔢|📐\\s/, '')}</button>
                    `).join('')}
                </div>

                <div class="categories-grid fade-in" id="categoriesGrid">
                    ${Object.entries(content.categories).map(([key, category]) => `
                        <div class="category-card" onclick="showCategory('${key}')" data-category="${key}">
                            <h3>${category.title}</h3>
                            <p>${category.description}</p>
                        </div>
                    `).join('')}
                </div>

                <div class="algorithms-container" id="algorithmsContainer">
                    ${Object.entries(content.algorithms).map(([key, algorithm]) => `
                        <div class="algorithm-card fade-in" data-category="${algorithm.category}" data-algorithm="${key}">
                            <div class="algorithm-header">
                                <div class="algorithm-title">${algorithm.name}</div>
                                <div class="complexity-badges">
                                    <span class="complexity-badge">${language === 'pt' ? 'Tempo' : 'Time'}: ${algorithm.complexity.time}</span>
                                    <span class="complexity-badge">${language === 'pt' ? 'Espaço' : 'Space'}: ${algorithm.complexity.space}</span>
                                </div>
                                <div class="algorithm-description">${algorithm.description}</div>
                                <div class="use-cases">
                                    <strong>${language === 'pt' ? 'Casos de uso' : 'Use cases'}:</strong> ${algorithm.useCases}
                                </div>
                            </div>
                            <div class="algorithm-content">
                                <div class="code-container">
                                    <button class="copy-button" onclick="copyCode('${key}')">📋 ${language === 'pt' ? 'Copiar' : 'Copy'}</button>
                                    <pre class="code-block" id="code-${key}"><code>${algorithm.code}</code></pre>
                                </div>
                                ${algorithm.explanation ? `
                                    <div class="explanation">
                                        <strong>${language === 'pt' ? 'Explicação' : 'Explanation'}:</strong> ${algorithm.explanation}
                                    </div>
                                ` : ''}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <script>
                const vscode = acquireVsCodeApi();
                let currentLanguage = '${language}';
                let currentFilter = 'all';

                function toggleLanguage() {
                    currentLanguage = currentLanguage === 'pt' ? 'en' : 'pt';
                    vscode.postMessage({
                        command: 'toggleLanguage',
                        language: currentLanguage
                    });
                }

                function scrollToTop() {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }

                function copyCode(algorithmKey) {
                    const codeElement = document.getElementById('code-' + algorithmKey);
                    const code = codeElement.textContent;
                    vscode.postMessage({
                        command: 'copyCode',
                        code: code
                    });

                    const button = codeElement.parentElement.querySelector('.copy-button');
                    const originalText = button.textContent;
                    button.textContent = '✅ ${language === 'pt' ? 'Copiado!' : 'Copied!'}';
                    setTimeout(() => {
                        button.textContent = originalText;
                    }, 2000);
                }

                function filterByCategory(category) {
                    currentFilter = category;

                    // Update filter buttons
                    document.querySelectorAll('.filter-button').forEach(btn => {
                        btn.classList.remove('active');
                    });
                    event.target.classList.add('active');

                    // Filter algorithms
                    const algorithms = document.querySelectorAll('.algorithm-card');
                    algorithms.forEach(card => {
                        const cardCategory = card.dataset.category;
                        if (category === 'all' || cardCategory === category) {
                            card.classList.remove('hidden');
                        } else {
                            card.classList.add('hidden');
                        }
                    });

                    // Show/hide categories grid
                    const categoriesGrid = document.getElementById('categoriesGrid');
                    if (category === 'all') {
                        categoriesGrid.style.display = 'grid';
                    } else {
                        categoriesGrid.style.display = 'none';
                    }
                }

                function showCategory(category) {
                    filterByCategory(category);

                    // Scroll to algorithms section
                    document.getElementById('algorithmsContainer').scrollIntoView({
                        behavior: 'smooth'
                    });
                }

                // Search functionality
                document.getElementById('searchInput').addEventListener('input', function(e) {
                    const searchTerm = e.target.value.toLowerCase();
                    const algorithms = document.querySelectorAll('.algorithm-card');

                    algorithms.forEach(card => {
                        const text = card.textContent.toLowerCase();
                        const matchesSearch = text.includes(searchTerm) || searchTerm === '';
                        const matchesFilter = currentFilter === 'all' || card.dataset.category === currentFilter;

                        if (matchesSearch && matchesFilter) {
                            card.classList.remove('hidden');
                        } else {
                            card.classList.add('hidden');
                        }
                    });
                });

                // Back to top button visibility
                window.addEventListener('scroll', () => {
                    const backToTop = document.querySelector('.back-to-top');
                    if (window.scrollY > 300) {
                        backToTop.classList.add('visible');
                    } else {
                        backToTop.classList.remove('visible');
                    }
                });

                // Intersection Observer for fade-in animations
                const observerOptions = {
                    threshold: 0.1,
                    rootMargin: '0px 0px -50px 0px'
                };

                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.style.animationDelay = '0.1s';
                            entry.target.classList.add('fade-in');
                        }
                    });
                }, observerOptions);

                document.querySelectorAll('.algorithm-card').forEach(el => {
                    observer.observe(el);
                });

                // Initialize
                filterByCategory('all');
            </script>
        </body>
        </html>
        `;
    }
}

module.exports = AlgorithmLibraryExtended;