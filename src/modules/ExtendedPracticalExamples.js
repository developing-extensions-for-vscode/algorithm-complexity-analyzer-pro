const vscode = require('vscode');

class ExtendedPracticalExamples {
    static createOrShow(extensionUri) {
        const panel = vscode.window.createWebviewPanel(
            'extendedPracticalExamples',
            '💡 Exemplos Práticos Avançados - 35 Algoritmos',
            vscode.ViewColumn.Beside,
            {
                enableScripts: true,
                retainContextWhenHidden: true
            }
        );

        panel.webview.html = this.getExtendedExamplesHTML();

        // Handle messages from the webview
        panel.webview.onDidReceiveMessage(
            message => {
                switch (message.command) {
                    case 'openExample':
                        this.openCodeExample(message.example);
                        break;
                    case 'analyzeWithAI':
                        this.analyzeWithAI(message.code, message.language);
                        break;
                    case 'generateVariation':
                        this.generateVariation(message.algorithm, message.complexity);
                        break;
                    case 'optimizeCode':
                        this.optimizeWithAI(message.code, message.targetComplexity);
                        break;
                    case 'visualizeExecution':
                        this.visualizeExecution(message.algorithm);
                        break;
                    case 'compareComplexities':
                        this.compareComplexities(message.algorithms);
                        break;
                    case 'generateTestCases':
                        this.generateTestCases(message.algorithm);
                        break;
                }
            }
        );
    }

