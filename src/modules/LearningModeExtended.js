const vscode = require('vscode');
const GeminiExerciseGenerator = require('../services/GeminiExerciseGenerator');

class LearningModeExtended {
    static content = {
        pt: {
            title: '🎓 Modo de Aprendizado Avançado',
            subtitle: 'Aprenda complexidade de algoritmos de forma interativa',
            languageToggle: 'English',
            lessons: [
                {
                    id: 1,
                    title: 'Introdução à Notação Big O',
                    difficulty: 'beginner',
                    topics: ['Big O Notation', 'Time Complexity'],
                    description: 'Fundamentos da análise de complexidade',
                    objectives: [
                        'Entender o que é Big O',
                        'Identificar complexidades básicas',
                        'Comparar diferentes algoritmos'
                    ],
                    content: `
                        <h3>🌟 O que é a Notação Big O?</h3>
                        <p>A notação Big O é uma forma matemática de descrever o <strong>limite superior</strong>
                        do tempo de execução de um algoritmo conforme o tamanho da entrada cresce.</p>

                        <h4>Por que é importante?</h4>
                        <ul>
                            <li>📊 Permite comparar algoritmos independentemente do hardware</li>
                            <li>🚀 Ajuda a prever performance com grandes volumes de dados</li>
                            <li>🎯 Orienta na escolha da solução mais eficiente</li>
                            <li>💼 É fundamental em entrevistas técnicas</li>
                        </ul>

                        <h4>🎮 Analogia do Mundo Real</h4>
                        <p>Imagine que você precisa encontrar uma pessoa em uma multidão:</p>
                        <ul>
                            <li><strong>O(1)</strong>: Você sabe exatamente onde ela está</li>
                            <li><strong>O(log n)</strong>: Você faz perguntas que eliminam metade das pessoas</li>
                            <li><strong>O(n)</strong>: Você verifica cada pessoa uma por uma</li>
                            <li><strong>O(n²)</strong>: Você compara cada pessoa com cada outra pessoa</li>
                        </ul>
                    `
                },
                {
                    id: 2,
                    title: 'Complexidades Fundamentais',
                    difficulty: 'beginner',
                    topics: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
                    description: 'Explorando as complexidades mais comuns',
                    objectives: [
                        'Dominar O(1), O(log n), O(n)',
                        'Entender O(n log n)',
                        'Identificar padrões nos códigos'
                    ],
                    content: `
                        <h3>⚡ O(1) - Tempo Constante</h3>
                        <p>O algoritmo executa na mesma quantidade de tempo, independente do tamanho da entrada.</p>

                        <div class="code-example">
                            <strong>Exemplo:</strong>
                            <pre><code>function getFirst(array) {
    return array[0]; // Sempre O(1)
}</code></pre>
                        </div>

                        <h3>📈 O(log n) - Tempo Logarítmico</h3>
                        <p>O tempo cresce logaritmicamente. Muito eficiente!</p>

                        <div class="code-example">
                            <strong>Exemplo:</strong>
                            <pre><code>function binarySearch(arr, target) {
    let left = 0, right = arr.length - 1;
    while (left <= right) {
        let mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) return mid;
        arr[mid] < target ? left = mid + 1 : right = mid - 1;
    }
    return -1;
}</code></pre>
                        </div>

                        <h3>📊 O(n) - Tempo Linear</h3>
                        <p>O tempo cresce proporcionalmente ao tamanho da entrada.</p>

                        <div class="code-example">
                            <strong>Exemplo:</strong>
                            <pre><code>function findMax(array) {
    let max = array[0];
    for (let i = 1; i < array.length; i++) {
        if (array[i] > max) max = array[i];
    }
    return max; // O(n) - verifica cada elemento
}</code></pre>
                        </div>

                        <h3>🔄 O(n log n) - Tempo Linearítmico</h3>
                        <p>Comum em algoritmos eficientes de ordenação.</p>

                        <div class="code-example">
                            <strong>Exemplo:</strong>
                            <pre><code>function mergeSort(arr) {
    if (arr.length <= 1) return arr;
    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));  // log n divisões
    const right = mergeSort(arr.slice(mid));     // log n divisões
    return merge(left, right);                   // n operações por nível
}</code></pre>
                        </div>
                    `
                },
                {
                    id: 3,
                    title: 'Complexidades Avançadas',
                    difficulty: 'intermediate',
                    topics: ['O(n²)', 'O(n³)', 'O(2^n)', 'O(n!)'],
                    description: 'Complexidades que devemos evitar',
                    objectives: [
                        'Reconhecer complexidades ineficientes',
                        'Entender quando ocorrem',
                        'Aprender a otimizar'
                    ],
                    content: `
                        <h3>⚠️ O(n²) - Tempo Quadrático</h3>
                        <p>Geralmente causado por loops aninhados. Ineficiente para grandes entradas.</p>

                        <div class="code-example">
                            <strong>Problema:</strong>
                            <pre><code>// Bubble Sort - O(n²)
function bubbleSort(arr) {
    for (let i = 0; i < arr.length; i++) {        // n iterações
        for (let j = 0; j < arr.length - 1; j++) { // n iterações
            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            }
        }
    }
}</code></pre>
                        </div>

                        <h3>🚫 O(n³) - Tempo Cúbico</h3>
                        <p>Três loops aninhados. Raramente aceitável.</p>

                        <div class="code-example">
                            <strong>Exemplo:</strong>
                            <pre><code>// Multiplicação de matrizes naive
function matrixMultiply(A, B) {
    const result = [];
    for (let i = 0; i < A.length; i++) {         // n
        result[i] = [];
        for (let j = 0; j < B[0].length; j++) {  // n
            result[i][j] = 0;
            for (let k = 0; k < B.length; k++) { // n
                result[i][j] += A[i][k] * B[k][j];
            }
        }
    }
    return result;
}</code></pre>
                        </div>

                        <h3>💥 O(2^n) - Tempo Exponencial</h3>
                        <p>Extremamente ineficiente. Tempo dobra a cada elemento adicional.</p>

                        <div class="code-example">
                            <strong>Exemplo:</strong>
                            <pre><code>// Fibonacci recursivo naive - O(2^n)
function fib(n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2); // Recalcula valores múltiplas vezes
}

// Solução otimizada - O(n)
function fibOptimized(n, memo = {}) {
    if (n in memo) return memo[n];
    if (n <= 1) return n;
    memo[n] = fibOptimized(n - 1, memo) + fibOptimized(n - 2, memo);
    return memo[n];
}</code></pre>
                        </div>
                    `
                },
                {
                    id: 4,
                    title: 'Análise de Algoritmos de Ordenação',
                    difficulty: 'intermediate',
                    topics: ['Sorting Algorithms', 'Comparison', 'Optimization'],
                    description: 'Comparando diferentes algoritmos de ordenação',
                    objectives: [
                        'Comparar algoritmos de ordenação',
                        'Entender trade-offs',
                        'Escolher o algoritmo certo'
                    ],
                    content: `
                        <h3>🔄 Algoritmos de Ordenação - Comparação</h3>

                        <table class="comparison-table">
                            <tr>
                                <th>Algoritmo</th>
                                <th>Melhor Caso</th>
                                <th>Caso Médio</th>
                                <th>Pior Caso</th>
                                <th>Espaço</th>
                                <th>Estável</th>
                            </tr>
                            <tr>
                                <td>Bubble Sort</td>
                                <td>O(n)</td>
                                <td>O(n²)</td>
                                <td>O(n²)</td>
                                <td>O(1)</td>
                                <td>✅</td>
                            </tr>
                            <tr>
                                <td>Quick Sort</td>
                                <td>O(n log n)</td>
                                <td>O(n log n)</td>
                                <td>O(n²)</td>
                                <td>O(log n)</td>
                                <td>❌</td>
                            </tr>
                            <tr>
                                <td>Merge Sort</td>
                                <td>O(n log n)</td>
                                <td>O(n log n)</td>
                                <td>O(n log n)</td>
                                <td>O(n)</td>
                                <td>✅</td>
                            </tr>
                            <tr>
                                <td>Heap Sort</td>
                                <td>O(n log n)</td>
                                <td>O(n log n)</td>
                                <td>O(n log n)</td>
                                <td>O(1)</td>
                                <td>❌</td>
                            </tr>
                        </table>

                        <h4>🎯 Quando usar cada um?</h4>
                        <ul>
                            <li><strong>Quick Sort:</strong> Uso geral, boa performance média</li>
                            <li><strong>Merge Sort:</strong> Quando precisa de estabilidade e O(n log n) garantido</li>
                            <li><strong>Heap Sort:</strong> Quando memória é limitada</li>
                            <li><strong>Bubble Sort:</strong> Apenas para fins educacionais!</li>
                        </ul>
                    `
                },
                {
                    id: 5,
                    title: 'Estruturas de Dados e Complexidade',
                    difficulty: 'intermediate',
                    topics: ['Data Structures', 'Operations', 'Trade-offs'],
                    description: 'Como estruturas de dados afetam a performance',
                    objectives: [
                        'Entender complexidade das operações',
                        'Escolher estrutura certa para o problema',
                        'Otimizar uso de memória'
                    ],
                    content: `
                        <h3>🏗️ Estruturas de Dados e suas Complexidades</h3>

                        <div class="data-structure-grid">
                            <div class="ds-card">
                                <h4>📚 Array</h4>
                                <ul>
                                    <li>Acesso: O(1)</li>
                                    <li>Busca: O(n)</li>
                                    <li>Inserção: O(n)</li>
                                    <li>Remoção: O(n)</li>
                                </ul>
                                <p><strong>Melhor para:</strong> Acesso por índice</p>
                            </div>

                            <div class="ds-card">
                                <h4>🔗 Lista Ligada</h4>
                                <ul>
                                    <li>Acesso: O(n)</li>
                                    <li>Busca: O(n)</li>
                                    <li>Inserção: O(1)*</li>
                                    <li>Remoção: O(1)*</li>
                                </ul>
                                <p><strong>Melhor para:</strong> Inserções/remoções frequentes</p>
                            </div>

                            <div class="ds-card">
                                <h4>🗂️ Hash Map</h4>
                                <ul>
                                    <li>Acesso: O(1)</li>
                                    <li>Busca: O(1)</li>
                                    <li>Inserção: O(1)</li>
                                    <li>Remoção: O(1)</li>
                                </ul>
                                <p><strong>Melhor para:</strong> Lookups rápidos</p>
                            </div>

                            <div class="ds-card">
                                <h4>🌳 Árvore Binária (Balanceada)</h4>
                                <ul>
                                    <li>Acesso: O(log n)</li>
                                    <li>Busca: O(log n)</li>
                                    <li>Inserção: O(log n)</li>
                                    <li>Remoção: O(log n)</li>
                                </ul>
                                <p><strong>Melhor para:</strong> Dados ordenados</p>
                            </div>
                        </div>

                        <h4>🤔 Como escolher?</h4>
                        <ol>
                            <li><strong>Que operações são mais frequentes?</strong></li>
                            <li><strong>Os dados precisam estar ordenados?</strong></li>
                            <li><strong>Quanto de memória está disponível?</strong></li>
                            <li><strong>Qual é o tamanho típico dos dados?</strong></li>
                        </ol>
                    `
                },
                {
                    id: 6,
                    title: 'Otimização de Algoritmos',
                    difficulty: 'advanced',
                    topics: ['Optimization', 'Dynamic Programming', 'Memoization'],
                    description: 'Técnicas para melhorar a performance',
                    objectives: [
                        'Aplicar técnicas de otimização',
                        'Usar programação dinâmica',
                        'Implementar memoização'
                    ],
                    content: `
                        <h3>⚡ Técnicas de Otimização</h3>

                        <h4>1. 🧠 Memoização</h4>
                        <p>Cache resultados de funções caras para evitar recálculos.</p>

                        <div class="code-example">
                            <pre><code>// Sem memoização - O(2^n)
function fibSlow(n) {
    if (n <= 1) return n;
                            return fibSlow(n - 1) + fibSlow(n - 2);
}

// Com memoização - O(n)
function fibFast(n, memo = {}) {
    if (n in memo) return memo[n];
    if (n <= 1) return n;
    memo[n] = fibFast(n - 1, memo) + fibFast(n - 2, memo);
    return memo[n];
}</code></pre>
                        </div>

                        <h4>2. 🎯 Two Pointers</h4>
                        <p>Use dois ponteiros para reduzir O(n²) para O(n).</p>

                        <div class="code-example">
                            <pre><code>// Encontrar par que soma target - O(n)
function twoSum(arr, target) {
    let left = 0, right = arr.length - 1;

    while (left < right) {
                                const sum = arr[left] + arr[right];
        if (sum === target) return [left, right];
        sum < target ? left++ : right--;
    }
    return null;
}</code></pre>
                        </div>

                        <h4>3. 🪟 Sliding Window</h4>
                        <p>Para problemas de substring/subarray.</p>

                        <div class="code-example">
                            <pre><code>// Maior subarray de tamanho k - O(n)
function maxSubarraySum(arr, k) {
    let maxSum = 0, windowSum = 0;

    // Primeira janela
    for (let i = 0; i < k; i++) {
        windowSum += arr[i];
    }
    maxSum = windowSum;

    // Desliza a janela
    for (let i = k; i < arr.length; i++) {
        windowSum = windowSum - arr[i - k] + arr[i];
        maxSum = Math.max(maxSum, windowSum);
    }

    return maxSum;
}</code></pre>
                        </div>

                        <h4>4. 🔍 Binary Search em Soluções</h4>
                        <p>Para problemas de otimização.</p>

                        <div class="code-example">
                            <pre><code>// Encontrar menor divisor - O(log n)
function smallestDivisor(nums, threshold) {
    let left = 1, right = Math.max(...nums);

    while (left < right) {
        const mid = Math.floor((left + right) / 2);
        const sum = nums.reduce((acc, num) => acc + Math.ceil(num / mid), 0);

        sum <= threshold ? right = mid : left = mid + 1;
    }

    return left;
}</code></pre>
                        </div>
                    `
                }
            ]
        },
        en: {
            title: '🎓 Advanced Learning Mode',
            subtitle: 'Learn algorithm complexity interactively',
            languageToggle: 'Português',
            lessons: [
                {
                    id: 1,
                    title: 'Introduction to Big O Notation',
                    difficulty: 'beginner',
                    topics: ['Big O Notation', 'Time Complexity'],
                    description: 'Fundamentals of complexity analysis',
                    objectives: [
                        'Understand what Big O is',
                        'Identify basic complexities',
                        'Compare different algorithms'
                    ],
                    content: `
                        <h3>🌟 What is Big O Notation?</h3>
                        <p>Big O notation is a mathematical way to describe the <strong>upper bound</strong>
                        of an algorithm's runtime as the input size grows.</p>

                        <h4>Why is it important?</h4>
                        <ul>
                            <li>📊 Allows algorithm comparison independent of hardware</li>
                            <li>🚀 Helps predict performance with large datasets</li>
                            <li>🎯 Guides choosing the most efficient solution</li>
                            <li>💼 Essential for technical interviews</li>
                        </ul>

                        <h4>🎮 Real-World Analogy</h4>
                        <p>Imagine you need to find a person in a crowd:</p>
                        <ul>
                            <li><strong>O(1)</strong>: You know exactly where they are</li>
                            <li><strong>O(log n)</strong>: You ask questions that eliminate half the people</li>
                            <li><strong>O(n)</strong>: You check each person one by one</li>
                            <li><strong>O(n²)</strong>: You compare each person with every other person</li>
                        </ul>
                    `
                }
                // Additional English lessons would follow the same pattern
            ]
        }
    };

