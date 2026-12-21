const vscode = require('vscode');
const AlgorithmLearningAssistant = require('../modules/AlgorithmLearningAssistant');

class AlgorithmLearningPanel {
    constructor(context) {
        this.context = context;
        try {
            this.assistant = new AlgorithmLearningAssistant();
        } catch (error) {
            console.error('Erro ao inicializar AlgorithmLearningAssistant:', error);
            this.assistant = null;
        }
        this.panel = null;
        this.currentQuiz = null;
    }

    show() {
        if (this.panel) {
            this.panel.reveal(vscode.ViewColumn.Two);
            return;
        }

        this.panel = vscode.window.createWebviewPanel(
            'algorithmLearning',
            '🎓 Algorithm Learning Assistant',
            vscode.ViewColumn.Two,
            {
                enableScripts: true,
                retainContextWhenHidden: true,
                localResourceRoots: []
            }
        );

        this.panel.webview.html = this.getWebviewContent();
        this.setupWebviewMessageHandling();

        this.panel.onDidDispose(() => {
            this.panel = null;
        });
    }

    getWebviewContent() {
        return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Algorithm Learning Assistant</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: #fff;
            line-height: 1.6;
            padding: 20px;
            min-height: 100vh;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
        }

        .header {
            text-align: center;
            margin-bottom: 30px;
            padding: 30px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 20px;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .header h1 {
            font-size: 2.5em;
            margin-bottom: 10px;
            background: linear-gradient(45deg, #ffd700, #ffed4e);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        .header p {
            font-size: 1.1em;
            opacity: 0.9;
        }

        .navigation {
            display: flex;
            justify-content: center;
            gap: 15px;
            margin-bottom: 30px;
            flex-wrap: wrap;
        }

        .nav-button {
            padding: 12px 25px;
            background: rgba(255, 255, 255, 0.15);
            border: 1px solid rgba(255, 255, 255, 0.3);
            border-radius: 25px;
            color: white;
            cursor: pointer;
            transition: all 0.3s ease;
            font-weight: 500;
        }

        .nav-button:hover {
            background: rgba(255, 255, 255, 0.25);
            transform: translateY(-2px);
        }

        .nav-button.active {
            background: linear-gradient(45deg, #ffd700, #ffed4e);
            color: #333;
        }

        .section {
            display: none;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 15px;
            padding: 25px;
            margin-bottom: 20px;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .section.active {
            display: block;
        }

        .section h2 {
            color: #ffd700;
            margin-bottom: 20px;
            font-size: 1.5em;
        }

        .input-group {
            margin-bottom: 20px;
        }

        .input-group label {
            display: block;
            margin-bottom: 8px;
            font-weight: 500;
            color: #ffd700;
        }

        input, select, textarea {
            width: 100%;
            padding: 12px;
            border: 1px solid rgba(255, 255, 255, 0.3);
            border-radius: 8px;
            background: rgba(0, 0, 0, 0.2);
            color: white;
            font-size: 14px;
        }

        input::placeholder, textarea::placeholder {
            color: rgba(255, 255, 255, 0.6);
        }

        input:focus, select:focus, textarea:focus {
            outline: none;
            border-color: #ffd700;
            box-shadow: 0 0 10px rgba(255, 215, 0, 0.3);
        }

        button {
            padding: 12px 25px;
            background: linear-gradient(45deg, #ffd700, #ffed4e);
            border: none;
            border-radius: 25px;
            color: #333;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.3s ease;
            margin: 5px;
        }

        button:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(255, 215, 0, 0.4);
        }

        button:disabled {
            background: rgba(255, 255, 255, 0.2);
            color: rgba(255, 255, 255, 0.5);
            cursor: not-allowed;
            transform: none;
            box-shadow: none;
        }

        .result-area {
            background: rgba(0, 0, 0, 0.2);
            border-radius: 10px;
            padding: 20px;
            margin-top: 20px;
            border-left: 4px solid #ffd700;
            max-height: 500px;
            overflow-y: auto;
        }

        .loading {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            padding: 40px;
            color: #ffd700;
        }

        .spinner {
            width: 30px;
            height: 30px;
            border: 3px solid rgba(255, 215, 0, 0.3);
            border-top: 3px solid #ffd700;
            border-radius: 50%;
            animation: spin 1s linear infinite;
        }

        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        .progress-stats {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 15px;
            margin-bottom: 20px;
        }

        .stat-card {
            background: rgba(255, 215, 0, 0.1);
            padding: 20px;
            border-radius: 10px;
            text-align: center;
            border: 1px solid rgba(255, 215, 0, 0.3);
        }

        .stat-value {
            font-size: 2em;
            font-weight: bold;
            color: #ffd700;
        }

        .stat-label {
            font-size: 0.9em;
            opacity: 0.8;
            margin-top: 5px;
        }

        .quiz-question {
            background: rgba(255, 255, 255, 0.05);
            padding: 20px;
            border-radius: 10px;
            margin-bottom: 20px;
            border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .quiz-options {
            display: grid;
            gap: 10px;
            margin: 15px 0;
        }

        .quiz-option {
            padding: 10px 15px;
            background: rgba(255, 255, 255, 0.1);
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 8px;
            cursor: pointer;
            transition: all 0.3s ease;
        }

        .quiz-option:hover {
            background: rgba(255, 255, 255, 0.2);
        }

        .quiz-option.selected {
            background: rgba(255, 215, 0, 0.3);
            border-color: #ffd700;
        }

        .quiz-option.correct {
            background: rgba(0, 255, 0, 0.3);
            border-color: #00ff00;
        }

        .quiz-option.incorrect {
            background: rgba(255, 0, 0, 0.3);
            border-color: #ff0000;
        }

        .visualization-area {
            background: rgba(255, 255, 255, 0.95);
            color: #333;
            border-radius: 10px;
            padding: 20px;
            margin-top: 20px;
            min-height: 300px;
        }

        .algorithm-steps {
            display: grid;
            gap: 10px;
            margin-top: 15px;
        }

        .step {
            padding: 10px 15px;
            background: rgba(255, 215, 0, 0.1);
            border-left: 4px solid #ffd700;
            border-radius: 5px;
        }

        .step.active {
            background: rgba(255, 215, 0, 0.3);
            font-weight: bold;
        }

        .algorithms-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 15px;
            margin-top: 20px;
        }

        .algorithm-card {
            background: rgba(255, 255, 255, 0.1);
            padding: 20px;
            border-radius: 10px;
            border: 1px solid rgba(255, 255, 255, 0.2);
            cursor: pointer;
            transition: all 0.3s ease;
        }

        .algorithm-card:hover {
            background: rgba(255, 255, 255, 0.2);
            transform: translateY(-2px);
        }

        .algorithm-card h3 {
            color: #ffd700;
            margin-bottom: 10px;
        }

        .algorithm-card p {
            font-size: 0.9em;
            opacity: 0.8;
        }

        .difficulty-badge {
            display: inline-block;
            padding: 4px 8px;
            border-radius: 12px;
            font-size: 0.7em;
            font-weight: bold;
            margin-top: 10px;
        }

        .difficulty-beginner {
            background: rgba(0, 255, 0, 0.3);
            color: #00ff00;
        }

        .difficulty-intermediate {
            background: rgba(255, 165, 0, 0.3);
            color: #ffa500;
        }

        .difficulty-advanced {
            background: rgba(255, 0, 0, 0.3);
            color: #ff0000;
        }

        .feedback-area {
            background: rgba(255, 215, 0, 0.1);
            border: 1px solid rgba(255, 215, 0, 0.3);
            border-radius: 10px;
            padding: 15px;
            margin-top: 15px;
        }

        code {
            background: rgba(0, 0, 0, 0.3);
            padding: 2px 6px;
            border-radius: 4px;
            font-family: 'Consolas', 'Monaco', monospace;
        }

        pre {
            background: rgba(0, 0, 0, 0.4);
            padding: 15px;
            border-radius: 8px;
            overflow-x: auto;
            margin: 10px 0;
        }

        .controls {
            display: flex;
            gap: 10px;
            margin-top: 15px;
            flex-wrap: wrap;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🎓 Algorithm Learning Assistant</h1>
            <p>Sistema educacional interativo com IA para aprender algoritmos</p>
        </div>

        <div class="navigation">
            <button class="nav-button active" onclick="showSection('learn')">📚 Aprender</button>
            <button class="nav-button" onclick="showSection('practice')">🏋️ Praticar</button>
            <button class="nav-button" onclick="showSection('quiz')">🧠 Quiz</button>
            <button class="nav-button" onclick="showSection('visualize')">👁️ Visualizar</button>
            <button class="nav-button" onclick="showSection('progress')">📊 Progresso</button>
        </div>

        <!-- Seção Aprender -->
        <div id="learn" class="section active">
            <h2>📚 Explicação de Algoritmos</h2>

            <div class="input-group">
                <label for="algorithmSelect">Escolha um algoritmo:</label>
                <select id="algorithmSelect">
                    <option value="bubble-sort">Bubble Sort</option>
                    <option value="quick-sort">Quick Sort</option>
                    <option value="merge-sort">Merge Sort</option>
                    <option value="binary-search">Binary Search</option>
                    <option value="linear-search">Linear Search</option>
                    <option value="dijkstra">Dijkstra's Algorithm</option>
                    <option value="dfs">Depth-First Search</option>
                    <option value="bfs">Breadth-First Search</option>
                    <option value="heap-sort">Heap Sort</option>
                    <option value="insertion-sort">Insertion Sort</option>
                    <option value="selection-sort">Selection Sort</option>
                    <option value="kruskal">Kruskal's Algorithm</option>
                    <option value="custom">Algoritmo Personalizado</option>
                </select>
            </div>

            <div class="input-group" id="customAlgorithmInput" style="display: none;">
                <label for="customAlgorithm">Nome do algoritmo personalizado:</label>
                <input type="text" id="customAlgorithm" placeholder="Digite o nome do algoritmo...">
            </div>

            <div class="input-group">
                <label for="difficultySelect">Nível de dificuldade:</label>
                <select id="difficultySelect">
                    <option value="beginner">Iniciante</option>
                    <option value="intermediate">Intermediário</option>
                    <option value="advanced">Avançado</option>
                </select>
            </div>

            <div class="controls">
                <button onclick="explainAlgorithm()">🎯 Explicar Algoritmo</button>
                <button onclick="generateExercises()">📝 Gerar Exercícios</button>
            </div>

            <div id="explanationResult" class="result-area" style="display: none;"></div>
        </div>

        <!-- Seção Praticar -->
        <div id="practice" class="section">
            <h2>🏋️ Exercícios Práticos</h2>

            <div class="algorithms-grid" id="practiceAlgorithms">
                <div class="algorithm-card" onclick="startPractice('sorting')">
                    <h3>🔢 Algoritmos de Ordenação</h3>
                    <p>Pratique bubble sort, quick sort, merge sort e mais</p>
                    <span class="difficulty-badge difficulty-beginner">Iniciante</span>
                </div>
                <div class="algorithm-card" onclick="startPractice('searching')">
                    <h3>🔍 Algoritmos de Busca</h3>
                    <p>Binary search, linear search e variações</p>
                    <span class="difficulty-badge difficulty-beginner">Iniciante</span>
                </div>
                <div class="algorithm-card" onclick="startPractice('graph')">
                    <h3>🌐 Algoritmos de Grafos</h3>
                    <p>DFS, BFS, Dijkstra, Kruskal</p>
                    <span class="difficulty-badge difficulty-intermediate">Intermediário</span>
                </div>
                <div class="algorithm-card" onclick="startPractice('dp')">
                    <h3>🧩 Programação Dinâmica</h3>
                    <p>Fibonacci, knapsack, LCS</p>
                    <span class="difficulty-badge difficulty-advanced">Avançado</span>
                </div>
            </div>

            <div id="practiceResult" class="result-area" style="display: none;"></div>
        </div>

        <!-- Seção Quiz -->
        <div id="quiz" class="section">
            <h2>🧠 Quiz Interativo</h2>

            <div class="input-group">
                <label for="quizTopic">Tópico do Quiz:</label>
                <select id="quizTopic">
                    <option value="sorting-algorithms">Algoritmos de Ordenação</option>
                    <option value="searching-algorithms">Algoritmos de Busca</option>
                    <option value="graph-algorithms">Algoritmos de Grafos</option>
                    <option value="time-complexity">Complexidade de Tempo</option>
                    <option value="space-complexity">Complexidade de Espaço</option>
                    <option value="data-structures">Estruturas de Dados</option>
                </select>
            </div>

            <div class="input-group">
                <label for="numQuestions">Número de questões:</label>
                <select id="numQuestions">
                    <option value="5">5 questões</option>
                    <option value="10">10 questões</option>
                    <option value="15">15 questões</option>
                    <option value="20">20 questões</option>
                </select>
            </div>

            <div class="controls">
                <button onclick="startQuiz()">🚀 Iniciar Quiz</button>
                <button onclick="resetQuiz()" id="resetQuizBtn" style="display: none;">🔄 Novo Quiz</button>
            </div>

            <div id="quizContainer" style="display: none;">
                <div id="quizProgress"></div>
                <div id="currentQuestion"></div>
                <div id="quizFeedback" class="feedback-area" style="display: none;"></div>
            </div>

            <div id="quizResults" style="display: none;"></div>
        </div>

        <!-- Seção Visualizar -->
        <div id="visualize" class="section">
            <h2>👁️ Visualização de Algoritmos</h2>

            <div class="input-group">
                <label for="visualAlgorithm">Algoritmo para visualizar:</label>
                <select id="visualAlgorithm">
                    <option value="bubble-sort">Bubble Sort</option>
                    <option value="quick-sort">Quick Sort</option>
                    <option value="binary-search">Binary Search</option>
                    <option value="dfs">DFS - Busca em Profundidade</option>
                    <option value="bfs">BFS - Busca em Largura</option>
                </select>
            </div>

            <div class="input-group">
                <label for="visualInput">Dados de entrada (opcional):</label>
                <input type="text" id="visualInput" placeholder="Ex: [5, 2, 8, 1, 9] para ordenação">
            </div>

            <div class="controls">
                <button onclick="createVisualization()">🎬 Criar Visualização</button>
                <button onclick="stepThrough()" id="stepBtn" style="display: none;">⏭️ Próximo Passo</button>
                <button onclick="resetVisualization()" id="resetVisBtn" style="display: none;">🔄 Reiniciar</button>
            </div>

            <div id="visualizationResult" class="visualization-area" style="display: none;"></div>
            <div id="algorithmSteps" class="algorithm-steps" style="display: none;"></div>
        </div>

        <!-- Seção Progresso -->
        <div id="progress" class="section">
            <h2>📊 Seu Progresso de Aprendizado</h2>

            <div class="progress-stats">
                <div class="stat-card">
                    <div class="stat-value" id="totalTopics">0</div>
                    <div class="stat-label">Tópicos Estudados</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value" id="totalActivities">0</div>
                    <div class="stat-label">Atividades Completas</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value" id="averageScore">0%</div>
                    <div class="stat-label">Pontuação Média</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value" id="streakDays">0</div>
                    <div class="stat-label">Sequência (dias)</div>
                </div>
            </div>

            <div class="controls">
                <button onclick="updateProgress()">🔄 Atualizar Estatísticas</button>
                <button onclick="generateLearningPath()">🗺️ Plano Personalizado</button>
            </div>

            <div id="progressDetails" class="result-area" style="display: none;"></div>
            <div id="learningPath" class="result-area" style="display: none;"></div>
        </div>
    </div>

    <script>
        const vscode = acquireVsCodeApi();
        let currentQuizData = null;
        let currentQuestionIndex = 0;
        let quizScore = 0;
        let userAnswers = [];

        function showSection(sectionId) {
            // Hide all sections
            document.querySelectorAll('.section').forEach(section => {
                section.classList.remove('active');
            });

            // Remove active class from all nav buttons
            document.querySelectorAll('.nav-button').forEach(button => {
                button.classList.remove('active');
            });

            // Show selected section
            document.getElementById(sectionId).classList.add('active');

            // Add active class to clicked button
            event.target.classList.add('active');
        }

        // Show/hide custom algorithm input
        document.getElementById('algorithmSelect').addEventListener('change', function() {
            const customInput = document.getElementById('customAlgorithmInput');
            if (this.value === 'custom') {
                customInput.style.display = 'block';
            } else {
                customInput.style.display = 'none';
            }
        });

        function explainAlgorithm() {
            const algorithmSelect = document.getElementById('algorithmSelect');
            const difficulty = document.getElementById('difficultySelect').value;

            let algorithmName;
            if (algorithmSelect.value === 'custom') {
                algorithmName = document.getElementById('customAlgorithm').value.trim();
                if (!algorithmName) {
                    vscode.postMessage({
                        command: 'showError',
                        message: 'Por favor, digite o nome do algoritmo personalizado.'
                    });
                    return;
                }
            } else {
                algorithmName = algorithmSelect.options[algorithmSelect.selectedIndex].text;
            }

            showLoading('explanationResult');

            vscode.postMessage({
                command: 'explainAlgorithm',
                algorithmName: algorithmName,
                difficulty: difficulty
            });
        }

        function generateExercises() {
            const algorithmSelect = document.getElementById('algorithmSelect');
            const difficulty = document.getElementById('difficultySelect').value;

            let algorithmName;
            if (algorithmSelect.value === 'custom') {
                algorithmName = document.getElementById('customAlgorithm').value.trim();
                if (!algorithmName) {
                    vscode.postMessage({
                        command: 'showError',
                        message: 'Por favor, digite o nome do algoritmo personalizado.'
                    });
                    return;
                }
            } else {
                algorithmName = algorithmSelect.options[algorithmSelect.selectedIndex].text;
            }

            showLoading('explanationResult');

            vscode.postMessage({
                command: 'generateExercises',
                algorithmName: algorithmName,
                difficulty: difficulty
            });
        }

        function startPractice(category) {
            showLoading('practiceResult');

            vscode.postMessage({
                command: 'startPractice',
                category: category
            });
        }

        function startQuiz() {
            const topic = document.getElementById('quizTopic').value;
            const numQuestions = parseInt(document.getElementById('numQuestions').value);

            document.getElementById('quizContainer').style.display = 'none';
            document.getElementById('quizResults').style.display = 'none';
            document.getElementById('resetQuizBtn').style.display = 'none';

            showLoading('quizContainer');

            vscode.postMessage({
                command: 'generateQuiz',
                topic: topic,
                numQuestions: numQuestions
            });
        }

        function selectQuizOption(optionIndex) {
            // Remove previous selections
            document.querySelectorAll('.quiz-option').forEach(option => {
                option.classList.remove('selected');
            });

            // Add selection to clicked option
            document.querySelectorAll('.quiz-option')[optionIndex].classList.add('selected');
        }

        function submitQuizAnswer() {
            const selectedOption = document.querySelector('.quiz-option.selected');
            if (!selectedOption) {
                vscode.postMessage({
                    command: 'showError',
                    message: 'Por favor, selecione uma resposta.'
                });
                return;
            }

            const selectedIndex = Array.from(document.querySelectorAll('.quiz-option')).indexOf(selectedOption);
            const currentQuestion = currentQuizData.questions[currentQuestionIndex];
            const isCorrect = selectedIndex === currentQuestion.correct;

            userAnswers.push({
                questionIndex: currentQuestionIndex,
                selectedAnswer: selectedIndex,
                isCorrect: isCorrect
            });

            if (isCorrect) {
                quizScore++;
                selectedOption.classList.add('correct');
            } else {
                selectedOption.classList.add('incorrect');
                document.querySelectorAll('.quiz-option')[currentQuestion.correct].classList.add('correct');
            }

            // Show feedback
            const feedback = document.getElementById('quizFeedback');
            feedback.innerHTML = \`
                <h4>\${isCorrect ? '✅ Correto!' : '❌ Incorreto'}</h4>
                <p><strong>Explicação:</strong> \${currentQuestion.explanation}</p>
            \`;
            feedback.style.display = 'block';

            setTimeout(() => {
                nextQuestion();
            }, 3000);
        }

        function nextQuestion() {
            currentQuestionIndex++;

            if (currentQuestionIndex >= currentQuizData.questions.length) {
                showQuizResults();
            } else {
                displayQuestion(currentQuizData.questions[currentQuestionIndex]);
            }
        }

        function displayQuestion(question) {
            const questionContainer = document.getElementById('currentQuestion');

            questionContainer.innerHTML = \`
                <div class="quiz-question">
                    <h3>Questão \${currentQuestionIndex + 1} de \${currentQuizData.questions.length}</h3>
                    <p><strong>\${question.question}</strong></p>
                    <div class="quiz-options">
                        \${question.options.map((option, index) =>
                            \`<div class="quiz-option" onclick="selectQuizOption(\${index})">\${option}</div>\`
                        ).join('')}
                    </div>
                    <button onclick="submitQuizAnswer()" style="margin-top: 15px;">Enviar Resposta</button>
                </div>
            \`;

            // Update progress
            const progress = ((currentQuestionIndex + 1) / currentQuizData.questions.length) * 100;
            document.getElementById('quizProgress').innerHTML = \`
                <div style="background: rgba(255,255,255,0.2); height: 10px; border-radius: 5px; margin-bottom: 20px;">
                    <div style="background: #ffd700; height: 100%; width: \${progress}%; border-radius: 5px; transition: width 0.3s ease;"></div>
                </div>
                <p>Progresso: \${currentQuestionIndex + 1}/\${currentQuizData.questions.length} questões</p>
            \`;

            document.getElementById('quizFeedback').style.display = 'none';
        }

        function showQuizResults() {
            const percentage = Math.round((quizScore / currentQuizData.questions.length) * 100);

            document.getElementById('currentQuestion').innerHTML = '';
            document.getElementById('quizProgress').innerHTML = '';
            document.getElementById('quizFeedback').style.display = 'none';

            document.getElementById('quizResults').innerHTML = \`
                <h3>🏆 Resultados do Quiz</h3>
                <div class="stat-card" style="margin: 20px 0;">
                    <div class="stat-value">\${percentage}%</div>
                    <div class="stat-label">Pontuação Final</div>
                </div>
                <p><strong>Acertos:</strong> \${quizScore} de \${currentQuizData.questions.length} questões</p>
                <p><strong>Avaliação:</strong> \${getPerformanceMessage(percentage)}</p>
            \`;

            document.getElementById('quizResults').style.display = 'block';
            document.getElementById('resetQuizBtn').style.display = 'inline-block';
        }

        function getPerformanceMessage(percentage) {
            if (percentage >= 90) return '🌟 Excelente! Você domina este tópico!';
            if (percentage >= 70) return '👍 Bom trabalho! Continue praticando!';
            if (percentage >= 50) return '📚 Você está no caminho certo. Revise os conceitos.';
            return '💪 Continue estudando. A prática leva à perfeição!';
        }

        function resetQuiz() {
            currentQuizData = null;
            currentQuestionIndex = 0;
            quizScore = 0;
            userAnswers = [];

            document.getElementById('quizContainer').style.display = 'none';
            document.getElementById('quizResults').style.display = 'none';
            document.getElementById('resetQuizBtn').style.display = 'none';
        }

        function createVisualization() {
            const algorithm = document.getElementById('visualAlgorithm').value;
            const input = document.getElementById('visualInput').value.trim();

            showLoading('visualizationResult');

            vscode.postMessage({
                command: 'createVisualization',
                algorithm: algorithm,
                input: input || null
            });
        }

        function stepThrough() {
            // Implementation for step-by-step visualization
            vscode.postMessage({
                command: 'stepVisualization'
            });
        }

        function resetVisualization() {
            document.getElementById('visualizationResult').style.display = 'none';
            document.getElementById('algorithmSteps').style.display = 'none';
            document.getElementById('stepBtn').style.display = 'none';
            document.getElementById('resetVisBtn').style.display = 'none';
        }

        function updateProgress() {
            vscode.postMessage({
                command: 'updateProgress'
            });
        }

        function generateLearningPath() {
            showLoading('learningPath');

            vscode.postMessage({
                command: 'generateLearningPath'
            });
        }

        function showLoading(elementId) {
            const element = document.getElementById(elementId);
            element.innerHTML = '<div class="loading"><div class="spinner"></div><span>Processando com IA...</span></div>';
            element.style.display = 'block';
        }

        // Handle messages from extension
        window.addEventListener('message', event => {
            const message = event.data;

            switch (message.command) {
                case 'explanationResult':
                    document.getElementById('explanationResult').innerHTML = message.result;
                    document.getElementById('explanationResult').style.display = 'block';
                    break;

                case 'exercisesResult':
                    document.getElementById('explanationResult').innerHTML = message.result;
                    document.getElementById('explanationResult').style.display = 'block';
                    break;

                case 'practiceResult':
                    document.getElementById('practiceResult').innerHTML = message.result;
                    document.getElementById('practiceResult').style.display = 'block';
                    break;

                case 'quizResult':
                    try {
                        currentQuizData = JSON.parse(message.result);
                        currentQuestionIndex = 0;
                        quizScore = 0;
                        userAnswers = [];

                        document.getElementById('quizContainer').style.display = 'block';
                        displayQuestion(currentQuizData.questions[0]);
                    } catch (error) {
                        document.getElementById('quizContainer').innerHTML = message.result;
                        document.getElementById('quizContainer').style.display = 'block';
                    }
                    break;

                case 'visualizationResult':
                    document.getElementById('visualizationResult').innerHTML = message.result;
                    document.getElementById('visualizationResult').style.display = 'block';
                    document.getElementById('stepBtn').style.display = 'inline-block';
                    document.getElementById('resetVisBtn').style.display = 'inline-block';
                    break;

                case 'progressResult':
                    const stats = message.result;
                    document.getElementById('totalTopics').textContent = stats.totalTopics || 0;
                    document.getElementById('totalActivities').textContent = stats.totalActivities || 0;
                    document.getElementById('averageScore').textContent = (stats.averageScore || 0).toFixed(0) + '%';
                    document.getElementById('streakDays').textContent = stats.streakDays || 0;

                    document.getElementById('progressDetails').innerHTML = \`
                        <h3>📈 Detalhes do Progresso</h3>
                        <p><strong>Pontos Fortes:</strong> \${stats.strengths?.join(', ') || 'Nenhum ainda'}</p>
                        <p><strong>Áreas para Melhorar:</strong> \${stats.weaknesses?.join(', ') || 'Nenhuma identificada'}</p>
                        <p><strong>Tópicos Recentes:</strong> \${stats.recentTopics?.join(', ') || 'Nenhum'}</p>
                    \`;
                    document.getElementById('progressDetails').style.display = 'block';
                    break;

                case 'learningPathResult':
                    document.getElementById('learningPath').innerHTML = message.result;
                    document.getElementById('learningPath').style.display = 'block';
                    break;
            }
        });
    </script>
</body>
</html>`;
    }

    setupWebviewMessageHandling() {
        this.panel.webview.onDidReceiveMessage(async (message) => {
            switch (message.command) {
                case 'explainAlgorithm':
                    try {
                        if (!this.assistant) {
                            throw new Error('Assistente não disponível. Verifique a configuração da API.');
                        }
                        const result = await this.assistant.explainAlgorithm(
                            message.algorithmName,
                            message.difficulty
                        );
                        this.panel.webview.postMessage({
                            command: 'explanationResult',
                            result: result
                        });
                    } catch (error) {
                        const fallbackResult = this.getFallbackExplanation(message.algorithmName, message.difficulty);
                        this.panel.webview.postMessage({
                            command: 'explanationResult',
                            result: fallbackResult
                        });
                        vscode.window.showWarningMessage(`Usando explicação offline: ${error.message}`);
                    }
                    break;

                case 'generateExercises':
                    try {
                        if (!this.assistant) {
                            throw new Error('Assistente não disponível');
                        }
                        const result = await this.assistant.generateInteractiveExercises(
                            message.algorithmName,
                            message.difficulty
                        );
                        this.panel.webview.postMessage({
                            command: 'exercisesResult',
                            result: result
                        });
                    } catch (error) {
                        const fallbackExercises = this.getFallbackExercises(message.algorithmName);
                        this.panel.webview.postMessage({
                            command: 'exercisesResult',
                            result: fallbackExercises
                        });
                        vscode.window.showWarningMessage(`Usando exercícios offline: ${error.message}`);
                    }
                    break;

                case 'startPractice':
                    try {
                        const result = await this.assistant.generateInteractiveExercises(
                            message.category,
                            'intermediate'
                        );
                        this.panel.webview.postMessage({
                            command: 'practiceResult',
                            result: result
                        });
                    } catch (error) {
                        vscode.window.showErrorMessage(`Erro na prática: ${error.message}`);
                    }
                    break;

                case 'generateQuiz':
                    try {
                        const result = await this.assistant.generateQuiz(
                            message.topic,
                            message.numQuestions
                        );
                        this.panel.webview.postMessage({
                            command: 'quizResult',
                            result: result
                        });
                    } catch (error) {
                        vscode.window.showErrorMessage(`Erro no quiz: ${error.message}`);
                    }
                    break;

                case 'createVisualization':
                    try {
                        const result = await this.assistant.createVisualization(
                            message.algorithm,
                            message.input
                        );
                        this.panel.webview.postMessage({
                            command: 'visualizationResult',
                            result: result
                        });
                    } catch (error) {
                        vscode.window.showErrorMessage(`Erro na visualização: ${error.message}`);
                    }
                    break;

                case 'updateProgress':
                    try {
                        const stats = this.assistant.getLearningStatistics();
                        this.panel.webview.postMessage({
                            command: 'progressResult',
                            result: stats
                        });
                    } catch (error) {
                        vscode.window.showErrorMessage(`Erro no progresso: ${error.message}`);
                    }
                    break;

                case 'generateLearningPath':
                    try {
                        const stats = this.assistant.getLearningStatistics();
                        const result = await this.assistant.adaptLearningPath(
                            Array.from(this.assistant.learningProgress.values()),
                            stats.strengths,
                            stats.weaknesses
                        );
                        this.panel.webview.postMessage({
                            command: 'learningPathResult',
                            result: result
                        });
                    } catch (error) {
                        vscode.window.showErrorMessage(`Erro no plano: ${error.message}`);
                    }
                    break;

                case 'showError':
                    vscode.window.showErrorMessage(message.message);
                    break;
            }
        });
    }

    getFallbackExercises(algorithmName) {
        const exercises = {
            'binary_search': `
🎯 **EXERCÍCIOS PRÁTICOS - BUSCA BINÁRIA**

📝 **Exercício 1: Implementação Básica**
Implemente uma função de busca binária que receba um array ordenado e um valor a ser procurado.

\`\`\`javascript
function binarySearch(arr, target) {
    // Seu código aqui
    // Retorne o índice do elemento ou -1 se não encontrado
}
\`\`\`

🧪 **Teste seus conhecimentos:**
1. Qual é o primeiro elemento verificado em [1,3,5,7,9,11,13] ao buscar 7?
2. Quantas comparações são necessárias no pior caso para um array de 16 elementos?
3. Por que o array precisa estar ordenado?

💡 **Dica:** Sempre compare com o elemento do meio e divida o problema pela metade!
            `,
            'bubble_sort': `
🎯 **EXERCÍCIOS PRÁTICOS - BUBBLE SORT**

📝 **Exercício 1: Trace de Execução**
Trace a execução do Bubble Sort no array [64, 34, 25, 12, 22]:

Passada 1: [?, ?, ?, ?, ?]
Passada 2: [?, ?, ?, ?, ?]
Passada 3: [?, ?, ?, ?, ?]
Passada 4: [?, ?, ?, ?, ?]

🧪 **Perguntas:**
1. Quantas trocas são feitas na primeira passada?
2. Qual elemento chegará à posição final primeiro?
3. Como otimizar para parar cedo se o array já estiver ordenado?

💡 **Desafio:** Implemente uma versão otimizada que detecta quando não há mais trocas!
            `
        };

        return exercises[algorithmName.toLowerCase()] || `
🎯 **EXERCÍCIOS OFFLINE - ${algorithmName.toUpperCase()}**

⚠️ **Modo offline ativo** - Conecte-se à internet para exercícios interativos com IA.

📚 **Sugestões de estudo:**
1. 📖 Leia sobre o algoritmo ${algorithmName}
2. 💻 Implemente o algoritmo em sua linguagem favorita
3. 🧪 Teste com diferentes casos (melhor, pior, médio)
4. 📊 Analise a complexidade temporal e espacial
5. 🔍 Compare com algoritmos similares

💡 **Recursos recomendados:**
- Livros de algoritmos
- Plataformas de programação online
- Visualizadores de algoritmos
        `;
    }

    getFallbackExplanation(algorithmName, difficulty) {
        const explanations = {
            'binary_search': {
                beginner: `
🔍 **BUSCA BINÁRIA - Explicação para Iniciantes**

📚 **O que é:**
A busca binária é como procurar uma palavra no dicionário. Você não olha página por página, mas abre no meio e vê se a palavra está antes ou depois.

🎯 **Como funciona:**
1. Procura no meio da lista ordenada
2. Se encontrou, ótimo!
3. Se o que procura é menor, vai para a metade esquerda
4. Se é maior, vai para a metade direita
5. Repete até encontrar

⚡ **Complexidade:** O(log n) - muito rápido!

💡 **Exemplo prático:**
Procurar o número 7 em [1, 3, 5, 7, 9, 11, 13]
- Olha no meio: 7 ✓ Encontrado!

🔑 **Requisito importante:** A lista DEVE estar ordenada!
                `,
                intermediate: `
🔍 **BUSCA BINÁRIA - Nível Intermediário**

📊 **Análise Algorítmica:**
- **Complexidade Temporal:** O(log n)
- **Complexidade Espacial:** O(1) iterativo, O(log n) recursivo
- **Tipo:** Algoritmo de divisão e conquista

🛠️ **Implementação Conceitual:**
\`\`\`
função buscaBinaria(lista, alvo):
    inicio = 0
    fim = tamanho(lista) - 1

    enquanto inicio <= fim:
        meio = (inicio + fim) / 2
        se lista[meio] == alvo:
            retornar meio
        senão se lista[meio] < alvo:
            inicio = meio + 1
        senão:
            fim = meio - 1

    retornar -1  // não encontrado
\`\`\`

📈 **Vantagens:**
- Extremamente eficiente para listas grandes
- Reduz o espaço de busca pela metade a cada iteração
- Previsível e estável

⚠️ **Limitações:**
- Requer lista ordenada
- Não é eficiente para estruturas não-sequenciais
                `
            },
            'bubble_sort': {
                beginner: `
🫧 **BUBBLE SORT - Explicação para Iniciantes**

📚 **O que é:**
Imagine bolhas de ar subindo na água - as maiores sobem mais rápido. O Bubble Sort faz isso com números, "empurrando" os maiores para o final.

🎯 **Como funciona:**
1. Compara dois números vizinhos
2. Se o da esquerda é maior, troca de lugar
3. Continua até o final da lista
4. Repete o processo várias vezes
5. A cada volta, o maior número "borbulha" para o final

⚡ **Complexidade:** O(n²) - não é muito rápido, mas é simples!

💡 **Exemplo prático:**
[64, 34, 25, 12, 22, 11, 90]
Primeira passada: [34, 25, 12, 22, 11, 64, 90]
(64 e 90 "borbulharam" para o final)

🎓 **Ótimo para aprender:** É fácil de entender e implementar!
                `,
                intermediate: `
🫧 **BUBBLE SORT - Nível Intermediário**

📊 **Análise de Complexidade:**
- **Temporal:** O(n²) pior caso, O(n) melhor caso
- **Espacial:** O(1) - ordenação in-place
- **Estabilidade:** Estável (mantém ordem relativa)

🔄 **Otimizações possíveis:**
1. **Early termination:** Para se nenhuma troca ocorrer
2. **Cocktail sort:** Bubble sort bidirecional
3. **Boundary optimization:** Reduz o range a cada passada

⚖️ **Trade-offs:**
- ✅ Simples de implementar
- ✅ Ordenação in-place
- ✅ Detecção de lista já ordenada
- ❌ Ineficiente para listas grandes
- ❌ Muitas comparações desnecessárias

📚 **Valor educacional:** Excelente para ensinar conceitos de ordenação
                `
            }
        };

        const algorithm = explanations[algorithmName.toLowerCase()];
        if (algorithm && algorithm[difficulty]) {
            return algorithm[difficulty];
        }

        return `
📚 **EXPLICAÇÃO OFFLINE - ${algorithmName.toUpperCase()}**

⚠️ **Modo offline ativo** - Conecte-se à internet para explicações detalhadas com IA.

📖 **Informações básicas sobre ${algorithmName}:**

Este é um algoritmo importante em ciência da computação. Para uma explicação completa e interativa:

1. 🌐 Verifique sua conexão com a internet
2. 🔑 Configure a API key do Google Gemini (se necessário)
3. 🔄 Tente novamente

💡 **Dica:** Consulte livros de algoritmos ou recursos online para informações detalhadas sobre ${algorithmName}.

🎯 **Próximos passos:**
- Estude a implementação do algoritmo
- Analise a complexidade temporal e espacial
- Pratique com diferentes casos de teste
        `;
    }
}

module.exports = AlgorithmLearningPanel;