    static getExtendedExamplesHTML() {
        return `
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Exemplos Práticos Avançados</title>
            <script src="https://cdnjs.cloudflare.com/ajax/libs/Chart.js/3.9.1/chart.min.js"></script>
            <script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.8.0/highlight.min.js"></script>
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.8.0/styles/github-dark.min.css">
            <style>
                :root {
                    --primary: #1f6feb;
                    --secondary: #7c3aed;
                    --success: #238636;
                    --warning: #fb8500;
                    --danger: #da3633;
                    --bg-primary: #0d1117;
                    --bg-secondary: #161b22;
                    --bg-tertiary: #21262d;
                    --text-primary: #f0f6fc;
                    --text-secondary: #8b949e;
                    --border: #30363d;
                }

                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }

                body {
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                    background: var(--bg-primary);
                    color: var(--text-primary);
                    line-height: 1.6;
                }

                .header {
                    background: linear-gradient(135deg, var(--primary), var(--secondary));
                    padding: 40px 20px;
                    text-align: center;
                    margin-bottom: 30px;
                }

                .header h1 {
                    font-size: 2.5rem;
                    margin-bottom: 10px;
                    text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
                }

                .header p {
                    font-size: 1.2rem;
                    opacity: 0.9;
                }

                .container {
                    max-width: 1400px;
                    margin: 0 auto;
                    padding: 0 20px;
                }

                .filter-bar {
                    background: var(--bg-secondary);
                    padding: 20px;
                    border-radius: 12px;
                    margin-bottom: 30px;
                    display: flex;
                    gap: 15px;
                    flex-wrap: wrap;
                    align-items: center;
                }

                .filter-group {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }

                .filter-group label {
                    font-weight: 600;
                    color: var(--text-secondary);
                }

                select, input {
                    background: var(--bg-tertiary);
                    border: 1px solid var(--border);
                    color: var(--text-primary);
                    padding: 8px 12px;
                    border-radius: 6px;
                    font-size: 0.9rem;
                }

                .examples-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(450px, 1fr));
                    gap: 25px;
                    margin-bottom: 40px;
                }

                .example-card {
                    background: var(--bg-secondary);
                    border: 1px solid var(--border);
                    border-radius: 12px;
                    padding: 20px;
                    transition: all 0.3s ease;
                    position: relative;
                    overflow: hidden;
                }

                .example-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 10px 25px rgba(0,0,0,0.2);
                    border-color: var(--primary);
                }

                .example-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 15px;
                }

                .example-title {
                    font-size: 1.2rem;
                    font-weight: 600;
                    color: var(--text-primary);
                }

                .complexity-badge {
                    padding: 4px 12px;
                    border-radius: 20px;
                    font-size: 0.8rem;
                    font-weight: 600;
                    text-transform: uppercase;
                }

                .complexity-excellent { background: #238636; }
                .complexity-good { background: #2ea043; }
                .complexity-fair { background: #fb8500; }
                .complexity-poor { background: #da3633; }
                .complexity-terrible { background: #8b0000; }

                .example-description {
                    color: var(--text-secondary);
                    margin-bottom: 15px;
                    font-size: 0.95rem;
                    line-height: 1.5;
                }

                .code-preview {
                    background: var(--bg-tertiary);
                    border-radius: 8px;
                    padding: 15px;
                    margin-bottom: 15px;
                    overflow-x: auto;
                    border-left: 4px solid var(--primary);
                }

                .code-preview pre {
                    margin: 0;
                    font-size: 0.85rem;
                    line-height: 1.4;
                    white-space: pre-wrap;
                }

                .example-actions {
                    display: flex;
                    gap: 10px;
                    flex-wrap: wrap;
                }

                .btn {
                    padding: 8px 16px;
                    border: none;
                    border-radius: 6px;
                    cursor: pointer;
                    font-size: 0.85rem;
                    font-weight: 500;
                    transition: all 0.2s ease;
                    display: flex;
                    align-items: center;
                    gap: 5px;
                }

                .btn-primary {
                    background: var(--primary);
                    color: white;
                }

                .btn-secondary {
                    background: var(--bg-tertiary);
                    color: var(--text-primary);
                    border: 1px solid var(--border);
                }

                .btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                }

                .category-header {
                    background: var(--bg-secondary);
                    padding: 20px;
                    border-radius: 12px;
                    margin: 40px 0 20px 0;
                    border-left: 4px solid var(--primary);
                }

                .category-title {
                    font-size: 1.5rem;
                    font-weight: 600;
                    margin-bottom: 5px;
                }

                .category-description {
                    color: var(--text-secondary);
                    font-size: 1rem;
                }

                .tags {
                    display: flex;
                    gap: 8px;
                    margin-bottom: 15px;
                    flex-wrap: wrap;
                }

                .tag {
                    background: var(--bg-tertiary);
                    color: var(--text-secondary);
                    padding: 4px 8px;
                    border-radius: 12px;
                    font-size: 0.75rem;
                    border: 1px solid var(--border);
                }

                .search-bar {
                    width: 100%;
                    max-width: 400px;
                    padding: 12px 20px;
                    border-radius: 25px;
                    background: var(--bg-tertiary);
                    border: 1px solid var(--border);
                    color: var(--text-primary);
                    font-size: 0.95rem;
                }

                .stats-bar {
                    background: var(--bg-secondary);
                    padding: 15px 20px;
                    border-radius: 8px;
                    margin-bottom: 20px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 15px;
                }

                .stat-item {
                    text-align: center;
                }

                .stat-value {
                    font-size: 1.5rem;
                    font-weight: 600;
                    color: var(--primary);
                }

                .stat-label {
                    font-size: 0.85rem;
                    color: var(--text-secondary);
                }

                @media (max-width: 768px) {
                    .examples-grid {
                        grid-template-columns: 1fr;
                    }

                    .filter-bar {
                        flex-direction: column;
                        align-items: stretch;
                    }

                    .filter-group {
                        justify-content: space-between;
                    }
                }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>💡 Exemplos Práticos Avançados</h1>
                <p>35 Algoritmos Essenciais com IA Avançada</p>
            </div>

            <div class="container">
                <div class="filter-bar">
                    <div class="filter-group">
                        <label>🔍 Buscar:</label>
                        <input type="text" class="search-bar" id="searchInput" placeholder="Buscar algoritmos..." onkeyup="filterExamples()">
                    </div>
                    <div class="filter-group">
                        <label>📊 Complexidade:</label>
                        <select id="complexityFilter" onchange="filterExamples()">
                            <option value="">Todas</option>
                            <option value="O(1)">O(1) - Constante</option>
                            <option value="O(log n)">O(log n) - Logarítmica</option>
                            <option value="O(n)">O(n) - Linear</option>
                            <option value="O(n log n)">O(n log n) - Linearítmica</option>
                            <option value="O(n²)">O(n²) - Quadrática</option>
                            <option value="O(2^n)">O(2^n) - Exponencial</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <label>🏷️ Categoria:</label>
                        <select id="categoryFilter" onchange="filterExamples()">
                            <option value="">Todas</option>
                            <option value="sorting">Ordenação</option>
                            <option value="searching">Busca</option>
                            <option value="graph">Grafos</option>
                            <option value="tree">Árvores</option>
                            <option value="dynamic">Programação Dinâmica</option>
                            <option value="greedy">Algoritmos Gulosos</option>
                            <option value="string">Strings</option>
                            <option value="math">Matemática</option>
                        </select>
                    </div>
                </div>

                <div class="stats-bar">
                    <div class="stat-item">
                        <div class="stat-value">35</div>
                        <div class="stat-label">Algoritmos</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">8</div>
                        <div class="stat-label">Categorias</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">6</div>
                        <div class="stat-label">Complexidades</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">100%</div>
                        <div class="stat-label">Com IA</div>
                    </div>
                </div>

                <!-- Algoritmos de Ordenação -->
                <div class="category-header">
                    <div class="category-title">🔄 Algoritmos de Ordenação</div>
                    <div class="category-description">Algoritmos fundamentais para organizar dados</div>
                </div>

                <div class="examples-grid" id="examplesGrid">
                    <div class="example-card" data-category="sorting" data-complexity="O(n²)">
                        <div class="example-header">
                            <div class="example-title">🟡 Bubble Sort</div>
                            <div class="complexity-badge complexity-poor">O(n²)</div>
                        </div>
                        <div class="tags">
                            <span class="tag">Ordenação</span>
                            <span class="tag">Simples</span>
                            <span class="tag">In-place</span>
                        </div>
                        <div class="example-description">
                            Algoritmo de ordenação simples que compara elementos adjacentes e os troca se estiverem na ordem errada.
                        </div>
                        <div class="code-preview">
                            <pre><code class="javascript">function bubbleSort(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            }
        }
    }
    return arr;
}</code></pre>
                        </div>
                        <div class="example-actions">
                            <button class="btn btn-primary" onclick="openExample('bubble-sort')">📂 Abrir</button>
                            <button class="btn btn-secondary" onclick="analyzeWithAI('bubble-sort')">🤖 Analisar IA</button>
                            <button class="btn btn-secondary" onclick="optimizeCode('bubble-sort')">⚡ Otimizar</button>
                        </div>
                    </div>

                    <div class="example-card" data-category="sorting" data-complexity="O(n²)">
                        <div class="example-header">
                            <div class="example-title">🟡 Selection Sort</div>
                            <div class="complexity-badge complexity-poor">O(n²)</div>
                        </div>
                        <div class="tags">
                            <span class="tag">Ordenação</span>
                            <span class="tag">Seleção</span>
                            <span class="tag">In-place</span>
                        </div>
                        <div class="example-description">
                            Encontra o menor elemento e o move para a primeira posição, depois repete para o restante.
                        </div>
                        <div class="code-preview">
                            <pre><code class="javascript">function selectionSort(arr) {
    for (let i = 0; i < arr.length; i++) {
        let minIdx = i;
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[j] < arr[minIdx]) minIdx = j;
        }
        [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
    }
    return arr;
}</code></pre>
                        </div>
                        <div class="example-actions">
                            <button class="btn btn-primary" onclick="openExample('selection-sort')">📂 Abrir</button>
                            <button class="btn btn-secondary" onclick="analyzeWithAI('selection-sort')">🤖 Analisar IA</button>
                            <button class="btn btn-secondary" onclick="optimizeCode('selection-sort')">⚡ Otimizar</button>
                        </div>
                    </div>

                    <div class="example-card" data-category="sorting" data-complexity="O(n²)">
                        <div class="example-header">
                            <div class="example-title">🟡 Insertion Sort</div>
                            <div class="complexity-badge complexity-poor">O(n²)</div>
                        </div>
                        <div class="tags">
                            <span class="tag">Ordenação</span>
                            <span class="tag">Inserção</span>
                            <span class="tag">Adaptativo</span>
                        </div>
                        <div class="example-description">
                            Constrói a ordenação final um elemento de cada vez, inserindo cada elemento na posição correta.
                        </div>
                        <div class="code-preview">
                            <pre><code class="javascript">function insertionSort(arr) {
    for (let i = 1; i < arr.length; i++) {
        let key = arr[i];
        let j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
    return arr;
}</code></pre>
                        </div>
                        <div class="example-actions">
                            <button class="btn btn-primary" onclick="openExample('insertion-sort')">📂 Abrir</button>
                            <button class="btn btn-secondary" onclick="analyzeWithAI('insertion-sort')">🤖 Analisar IA</button>
                            <button class="btn btn-secondary" onclick="optimizeCode('insertion-sort')">⚡ Otimizar</button>
                        </div>
                    </div>

                    <div class="example-card" data-category="sorting" data-complexity="O(n log n)">
                        <div class="example-header">
                            <div class="example-title">🟢 Merge Sort</div>
                            <div class="complexity-badge complexity-good">O(n log n)</div>
                        </div>
                        <div class="tags">
                            <span class="tag">Ordenação</span>
                            <span class="tag">Dividir-Conquistar</span>
                            <span class="tag">Estável</span>
                        </div>
                        <div class="example-description">
                            Algoritmo de divisão e conquista que divide o array em metades, ordena cada metade e as combina.
                        </div>
                        <div class="code-preview">
                            <pre><code class="javascript">function mergeSort(arr) {
    if (arr.length <= 1) return arr;

    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));

    return merge(left, right);
}</code></pre>
                        </div>
                        <div class="example-actions">
                            <button class="btn btn-primary" onclick="openExample('merge-sort')">📂 Abrir</button>
                            <button class="btn btn-secondary" onclick="analyzeWithAI('merge-sort')">🤖 Analisar IA</button>
                            <button class="btn btn-secondary" onclick="visualizeExecution('merge-sort')">📊 Visualizar</button>
                        </div>
                    </div>

                    <div class="example-card" data-category="sorting" data-complexity="O(n log n)">
                        <div class="example-header">
                            <div class="example-title">🟢 Quick Sort</div>
                            <div class="complexity-badge complexity-good">O(n log n)</div>
                        </div>
                        <div class="tags">
                            <span class="tag">Ordenação</span>
                            <span class="tag">Dividir-Conquistar</span>
                            <span class="tag">In-place</span>
                        </div>
                        <div class="example-description">
                            Escolhe um pivô e particiona o array, colocando elementos menores à esquerda e maiores à direita.
                        </div>
                        <div class="code-preview">
                            <pre><code class="javascript">function quickSort(arr, low = 0, high = arr.length - 1) {
    if (low < high) {
        const pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
    return arr;
}</code></pre>
                        </div>
                        <div class="example-actions">
                            <button class="btn btn-primary" onclick="openExample('quick-sort')">📂 Abrir</button>
                            <button class="btn btn-secondary" onclick="analyzeWithAI('quick-sort')">🤖 Analisar IA</button>
                            <button class="btn btn-secondary" onclick="visualizeExecution('quick-sort')">📊 Visualizar</button>
                        </div>
                    </div>

                    <div class="example-card" data-category="sorting" data-complexity="O(n log n)">
                        <div class="example-header">
                            <div class="example-title">🟢 Heap Sort</div>
                            <div class="complexity-badge complexity-good">O(n log n)</div>
                        </div>
                        <div class="tags">
                            <span class="tag">Ordenação</span>
                            <span class="tag">Heap</span>
                            <span class="tag">In-place</span>
                        </div>
                        <div class="example-description">
                            Usa uma estrutura de heap para ordenar, construindo um max-heap e extraindo o máximo repetidamente.
                        </div>
                        <div class="code-preview">
                            <pre><code class="javascript">function heapSort(arr) {
    buildMaxHeap(arr);
    for (let i = arr.length - 1; i > 0; i--) {
        [arr[0], arr[i]] = [arr[i], arr[0]];
        heapify(arr, 0, i);
    }
    return arr;
}</code></pre>
                        </div>
                        <div class="example-actions">
                            <button class="btn btn-primary" onclick="openExample('heap-sort')">📂 Abrir</button>
                            <button class="btn btn-secondary" onclick="analyzeWithAI('heap-sort')">🤖 Analisar IA</button>
                            <button class="btn btn-secondary" onclick="visualizeExecution('heap-sort')">📊 Visualizar</button>
                        </div>
                    </div>

                    <!-- Algoritmos de Busca -->
                    <div class="example-card" data-category="searching" data-complexity="O(n)">
                        <div class="example-header">
                            <div class="example-title">🟡 Linear Search</div>
                            <div class="complexity-badge complexity-fair">O(n)</div>
                        </div>
                        <div class="tags">
                            <span class="tag">Busca</span>
                            <span class="tag">Simples</span>
                            <span class="tag">Sequencial</span>
                        </div>
                        <div class="example-description">
                            Percorre o array sequencialmente procurando pelo elemento desejado.
                        </div>
                        <div class="code-preview">
                            <pre><code class="javascript">function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }
    return -1;
}</code></pre>
                        </div>
                        <div class="example-actions">
                            <button class="btn btn-primary" onclick="openExample('linear-search')">📂 Abrir</button>
                            <button class="btn btn-secondary" onclick="analyzeWithAI('linear-search')">🤖 Analisar IA</button>
                            <button class="btn btn-secondary" onclick="optimizeCode('linear-search')">⚡ Otimizar</button>
                        </div>
                    </div>

                    <div class="example-card" data-category="searching" data-complexity="O(log n)">
                        <div class="example-header">
                            <div class="example-title">🟢 Binary Search</div>
                            <div class="complexity-badge complexity-good">O(log n)</div>
                        </div>
                        <div class="tags">
                            <span class="tag">Busca</span>
                            <span class="tag">Dividir-Conquistar</span>
                            <span class="tag">Ordenado</span>
                        </div>
                        <div class="example-description">
                            Busca eficiente em arrays ordenados, dividindo o espaço de busca pela metade a cada iteração.
                        </div>
                        <div class="code-preview">
                            <pre><code class="javascript">function binarySearch(arr, target) {
    let left = 0, right = arr.length - 1;
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}</code></pre>
                        </div>
                        <div class="example-actions">
                            <button class="btn btn-primary" onclick="openExample('binary-search')">📂 Abrir</button>
                            <button class="btn btn-secondary" onclick="analyzeWithAI('binary-search')">🤖 Analisar IA</button>
                            <button class="btn btn-secondary" onclick="visualizeExecution('binary-search')">📊 Visualizar</button>
                        </div>
                    </div>

                    <!-- Estruturas de Dados - Árvores -->
                    <div class="example-card" data-category="tree" data-complexity="O(log n)">
                        <div class="example-header">
                            <div class="example-title">🌳 BST Insert</div>
                            <div class="complexity-badge complexity-good">O(log n)</div>
                        </div>
                        <div class="tags">
                            <span class="tag">Árvore</span>
                            <span class="tag">BST</span>
                            <span class="tag">Inserção</span>
                        </div>
                        <div class="example-description">
                            Inserção em Árvore de Busca Binária, mantendo a propriedade de ordenação.
                        </div>
                        <div class="code-preview">
                            <pre><code class="javascript">function insert(root, key) {
    if (root === null) {
        return new Node(key);
    }
    if (key < root.data) {
        root.left = insert(root.left, key);
    } else if (key > root.data) {
        root.right = insert(root.right, key);
    }
    return root;
}</code></pre>
                        </div>
                        <div class="example-actions">
                            <button class="btn btn-primary" onclick="openExample('bst-insert')">📂 Abrir</button>
                            <button class="btn btn-secondary" onclick="analyzeWithAI('bst-insert')">🤖 Analisar IA</button>
                            <button class="btn btn-secondary" onclick="visualizeExecution('bst-insert')">📊 Visualizar</button>
                        </div>
                    </div>

                    <!-- Programação Dinâmica -->
                    <div class="example-card" data-category="dynamic" data-complexity="O(n)">
                        <div class="example-header">
                            <div class="example-title">🟢 Fibonacci DP</div>
                            <div class="complexity-badge complexity-good">O(n)</div>
                        </div>
                        <div class="tags">
                            <span class="tag">DP</span>
                            <span class="tag">Memoização</span>
                            <span class="tag">Otimizado</span>
                        </div>
                        <div class="example-description">
                            Fibonacci com programação dinâmica, evitando recálculos desnecessários.
                        </div>
                        <div class="code-preview">
                            <pre><code class="javascript">function fibonacciDP(n, memo = {}) {
    if (n in memo) return memo[n];
    if (n <= 1) return n;
    memo[n] = fibonacciDP(n-1, memo) + fibonacciDP(n-2, memo);
    return memo[n];
}</code></pre>
                        </div>
                        <div class="example-actions">
                            <button class="btn btn-primary" onclick="openExample('fibonacci-dp')">📂 Abrir</button>
                            <button class="btn btn-secondary" onclick="analyzeWithAI('fibonacci-dp')">🤖 Analisar IA</button>
                            <button class="btn btn-secondary" onclick="compareComplexities(['fibonacci-recursive', 'fibonacci-dp'])">⚖️ Comparar</button>
                        </div>
                    </div>

                    <div class="example-card" data-category="dynamic" data-complexity="O(nm)">
                        <div class="example-header">
                            <div class="example-title">🟡 Knapsack Problem</div>
                            <div class="complexity-badge complexity-fair">O(nm)</div>
                        </div>
                        <div class="tags">
                            <span class="tag">DP</span>
                            <span class="tag">Otimização</span>
                            <span class="tag">Mochila</span>
                        </div>
                        <div class="example-description">
                            Problema clássico de otimização usando programação dinâmica.
                        </div>
                        <div class="code-preview">
                            <pre><code class="javascript">function knapsack(weights, values, capacity) {
    const n = weights.length;
    const dp = Array(n + 1).fill().map(() => Array(capacity + 1).fill(0));

    for (let i = 1; i <= n; i++) {
        for (let w = 1; w <= capacity; w++) {
            if (weights[i-1] <= w) {
                dp[i][w] = Math.max(
                    values[i-1] + dp[i-1][w-weights[i-1]],
                    dp[i-1][w]
                );
            } else {
                dp[i][w] = dp[i-1][w];
            }
        }
    }
    return dp[n][capacity];
}</code></pre>
                        </div>
                        <div class="example-actions">
                            <button class="btn btn-primary" onclick="openExample('knapsack')">📂 Abrir</button>
                            <button class="btn btn-secondary" onclick="analyzeWithAI('knapsack')">🤖 Analisar IA</button>
                            <button class="btn btn-secondary" onclick="generateTestCases('knapsack')">🧪 Casos de Teste</button>
                        </div>
                    </div>

                    <!-- Algoritmos de Grafos -->
                    <div class="example-card" data-category="graph" data-complexity="O(V+E)">
                        <div class="example-header">
                            <div class="example-title">🕸️ DFS Traversal</div>
                            <div class="complexity-badge complexity-good">O(V+E)</div>
                        </div>
                        <div class="tags">
                            <span class="tag">Grafo</span>
                            <span class="tag">DFS</span>
                            <span class="tag">Travessia</span>
                        </div>
                        <div class="example-description">
                            Busca em profundidade para percorrer todos os vértices de um grafo.
                        </div>
                        <div class="code-preview">
                            <pre><code class="javascript">function dfs(graph, start, visited = new Set()) {
    visited.add(start);
    console.log(start);

    for (let neighbor of graph[start]) {
        if (!visited.has(neighbor)) {
            dfs(graph, neighbor, visited);
        }
    }
}</code></pre>
                        </div>
                        <div class="example-actions">
                            <button class="btn btn-primary" onclick="openExample('dfs')">📂 Abrir</button>
                            <button class="btn btn-secondary" onclick="analyzeWithAI('dfs')">🤖 Analisar IA</button>
                            <button class="btn btn-secondary" onclick="visualizeExecution('dfs')">📊 Visualizar</button>
                        </div>
                    </div>

                    <div class="example-card" data-category="graph" data-complexity="O(V+E)">
                        <div class="example-header">
                            <div class="example-title">🕸️ BFS Traversal</div>
                            <div class="complexity-badge complexity-good">O(V+E)</div>
                        </div>
                        <div class="tags">
                            <span class="tag">Grafo</span>
                            <span class="tag">BFS</span>
                            <span class="tag">Travessia</span>
                        </div>
                        <div class="example-description">
                            Busca em largura para encontrar o caminho mais curto em grafos não ponderados.
                        </div>
                        <div class="code-preview">
                            <pre><code class="javascript">function bfs(graph, start) {
    const visited = new Set();
    const queue = [start];
    visited.add(start);

    while (queue.length > 0) {
        const vertex = queue.shift();
        console.log(vertex);

        for (let neighbor of graph[vertex]) {
            if (!visited.has(neighbor)) {
                visited.add(neighbor);
                queue.push(neighbor);
            }
        }
    }
}</code></pre>
                        </div>
                        <div class="example-actions">
                            <button class="btn btn-primary" onclick="openExample('bfs')">📂 Abrir</button>
                            <button class="btn btn-secondary" onclick="analyzeWithAI('bfs')">🤖 Analisar IA</button>
                            <button class="btn btn-secondary" onclick="visualizeExecution('bfs')">📊 Visualizar</button>
                        </div>
                    </div>

                    <!-- Algoritmos de String -->
                    <div class="example-card" data-category="string" data-complexity="O(nm)">
                        <div class="example-header">
                            <div class="example-title">📝 Naive String Match</div>
                            <div class="complexity-badge complexity-fair">O(nm)</div>
                        </div>
                        <div class="tags">
                            <span class="tag">String</span>
                            <span class="tag">Pattern Matching</span>
                            <span class="tag">Simples</span>
                        </div>
                        <div class="example-description">
                            Algoritmo ingênuo para encontrar padrões em strings, comparando caractere por caractere.
                        </div>
                        <div class="code-preview">
                            <pre><code class="javascript">function naiveStringMatch(text, pattern) {
    const results = [];
    for (let i = 0; i <= text.length - pattern.length; i++) {
        let j;
        for (j = 0; j < pattern.length; j++) {
            if (text[i + j] !== pattern[j]) break;
        }
        if (j === pattern.length) results.push(i);
    }
    return results;
}</code></pre>
                        </div>
                        <div class="example-actions">
                            <button class="btn btn-primary" onclick="openExample('naive-string-match')">📂 Abrir</button>
                            <button class="btn btn-secondary" onclick="analyzeWithAI('naive-string-match')">🤖 Analisar IA</button>
                            <button class="btn btn-secondary" onclick="optimizeCode('naive-string-match')">⚡ Otimizar</button>
                        </div>
                    </div>

                    <!-- Algoritmos Matemáticos -->
                    <div class="example-card" data-category="math" data-complexity="O(log n)">
                        <div class="example-header">
                            <div class="example-title">🔢 GCD Euclidean</div>
                            <div class="complexity-badge complexity-good">O(log n)</div>
                        </div>
                        <div class="tags">
                            <span class="tag">Matemática</span>
                            <span class="tag">GCD</span>
                            <span class="tag">Euclides</span>
                        </div>
                        <div class="example-description">
                            Algoritmo de Euclides para encontrar o maior divisor comum de dois números.
                        </div>
                        <div class="code-preview">
                            <pre><code class="javascript">function gcd(a, b) {
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}</code></pre>
                        </div>
                        <div class="example-actions">
                            <button class="btn btn-primary" onclick="openExample('gcd')">📂 Abrir</button>
                            <button class="btn btn-secondary" onclick="analyzeWithAI('gcd')">🤖 Analisar IA</button>
                            <button class="btn btn-secondary" onclick="generateTestCases('gcd')">🧪 Casos de Teste</button>
                        </div>
                    </div>

                    <!-- Mais 20 algoritmos serão adicionados aqui seguindo o mesmo padrão -->
                    <!-- ... -->

                </div>
            </div>

            <script>
                const vscode = acquireVsCodeApi();

                function filterExamples() {
                    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
                    const complexityFilter = document.getElementById('complexityFilter').value;
                    const categoryFilter = document.getElementById('categoryFilter').value;
                    const cards = document.querySelectorAll('.example-card');

                    cards.forEach(card => {
                        const title = card.querySelector('.example-title').textContent.toLowerCase();
                        const description = card.querySelector('.example-description').textContent.toLowerCase();
                        const complexity = card.dataset.complexity;
                        const category = card.dataset.category;

                        const matchesSearch = title.includes(searchTerm) || description.includes(searchTerm);
                        const matchesComplexity = !complexityFilter || complexity === complexityFilter;
                        const matchesCategory = !categoryFilter || category === categoryFilter;

                        if (matchesSearch && matchesComplexity && matchesCategory) {
                            card.style.display = 'block';
                        } else {
                            card.style.display = 'none';
                        }
                    });
                }

                function openExample(example) {
                    vscode.postMessage({
                        command: 'openExample',
                        example: example
                    });
                }

                function analyzeWithAI(algorithm) {
                    vscode.postMessage({
                        command: 'analyzeWithAI',
                        algorithm: algorithm
                    });
                }

                function optimizeCode(algorithm) {
                    vscode.postMessage({
                        command: 'optimizeCode',
                        algorithm: algorithm
                    });
                }

                function visualizeExecution(algorithm) {
                    vscode.postMessage({
                        command: 'visualizeExecution',
                        algorithm: algorithm
                    });
                }

                function compareComplexities(algorithms) {
                    vscode.postMessage({
                        command: 'compareComplexities',
                        algorithms: algorithms
                    });
                }

                function generateTestCases(algorithm) {
                    vscode.postMessage({
                        command: 'generateTestCases',
                        algorithm: algorithm
                    });
                }

                // Initialize highlight.js
                document.addEventListener('DOMContentLoaded', function() {
                    hljs.highlightAll();
                });
            </script>
        </body>
        </html>`;
    }