    static exerciseGenerator = new GeminiExerciseGenerator();

    static createOrShow(extensionUri) {
        const panel = vscode.window.createWebviewPanel(
            'learningModeExtended',
            '🎓 Learning Mode',
            vscode.ViewColumn.Beside,
            {
                enableScripts: true,
                retainContextWhenHidden: true
            }
        );

        const instance = new LearningModeExtended(panel, extensionUri);
        return instance;
    }

    constructor(panel, extensionUri) {
        this.panel = panel;
        this.extensionUri = extensionUri;
        this.currentLanguage = 'pt';
        this.currentLesson = 1;
        this.lessonProgress = {};
        this.exerciseCache = {};

        this.panel.webview.html = this.getLearningModeHTML();

        // Handle messages from webview
        this.panel.webview.onDidReceiveMessage(async (message) => {
            await this.handleMessage(message);
        });

        this.panel.onDidDispose(() => {
            // Cleanup when panel is closed
        });
    }

    async handleMessage(message) {
        switch (message.command) {
            case 'toggleLanguage':
                this.currentLanguage = message.language;
                this.panel.webview.html = this.getLearningModeHTML();
                break;

            case 'nextLesson':
                await this.nextLesson();
                break;

            case 'previousLesson':
                await this.previousLesson();
                break;

            case 'goToLesson':
                await this.goToLesson(message.lessonId);
                break;

            case 'generateExercise':
                await this.generateExercise(message.topic, message.difficulty);
                break;

            case 'submitAnswer':
                await this.submitAnswer(message.exerciseId, message.answer);
                break;

            case 'requestHint':
                await this.provideHint(message.exerciseId);
                break;

            case 'testGeminiConnection':
                await this.testGeminiConnection();
                break;

            case 'resetProgress':
                this.resetProgress();
                break;
        }
    }

