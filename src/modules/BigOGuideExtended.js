const vscode = require('vscode');

class BigOGuideExtended {
    static content = {
        pt: {
            title: '📚 Guia Completo de Notação Big O',
            subtitle: 'Entendendo Complexidade de Algoritmos',
            languageToggle: 'English',
            sections: {
                intro: {
                    title: 'O que é a Notação Big O?',
                    content: `
                        A notação Big O descreve o limite superior da complexidade temporal de um algoritmo,
                        representando como o tempo de execução cresce conforme o tamanho da entrada aumenta.
                        É uma ferramenta fundamental para analisar e comparar a eficiência de algoritmos.

                        <strong>Por que é importante?</strong>
                        <ul>
                            <li>Permite comparar algoritmos independentemente do hardware</li>
                            <li>Ajuda a prever o comportamento com grandes volumes de dados</li>
                            <li>Orienta na escolha da solução mais eficiente</li>
                            <li>É essencial em entrevistas técnicas</li>
                        </ul>
                    `
                },
                complexities: {
                    'O(1)': {
                        title: 'O(1) - Tempo Constante',
                        description: 'O algoritmo executa na mesma quantidade de tempo, independentemente do tamanho da entrada.',
                        examples: [
                            {
                                title: 'Acesso a Array por Índice',
                                code: `function getFirstElement(array) {
    return array[0]; // Sempre O(1)
}

function getElement(array, index) {
    return array[index]; // Sempre O(1)
}`,
                                explanation: 'Acessar um elemento por índice é sempre O(1) porque o endereço de memória é calculado diretamente.'
                            },
                            {
                                title: 'Operações em Hash Map',
                                code: `const map = new Map();
map.set('key', 'value'); // O(1)
const value = map.get('key'); // O(1)
map.delete('key'); // O(1)`,
                                explanation: 'Hash maps oferecem acesso O(1) através de funções de hash.'
                            },
                            {
                                title: 'Operações Matemáticas Simples',
                                code: `function sum(a, b) {
    return a + b; // O(1)
}

function isEven(n) {
    return n % 2 === 0; // O(1)
}`,
                                explanation: 'Operações aritméticas básicas são sempre O(1).'
                            }
                        ],
                        tips: [
                            'Prefira estruturas que oferecem acesso O(1) quando possível',
                            'Cache resultados para evitar recálculos',
                            'Use índices diretos ao invés de busca sequencial'
                        ]
                    },
                    'O(log n)': {
                        title: 'O(log n) - Tempo Logarítmico',
                        description: 'O tempo de execução cresce logaritmicamente com o tamanho da entrada. Muito eficiente.',
                        examples: [
                            {
                                title: 'Busca Binária',
                                code: `function binarySearch(array, target) {
    let left = 0, right = array.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        if (array[mid] === target) {
            return mid;
        } else if (array[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;
}`,
                                explanation: 'A cada iteração, eliminamos metade dos elementos possíveis.'
                            },
                            {
                                title: 'Árvore Binária de Busca',
                                code: `class BST {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }

    search(target) {
        if (this.value === target) return true;

        if (target < this.value && this.left) {
            return this.left.search(target);
        } else if (target > this.value && this.right) {
            return this.right.search(target);
        }

        return false;
    }
}`,
                                explanation: 'Em uma BST balanceada, descartamos metade da árvore a cada nível.'
                            },
                            {
                                title: 'Heap Operations',
                                code: `class MinHeap {
    constructor() {
        this.heap = [];
    }

    insert(value) {
        this.heap.push(value);
        this.heapifyUp(this.heap.length - 1); // O(log n)
    }

    extractMin() {
        if (this.heap.length === 0) return null;

        const min = this.heap[0];
        const last = this.heap.pop();

        if (this.heap.length > 0) {
            this.heap[0] = last;
            this.heapifyDown(0); // O(log n)
        }

        return min;
    }
}`,
                                explanation: 'Operações de heap mantêm a propriedade através de O(log n) níveis.'
                            }
                        ],
                        tips: [
                            'Busca binária requer dados ordenados',
                            'Árvores balanceadas mantêm performance O(log n)',
                            'Algoritmos divide-and-conquer frequentemente são O(log n) ou O(n log n)'
                        ]
                    },
                    'O(n)': {
                        title: 'O(n) - Tempo Linear',
                        description: 'O tempo de execução cresce proporcionalmente ao tamanho da entrada.',
                        examples: [
                            {
                                title: 'Busca Linear',
                                code: `function linearSearch(array, target) {
    for (let i = 0; i < array.length; i++) {
        if (array[i] === target) {
            return i;
        }
    }
    return -1;
}`,
                                explanation: 'No pior caso, precisamos verificar todos os elementos.'
                            },
                            {
                                title: 'Encontrar Máximo/Mínimo',
                                code: `function findMax(array) {
    let max = array[0];
    for (let i = 1; i < array.length; i++) {
        if (array[i] > max) {
            max = array[i];
        }
    }
    return max;
}`,
                                explanation: 'Precisamos examinar cada elemento uma vez.'
                            },
                            {
                                title: 'Soma de Array',
                                code: `function sumArray(array) {
    let sum = 0;
    for (const num of array) {
        sum += num;
    }
    return sum;
}

// Usando reduce (também O(n))
function sumArrayReduce(array) {
    return array.reduce((sum, num) => sum + num, 0);
}`,
                                explanation: 'Operações que processam cada elemento são O(n).'
                            },
                            {
                                title: 'Contagem de Frequência',
                                code: `function countFrequency(array) {
    const frequency = {};

    for (const item of array) {
        frequency[item] = (frequency[item] || 0) + 1;
    }

    return frequency;
}`,
                                explanation: 'Iteramos por todos os elementos uma vez.'
                            }
                        ],
                        tips: [
                            'Inevitável quando todos os elementos devem ser processados',
                            'Otimize o trabalho dentro do loop',
                            'Considere early termination quando possível'
                        ]
                    },
                    'O(n log n)': {
                        title: 'O(n log n) - Tempo Linearítmico',
                        description: 'Comum em algoritmos de ordenação eficientes e problemas divide-and-conquer.',
                        examples: [
                            {
                                title: 'Merge Sort',
                                code: `function mergeSort(array) {
    if (array.length <= 1) return array;

    const mid = Math.floor(array.length / 2);
    const left = mergeSort(array.slice(0, mid));
    const right = mergeSort(array.slice(mid));

    return merge(left, right);
}

function merge(left, right) {
    const result = [];
    let i = 0, j = 0;

    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) {
            result.push(left[i++]);
        } else {
            result.push(right[j++]);
        }
    }

    return result.concat(left.slice(i)).concat(right.slice(j));
}`,
                                explanation: 'Dividimos o array log n vezes, cada merge é O(n).'
                            },
                            {
                                title: 'Quick Sort (caso médio)',
                                code: `function quickSort(array, low = 0, high = array.length - 1) {
    if (low < high) {
        const pivotIndex = partition(array, low, high);

        quickSort(array, low, pivotIndex - 1);
        quickSort(array, pivotIndex + 1, high);
    }

    return array;
}

function partition(array, low, high) {
    const pivot = array[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
        if (array[j] <= pivot) {
            i++;
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    [array[i + 1], array[high]] = [array[high], array[i + 1]];
    return i + 1;
}`,
                                explanation: 'No caso médio, dividimos em log n níveis, cada partição é O(n).'
                            },
                            {
                                title: 'Heap Sort',
                                code: `function heapSort(array) {
    buildMaxHeap(array);

    for (let i = array.length - 1; i > 0; i--) {
        [array[0], array[i]] = [array[i], array[0]];
        heapify(array, 0, i);
    }

    return array;
}

function buildMaxHeap(array) {
    const n = array.length;
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        heapify(array, i, n);
    }
}

function heapify(array, rootIndex, heapSize) {
    let largest = rootIndex;
    const left = 2 * rootIndex + 1;
    const right = 2 * rootIndex + 2;

    if (left < heapSize && array[left] > array[largest]) {
        largest = left;
    }

    if (right < heapSize && array[right] > array[largest]) {
        largest = right;
    }

    if (largest !== rootIndex) {
        [array[rootIndex], array[largest]] = [array[largest], array[rootIndex]];
        heapify(array, largest, heapSize);
    }
}`,
                                explanation: 'Construir heap é O(n), extrair n elementos é n × O(log n).'
                            }
                        ],
                        tips: [
                            'Merge sort é estável e sempre O(n log n)',
                            'Quick sort pode degradar para O(n²) no pior caso',
                            'Heap sort é in-place mas não estável'
                        ]
                    },
                    'O(n²)': {
                        title: 'O(n²) - Tempo Quadrático',
                        description: 'O tempo de execução cresce quadraticamente. Ineficiente para grandes entradas.',
                        examples: [
                            {
                                title: 'Bubble Sort',
                                code: `function bubbleSort(array) {
    const n = array.length;

    for (let i = 0; i < n - 1; i++) {
        let swapped = false;

        for (let j = 0; j < n - i - 1; j++) {
            if (array[j] > array[j + 1]) {
                [array[j], array[j + 1]] = [array[j + 1], array[j]];
                swapped = true;
            }
        }

        if (!swapped) break; // Otimização: já ordenado
    }

    return array;
}`,
                                explanation: 'Dois loops aninhados sobre o array resultam em O(n²).'
                            },
                            {
                                title: 'Selection Sort',
                                code: `function selectionSort(array) {
    const n = array.length;

    for (let i = 0; i < n - 1; i++) {
        let minIndex = i;

        for (let j = i + 1; j < n; j++) {
            if (array[j] < array[minIndex]) {
                minIndex = j;
            }
        }

        if (minIndex !== i) {
            [array[i], array[minIndex]] = [array[minIndex], array[i]];
        }
    }

    return array;
}`,
                                explanation: 'Para cada posição, procuramos o menor elemento no resto do array.'
                            },
                            {
                                title: 'Insertion Sort',
                                code: `function insertionSort(array) {
    for (let i = 1; i < array.length; i++) {
        const key = array[i];
        let j = i - 1;

        while (j >= 0 && array[j] > key) {
            array[j + 1] = array[j];
            j--;
        }

        array[j + 1] = key;
    }

    return array;
}`,
                                explanation: 'No pior caso, cada inserção requer mover todos os elementos anteriores.'
                            },
                            {
                                title: 'Verificação de Duplicatas (Naive)',
                                code: `function hasDuplicatesNaive(array) {
    for (let i = 0; i < array.length; i++) {
        for (let j = i + 1; j < array.length; j++) {
            if (array[i] === array[j]) {
                return true;
            }
        }
    }
    return false;
}

// Versão otimizada O(n) usando Set
function hasDuplicatesOptimized(array) {
    const seen = new Set();
    for (const item of array) {
        if (seen.has(item)) return true;
        seen.add(item);
    }
    return false;
}`,
                                explanation: 'Comparação de todos os pares vs. uso de Set para tracking.'
                            }
                        ],
                        tips: [
                            'Evite loops aninhados quando possível',
                            'Use estruturas de dados eficientes (Set, Map)',
                            'Considere algoritmos de ordenação O(n log n)',
                            'Para pequenos arrays, pode ser aceitável'
                        ]
                    },
                    'O(n³)': {
                        title: 'O(n³) - Tempo Cúbico',
                        description: 'Três loops aninhados. Raramente aceitável exceto para problemas muito pequenos.',
                        examples: [
                            {
                                title: 'Multiplicação de Matrix (Naive)',
                                code: `function matrixMultiply(A, B) {
    const rows = A.length;
    const cols = B[0].length;
    const common = A[0].length;

    const result = Array(rows).fill(null).map(() => Array(cols).fill(0));

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            for (let k = 0; k < common; k++) {
                result[i][j] += A[i][k] * B[k][j];
            }
        }
    }

    return result;
}`,
                                explanation: 'Três loops aninhados para calcular cada elemento da matriz resultado.'
                            },
                            {
                                title: 'Floyd-Warshall (Shortest Path)',
                                code: `function floydWarshall(graph) {
    const n = graph.length;
    const dist = graph.map(row => [...row]); // Cópia da matriz

    for (let k = 0; k < n; k++) {
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                if (dist[i][k] + dist[k][j] < dist[i][j]) {
                    dist[i][j] = dist[i][k] + dist[k][j];
                }
            }
        }
    }

    return dist;
}`,
                                explanation: 'Algoritmo para encontrar menores caminhos entre todos os pares de vértices.'
                            },
                            {
                                title: 'Three Sum Problem (Naive)',
                                code: `function threeSumNaive(nums, target) {
    const result = [];
    const n = nums.length;

    for (let i = 0; i < n - 2; i++) {
        for (let j = i + 1; j < n - 1; j++) {
            for (let k = j + 1; k < n; k++) {
                if (nums[i] + nums[j] + nums[k] === target) {
                    result.push([nums[i], nums[j], nums[k]]);
                }
            }
        }
    }

    return result;
}

// Versão otimizada O(n²)
function threeSumOptimized(nums, target) {
    nums.sort((a, b) => a - b);
    const result = [];

    for (let i = 0; i < nums.length - 2; i++) {
        if (i > 0 && nums[i] === nums[i - 1]) continue;

        let left = i + 1;
        let right = nums.length - 1;

        while (left < right) {
            const sum = nums[i] + nums[left] + nums[right];

            if (sum === target) {
                result.push([nums[i], nums[left], nums[right]]);
                while (left < right && nums[left] === nums[left + 1]) left++;
                while (left < right && nums[right] === nums[right - 1]) right--;
                left++;
                right--;
            } else if (sum < target) {
                left++;
            } else {
                right--;
            }
        }
    }

    return result;
}`,
                                explanation: 'Abordagem naive vs. otimizada usando two pointers.'
                            }
                        ],
                        tips: [
                            'Raramente justificável para grandes entradas',
                            'Procure por otimizações algorítmicas',
                            'Use programação dinâmica quando aplicável',
                            'Considere aproximações para problemas muito complexos'
                        ]
                    },
                    'O(2^n)': {
                        title: 'O(2^n) - Tempo Exponencial',
                        description: 'Extremamente ineficiente. Tempo de execução dobra a cada elemento adicional.',
                        examples: [
                            {
                                title: 'Fibonacci Recursivo (Naive)',
                                code: `function fibonacciNaive(n) {
    if (n <= 1) return n;
    return fibonacciNaive(n - 1) + fibonacciNaive(n - 2);
}

// Versão otimizada com memoização O(n)
function fibonacciMemo(n, memo = {}) {
    if (n in memo) return memo[n];
    if (n <= 1) return n;

    memo[n] = fibonacciMemo(n - 1, memo) + fibonacciMemo(n - 2, memo);
    return memo[n];
}

// Versão iterativa O(n)
function fibonacciIterative(n) {
    if (n <= 1) return n;

    let a = 0, b = 1;
    for (let i = 2; i <= n; i++) {
        [a, b] = [b, a + b];
    }

    return b;
}`,
                                explanation: 'Recursão naive recalcula os mesmos valores múltiplas vezes.'
                            },
                            {
                                title: 'Subset Generation',
                                code: `function generateSubsets(nums) {
    const result = [];

    function backtrack(start, currentSubset) {
        result.push([...currentSubset]);

        for (let i = start; i < nums.length; i++) {
            currentSubset.push(nums[i]);
            backtrack(i + 1, currentSubset);
            currentSubset.pop();
        }
    }

    backtrack(0, []);
    return result;
}`,
                                explanation: 'Gera todos os 2^n subconjuntos possíveis.'
                            },
                            {
                                title: 'Tower of Hanoi',
                                code: `function towerOfHanoi(n, source, destination, auxiliary) {
    if (n === 1) {
        console.log(\`Move disk 1 from \${source} to \${destination}\`);
        return 1;
    }

    let moves = 0;
    moves += towerOfHanoi(n - 1, source, auxiliary, destination);
    console.log(\`Move disk \${n} from \${source} to \${destination}\`);
    moves += 1;
    moves += towerOfHanoi(n - 1, auxiliary, destination, source);

    return moves;
}`,
                                explanation: 'Número de movimentos necessários é 2^n - 1.'
                            }
                        ],
                        tips: [
                            'Use memoização para evitar recálculos',
                            'Considere programação dinâmica',
                            'Procure por padrões que possam ser otimizados',
                            'Inviável para n > 30 em geral'
                        ]
                    },
                    'O(n!)': {
                        title: 'O(n!) - Tempo Fatorial',
                        description: 'A pior complexidade comum. Tempo cresce fatorialmente.',
                        examples: [
                            {
                                title: 'Permutações (Brute Force)',
                                code: `function generatePermutations(array) {
    if (array.length <= 1) return [array];

    const result = [];

    for (let i = 0; i < array.length; i++) {
        const current = array[i];
        const remaining = array.slice(0, i).concat(array.slice(i + 1));
        const perms = generatePermutations(remaining);

        for (const perm of perms) {
            result.push([current, ...perm]);
        }
    }

    return result;
}`,
                                explanation: 'Gera todas as n! permutações possíveis.'
                            },
                            {
                                title: 'Traveling Salesman (Brute Force)',
                                code: `function tspBruteForce(cities, distances) {
    const n = cities.length;
    let minDistance = Infinity;
    let bestRoute = [];

    function calculateDistance(route) {
        let total = 0;
        for (let i = 0; i < route.length - 1; i++) {
            total += distances[route[i]][route[i + 1]];
        }
        total += distances[route[route.length - 1]][route[0]]; // Return to start
        return total;
    }

    function permute(arr, start = 1) { // Fix first city
        if (start === arr.length) {
            const distance = calculateDistance(arr);
            if (distance < minDistance) {
                minDistance = distance;
                bestRoute = [...arr];
            }
            return;
        }

        for (let i = start; i < arr.length; i++) {
            [arr[start], arr[i]] = [arr[i], arr[start]];
            permute(arr, start + 1);
            [arr[start], arr[i]] = [arr[i], arr[start]]; // backtrack
        }
    }

    const route = Array.from({length: n}, (_, i) => i);
    permute(route);

    return { distance: minDistance, route: bestRoute };
}`,
                                explanation: 'Testa todas as (n-1)! rotas possíveis.'
                            }
                        ],
                        tips: [
                            'Use heurísticas para problemas grandes',
                            'Considere algoritmos de aproximação',
                            'Programação dinâmica com bitmask pode ajudar',
                            'Inviável para n > 10-12 em geral'
                        ]
                    }
                },
                dataStructures: {
                    title: 'Complexidade de Estruturas de Dados',
                    content: {
                        array: {
                            title: 'Array',
                            operations: {
                                'Acesso': 'O(1)',
                                'Busca': 'O(n)',
                                'Inserção': 'O(n)',
                                'Remoção': 'O(n)'
                            }
                        },
                        linkedList: {
                            title: 'Lista Ligada',
                            operations: {
                                'Acesso': 'O(n)',
                                'Busca': 'O(n)',
                                'Inserção': 'O(1)',
                                'Remoção': 'O(1)'
                            }
                        },
                        stack: {
                            title: 'Pilha',
                            operations: {
                                'Push': 'O(1)',
                                'Pop': 'O(1)',
                                'Peek': 'O(1)',
                                'Busca': 'O(n)'
                            }
                        },
                        queue: {
                            title: 'Fila',
                            operations: {
                                'Enqueue': 'O(1)',
                                'Dequeue': 'O(1)',
                                'Front': 'O(1)',
                                'Busca': 'O(n)'
                            }
                        },
                        hashMap: {
                            title: 'Hash Map',
                            operations: {
                                'Acesso': 'O(1)',
                                'Inserção': 'O(1)',
                                'Remoção': 'O(1)',
                                'Busca': 'O(1)'
                            }
                        },
                        binaryTree: {
                            title: 'Árvore Binária de Busca',
                            operations: {
                                'Busca': 'O(log n)',
                                'Inserção': 'O(log n)',
                                'Remoção': 'O(log n)',
                                'Travessia': 'O(n)'
                            }
                        },
                        heap: {
                            title: 'Heap',
                            operations: {
                                'Find Min/Max': 'O(1)',
                                'Inserção': 'O(log n)',
                                'Remoção': 'O(log n)',
                                'Build Heap': 'O(n)'
                            }
                        }
                    }
                },
                spaceComplexity: {
                    title: 'Complexidade de Espaço',
                    content: `
                        <p>A complexidade de espaço mede a quantidade de memória adicional que um algoritmo usa em relação ao tamanho da entrada.</p>

                        <h3>Tipos de Espaço:</h3>
                        <ul>
                            <li><strong>Espaço Auxiliar:</strong> Memória extra usada pelo algoritmo</li>
                            <li><strong>Espaço de Entrada:</strong> Memória para armazenar a entrada</li>
                            <li><strong>Espaço Total:</strong> Soma dos dois anteriores</li>
                        </ul>

                        <h3>Exemplos:</h3>
                        <div class="example">
                            <h4>O(1) - Espaço Constante</h4>
                            <pre><code>function swap(arr, i, j) {
    let temp = arr[i];  // O(1) espaço adicional
    arr[i] = arr[j];
    arr[j] = temp;
}</code></pre>
                        </div>

                        <div class="example">
                            <h4>O(n) - Espaço Linear</h4>
                            <pre><code>function reverseArray(arr) {
    let reversed = [];  // O(n) espaço adicional
    for (let i = arr.length - 1; i >= 0; i--) {
                        reversed.push(arr[i]);
    }
    return reversed;
}</code></pre>
                        </div>

                        <div class="example">
                            <h4>O(log n) - Espaço Logarítmico</h4>
                            <pre><code>function binarySearchRecursive(arr, target, left = 0, right = arr.length - 1) {
    if (left > right) return -1;

    let mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;

    if (arr[mid] > target) {
        return binarySearchRecursive(arr, target, left, mid - 1);
    } else {
        return binarySearchRecursive(arr, target, mid + 1, right);
    }
    // Pilha de recursão cresce O(log n)
}</code></pre>
                        </div>
                    `
                },
                practicalTips: {
                    title: 'Dicas Práticas de Otimização',
                    tips: [
                        {
                            title: 'Escolha da Estrutura de Dados',
                            content: `
                                <ul>
                                    <li><strong>Use Arrays</strong> quando precisar de acesso por índice</li>
                                    <li><strong>Use Hash Maps</strong> para lookups rápidos</li>
                                    <li><strong>Use Sets</strong> para verificar existência</li>
                                    <li><strong>Use Heaps</strong> para prioridades</li>
                                    <li><strong>Use Tries</strong> para buscas de prefixo</li>
                                </ul>
                            `
                        },
                        {
                            title: 'Técnicas de Otimização',
                            content: `
                                <ul>
                                    <li><strong>Memoização:</strong> Cache resultados de funções caras</li>
                                    <li><strong>Two Pointers:</strong> Reduza O(n²) para O(n)</li>
                                    <li><strong>Sliding Window:</strong> Para problemas de substring</li>
                                    <li><strong>Binary Search:</strong> Para dados ordenados</li>
                                    <li><strong>Divide and Conquer:</strong> Quebre o problema</li>
                                </ul>
                            `
                        },
                        {
                            title: 'Evitar Armadilhas Comuns',
                            content: `
                                <ul>
                                    <li><strong>Loops aninhados desnecessários</strong></li>
                                    <li><strong>Recálculo de valores</strong></li>
                                    <li><strong>Uso inadequado de estruturas</strong></li>
                                    <li><strong>Não considerar casos edge</strong></li>
                                    <li><strong>Otimização prematura</strong></li>
                                </ul>
                            `
                        }
                    ]
                },
                realWorldExamples: {
                    title: 'Exemplos do Mundo Real',
                    examples: [
                        {
                            title: 'Sistemas de Busca',
                            content: 'Google usa algoritmos O(log n) para busca em índices massivos.'
                        },
                        {
                            title: 'Redes Sociais',
                            content: 'Facebook usa grafos e algoritmos O(n log n) para feed de notícias.'
                        },
                        {
                            title: 'Sistemas de Recomendação',
                            content: 'Netflix otimiza algoritmos para reduzir de O(n²) para O(n log n).'
                        },
                        {
                            title: 'Bancos de Dados',
                            content: 'B-trees garantem operações O(log n) em bancos relacionais.'
                        }
                    ]
                }
            }
        },
        en: {
            title: '📚 Complete Big O Notation Guide',
            subtitle: 'Understanding Algorithm Complexity',
            languageToggle: 'Português',
            sections: {
                intro: {
                    title: 'What is Big O Notation?',
                    content: `
                        Big O notation describes the upper bound of an algorithm's time complexity,
                        representing how runtime grows as input size increases.
                        It's a fundamental tool for analyzing and comparing algorithm efficiency.

                        <strong>Why is it important?</strong>
                        <ul>
                            <li>Allows algorithm comparison independent of hardware</li>
                            <li>Helps predict behavior with large datasets</li>
                            <li>Guides choosing the most efficient solution</li>
                            <li>Essential for technical interviews</li>
                        </ul>
                    `
                },
                complexities: {
                    'O(1)': {
                        title: 'O(1) - Constant Time',
                        description: 'The algorithm executes in the same amount of time regardless of input size.',
                        examples: [
                            {
                                title: 'Array Access by Index',
                                code: `function getFirstElement(array) {
    return array[0]; // Always O(1)
}

function getElement(array, index) {
    return array[index]; // Always O(1)
}`,
                                explanation: 'Accessing an element by index is always O(1) because the memory address is calculated directly.'
                            },
                            {
                                title: 'Hash Map Operations',
                                code: `const map = new Map();
map.set('key', 'value'); // O(1)
const value = map.get('key'); // O(1)
map.delete('key'); // O(1)`,
                                explanation: 'Hash maps provide O(1) access through hash functions.'
                            },
                            {
                                title: 'Simple Mathematical Operations',
                                code: `function sum(a, b) {
    return a + b; // O(1)
}

function isEven(n) {
    return n % 2 === 0; // O(1)
}`,
                                explanation: 'Basic arithmetic operations are always O(1).'
                            }
                        ],
                        tips: [
                            'Prefer structures that offer O(1) access when possible',
                            'Cache results to avoid recalculations',
                            'Use direct indices instead of sequential search'
                        ]
                    },
                    'O(log n)': {
                        title: 'O(log n) - Logarithmic Time',
                        description: 'Runtime grows logarithmically with input size. Very efficient.',
                        examples: [
                            {
                                title: 'Binary Search',
                                code: `function binarySearch(array, target) {
    let left = 0, right = array.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        if (array[mid] === target) {
            return mid;
        } else if (array[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;
}`,
                                explanation: 'Each iteration eliminates half of the possible elements.'
                            }
                        ],
                        tips: [
                            'Binary search requires sorted data',
                            'Balanced trees maintain O(log n) performance',
                            'Divide-and-conquer algorithms are often O(log n) or O(n log n)'
                        ]
                    }
                    // ... other complexities would follow the same pattern
                }
            }
        }
    };