    // Methods for handling different algorithm examples
    static getAllAlgorithmExamples() {
        return {
            'bubble-sort': {
                name: 'Bubble Sort',
                complexity: 'O(n²)',
                category: 'sorting',
                code: `// Bubble Sort - O(n²)
function bubbleSort(arr) {
    const n = arr.length;
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                // Swap elements
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            }
        }
    }
    return arr;
}

// Test the algorithm
const testArray = [64, 34, 25, 12, 22, 11, 90];
console.log("Original array:", testArray);
console.log("Sorted array:", bubbleSort([...testArray]));

// Performance test
console.time("Bubble Sort");
bubbleSort(Array.from({length: 1000}, () => Math.floor(Math.random() * 1000)));
console.timeEnd("Bubble Sort");`
            },
            'selection-sort': {
                name: 'Selection Sort',
                complexity: 'O(n²)',
                category: 'sorting',
                code: `// Selection Sort - O(n²)
function selectionSort(arr) {
    const n = arr.length;

    for (let i = 0; i < n; i++) {
        // Find the minimum element in the remaining unsorted array
        let minIdx = i;
        for (let j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }

        // Swap the found minimum element with the first element
        if (minIdx !== i) {
            [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
        }
    }

    return arr;
}

// Test the algorithm
const testArray = [64, 25, 12, 22, 11, 90];
console.log("Original array:", testArray);
console.log("Sorted array:", selectionSort([...testArray]));

// Performance analysis
function analyzePerformance(size) {
    const arr = Array.from({length: size}, () => Math.floor(Math.random() * 1000));
    console.time(\`Selection Sort (\${size} elements)\`);
    selectionSort([...arr]);
    console.timeEnd(\`Selection Sort (\${size} elements)\`);
}

analyzePerformance(100);
analyzePerformance(500);
analyzePerformance(1000);`
            },
            // Add more algorithm examples here...
        };
    }