    async nextLesson() {
        const content = LearningModeExtended.content[this.currentLanguage];
        if (this.currentLesson < content.lessons.length) {
            this.currentLesson++;
            this.panel.webview.html = this.getLearningModeHTML();
        } else {
            vscode.window.showInformationMessage(
                this.currentLanguage === 'pt'
                    ? '🎉 Parabéns! Você concluiu todas as lições!'
                    : '🎉 Congratulations! You completed all lessons!'
            );
        }
    }

    async previousLesson() {
        if (this.currentLesson > 1) {
            this.currentLesson--;
            this.panel.webview.html = this.getLearningModeHTML();
        }
    }

    async goToLesson(lessonId) {
        const content = LearningModeExtended.content[this.currentLanguage];
        const lesson = content.lessons.find(l => l.id === lessonId);
        if (lesson) {
            this.currentLesson = lessonId;
            this.panel.webview.html = this.getLearningModeHTML();
        }
    }

    async generateExercise(topic, difficulty) {
        const cacheKey = `${this.currentLanguage}_${topic}_${difficulty}`;

        if (!this.exerciseCache[cacheKey]) {
            this.exerciseCache[cacheKey] = [];
        }

        try {
            const exercise = await LearningModeExtended.exerciseGenerator.generateExercise(
                topic,
                difficulty,
                this.currentLanguage,
                this.exerciseCache[cacheKey]
            );

            this.exerciseCache[cacheKey].push(exercise);

            this.panel.webview.postMessage({
                command: 'exerciseGenerated',
                exercise: exercise
            });

        } catch (error) {
            console.error('Erro ao gerar exercício:', error);
            vscode.window.showErrorMessage(
                this.currentLanguage === 'pt'
                    ? 'Erro ao gerar exercício. Usando versão offline.'
                    : 'Error generating exercise. Using offline version.'
            );
        }
    }