    static createOrShow(extensionUri) {
        const panel = vscode.window.createWebviewPanel(
            'bigOGuideExtended',
            '📚 Big O Notation Guide',
            vscode.ViewColumn.One,
            {
                enableScripts: true,
                retainContextWhenHidden: true
            }
        );

        panel.webview.html = BigOGuideExtended.getExtendedGuideHTML();

        // Handle messages from webview
        panel.webview.onDidReceiveMessage(message => {
            switch (message.command) {
                case 'toggleLanguage':
                    panel.webview.html = BigOGuideExtended.getExtendedGuideHTML(message.language);
                    break;
            }
        });
    }

    static getExtendedGuideHTML(language = 'pt') {
        const content = BigOGuideExtended.content[language];

        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Big O Guide Extended</title>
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
                    max-width: 1200px;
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

                .nav-menu {
                    display: flex;
                    justify-content: center;
                    flex-wrap: wrap;
                    gap: 15px;
                    margin-bottom: 40px;
                    padding: 20px;
                    background: rgba(45, 45, 45, 0.8);
                    border-radius: 15px;
                    backdrop-filter: blur(10px);
                }

                .nav-item {
                    padding: 12px 24px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    text-decoration: none;
                    border-radius: 25px;
                    transition: all 0.3s ease;
                    font-weight: 500;
                    text-align: center;
                    min-width: 120px;
                }

                .nav-item:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 10px 25px rgba(102, 126, 234, 0.4);
                    color: white;
                    text-decoration: none;
                }