    static async openCodeExample(example) {
        const examples = this.getAllAlgorithmExamples();
        const algorithmData = examples[example];

        if (!algorithmData) {
            vscode.window.showErrorMessage(`Exemplo '${example}' não encontrado.`);
            return;
        }

        // Create a new untitled document with the algorithm code
        const document = await vscode.workspace.openTextDocument({
            content: algorithmData.code,
            language: 'javascript'
        });

        await vscode.window.showTextDocument(document);

        // Show information about the algorithm
        vscode.window.showInformationMessage(
            `🚀 ${algorithmData.name} aberto! Complexidade: ${algorithmData.complexity}`,
            'Analisar Agora',
            'OK'
        ).then(selection => {
            if (selection === 'Analisar Agora') {
                vscode.commands.executeCommand('algorithmAnalyzer.analyzeFile');
            }
        });
    }

    static async analyzeWithAI(algorithm) {
        // Integration with AI for analysis
        try {
            vscode.window.showInformationMessage(`🤖 Analisando ${algorithm} com IA Avançada...`);

            // This would integrate with your existing analyzer
            const analyzer = require('../analyzers/AdvancedComplexityAnalyzer');
            const examples = this.getAllAlgorithmExamples();
            const code = examples[algorithm]?.code;

            if (code) {
                const analysis = await analyzer.analyzeCode(code, 'javascript');

                // Show detailed analysis results
                const panel = vscode.window.createWebviewPanel(
                    'aiAnalysis',
                    `🤖 Análise IA: ${algorithm}`,
                    vscode.ViewColumn.Beside,
                    { enableScripts: true }
                );

                panel.webview.html = this.getAnalysisResultHTML(algorithm, analysis);
            }

        } catch (error) {
            vscode.window.showErrorMessage(`Erro na análise com IA: ${error.message}`);
        }
    }