    async submitAnswer(exerciseId, selectedAnswer) {
        // Find exercise in cache
        const exercise = this.findExerciseById(exerciseId);
        if (!exercise) return;

        const correctOption = exercise.options.find(opt => opt.correct);
        const isCorrect = selectedAnswer === correctOption.letter;

        // Update progress
        if (!this.lessonProgress[this.currentLesson]) {
            this.lessonProgress[this.currentLesson] = { exercises: [], score: 0 };
        }

        this.lessonProgress[this.currentLesson].exercises.push({
            exerciseId,
            correct: isCorrect,
            timestamp: new Date()
        });

        // Send feedback to webview
        this.panel.webview.postMessage({
            command: 'answerFeedback',
            exerciseId,
            isCorrect,
            correctAnswer: correctOption.letter,
            explanation: exercise.explanation,
            tips: exercise.tips || []
        });
    }

    async provideHint(exerciseId) {
        const exercise = this.findExerciseById(exerciseId);
        if (!exercise) return;

        const hints = exercise.tips || [];
        const randomHint = hints[Math.floor(Math.random() * hints.length)];

        this.panel.webview.postMessage({
            command: 'hintProvided',
            exerciseId,
            hint: randomHint || (this.currentLanguage === 'pt'
                ? 'Releia o conteúdo da lição para encontrar a resposta!'
                : 'Re-read the lesson content to find the answer!')
        });
    }

    async testGeminiConnection() {
        const result = await LearningModeExtended.exerciseGenerator.testAPIConnection();

        vscode.window.showInformationMessage(
            result.success
                ? (this.currentLanguage === 'pt' ? result.message : 'Gemini AI connection successful!')
                : (this.currentLanguage === 'pt' ? result.message : 'Gemini AI connection failed!')
        );
    }

    resetProgress() {
        this.lessonProgress = {};
        this.exerciseCache = {};
        this.currentLesson = 1;
        this.panel.webview.html = this.getLearningModeHTML();

        vscode.window.showInformationMessage(
            this.currentLanguage === 'pt'
                ? '🔄 Progresso resetado!'
                : '🔄 Progress reset!'
        );
    }