                .complexity-section {
                    background: linear-gradient(135deg, #2d2d2d 0%, #3d3d3d 100%);
                    padding: 30px;
                    margin: 30px 0;
                    border-radius: 15px;
                    border-left: 5px solid #667eea;
                    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
                    transition: all 0.3s ease;
                    position: relative;
                    overflow: hidden;
                }

                .complexity-section::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: -100%;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.05), transparent);
                    transition: left 0.5s ease;
                }

                .complexity-section:hover::before {
                    left: 100%;
                }

                .complexity-section:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4);
                }

                .complexity-section h2 {
                    margin-bottom: 20px;
                    font-size: 1.8em;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }

                .complexity-badge {
                    font-size: 0.7em;
                    padding: 5px 12px;
                    border-radius: 20px;
                    font-weight: bold;
                }

                .excellent {
                    color: #4caf50;
                    background: rgba(76, 175, 80, 0.2);
                }
                .good {
                    color: #ffeb3b;
                    background: rgba(255, 235, 59, 0.2);
                }
                .fair {
                    color: #ff9800;
                    background: rgba(255, 152, 0, 0.2);
                }
                .bad {
                    color: #f44336;
                    background: rgba(244, 67, 54, 0.2);
                }
                .horrible {
                    color: #9c27b0;
                    background: rgba(156, 39, 176, 0.2);
                }

                .code-example {
                    background: linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%);
                    padding: 20px;
                    border-radius: 10px;
                    font-family: 'Fira Code', 'Courier New', monospace;
                    margin: 15px 0;
                    border: 1px solid #444;
                    position: relative;
                    overflow-x: auto;
                }

                .code-example::before {
                    content: '< / >';
                    position: absolute;
                    top: 10px;
                    right: 15px;
                    color: #667eea;
                    font-size: 0.8em;
                    opacity: 0.6;
                }

                .example-title {
                    color: #667eea;
                    font-weight: bold;
                    margin-bottom: 10px;
                    font-size: 1.1em;
                }

                .example-explanation {
                    background: rgba(102, 126, 234, 0.1);
                    padding: 15px;
                    border-radius: 8px;
                    margin-top: 15px;
                    border-left: 3px solid #667eea;
                    font-style: italic;
                }

                .performance-table {
                    width: 100%;
                    border-collapse: collapse;
                    margin: 25px 0;
                    background: linear-gradient(135deg, #2d2d2d 0%, #3d3d3d 100%);
                    border-radius: 10px;
                    overflow: hidden;
                    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
                }

                .performance-table th,
                .performance-table td {
                    padding: 15px 20px;
                    text-align: left;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                }

                .performance-table th {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    font-weight: bold;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    font-size: 0.9em;
                }

                .performance-table tr:hover {
                    background: rgba(102, 126, 234, 0.1);
                    transform: scale(1.02);
                    transition: all 0.3s ease;
                }

                .tips-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 20px;
                    margin: 30px 0;
                }

                .tip-card {
                    background: linear-gradient(135deg, #2d2d2d 0%, #3d3d3d 100%);
                    padding: 25px;
                    border-radius: 15px;
                    border: 1px solid #444;
                    transition: all 0.3s ease;
                    position: relative;
                }

                .tip-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 15px 35px rgba(102, 126, 234, 0.2);
                    border-color: #667eea;
                }

                .tip-card h4 {
                    color: #667eea;
                    margin-bottom: 15px;
                    font-size: 1.2em;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }

                .tip-card h4::before {
                    content: '💡';
                    font-size: 1.2em;
                }

                .data-structure-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                    gap: 25px;
                    margin: 30px 0;
                }

                .data-structure-card {
                    background: linear-gradient(135deg, #2d2d2d 0%, #3d3d3d 100%);
                    border-radius: 15px;
                    padding: 25px;
                    border: 1px solid #444;
                    transition: all 0.3s ease;
                    position: relative;
                    overflow: hidden;
                }

                .data-structure-card::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    height: 4px;
                    background: linear-gradient(90deg, #667eea, #764ba2);
                }

                .data-structure-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 15px 35px rgba(102, 126, 234, 0.2);
                }

                .data-structure-title {
                    font-size: 1.3em;
                    font-weight: bold;
                    margin-bottom: 20px;
                    color: #667eea;
                    text-align: center;
                }

                .operation-list {
                    list-style: none;
                }

                .operation-list li {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 10px 0;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                }

                .operation-list li:last-child {
                    border-bottom: none;
                }

                .operation-complexity {
                    font-family: 'Fira Code', monospace;
                    font-weight: bold;
                    padding: 4px 8px;
                    border-radius: 6px;
                    font-size: 0.9em;
                }

                .search-box {
                    width: 100%;
                    max-width: 500px;
                    margin: 20px auto;
                    position: relative;
                }

                .search-input {
                    width: 100%;
                    padding: 15px 50px 15px 20px;
                    background: rgba(45, 45, 45, 0.8);
                    border: 2px solid #444;
                    border-radius: 25px;
                    color: white;
                    font-size: 16px;
                    transition: all 0.3s ease;
                }

                .search-input:focus {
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
                }

                .back-to-top:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 8px 25px rgba(102, 126, 234, 0.6);
                }

                .section-intro {
                    background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
                    padding: 25px;
                    border-radius: 15px;
                    margin-bottom: 30px;
                    border: 1px solid rgba(102, 126, 234, 0.3);
                }

                .comparison-chart {
                    margin: 30px 0;
                    text-align: center;
                }

                .complexity-bar {
                    display: flex;
                    height: 40px;
                    border-radius: 20px;
                    overflow: hidden;
                    margin: 20px 0;
                    box-shadow: inset 0 2px 5px rgba(0, 0, 0, 0.3);
                }

                .complexity-segment {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: bold;
                    font-size: 0.8em;
                    transition: all 0.3s ease;
                }

                .complexity-segment:hover {
                    filter: brightness(1.2);
                    transform: scaleY(1.1);
                }

                @media (max-width: 768px) {
                    .container {
                        padding: 10px;
                    }

                    .header h1 {
                        font-size: 2em;
                    }

                    .nav-menu {
                        flex-direction: column;
                        align-items: center;
                    }

                    .data-structure-grid,
                    .tips-grid {
                        grid-template-columns: 1fr;
                    }

                    .language-toggle {
                        position: static;
                        margin-bottom: 20px;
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

                <div class="search-box fade-in">
                    <input type="text" class="search-input" placeholder="${language === 'pt' ? 'Buscar no guia...' : 'Search in guide...'}" id="searchInput">
                    <span class="search-icon">🔍</span>
                </div>

                <div class="nav-menu fade-in">
                    <a href="#intro" class="nav-item">${language === 'pt' ? 'Introdução' : 'Introduction'}</a>
                    <a href="#complexities" class="nav-item">${language === 'pt' ? 'Complexidades' : 'Complexities'}</a>
                    <a href="#data-structures" class="nav-item">${language === 'pt' ? 'Estruturas' : 'Data Structures'}</a>
                    <a href="#space" class="nav-item">${language === 'pt' ? 'Espaço' : 'Space'}</a>
                    <a href="#tips" class="nav-item">${language === 'pt' ? 'Dicas' : 'Tips'}</a>
                    <a href="#examples" class="nav-item">${language === 'pt' ? 'Exemplos' : 'Examples'}</a>
                </div>

                <div id="intro" class="section-intro fade-in">
                    <h2>${content.sections.intro.title}</h2>
                    <div>${content.sections.intro.content}</div>
                </div>

                <div class="comparison-chart fade-in">
                    <h3>${language === 'pt' ? 'Comparação Visual de Complexidades' : 'Visual Complexity Comparison'}</h3>
                    <div class="complexity-bar">
                        <div class="complexity-segment excellent" style="flex: 1;">O(1)</div>
                        <div class="complexity-segment good" style="flex: 2;">O(log n)</div>
                        <div class="complexity-segment fair" style="flex: 3;">O(n)</div>
                        <div class="complexity-segment bad" style="flex: 4;">O(n log n)</div>
                        <div class="complexity-segment bad" style="flex: 6;">O(n²)</div>
                        <div class="complexity-segment horrible" style="flex: 8;">O(n³)</div>
                        <div class="complexity-segment horrible" style="flex: 10;">O(2^n)</div>
                    </div>
                </div>

                <div id="complexities">
                    ${Object.entries(content.sections.complexities).map(([key, complexity]) => `
                        <div class="complexity-section fade-in" data-complexity="${key}">
                            <h2>
                                ${complexity.title}
                                <span class="complexity-badge ${getComplexityClass(key)}">${getComplexityRating(key, language)}</span>
                            </h2>
                            <p>${complexity.description}</p>

                            ${complexity.examples ? complexity.examples.map(example => `
                                <div class="code-example">
                                    <div class="example-title">${example.title}</div>
                                    <pre><code>${example.code}</code></pre>
                                    <div class="example-explanation">${example.explanation}</div>
                                </div>
                            `).join('') : ''}

                            ${complexity.tips ? `
                                <div class="tip-card">
                                    <h4>${language === 'pt' ? 'Dicas de Otimização' : 'Optimization Tips'}</h4>
                                    <ul>
                                        ${complexity.tips.map(tip => `<li>${tip}</li>`).join('')}
                                    </ul>
                                </div>
                            ` : ''}
                        </div>
                    `).join('')}
                </div>

                <div id="data-structures" class="complexity-section fade-in">
                    <h2>${content.sections.dataStructures.title}</h2>
                    <div class="data-structure-grid">
                        ${Object.entries(content.sections.dataStructures.content).map(([key, ds]) => `
                            <div class="data-structure-card">
                                <div class="data-structure-title">${ds.title}</div>
                                <ul class="operation-list">
                                    ${Object.entries(ds.operations).map(([op, complexity]) => `
                                        <li>
                                            <span>${op}</span>
                                            <span class="operation-complexity ${getComplexityClass(complexity)}">${complexity}</span>
                                        </li>
                                    `).join('')}
                                </ul>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div id="space" class="complexity-section fade-in">
                    <h2>${content.sections.spaceComplexity.title}</h2>
                    <div>${content.sections.spaceComplexity.content}</div>
                </div>

                <div id="tips" class="complexity-section fade-in">
                    <h2>${content.sections.practicalTips.title}</h2>
                    <div class="tips-grid">
                        ${content.sections.practicalTips.tips.map(tip => `
                            <div class="tip-card">
                                <h4>${tip.title}</h4>
                                <div>${tip.content}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div id="examples" class="complexity-section fade-in">
                    <h2>${content.sections.realWorldExamples.title}</h2>
                    <div class="tips-grid">
                        ${content.sections.realWorldExamples.examples.map(example => `
                            <div class="tip-card">
                                <h4>${example.title}</h4>
                                <p>${example.content}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="complexity-section fade-in">
                    <h2>📊 ${language === 'pt' ? 'Tabela de Performance Detalhada' : 'Detailed Performance Table'}</h2>
                    <table class="performance-table">
                        <thead>
                            <tr>
                                <th>${language === 'pt' ? 'Complexidade' : 'Complexity'}</th>
                                <th>n=10</th>
                                <th>n=100</th>
                                <th>n=1,000</th>
                                <th>n=10,000</th>
                                <th>${language === 'pt' ? 'Performance' : 'Performance'}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>O(1)</td>
                                <td>1</td>
                                <td>1</td>
                                <td>1</td>
                                <td>1</td>
                                <td class="excellent">${language === 'pt' ? 'Excelente' : 'Excellent'}</td>
                            </tr>
                            <tr>
                                <td>O(log n)</td>
                                <td>3</td>
                                <td>7</td>
                                <td>10</td>
                                <td>13</td>
                                <td class="excellent">${language === 'pt' ? 'Excelente' : 'Excellent'}</td>
                            </tr>
                            <tr>
                                <td>O(n)</td>
                                <td>10</td>
                                <td>100</td>
                                <td>1,000</td>
                                <td>10,000</td>
                                <td class="good">${language === 'pt' ? 'Bom' : 'Good'}</td>
                            </tr>
                            <tr>
                                <td>O(n log n)</td>
                                <td>33</td>
                                <td>664</td>
                                <td>9,966</td>
                                <td>132,877</td>
                                <td class="fair">${language === 'pt' ? 'Razoável' : 'Fair'}</td>
                            </tr>
                            <tr>
                                <td>O(n²)</td>
                                <td>100</td>
                                <td>10,000</td>
                                <td>1,000,000</td>
                                <td>100,000,000</td>
                                <td class="bad">${language === 'pt' ? 'Ruim' : 'Bad'}</td>
                            </tr>
                            <tr>
                                <td>O(n³)</td>
                                <td>1,000</td>
                                <td>1,000,000</td>
                                <td>1,000,000,000</td>
                                <td>1,000,000,000,000</td>
                                <td class="bad">${language === 'pt' ? 'Ruim' : 'Bad'}</td>
                            </tr>
                            <tr>
                                <td>O(2^n)</td>
                                <td>1,024</td>
                                <td>1.3×10³⁰</td>
                                <td>∞</td>
                                <td>∞</td>
                                <td class="horrible">${language === 'pt' ? 'Terrível' : 'Horrible'}</td>
                            </tr>
                            <tr>
                                <td>O(n!)</td>
                                <td>3,628,800</td>
                                <td>∞</td>
                                <td>∞</td>
                                <td>∞</td>
                                <td class="horrible">${language === 'pt' ? 'Terrível' : 'Horrible'}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <script>
                const vscode = acquireVsCodeApi();
                let currentLanguage = '${language}';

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

                // Search functionality
                document.getElementById('searchInput').addEventListener('input', function(e) {
                    const searchTerm = e.target.value.toLowerCase();
                    const sections = document.querySelectorAll('.complexity-section, .tip-card, .data-structure-card');

                    sections.forEach(section => {
                        const text = section.textContent.toLowerCase();
                        if (text.includes(searchTerm) || searchTerm === '') {
                            section.style.display = 'block';
                            section.style.opacity = '1';
                        } else {
                            section.style.display = 'none';
                        }
                    });
                });

                // Smooth scrolling for navigation
                document.querySelectorAll('.nav-item').forEach(item => {
                    item.addEventListener('click', function(e) {
                        e.preventDefault();
                        const target = document.querySelector(this.getAttribute('href'));
                        if (target) {
                            target.scrollIntoView({ behavior: 'smooth' });
                        }
                    });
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

                document.querySelectorAll('.complexity-section, .tip-card, .data-structure-card').forEach(el => {
                    observer.observe(el);
                });

                // Back to top button visibility
                window.addEventListener('scroll', () => {
                    const backToTop = document.querySelector('.back-to-top');
                    if (window.scrollY > 300) {
                        backToTop.style.opacity = '1';
                        backToTop.style.pointerEvents = 'auto';
                    } else {
                        backToTop.style.opacity = '0';
                        backToTop.style.pointerEvents = 'none';
                    }
                });
            </script>
        </body>
        </html>
        `;
    }
}

function getComplexityClass(complexity) {
    const classes = {
        'O(1)': 'excellent',
        'O(log n)': 'excellent',
        'O(n)': 'good',
        'O(n log n)': 'fair',
        'O(n²)': 'bad',
        'O(n³)': 'bad',
        'O(2^n)': 'horrible',
        'O(n!)': 'horrible'
    };
    return classes[complexity] || 'fair';
}

function getComplexityRating(complexity, language) {
    const ratings = {
        pt: {
            'O(1)': 'Excelente',
            'O(log n)': 'Excelente',
            'O(n)': 'Bom',
            'O(n log n)': 'Razoável',
            'O(n²)': 'Ruim',
            'O(n³)': 'Ruim',
            'O(2^n)': 'Terrível',
            'O(n!)': 'Terrível'
        },
        en: {
            'O(1)': 'Excellent',
            'O(log n)': 'Excellent',
            'O(n)': 'Good',
            'O(n log n)': 'Fair',
            'O(n²)': 'Bad',
            'O(n³)': 'Bad',
            'O(2^n)': 'Horrible',
            'O(n!)': 'Horrible'
        }
    };
    return ratings[language][complexity] || 'Fair';
}

module.exports = BigOGuideExtended;