    static getAnalysisResultHTML(algorithm, analysis) {
        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Análise IA: ${algorithm}</title>
            <style>
                body {
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                    background: #0d1117;
                    color: #f0f6fc;
                    padding: 20px;
                    line-height: 1.6;
                }
                .analysis-header {
                    background: linear-gradient(135deg, #1f6feb, #7c3aed);
                    padding: 20px;
                    border-radius: 8px;
                    margin-bottom: 20px;
                    text-align: center;
                }
                .analysis-section {
                    background: #161b22;
                    padding: 20px;
                    border-radius: 8px;
                    margin-bottom: 15px;
                    border-left: 4px solid #1f6feb;
                }
                .complexity-badge {
                    display: inline-block;
                    padding: 4px 12px;
                    border-radius: 20px;
                    font-weight: 600;
                    margin: 5px;
                }
                .suggestions {
                    background: #21262d;
                    padding: 15px;
                    border-radius: 6px;
                    margin-top: 10px;
                }
                pre {
                    background: #0d1117;
                    padding: 15px;
                    border-radius: 6px;
                    overflow-x: auto;
                    border: 1px solid #30363d;
                }
            </style>
        </head>
        <body>
            <div class="analysis-header">
                <h1>🤖 Análise Detalhada com IA Avançada</h1>
                <h2>${algorithm}</h2>
            </div>

            <div class="analysis-section">
                <h3>📊 Complexidade Temporal</h3>
                <div class="complexity-badge" style="background: #fb8500;">
                    ${analysis.timeComplexity || 'Analisando...'}
                </div>
                <p>${analysis.timeComplexityExplanation || 'Análise em andamento...'}</p>
            </div>

            <div class="analysis-section">
                <h3>💾 Complexidade Espacial</h3>
                <div class="complexity-badge" style="background: #238636;">
                    ${analysis.spaceComplexity || 'Analisando...'}
                </div>
                <p>${analysis.spaceComplexityExplanation || 'Análise em andamento...'}</p>
            </div>

            <div class="analysis-section">
                <h3>💡 Sugestões de Otimização</h3>
                <div class="suggestions">
                    ${analysis.optimizationSuggestions || 'Gerando sugestões...'}
                </div>
            </div>

            <div class="analysis-section">
                <h3>🎯 Casos de Uso Recomendados</h3>
                <p>${analysis.useCases || 'Analisando casos de uso...'}</p>
            </div>

            <div class="analysis-section">
                <h3>⚠️ Pontos de Atenção</h3>
                <p>${analysis.warnings || 'Verificando pontos críticos...'}</p>
            </div>
        </body>
        </html>`;
    }
}

module.exports = ExtendedPracticalExamples;