const vscode = require('vscode');
const SupabaseConnection = require('../database/SupabaseConnection');

class ExerciseLibrary {
    constructor() {
        this.db = new SupabaseConnection();
        this.exerciseTemplates = this.initializeExerciseTemplates();
    }

    initializeExerciseTemplates() {
        return {
            'Logica de algoritmos': [
                {
                    title: 'Primeiro Programa - Hello World',
                    description: 'Escreva um programa que imprima "Hello, World!" na tela.',
                    difficulty_level: 1,
                    complexity_target: 'O(1)',
                    template_code: {
                        javascript: `// Escreva seu código aqui
function helloWorld() {
    // TODO: Implementar função que retorna "Hello, World!"
}`,
                        python: `# Escreva seu código aqui
def hello_world():
    # TODO: Implementar função que retorna "Hello, World!"
    pass`,
                        java: `// Escreva seu código aqui
public class HelloWorld {
    public static String helloWorld() {
        // TODO: Implementar método que retorna "Hello, World!"
        return "";
    }
}`
                    },
                    test_cases: [
                        {
                            input: [],
                            expected_output: 'Hello, World!',
                            description: 'Deve retornar a string "Hello, World!"'
                        }
                    ],
                    solution: {
                        javascript: `function helloWorld() {
    return "Hello, World!";
}`,
                        python: `def hello_world():
    return "Hello, World!"`,
                        java: `public static String helloWorld() {
    return "Hello, World!";
}`
                    },
                    points_value: 10
                },
                {
                    title: 'Soma de Dois Números',
                    description: 'Implemente uma função que recebe dois números e retorna a soma deles.',
                    difficulty_level: 1,
                    complexity_target: 'O(1)',
                    template_code: {
                        javascript: `function soma(a, b) {
    // TODO: Implementar a soma de a + b
}`,
                        python: `def soma(a, b):
    # TODO: Implementar a soma de a + b
    pass`,
                        java: `public static int soma(int a, int b) {
    // TODO: Implementar a soma de a + b
    return 0;
}`
                    },
                    test_cases: [
                        { input: [2, 3], expected_output: 5, description: 'soma(2, 3) deve retornar 5' },
                        { input: [0, 0], expected_output: 0, description: 'soma(0, 0) deve retornar 0' },
                        { input: [-1, 1], expected_output: 0, description: 'soma(-1, 1) deve retornar 0' },
                        { input: [10, -5], expected_output: 5, description: 'soma(10, -5) deve retornar 5' }
                    ],
                    solution: {
                        javascript: `function soma(a, b) {
    return a + b;
}`,
                        python: `def soma(a, b):
    return a + b`,
                        java: `public static int soma(int a, int b) {
    return a + b;
}`
                    },
                    points_value: 15
                },
                {
                    title: 'Número Par ou Ímpar',
                    description: 'Escreva uma função que determine se um número é par ou ímpar.',
                    difficulty_level: 2,
                    complexity_target: 'O(1)',
                    template_code: {
                        javascript: `function ehPar(numero) {
    // TODO: Retornar true se par, false se ímpar
}`,
                        python: `def eh_par(numero):
    # TODO: Retornar True se par, False se ímpar
    pass`,
                        java: `public static boolean ehPar(int numero) {
    // TODO: Retornar true se par, false se ímpar
    return false;
}`
                    },
                    test_cases: [
                        { input: [2], expected_output: true, description: 'ehPar(2) deve retornar true' },
                        { input: [3], expected_output: false, description: 'ehPar(3) deve retornar false' },
                        { input: [0], expected_output: true, description: 'ehPar(0) deve retornar true' },
                        { input: [-4], expected_output: true, description: 'ehPar(-4) deve retornar true' }
                    ],
                    solution: {
                        javascript: `function ehPar(numero) {
    return numero % 2 === 0;
}`,
                        python: `def eh_par(numero):
    return numero % 2 == 0`,
                        java: `public static boolean ehPar(int numero) {
    return numero % 2 == 0;
}`
                    },
                    points_value: 20
                },
                {
                    title: 'Maior de Três Números',
                    description: 'Implemente uma função que encontra o maior entre três números.',
                    difficulty_level: 2,
                    complexity_target: 'O(1)',
                    template_code: {
                        javascript: `function maiorDeTres(a, b, c) {
    // TODO: Retornar o maior entre a, b e c
}`,
                        python: `def maior_de_tres(a, b, c):
    # TODO: Retornar o maior entre a, b e c
    pass`,
                        java: `public static int maiorDeTres(int a, int b, int c) {
    // TODO: Retornar o maior entre a, b e c
    return 0;
}`
                    },
                    test_cases: [
                        { input: [1, 2, 3], expected_output: 3, description: 'maiorDeTres(1, 2, 3) deve retornar 3' },
                        { input: [5, 2, 4], expected_output: 5, description: 'maiorDeTres(5, 2, 4) deve retornar 5' },
                        { input: [1, 5, 3], expected_output: 5, description: 'maiorDeTres(1, 5, 3) deve retornar 5' },
                        { input: [7, 7, 7], expected_output: 7, description: 'maiorDeTres(7, 7, 7) deve retornar 7' }
                    ],
                    solution: {
                        javascript: `function maiorDeTres(a, b, c) {
    return Math.max(a, b, c);
}`,
                        python: `def maior_de_tres(a, b, c):
    return max(a, b, c)`,
                        java: `public static int maiorDeTres(int a, int b, int c) {
    return Math.max(Math.max(a, b), c);
}`
                    },
                    points_value: 25
                }
            ],
            'Estruturas de dados 1': [
                {
                    title: 'Busca Linear em Array',
                    description: 'Implemente uma função de busca linear que encontra um elemento em um array.',
                    difficulty_level: 2,
                    complexity_target: 'O(n)',
                    template_code: {
                        javascript: `function buscaLinear(array, elemento) {
    // TODO: Retornar o índice do elemento ou -1 se não encontrado
}`,
                        python: `def busca_linear(array, elemento):
    # TODO: Retornar o índice do elemento ou -1 se não encontrado
    pass`,
                        java: `public static int buscaLinear(int[] array, int elemento) {
    // TODO: Retornar o índice do elemento ou -1 se não encontrado
    return -1;
}`
                    },
                    test_cases: [
                        { input: [[1, 2, 3, 4, 5], 3], expected_output: 2, description: 'Deve encontrar 3 no índice 2' },
                        { input: [[1, 2, 3, 4, 5], 6], expected_output: -1, description: 'Deve retornar -1 para elemento não encontrado' },
                        { input: [[], 1], expected_output: -1, description: 'Deve retornar -1 para array vazio' }
                    ],
                    solution: {
                        javascript: `function buscaLinear(array, elemento) {
    for (let i = 0; i < array.length; i++) {
        if (array[i] === elemento) {
            return i;
        }
    }
    return -1;
}`,
                        python: `def busca_linear(array, elemento):
    for i in range(len(array)):
        if array[i] == elemento:
            return i
    return -1`,
                        java: `public static int buscaLinear(int[] array, int elemento) {
    for (int i = 0; i < array.length; i++) {
        if (array[i] == elemento) {
            return i;
        }
    }
    return -1;
}`
                    },
                    points_value: 30
                },
                {
                    title: 'Implementar Pilha (Stack)',
                    description: 'Implemente uma estrutura de dados pilha com operações push, pop e peek.',
                    difficulty_level: 3,
                    complexity_target: 'O(1)',
                    template_code: {
                        javascript: `class Pilha {
    constructor() {
        // TODO: Inicializar a pilha
    }

    push(elemento) {
        // TODO: Adicionar elemento ao topo da pilha
    }

    pop() {
        // TODO: Remover e retornar elemento do topo
    }

    peek() {
        // TODO: Retornar elemento do topo sem remover
    }

    isEmpty() {
        // TODO: Verificar se a pilha está vazia
    }
}`,
                        python: `class Pilha:
    def __init__(self):
        # TODO: Inicializar a pilha
        pass

    def push(self, elemento):
        # TODO: Adicionar elemento ao topo da pilha
        pass

    def pop(self):
        # TODO: Remover e retornar elemento do topo
        pass

    def peek(self):
        # TODO: Retornar elemento do topo sem remover
        pass

    def is_empty(self):
        # TODO: Verificar se a pilha está vazia
        pass`
                    },
                    test_cases: [
                        {
                            input: ['push(1)', 'push(2)', 'peek()'],
                            expected_output: 2,
                            description: 'peek() deve retornar o último elemento adicionado'
                        },
                        {
                            input: ['push(1)', 'push(2)', 'pop()', 'pop()'],
                            expected_output: 1,
                            description: 'pop() deve retornar elementos na ordem LIFO'
                        }
                    ],
                    solution: {
                        javascript: `class Pilha {
    constructor() {
        this.items = [];
    }

    push(elemento) {
        this.items.push(elemento);
    }

    pop() {
        if (this.isEmpty()) return null;
        return this.items.pop();
    }

    peek() {
        if (this.isEmpty()) return null;
        return this.items[this.items.length - 1];
    }

    isEmpty() {
        return this.items.length === 0;
    }
}`,
                        python: `class Pilha:
    def __init__(self):
        self.items = []

    def push(self, elemento):
        self.items.append(elemento)

    def pop(self):
        if self.is_empty():
            return None
        return self.items.pop()

    def peek(self):
        if self.is_empty():
            return None
        return self.items[-1]

    def is_empty(self):
        return len(self.items) == 0`
                    },
                    points_value: 50
                }
            ],
            'Estruturas de dados 2': [
                {
                    title: 'Busca Binária',
                    description: 'Implemente o algoritmo de busca binária em um array ordenado.',
                    difficulty_level: 3,
                    complexity_target: 'O(log n)',
                    template_code: {
                        javascript: `function buscaBinaria(array, elemento) {
    // TODO: Implementar busca binária
    // Array está ordenado em ordem crescente
}`,
                        python: `def busca_binaria(array, elemento):
    # TODO: Implementar busca binária
    # Array está ordenado em ordem crescente
    pass`,
                        java: `public static int buscaBinaria(int[] array, int elemento) {
    // TODO: Implementar busca binária
    // Array está ordenado em ordem crescente
    return -1;
}`
                    },
                    test_cases: [
                        { input: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5], expected_output: 4, description: 'Deve encontrar 5 no índice 4' },
                        { input: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 1], expected_output: 0, description: 'Deve encontrar 1 no índice 0' },
                        { input: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 11], expected_output: -1, description: 'Deve retornar -1 para elemento não encontrado' }
                    ],
                    solution: {
                        javascript: `function buscaBinaria(array, elemento) {
    let esquerda = 0;
    let direita = array.length - 1;

    while (esquerda <= direita) {
        let meio = Math.floor((esquerda + direita) / 2);

        if (array[meio] === elemento) {
            return meio;
        } else if (array[meio] < elemento) {
            esquerda = meio + 1;
        } else {
            direita = meio - 1;
        }
    }

    return -1;
}`,
                        python: `def busca_binaria(array, elemento):
    esquerda = 0
    direita = len(array) - 1

    while esquerda <= direita:
        meio = (esquerda + direita) // 2

        if array[meio] == elemento:
            return meio
        elif array[meio] < elemento:
            esquerda = meio + 1
        else:
            direita = meio - 1

    return -1`,
                        java: `public static int buscaBinaria(int[] array, int elemento) {
    int esquerda = 0;
    int direita = array.length - 1;

    while (esquerda <= direita) {
        int meio = (esquerda + direita) / 2;

        if (array[meio] == elemento) {
            return meio;
        } else if (array[meio] < elemento) {
            esquerda = meio + 1;
        } else {
            direita = meio - 1;
        }
    }

    return -1;
}`
                    },
                    points_value: 40
                },
                {
                    title: 'Árvore Binária de Busca',
                    description: 'Implemente uma árvore binária de busca com inserção e busca.',
                    difficulty_level: 4,
                    complexity_target: 'O(log n)',
                    template_code: {
                        javascript: `class No {
    constructor(valor) {
        this.valor = valor;
        this.esquerda = null;
        this.direita = null;
    }
}

class ArvoreBinariaBusca {
    constructor() {
        this.raiz = null;
    }

    inserir(valor) {
        // TODO: Inserir valor na árvore
    }

    buscar(valor) {
        // TODO: Buscar valor na árvore
    }
}`,
                        python: `class No:
    def __init__(self, valor):
        self.valor = valor
        self.esquerda = None
        self.direita = None

class ArvoreBinariaBusca:
    def __init__(self):
        self.raiz = None

    def inserir(self, valor):
        # TODO: Inserir valor na árvore
        pass

    def buscar(self, valor):
        # TODO: Buscar valor na árvore
        pass`
                    },
                    test_cases: [
                        {
                            input: ['inserir(5)', 'inserir(3)', 'inserir(7)', 'buscar(3)'],
                            expected_output: true,
                            description: 'Deve encontrar valor inserido'
                        },
                        {
                            input: ['inserir(5)', 'inserir(3)', 'inserir(7)', 'buscar(10)'],
                            expected_output: false,
                            description: 'Deve retornar false para valor não encontrado'
                        }
                    ],
                    solution: {
                        javascript: `class ArvoreBinariaBusca {
    constructor() {
        this.raiz = null;
    }

    inserir(valor) {
        this.raiz = this._inserirRecursivo(this.raiz, valor);
    }

    _inserirRecursivo(no, valor) {
        if (no === null) {
            return new No(valor);
        }

        if (valor < no.valor) {
            no.esquerda = this._inserirRecursivo(no.esquerda, valor);
        } else if (valor > no.valor) {
            no.direita = this._inserirRecursivo(no.direita, valor);
        }

        return no;
    }

    buscar(valor) {
        return this._buscarRecursivo(this.raiz, valor);
    }

    _buscarRecursivo(no, valor) {
        if (no === null || no.valor === valor) {
            return no !== null;
        }

        if (valor < no.valor) {
            return this._buscarRecursivo(no.esquerda, valor);
        } else {
            return this._buscarRecursivo(no.direita, valor);
        }
    }
}`,
                        python: `class ArvoreBinariaBusca:
    def __init__(self):
        self.raiz = None

    def inserir(self, valor):
        self.raiz = self._inserir_recursivo(self.raiz, valor)

    def _inserir_recursivo(self, no, valor):
        if no is None:
            return No(valor)

        if valor < no.valor:
            no.esquerda = self._inserir_recursivo(no.esquerda, valor)
        elif valor > no.valor:
            no.direita = self._inserir_recursivo(no.direita, valor)

        return no

    def buscar(self, valor):
        return self._buscar_recursivo(self.raiz, valor)

    def _buscar_recursivo(self, no, valor):
        if no is None or no.valor == valor:
            return no is not None

        if valor < no.valor:
            return self._buscar_recursivo(no.esquerda, valor)
        else:
            return self._buscar_recursivo(no.direita, valor)`
                    },
                    points_value: 70
                }
            ],
            'Algoritmos e complexidade 1': [
                {
                    title: 'Bubble Sort',
                    description: 'Implemente o algoritmo de ordenação Bubble Sort.',
                    difficulty_level: 3,
                    complexity_target: 'O(n²)',
                    template_code: {
                        javascript: `function bubbleSort(array) {
    // TODO: Implementar Bubble Sort
    // Modificar o array original e retorná-lo ordenado
}`,
                        python: `def bubble_sort(array):
    # TODO: Implementar Bubble Sort
    # Modificar o array original e retorná-lo ordenado
    pass`,
                        java: `public static int[] bubbleSort(int[] array) {
    // TODO: Implementar Bubble Sort
    // Modificar o array original e retorná-lo ordenado
    return array;
}`
                    },
                    test_cases: [
                        { input: [[64, 34, 25, 12, 22, 11, 90]], expected_output: [11, 12, 22, 25, 34, 64, 90], description: 'Deve ordenar array em ordem crescente' },
                        { input: [[5, 2, 8, 1, 9]], expected_output: [1, 2, 5, 8, 9], description: 'Deve ordenar array pequeno' },
                        { input: [[1]], expected_output: [1], description: 'Deve funcionar com array de um elemento' }
                    ],
                    solution: {
                        javascript: `function bubbleSort(array) {
    const n = array.length;

    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (array[j] > array[j + 1]) {
                // Trocar elementos
                let temp = array[j];
                array[j] = array[j + 1];
                array[j + 1] = temp;
            }
        }
    }

    return array;
}`,
                        python: `def bubble_sort(array):
    n = len(array)

    for i in range(n - 1):
        for j in range(n - i - 1):
            if array[j] > array[j + 1]:
                # Trocar elementos
                array[j], array[j + 1] = array[j + 1], array[j]

    return array`,
                        java: `public static int[] bubbleSort(int[] array) {
    int n = array.length;

    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (array[j] > array[j + 1]) {
                // Trocar elementos
                int temp = array[j];
                array[j] = array[j + 1];
                array[j + 1] = temp;
            }
        }
    }

    return array;
}`
                    },
                    points_value: 45
                },
                {
                    title: 'Merge Sort',
                    description: 'Implemente o algoritmo de ordenação Merge Sort.',
                    difficulty_level: 4,
                    complexity_target: 'O(n log n)',
                    template_code: {
                        javascript: `function mergeSort(array) {
    // TODO: Implementar Merge Sort
}

function merge(esquerda, direita) {
    // TODO: Implementar função auxiliar merge
}`,
                        python: `def merge_sort(array):
    # TODO: Implementar Merge Sort
    pass

def merge(esquerda, direita):
    # TODO: Implementar função auxiliar merge
    pass`,
                        java: `public static int[] mergeSort(int[] array) {
    // TODO: Implementar Merge Sort
    return array;
}

public static int[] merge(int[] esquerda, int[] direita) {
    // TODO: Implementar função auxiliar merge
    return new int[0];
}`
                    },
                    test_cases: [
                        { input: [[64, 34, 25, 12, 22, 11, 90]], expected_output: [11, 12, 22, 25, 34, 64, 90], description: 'Deve ordenar array em ordem crescente' },
                        { input: [[38, 27, 43, 3, 9, 82, 10]], expected_output: [3, 9, 10, 27, 38, 43, 82], description: 'Deve ordenar outro array' }
                    ],
                    solution: {
                        javascript: `function mergeSort(array) {
    if (array.length <= 1) {
        return array;
    }

    const meio = Math.floor(array.length / 2);
    const esquerda = mergeSort(array.slice(0, meio));
    const direita = mergeSort(array.slice(meio));

    return merge(esquerda, direita);
}

function merge(esquerda, direita) {
    let resultado = [];
    let i = 0, j = 0;

    while (i < esquerda.length && j < direita.length) {
        if (esquerda[i] <= direita[j]) {
            resultado.push(esquerda[i]);
            i++;
        } else {
            resultado.push(direita[j]);
            j++;
        }
    }

    return resultado.concat(esquerda.slice(i)).concat(direita.slice(j));
}`,
                        python: `def merge_sort(array):
    if len(array) <= 1:
        return array

    meio = len(array) // 2
    esquerda = merge_sort(array[:meio])
    direita = merge_sort(array[meio:])

    return merge(esquerda, direita)

def merge(esquerda, direita):
    resultado = []
    i = j = 0

    while i < len(esquerda) and j < len(direita):
        if esquerda[i] <= direita[j]:
            resultado.append(esquerda[i])
            i += 1
        else:
            resultado.append(direita[j])
            j += 1

    resultado.extend(esquerda[i:])
    resultado.extend(direita[j:])
    return resultado`
                    },
                    points_value: 60
                }
            ],
            'Algoritmos e complexidade 2': [
                {
                    title: 'Algoritmo de Dijkstra',
                    description: 'Implemente o algoritmo de Dijkstra para encontrar o menor caminho em um grafo.',
                    difficulty_level: 5,
                    complexity_target: 'O((V + E) log V)',
                    template_code: {
                        javascript: `function dijkstra(grafo, origem) {
    // TODO: Implementar algoritmo de Dijkstra
    // grafo: adjacências com pesos
    // origem: vértice de origem
    // Retornar: objeto com distâncias mínimas
}`,
                        python: `def dijkstra(grafo, origem):
    # TODO: Implementar algoritmo de Dijkstra
    # grafo: adjacências com pesos
    # origem: vértice de origem
    # Retornar: dicionário com distâncias mínimas
    pass`,
                        java: `public static Map<String, Integer> dijkstra(Map<String, Map<String, Integer>> grafo, String origem) {
    // TODO: Implementar algoritmo de Dijkstra
    // grafo: adjacências com pesos
    // origem: vértice de origem
    // Retornar: Map com distâncias mínimas
    return new HashMap<>();
}`
                    },
                    test_cases: [
                        {
                            input: [
                                {
                                    'A': {'B': 4, 'C': 2},
                                    'B': {'C': 1, 'D': 5},
                                    'C': {'D': 8, 'E': 10},
                                    'D': {'E': 2},
                                    'E': {}
                                },
                                'A'
                            ],
                            expected_output: {'A': 0, 'B': 4, 'C': 2, 'D': 9, 'E': 11},
                            description: 'Deve encontrar distâncias mínimas de A para todos os vértices'
                        }
                    ],
                    solution: {
                        javascript: `function dijkstra(grafo, origem) {
    const distancias = {};
    const visitados = new Set();
    const filaPrioridade = [];

    // Inicializar distâncias
    for (const vertice in grafo) {
        distancias[vertice] = vertice === origem ? 0 : Infinity;
    }

    filaPrioridade.push({vertice: origem, distancia: 0});

    while (filaPrioridade.length > 0) {
        // Encontrar vértice com menor distância
        filaPrioridade.sort((a, b) => a.distancia - b.distancia);
        const {vertice: u, distancia: dist} = filaPrioridade.shift();

        if (visitados.has(u)) continue;
        visitados.add(u);

        // Atualizar distâncias dos vizinhos
        for (const v in grafo[u]) {
            const peso = grafo[u][v];
            const novaDistancia = distancias[u] + peso;

            if (novaDistancia < distancias[v]) {
                distancias[v] = novaDistancia;
                filaPrioridade.push({vertice: v, distancia: novaDistancia});
            }
        }
    }

    return distancias;
}`,
                        python: `import heapq

def dijkstra(grafo, origem):
    distancias = {vertice: float('inf') for vertice in grafo}
    distancias[origem] = 0
    visitados = set()
    fila_prioridade = [(0, origem)]

    while fila_prioridade:
        dist_atual, u = heapq.heappop(fila_prioridade)

        if u in visitados:
            continue

        visitados.add(u)

        for v, peso in grafo[u].items():
            nova_distancia = distancias[u] + peso

            if nova_distancia < distancias[v]:
                distancias[v] = nova_distancia
                heapq.heappush(fila_prioridade, (nova_distancia, v))

    return distancias`
                    },
                    points_value: 100
                },
                {
                    title: 'Programação Dinâmica - Fibonacci',
                    description: 'Implemente a sequência de Fibonacci usando programação dinâmica.',
                    difficulty_level: 4,
                    complexity_target: 'O(n)',
                    template_code: {
                        javascript: `function fibonacciDP(n) {
    // TODO: Implementar Fibonacci com programação dinâmica
    // Deve ser mais eficiente que a versão recursiva ingênua
}`,
                        python: `def fibonacci_dp(n):
    # TODO: Implementar Fibonacci com programação dinâmica
    # Deve ser mais eficiente que a versão recursiva ingênua
    pass`,
                        java: `public static long fibonacciDP(int n) {
    // TODO: Implementar Fibonacci com programação dinâmica
    // Deve ser mais eficiente que a versão recursiva ingênua
    return 0;
}`
                    },
                    test_cases: [
                        { input: [0], expected_output: 0, description: 'fibonacci(0) deve retornar 0' },
                        { input: [1], expected_output: 1, description: 'fibonacci(1) deve retornar 1' },
                        { input: [10], expected_output: 55, description: 'fibonacci(10) deve retornar 55' },
                        { input: [20], expected_output: 6765, description: 'fibonacci(20) deve retornar 6765' }
                    ],
                    solution: {
                        javascript: `function fibonacciDP(n) {
    if (n <= 1) return n;

    const dp = new Array(n + 1);
    dp[0] = 0;
    dp[1] = 1;

    for (let i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }

    return dp[n];
}`,
                        python: `def fibonacci_dp(n):
    if n <= 1:
        return n

    dp = [0] * (n + 1)
    dp[0] = 0
    dp[1] = 1

    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]

    return dp[n]`,
                        java: `public static long fibonacciDP(int n) {
    if (n <= 1) return n;

    long[] dp = new long[n + 1];
    dp[0] = 0;
    dp[1] = 1;

    for (int i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }

    return dp[n];
}`
                    },
                    points_value: 80
                }
            ]
        };
    }

    async initializeExercisesInDatabase() {
        try {
            const exercises = [];

            for (const [course, courseExercises] of Object.entries(this.exerciseTemplates)) {
                for (const exerciseTemplate of courseExercises) {
                    const exercise = {
                        title: exerciseTemplate.title,
                        description: exerciseTemplate.description,
                        course: course,
                        difficulty_level: exerciseTemplate.difficulty_level,
                        complexity_target: exerciseTemplate.complexity_target,
                        template_code: JSON.stringify(exerciseTemplate.template_code),
                        test_cases: exerciseTemplate.test_cases,
                        solution: JSON.stringify(exerciseTemplate.solution),
                        points_value: exerciseTemplate.points_value,
                        created_by: null // Sistema criado
                    };

                    exercises.push(exercise);
                }
            }

            // Check if exercises already exist to avoid duplicates
            for (const exercise of exercises) {
                const existing = await this.db.request(
                    `exercises?title=eq.${encodeURIComponent(exercise.title)}&course=eq.${encodeURIComponent(exercise.course)}`
                );

                if (existing.length === 0) {
                    await this.db.createExercise(exercise);
                    console.log(`Exercício criado: ${exercise.title} - ${exercise.course}`);
                } else {
                    console.log(`Exercício já existe: ${exercise.title} - ${exercise.course}`);
                }
            }

            return exercises.length;
        } catch (error) {
            console.error('Erro ao inicializar exercícios no banco:', error);
            throw error;
        }
    }

    async getExercisesByDifficultyAndCourse(course, difficulty) {
        try {
            return await this.db.request(
                `exercises?course=eq.${encodeURIComponent(course)}&difficulty_level=eq.${difficulty}&order=title.asc`
            );
        } catch (error) {
            console.error('Erro ao buscar exercícios:', error);
            return [];
        }
    }

    async createCustomExercise(exerciseData, teacherId) {
        try {
            const exercise = {
                ...exerciseData,
                created_by: teacherId,
                template_code: JSON.stringify(exerciseData.template_code),
                solution: JSON.stringify(exerciseData.solution)
            };

            return await this.db.createExercise(exercise);
        } catch (error) {
            console.error('Erro ao criar exercício personalizado:', error);
            throw error;
        }
    }

    getDifficultyLevels() {
        return {
            1: { name: 'Iniciante', color: '#28a745', description: 'Conceitos básicos e sintaxe' },
            2: { name: 'Básico', color: '#17a2b8', description: 'Estruturas de controle simples' },
            3: { name: 'Intermediário', color: '#ffc107', description: 'Algoritmos fundamentais' },
            4: { name: 'Avançado', color: '#fd7e14', description: 'Estruturas de dados complexas' },
            5: { name: 'Expert', color: '#dc3545', description: 'Algoritmos avançados e otimização' }
        };
    }

    getComplexityTargets() {
        return {
            'O(1)': { name: 'Constante', color: '#28a745', description: 'Operações instantâneas' },
            'O(log n)': { name: 'Logarítmica', color: '#17a2b8', description: 'Muito eficiente' },
            'O(n)': { name: 'Linear', color: '#ffc107', description: 'Proporcional aos dados' },
            'O(n log n)': { name: 'Linearítmica', color: '#fd7e14', description: 'Algoritmos eficientes' },
            'O(n²)': { name: 'Quadrática', color: '#dc3545', description: 'Para pequenos datasets' },
            'O(n³)': { name: 'Cúbica', color: '#6f42c1', description: 'Algoritmos complexos' },
            'O(2^n)': { name: 'Exponencial', color: '#495057', description: 'Apenas para casos especiais' }
        };
    }

    getAvailableCourses() {
        return [
            'Logica de algoritmos',
            'Estruturas de dados 1',
            'Estruturas de dados 2',
            'Algoritmos e complexidade 1',
            'Algoritmos e complexidade 2'
        ];
    }

    getLanguageSupport() {
        return {
            javascript: { name: 'JavaScript', extension: '.js', icon: '🟨' },
            python: { name: 'Python', extension: '.py', icon: '🐍' },
            java: { name: 'Java', extension: '.java', icon: '☕' },
            cpp: { name: 'C++', extension: '.cpp', icon: '⚡' },
            c: { name: 'C', extension: '.c', icon: '🔧' }
        };
    }
}

module.exports = ExerciseLibrary;