    findExerciseById(exerciseId) {
        for (const cacheKey in this.exerciseCache) {
            const exercises = this.exerciseCache[cacheKey];
            const exercise = exercises.find(ex => ex.id === exerciseId);
            if (exercise) return exercise;
        }
        return null;
    }

    getLearningModeHTML() {
        const content = LearningModeExtended.content[this.currentLanguage];
        const currentLessonData = content.lessons[this.currentLesson - 1];
        const progress = (this.currentLesson / content.lessons.length) * 100;

        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Learning Mode Extended</title>
            <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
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
                    margin-bottom: 30px;
                    padding: 30px;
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
                    font-size: 2.5em;
                    margin-bottom: 10px;
                    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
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

                .progress-container {
                    margin: 20px 0;
                }

                .progress-bar {
                    width: 100%;
                    height: 12px;
                    background: rgba(255, 255, 255, 0.2);
                    border-radius: 6px;
                    overflow: hidden;
                    margin: 10px 0;
                }

                .progress-fill {
                    height: 100%;
                    background: linear-gradient(90deg, #4caf50, #8bc34a);
                    transition: width 0.3s ease;
                    width: ${progress}%;
                }

                .lesson-info {
                    text-align: center;
                    font-size: 1.1em;
                    opacity: 0.9;
                }

                .navigation {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin: 30px 0;
                    gap: 20px;
                }

                .nav-button {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    border: none;
                    padding: 12px 24px;
                    border-radius: 25px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    font-weight: bold;
                    min-width: 120px;
                }

                .nav-button:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
                }

                .nav-button:disabled {
                    opacity: 0.5;
                    cursor: not-allowed;
                    transform: none;
                }

                .lesson-selector {
                    display: flex;
                    gap: 10px;
                    flex-wrap: wrap;
                    justify-content: center;
                }

                .lesson-pill {
                    background: ${currentLessonData.id === this.currentLesson ? '#667eea' : 'rgba(255, 255, 255, 0.1)'};
                    border: 1px solid ${currentLessonData.id === this.currentLesson ? '#667eea' : 'rgba(255, 255, 255, 0.2)'};
                    color: white;
                    padding: 8px 16px;
                    border-radius: 20px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    font-size: 0.9em;
                }

                .lesson-pill:hover {
                    background: #667eea;
                    border-color: #667eea;
                }

                .lesson-content {
                    background: linear-gradient(135deg, #2d2d2d 0%, #3d3d3d 100%);
                    padding: 40px;
                    border-radius: 20px;
                    margin: 30px 0;
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
                    border-left: 5px solid #667eea;
                }

                .lesson-header {
                    margin-bottom: 30px;
                }

                .lesson-title {
                    font-size: 2em;
                    margin-bottom: 10px;
                    color: #667eea;
                }

                .lesson-description {
                    font-size: 1.2em;
                    color: #ccc;
                    margin-bottom: 20px;
                }

                .difficulty-badge {
                    display: inline-block;
                    padding: 6px 12px;
                    border-radius: 15px;
                    font-size: 0.8em;
                    font-weight: bold;
                    margin-right: 10px;
                }

                .difficulty-beginner { background: #4caf50; }
                .difficulty-intermediate { background: #ff9800; }
                .difficulty-advanced { background: #f44336; }

                .objectives {
                    background: rgba(102, 126, 234, 0.1);
                    padding: 20px;
                    border-radius: 15px;
                    margin: 20px 0;
                    border-left: 4px solid #667eea;
                }

                .objectives h4 {
                    color: #667eea;
                    margin-bottom: 15px;
                }

                .objectives ul {
                    list-style: none;
                    padding-left: 0;
                }

                .objectives li {
                    padding: 5px 0;
                    padding-left: 25px;
                    position: relative;
                }

                .objectives li::before {
                    content: '🎯';
                    position: absolute;
                    left: 0;
                }

                .lesson-body {
                    font-size: 1.1em;
                    line-height: 1.8;
                }

                .lesson-body h3 {
                    color: #667eea;
                    margin: 30px 0 15px 0;
                    font-size: 1.4em;
                }

                .lesson-body h4 {
                    color: #8b9dc3;
                    margin: 20px 0 10px 0;
                }

                .code-example {
                    background: linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%);
                    padding: 20px;
                    border-radius: 10px;
                    margin: 20px 0;
                    border: 1px solid #444;
                    position: relative;
                    overflow-x: auto;
                }

                .code-example pre {
                    margin: 0;
                    font-family: 'Fira Code', 'Courier New', monospace;
                    font-size: 0.9em;
                    line-height: 1.5;
                }

                .comparison-table {
                    width: 100%;
                    border-collapse: collapse;
                    margin: 20px 0;
                    background: rgba(45, 45, 45, 0.8);
                    border-radius: 10px;
                    overflow: hidden;
                }

                .comparison-table th,
                .comparison-table td {
                    padding: 12px 15px;
                    text-align: left;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                }

                .comparison-table th {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    font-weight: bold;
                }

                .data-structure-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 20px;
                    margin: 30px 0;
                }

                .ds-card {
                    background: rgba(102, 126, 234, 0.1);
                    padding: 20px;
                    border-radius: 15px;
                    border: 1px solid rgba(102, 126, 234, 0.3);
                    transition: all 0.3s ease;
                }

                .ds-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 10px 25px rgba(102, 126, 234, 0.2);
                }

                .ds-card h4 {
                    color: #667eea;
                    margin-bottom: 15px;
                    font-size: 1.2em;
                }

                .ds-card ul {
                    list-style: none;
                    padding: 0;
                }

                .ds-card li {
                    padding: 5px 0;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                }

                .exercise-section {
                    background: linear-gradient(135deg, #3d3d3d 0%, #4d4d4d 100%);
                    padding: 30px;
                    border-radius: 20px;
                    margin: 30px 0;
                    border-left: 5px solid #764ba2;
                }

                .exercise-controls {
                    display: flex;
                    gap: 15px;
                    margin: 20px 0;
                    flex-wrap: wrap;
                }

                .exercise-button {
                    background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
                    color: white;
                    border: none;
                    padding: 12px 20px;
                    border-radius: 25px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    font-weight: bold;
                }

                .exercise-button:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 5px 15px rgba(118, 75, 162, 0.4);
                }

                .exercise-container {
                    background: rgba(30, 30, 30, 0.8);
                    padding: 25px;
                    border-radius: 15px;
                    margin: 20px 0;
                    display: none;
                }

                .exercise-container.active {
                    display: block;
                    animation: fadeIn 0.5s ease;
                }

                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                .question {
                    font-size: 1.2em;
                    margin-bottom: 20px;
                    font-weight: bold;
                }

                .options {
                    display: grid;
                    gap: 10px;
                    margin: 20px 0;
                }

                .option {
                    background: rgba(45, 45, 45, 0.8);
                    padding: 15px;
                    border-radius: 10px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    border: 2px solid transparent;
                }

                .option:hover {
                    border-color: #667eea;
                    background: rgba(102, 126, 234, 0.1);
                }

                .option.correct {
                    border-color: #4caf50;
                    background: rgba(76, 175, 80, 0.2);
                }

                .option.incorrect {
                    border-color: #f44336;
                    background: rgba(244, 67, 54, 0.2);
                }

                .option.selected {
                    border-color: #667eea;
                    background: rgba(102, 126, 234, 0.2);
                }

                .feedback {
                    margin: 20px 0;
                    padding: 20px;
                    border-radius: 10px;
                    display: none;
                }

                .feedback.show {
                    display: block;
                    animation: slideIn 0.3s ease;
                }

                @keyframes slideIn {
                    from { opacity: 0; transform: translateX(-20px); }
                    to { opacity: 1; transform: translateX(0); }
                }

                .feedback.correct {
                    background: rgba(76, 175, 80, 0.2);
                    border-left: 4px solid #4caf50;
                }

                .feedback.incorrect {
                    background: rgba(244, 67, 54, 0.2);
                    border-left: 4px solid #f44336;
                }

                .chart-container {
                    height: 400px;
                    margin: 30px 0;
                    background: rgba(45, 45, 45, 0.5);
                    border-radius: 15px;
                    padding: 20px;
                }

                .utilities {
                    display: flex;
                    gap: 15px;
                    margin: 30px 0;
                    flex-wrap: wrap;
                    justify-content: center;
                }

                .utility-button {
                    background: rgba(45, 45, 45, 0.8);
                    color: white;
                    border: 1px solid #667eea;
                    padding: 10px 20px;
                    border-radius: 25px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }

                .utility-button:hover {
                    background: #667eea;
                    transform: translateY(-2px);
                }

                @media (max-width: 768px) {
                    .container {
                        padding: 10px;
                    }

                    .header h1 {
                        font-size: 2em;
                    }

                    .navigation {
                        flex-direction: column;
                        gap: 15px;
                    }

                    .lesson-selector {
                        flex-direction: column;
                        align-items: center;
                    }

                    .data-structure-grid {
                        grid-template-columns: 1fr;
                    }

                    .language-toggle {
                        position: static;
                        margin-bottom: 20px;
                    }
                }

                .hidden {
                    display: none !important;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <button class="language-toggle" onclick="toggleLanguage()">
                        ${content.languageToggle}
                    </button>
                    <h1>${content.title}</h1>
                    <p>${content.subtitle}</p>

                    <div class="progress-container">
                        <div class="progress-bar">
                            <div class="progress-fill"></div>
                        </div>
                        <div class="lesson-info">
                            ${this.currentLanguage === 'pt' ? 'Lição' : 'Lesson'} ${this.currentLesson} ${this.currentLanguage === 'pt' ? 'de' : 'of'} ${content.lessons.length}: ${currentLessonData.title}
                        </div>
                    </div>
                </div>

                <div class="navigation">
                    <button class="nav-button" onclick="previousLesson()" ${this.currentLesson === 1 ? 'disabled' : ''}>
                        ← ${this.currentLanguage === 'pt' ? 'Anterior' : 'Previous'}
                    </button>

                    <div class="lesson-selector">
                        ${content.lessons.map(lesson => `
                            <div class="lesson-pill ${lesson.id === this.currentLesson ? 'active' : ''}"
                                 onclick="goToLesson(${lesson.id})">
                                ${lesson.id}
                            </div>
                        `).join('')}
                    </div>

                    <button class="nav-button" onclick="nextLesson()" ${this.currentLesson === content.lessons.length ? 'disabled' : ''}>
                        ${this.currentLanguage === 'pt' ? 'Próxima' : 'Next'} →
                    </button>
                </div>

                <div class="lesson-content">
                    <div class="lesson-header">
                        <h2 class="lesson-title">${currentLessonData.title}</h2>
                        <p class="lesson-description">${currentLessonData.description}</p>
                        <div>
                            <span class="difficulty-badge difficulty-${currentLessonData.difficulty}">
                                ${currentLessonData.difficulty.charAt(0).toUpperCase() + currentLessonData.difficulty.slice(1)}
                            </span>
                            ${currentLessonData.topics.map(topic => `<span class="difficulty-badge" style="background: rgba(102, 126, 234, 0.8);">${topic}</span>`).join('')}
                        </div>
                    </div>

                    <div class="objectives">
                        <h4>${this.currentLanguage === 'pt' ? '🎯 Objetivos da Lição' : '🎯 Lesson Objectives'}</h4>
                        <ul>
                            ${currentLessonData.objectives.map(obj => `<li>${obj}</li>`).join('')}
                        </ul>
                    </div>

                    <div class="lesson-body">
                        ${currentLessonData.content}
                    </div>

                    <div class="chart-container">
                        <canvas id="complexityChart"></canvas>
                    </div>
                </div>

                <div class="exercise-section">
                    <h3>🧠 ${this.currentLanguage === 'pt' ? 'Exercícios Interativos' : 'Interactive Exercises'}</h3>
                    <p>${this.currentLanguage === 'pt' ? 'Teste seu conhecimento com exercícios gerados por IA' : 'Test your knowledge with AI-generated exercises'}</p>

                    <div class="exercise-controls">
                        ${currentLessonData.topics.map(topic => `
                            <button class="exercise-button" onclick="generateExercise('${topic}', '${currentLessonData.difficulty}')">
                                ${this.currentLanguage === 'pt' ? 'Exercício sobre' : 'Exercise on'} ${topic}
                            </button>
                        `).join('')}
                    </div>

                    <div id="exerciseContainer" class="exercise-container">
                        <!-- Exercises will be loaded here -->
                    </div>
                </div>

                <div class="utilities">
                    <button class="utility-button" onclick="testGeminiConnection()">
                        🤖 ${this.currentLanguage === 'pt' ? 'Testar IA' : 'Test AI'}
                    </button>
                    <button class="utility-button" onclick="resetProgress()">
                        🔄 ${this.currentLanguage === 'pt' ? 'Resetar Progresso' : 'Reset Progress'}
                    </button>
                </div>
            </div>

            <script>
                const vscode = acquireVsCodeApi();
                let currentLanguage = '${this.currentLanguage}';
                let currentExercise = null;

                function toggleLanguage() {
                    currentLanguage = currentLanguage === 'pt' ? 'en' : 'pt';
                    vscode.postMessage({
                        command: 'toggleLanguage',
                        language: currentLanguage
                    });
                }

                function nextLesson() {
                    vscode.postMessage({ command: 'nextLesson' });
                }

                function previousLesson() {
                    vscode.postMessage({ command: 'previousLesson' });
                }

                function goToLesson(lessonId) {
                    vscode.postMessage({
                        command: 'goToLesson',
                        lessonId: lessonId
                    });
                }

                function generateExercise(topic, difficulty) {
                    const container = document.getElementById('exerciseContainer');
                    container.innerHTML = '<div style="text-align: center; padding: 20px;">🤖 ${this.currentLanguage === 'pt' ? 'Gerando exercício...' : 'Generating exercise...'}</div>';
                    container.classList.add('active');

                    vscode.postMessage({
                        command: 'generateExercise',
                        topic: topic,
                        difficulty: difficulty
                    });
                }

                function selectOption(exerciseId, optionLetter) {
                    if (!currentExercise || currentExercise.answered) return;

                    // Mark as selected
                    document.querySelectorAll('.option').forEach(opt => {
                        opt.classList.remove('selected');
                    });
                    event.target.classList.add('selected');

                    // Submit answer
                    vscode.postMessage({
                        command: 'submitAnswer',
                        exerciseId: exerciseId,
                        answer: optionLetter
                    });
                }

                function requestHint(exerciseId) {
                    vscode.postMessage({
                        command: 'requestHint',
                        exerciseId: exerciseId
                    });
                }

                function testGeminiConnection() {
                    vscode.postMessage({ command: 'testGeminiConnection' });
                }

                function resetProgress() {
                    if (confirm(currentLanguage === 'pt' ? 'Tem certeza que deseja resetar todo o progresso?' : 'Are you sure you want to reset all progress?')) {
                        vscode.postMessage({ command: 'resetProgress' });
                    }
                }

                // Handle messages from extension
                window.addEventListener('message', event => {
                    const message = event.data;

                    switch (message.command) {
                        case 'exerciseGenerated':
                            displayExercise(message.exercise);
                            break;

                        case 'answerFeedback':
                            showFeedback(message);
                            break;

                        case 'hintProvided':
                            showHint(message.hint);
                            break;
                    }
                });

                function displayExercise(exercise) {
                    currentExercise = exercise;
                    const container = document.getElementById('exerciseContainer');

                    container.innerHTML = \`
                        <div class="question">
                            <strong>\${exercise.question}</strong>
                        </div>

                        <div class="options">
                            \${exercise.options.map(option => \`
                                <div class="option" onclick="selectOption('\${exercise.id}', '\${option.letter}')">
                                    <strong>\${option.letter})</strong> \${option.text}
                                </div>
                            \`).join('')}
                        </div>

                        <div style="display: flex; gap: 10px; margin-top: 20px;">
                            <button class="exercise-button" onclick="requestHint('\${exercise.id}')">
                                💡 \${currentLanguage === 'pt' ? 'Dica' : 'Hint'}
                            </button>
                        </div>

                        <div id="feedback-\${exercise.id}" class="feedback"></div>
                        <div id="hint-\${exercise.id}" style="margin-top: 15px;"></div>
                    \`;

                    container.classList.add('active');
                }

                function showFeedback(feedbackData) {
                    const feedbackDiv = document.getElementById(\`feedback-\${feedbackData.exerciseId}\`);
                    const isCorrect = feedbackData.isCorrect;

                    // Mark correct/incorrect options
                    document.querySelectorAll('.option').forEach(opt => {
                        opt.onclick = null; // Disable clicking
                        const letter = opt.textContent.trim().charAt(0);

                        if (letter === feedbackData.correctAnswer) {
                            opt.classList.add('correct');
                        } else if (opt.classList.contains('selected') && !isCorrect) {
                            opt.classList.add('incorrect');
                        }
                    });

                    feedbackDiv.className = \`feedback show \${isCorrect ? 'correct' : 'incorrect'}\`;
                    feedbackDiv.innerHTML = \`
                        <div style="font-weight: bold; margin-bottom: 10px;">
                            \${isCorrect ? '✅' : '❌'} \${isCorrect ?
                                (currentLanguage === 'pt' ? 'Correto!' : 'Correct!') :
                                (currentLanguage === 'pt' ? 'Incorreto!' : 'Incorrect!')
                            }
                        </div>
                        <div><strong>\${currentLanguage === 'pt' ? 'Explicação:' : 'Explanation:'}</strong> \${feedbackData.explanation}</div>
                        \${feedbackData.tips && feedbackData.tips.length > 0 ? \`
                            <div style="margin-top: 15px;">
                                <strong>\${currentLanguage === 'pt' ? 'Dicas:' : 'Tips:'}</strong>
                                <ul>
                                    \${feedbackData.tips.map(tip => \`<li>\${tip}</li>\`).join('')}
                                </ul>
                            </div>
                        \` : ''}
                    \`;

                    currentExercise.answered = true;
                }

                function showHint(hint) {
                    const hintDiv = document.getElementById(\`hint-\${currentExercise.id}\`);
                    hintDiv.innerHTML = \`
                        <div style="background: rgba(255, 193, 7, 0.2); padding: 15px; border-radius: 10px; border-left: 4px solid #ffc107;">
                            <strong>💡 \${currentLanguage === 'pt' ? 'Dica:' : 'Hint:'}</strong> \${hint}
                        </div>
                    \`;
                }

                // Initialize complexity chart
                const ctx = document.getElementById('complexityChart').getContext('2d');
                new Chart(ctx, {
                    type: 'line',
                    data: {
                        labels: ['10', '50', '100', '500', '1000', '5000'],
                        datasets: [
                            {
                                label: 'O(1) - ${this.currentLanguage === 'pt' ? 'Constante' : 'Constant'}',
                                data: [1, 1, 1, 1, 1, 1],
                                borderColor: '#4caf50',
                                backgroundColor: 'rgba(76, 175, 80, 0.1)',
                                fill: false,
                                tension: 0.1
                            },
                            {
                                label: 'O(log n) - ${this.currentLanguage === 'pt' ? 'Logarítmico' : 'Logarithmic'}',
                                data: [3, 6, 7, 9, 10, 12],
                                borderColor: '#ffeb3b',
                                backgroundColor: 'rgba(255, 235, 59, 0.1)',
                                fill: false,
                                tension: 0.1
                            },
                            {
                                label: 'O(n) - ${this.currentLanguage === 'pt' ? 'Linear' : 'Linear'}',
                                data: [10, 50, 100, 500, 1000, 5000],
                                borderColor: '#ff9800',
                                backgroundColor: 'rgba(255, 152, 0, 0.1)',
                                fill: false,
                                tension: 0.1
                            },
                            {
                                label: 'O(n²) - ${this.currentLanguage === 'pt' ? 'Quadrático' : 'Quadratic'}',
                                data: [100, 2500, 10000, 250000, 1000000, 25000000],
                                borderColor: '#f44336',
                                backgroundColor: 'rgba(244, 67, 54, 0.1)',
                                fill: false,
                                tension: 0.1
                            }
                        ]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            title: {
                                display: true,
                                text: '${this.currentLanguage === 'pt' ? 'Comparação de Complexidades' : 'Complexity Comparison'}',
                                color: '#fff',
                                font: { size: 16 }
                            },
                            legend: {
                                labels: { color: '#fff' }
                            }
                        },
                        scales: {
                            y: {
                                type: 'logarithmic',
                                title: {
                                    display: true,
                                    text: '${this.currentLanguage === 'pt' ? 'Operações' : 'Operations'}',
                                    color: '#fff'
                                },
                                ticks: { color: '#fff' },
                                grid: { color: 'rgba(255, 255, 255, 0.1)' }
                            },
                            x: {
                                title: {
                                    display: true,
                                    text: '${this.currentLanguage === 'pt' ? 'Tamanho da Entrada (n)' : 'Input Size (n)'}',
                                    color: '#fff'
                                },
                                ticks: { color: '#fff' },
                                grid: { color: 'rgba(255, 255, 255, 0.1)' }
                            }
                        }
                    }
                });
            </script>
        </body>
        </html>
        `;
    }
}

module.exports = LearningModeExtended;