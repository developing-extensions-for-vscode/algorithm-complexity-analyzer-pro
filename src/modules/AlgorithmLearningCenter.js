const vscode = require('vscode');

class AlgorithmLearningCenter {
    constructor() {
        this.learningPaths = {
            'beginner': {
                name: '👶 Iniciante',
                description: 'Conceitos fundamentais de algoritmos e complexidade',
                modules: [
                    'basic-complexity',
                    'arrays-lists',
                    'simple-sorting',
                    'linear-search',
                    'basic-recursion'
                ],
                estimatedTime: '2-3 semanas'
            },
            'intermediate': {
                name: '🎯 Intermediário',
                description: 'Estruturas de dados avançadas e algoritmos eficientes',
                modules: [
                    'binary-search',
                    'hash-tables',
                    'trees-graphs',
                    'divide-conquer',
                    'dynamic-programming-intro'
                ],
                estimatedTime: '4-6 semanas'
            },
            'advanced': {
                name: '🚀 Avançado',
                description: 'Algoritmos complexos e otimizações avançadas',
                modules: [
                    'advanced-graph-algorithms',
                    'network-flows',
                    'string-algorithms',
                    'computational-geometry',
                    'approximation-algorithms'
                ],
                estimatedTime: '8-12 semanas'
            },
            'expert': {
                name: '🧠 Especialista',
                description: 'Tópicos de pesquisa e algoritmos de ponta',
                modules: [
                    'quantum-algorithms',
                    'machine-learning-algorithms',
                    'parallel-algorithms',
                    'distributed-algorithms',
                    'research-topics'
                ],
                estimatedTime: '3-6 meses'
            }
        };

        this.modules = {
            'basic-complexity': {
                title: '📊 Análise de Complexidade Básica',
                description: 'Aprenda Big-O, Big-Theta e Big-Omega',
                topics: ['Notação Big-O', 'Análise de Tempo', 'Análise de Espaço', 'Casos Base'],
                exercises: [
                    {
                        title: 'Identifique a Complexidade',
                        description: 'Analise os seguintes códigos e determine sua complexidade',
                        code: `for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        sum += arr[i][j];
    }
}`,
                        correctAnswer: 'O(n²)',
                        explanation: 'Dois loops aninhados, cada um executando n vezes'
                    }
                ],
                interactiveDemo: true,
                geminiQuizzes: true
            },
            'binary-search': {
                title: '🔍 Busca Binária',
                description: 'Algoritmo fundamental de busca eficiente',
                topics: ['Conceito', 'Implementação', 'Variações', 'Aplicações'],
                exercises: [
                    {
                        title: 'Implementar Busca Binária',
                        description: 'Complete a implementação da busca binária',
                        template: `function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        // TODO: Implementar lógica aqui
    }

    return -1;
}`,
                        solution: `function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        if (arr[mid] === target) {
            return mid;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;
}`
                    }
                ],
                visualizer: true,
                stepByStep: true
            },
            'dynamic-programming-intro': {
                title: '💡 Programação Dinâmica - Introdução',
                description: 'Técnica fundamental de otimização',
                topics: ['Memoização', 'Tabulação', 'Problemas Clássicos', 'Otimização'],
                exercises: [
                    {
                        title: 'Fibonacci com Memoização',
                        description: 'Otimize o algoritmo de Fibonacci usando programação dinâmica',
                        template: `function fibonacci(n, memo = {}) {
    // TODO: Implementar com memoização
}`,
                        hints: [
                            'Verifique se o valor já foi calculado',
                            'Armazene resultados no objeto memo',
                            'Use recursão para casos não calculados'
                        ]
                    }
                ],
                geminiExplanations: true,
                realWorldExamples: true
            }
        };

        this.achievements = {
            'first-steps': { name: '👶 Primeiros Passos', description: 'Completou o primeiro módulo' },
            'complexity-master': { name: '📊 Mestre da Complexidade', description: 'Dominou análise de complexidade' },
            'search-expert': { name: '🔍 Especialista em Busca', description: 'Completou todos os algoritmos de busca' },
            'optimization-guru': { name: '⚡ Guru da Otimização', description: 'Otimizou 10 algoritmos com sucesso' },
            'gemini-champion': { name: '🤖 Campeão Gemini', description: 'Usou IA Gemini em 50 exercícios' }
        };
    }

    async openLearningCenter() {
        const panel = vscode.window.createWebviewPanel(
            'algorithmLearningCenter',
            '🎓 Algorithm Learning Center',
            vscode.ViewColumn.One,
            {
                enableScripts: true,
                retainContextWhenHidden: true
            }
        );

        panel.webview.html = this.getLearningCenterHTML();

        panel.webview.onDidReceiveMessage(async (message) => {
            try {
                switch (message.command) {
                    case 'selectLearningPath':
                        await this.startLearningPath(message.pathId, panel);
                        break;
                    case 'startModule':
                        await this.startModule(message.moduleId, panel);
                        break;
                    case 'submitExercise':
                        await this.checkExercise(message.exerciseId, message.answer, panel);
                        break;
                    case 'requestHint':
                        await this.provideHint(message.exerciseId, panel);
                        break;
                    case 'generateWithGemini':
                        await this.generateWithGemini(message.topic, panel);
                        break;
                    case 'startVisualization':
                        await this.startVisualization(message.algorithm, panel);
                        break;
                    case 'getProgress':
                        await this.getProgress(panel);
                        break;
                    case 'requestPersonalizedPath':
                        await this.createPersonalizedPath(message.preferences, panel);
                        break;
                }
            } catch (error) {
                panel.webview.postMessage({
                    command: 'error',
                    message: `Erro: ${error.message}`
                });
            }
        });

        return panel;
    }

    async startLearningPath(pathId, panel) {
        const path = this.learningPaths[pathId];
        if (!path) {
            panel.webview.postMessage({
                command: 'error',
                message: 'Caminho de aprendizado não encontrado'
            });
            return;
        }

        panel.webview.postMessage({
            command: 'pathStarted',
            path: {
                ...path,
                modules: path.modules.map(moduleId => ({
                    id: moduleId,
                    ...this.modules[moduleId]
                }))
            }
        });

        // Salvar progresso
        this.saveProgress(pathId, 'started');
    }

    async startModule(moduleId, panel) {
        const module = this.modules[moduleId];
        if (!module) {
            panel.webview.postMessage({
                command: 'error',
                message: 'Módulo não encontrado'
            });
            return;
        }

        panel.webview.postMessage({
            command: 'moduleStarted',
            module: module
        });

        // Se o módulo suporta explicações Gemini, gerar conteúdo personalizado
        if (module.geminiExplanations) {
            await this.generateModuleContent(moduleId, panel);
        }
    }

    async generateModuleContent(moduleId, panel) {
        try {
            const GeminiComplexityAnalyzer = require('../analyzers/GeminiComplexityAnalyzer');
            const geminiAnalyzer = new GeminiComplexityAnalyzer();

            const module = this.modules[moduleId];
            const prompt = `
            Crie um conteúdo educativo detalhado para o módulo "${module.title}".

            Descrição: ${module.description}
            Tópicos a cobrir: ${module.topics.join(', ')}

            Formato de resposta:
            {
                "introduction": "Introdução clara e envolvente",
                "concepts": [
                    {
                        "name": "Nome do conceito",
                        "explanation": "Explicação detalhada",
                        "example": "Exemplo prático"
                    }
                ],
                "tips": ["Lista de dicas importantes"],
                "commonMistakes": ["Erros comuns a evitar"],
                "nextSteps": "O que aprender depois"
            }
            `;

            const content = await geminiAnalyzer.generateContent(prompt);

            panel.webview.postMessage({
                command: 'moduleContentGenerated',
                moduleId: moduleId,
                content: content
            });

        } catch (error) {
            console.warn('Erro ao gerar conteúdo com Gemini:', error.message);
        }
    }

    async checkExercise(exerciseId, answer, panel) {
        // Encontrar o exercício
        let exercise = null;
        let moduleId = null;

        for (const [modId, module] of Object.entries(this.modules)) {
            const ex = module.exercises.find(e => e.title === exerciseId);
            if (ex) {
                exercise = ex;
                moduleId = modId;
                break;
            }
        }

        if (!exercise) {
            panel.webview.postMessage({
                command: 'exerciseError',
                message: 'Exercício não encontrado'
            });
            return;
        }

        let isCorrect = false;
        let feedback = '';

        if (exercise.correctAnswer) {
            // Exercício de múltipla escolha ou resposta específica
            isCorrect = answer.toLowerCase().trim() === exercise.correctAnswer.toLowerCase().trim();
            feedback = isCorrect ?
                `✅ Correto! ${exercise.explanation}` :
                `❌ Incorreto. A resposta correta é: ${exercise.correctAnswer}. ${exercise.explanation}`;
        } else if (exercise.solution) {
            // Exercício de código - usar Gemini AI para avaliar
            try {
                const GeminiComplexityAnalyzer = require('../analyzers/GeminiComplexityAnalyzer');
                const geminiAnalyzer = new GeminiComplexityAnalyzer();

                const evaluationPrompt = `
                Avalie a seguinte solução de código para o exercício "${exercise.title}":

                Descrição do exercício: ${exercise.description}

                Solução esperada:
                ${exercise.solution}

                Solução do estudante:
                ${answer}

                Critérios de avaliação:
                1. Funcionalidade correta
                2. Complexidade apropriada
                3. Estilo de código
                4. Tratamento de casos especiais

                Responda em JSON:
                {
                    "isCorrect": boolean,
                    "score": number (0-100),
                    "feedback": "feedback detalhado",
                    "suggestions": ["lista de sugestões de melhoria"],
                    "strengths": ["pontos fortes da solução"]
                }
                `;

                const evaluation = await geminiAnalyzer.generateContent(evaluationPrompt);
                const result = JSON.parse(evaluation);

                isCorrect = result.isCorrect;
                feedback = result.feedback;

                panel.webview.postMessage({
                    command: 'detailedFeedback',
                    evaluation: result
                });

            } catch (error) {
                // Fallback para avaliação simples
                isCorrect = answer.includes('function') || answer.includes('def');
                feedback = isCorrect ?
                    '✅ Boa tentativa! Sua solução parece estar no caminho certo.' :
                    '❌ Tente novamente. Certifique-se de implementar a função corretamente.';
            }
        }

        panel.webview.postMessage({
            command: 'exerciseChecked',
            exerciseId: exerciseId,
            isCorrect: isCorrect,
            feedback: feedback
        });

        // Atualizar progresso
        if (isCorrect) {
            this.updateProgress(moduleId, exerciseId, true);
        }
    }

    async provideHint(exerciseId, panel) {
        // Encontrar o exercício
        let exercise = null;

        for (const module of Object.values(this.modules)) {
            const ex = module.exercises.find(e => e.title === exerciseId);
            if (ex) {
                exercise = ex;
                break;
            }
        }

        if (!exercise || !exercise.hints) {
            panel.webview.postMessage({
                command: 'hint',
                hint: 'Nenhuma dica disponível para este exercício.'
            });
            return;
        }

        // Selecionar uma dica aleatória
        const randomHint = exercise.hints[Math.floor(Math.random() * exercise.hints.length)];

        panel.webview.postMessage({
            command: 'hint',
            hint: `💡 Dica: ${randomHint}`
        });
    }

    async generateWithGemini(topic, panel) {
        try {
            const GeminiComplexityAnalyzer = require('../analyzers/GeminiComplexityAnalyzer');
            const geminiAnalyzer = new GeminiComplexityAnalyzer();

            const prompt = `
            Gere um exemplo prático e educativo sobre: ${topic}

            Inclua:
            1. Explicação conceitual clara
            2. Exemplo de código comentado
            3. Análise de complexidade
            4. Casos de uso reais
            5. Exercício prático para o estudante

            Formate a resposta em HTML para exibição em webview.
            `;

            panel.webview.postMessage({
                command: 'geminiGenerating',
                message: `🤖 Gerando conteúdo sobre ${topic} com IA Gemini...`
            });

            const content = await geminiAnalyzer.generateContent(prompt);

            panel.webview.postMessage({
                command: 'geminiContentGenerated',
                topic: topic,
                content: content
            });

        } catch (error) {
            panel.webview.postMessage({
                command: 'geminiError',
                error: `Erro ao gerar conteúdo: ${error.message}`
            });
        }
    }

    async startVisualization(algorithm, panel) {
        const visualizations = {
            'binary-search': this.getBinarySearchVisualization(),
            'bubble-sort': this.getBubbleSortVisualization(),
            'merge-sort': this.getMergeSortVisualization(),
            'dijkstra': this.getDijkstraVisualization()
        };

        const visualization = visualizations[algorithm];
        if (visualization) {
            panel.webview.postMessage({
                command: 'visualizationStarted',
                algorithm: algorithm,
                visualization: visualization
            });
        }
    }

    async createPersonalizedPath(preferences, panel) {
        try {
            const GeminiComplexityAnalyzer = require('../analyzers/GeminiComplexityAnalyzer');
            const geminiAnalyzer = new GeminiComplexityAnalyzer();

            const prompt = `
            Crie um caminho de aprendizado personalizado baseado nestas preferências:

            Nível atual: ${preferences.currentLevel}
            Áreas de interesse: ${preferences.interests.join(', ')}
            Tempo disponível: ${preferences.timeAvailable}
            Objetivos: ${preferences.goals}
            Experiência prévia: ${preferences.experience}

            Estruture um plano de estudos com:
            1. Sequência lógica de tópicos
            2. Tempo estimado para cada módulo
            3. Pré-requisitos
            4. Projetos práticos
            5. Marcos de avaliação

            Formato JSON:
            {
                "name": "Nome do caminho personalizado",
                "description": "Descrição",
                "estimatedTime": "Tempo total",
                "modules": [
                    {
                        "name": "Nome do módulo",
                        "topics": ["tópicos"],
                        "timeEstimate": "tempo",
                        "difficulty": "nível"
                    }
                ]
            }
            `;

            const personalizedPath = await geminiAnalyzer.generateContent(prompt);

            panel.webview.postMessage({
                command: 'personalizedPathCreated',
                path: personalizedPath
            });

        } catch (error) {
            panel.webview.postMessage({
                command: 'error',
                message: `Erro ao criar caminho personalizado: ${error.message}`
            });
        }
    }

    saveProgress(pathId, status) {
        // Implementar salvamento do progresso
        console.log(`Progress saved: ${pathId} - ${status}`);
    }

    updateProgress(moduleId, exerciseId, completed) {
        // Implementar atualização do progresso
        console.log(`Progress updated: ${moduleId}/${exerciseId} - ${completed}`);
    }

    getBinarySearchVisualization() {
        return {
            title: 'Visualização da Busca Binária',
            description: 'Veja como a busca binária divide o espaço de busca',
            interactive: true,
            code: `
                function binarySearchVisualization(arr, target) {
                    let left = 0;
                    let right = arr.length - 1;
                    let steps = [];

                    while (left <= right) {
                        const mid = Math.floor((left + right) / 2);
                        steps.push({
                            left, right, mid,
                            value: arr[mid],
                            comparison: arr[mid] === target ? 'found' :
                                       arr[mid] < target ? 'too_small' : 'too_big'
                        });

                        if (arr[mid] === target) return { found: true, steps };
                        if (arr[mid] < target) left = mid + 1;
                        else right = mid - 1;
                    }

                    return { found: false, steps };
                }
            `
        };
    }

    getBubbleSortVisualization() {
        return {
            title: 'Visualização do Bubble Sort',
            description: 'Observe como os elementos "borbulham" para suas posições',
            interactive: true,
            animationSpeed: 'adjustable'
        };
    }

    getMergeSortVisualization() {
        return {
            title: 'Visualização do Merge Sort',
            description: 'Veja a estratégia de divisão e conquista em ação',
            interactive: true,
            showRecursion: true
        };
    }

    getDijkstraVisualization() {
        return {
            title: 'Visualização do Algoritmo de Dijkstra',
            description: 'Encontre o caminho mais curto em grafos',
            interactive: true,
            graphEditor: true
        };
    }

    getLearningCenterHTML() {
        return `
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Algorithm Learning Center</title>
            <style>
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    margin: 0;
                    padding: 20px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: #333;
                    min-height: 100vh;
                }

                .container {
                    max-width: 1400px;
                    margin: 0 auto;
                    background: rgba(255, 255, 255, 0.95);
                    border-radius: 20px;
                    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
                    overflow: hidden;
                }

                .header {
                    background: linear-gradient(135deg, #4CAF50 0%, #2196F3 100%);
                    color: white;
                    padding: 40px;
                    text-align: center;
                }

                .header h1 {
                    margin: 0;
                    font-size: 3em;
                    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
                }

                .header p {
                    margin: 15px 0 0 0;
                    font-size: 1.2em;
                    opacity: 0.9;
                }

                .main-content {
                    padding: 40px;
                }

                .navigation-tabs {
                    display: flex;
                    background: #f8f9fa;
                    border-radius: 10px;
                    margin-bottom: 30px;
                    overflow: hidden;
                }

                .nav-tab {
                    flex: 1;
                    padding: 15px 20px;
                    text-align: center;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    border: none;
                    background: none;
                    font-size: 1em;
                    font-weight: 600;
                }

                .nav-tab.active {
                    background: #007bff;
                    color: white;
                }

                .nav-tab:hover {
                    background: #e9ecef;
                }

                .nav-tab.active:hover {
                    background: #0056b3;
                }

                .tab-content {
                    display: none;
                }

                .tab-content.active {
                    display: block;
                }

                .learning-paths {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 25px;
                    margin-bottom: 30px;
                }

                .path-card {
                    background: #f8f9fa;
                    border: 2px solid #dee2e6;
                    border-radius: 15px;
                    padding: 25px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    position: relative;
                    overflow: hidden;
                }

                .path-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
                    border-color: #007bff;
                }

                .path-card.beginner {
                    border-color: #28a745;
                    background: linear-gradient(135deg, #d4edda 0%, #c3e6cb 100%);
                }

                .path-card.intermediate {
                    border-color: #ffc107;
                    background: linear-gradient(135deg, #fff3cd 0%, #ffeaa7 100%);
                }

                .path-card.advanced {
                    border-color: #fd7e14;
                    background: linear-gradient(135deg, #ffe8d4 0%, #fed7aa 100%);
                }

                .path-card.expert {
                    border-color: #6f42c1;
                    background: linear-gradient(135deg, #e2d9f3 0%, #d4c5f9 100%);
                }

                .path-title {
                    font-size: 1.4em;
                    font-weight: bold;
                    margin-bottom: 10px;
                }

                .path-description {
                    font-size: 0.9em;
                    color: #666;
                    margin-bottom: 15px;
                    line-height: 1.5;
                }

                .path-stats {
                    display: flex;
                    justify-content: space-between;
                    font-size: 0.8em;
                    color: #777;
                }

                .modules-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 20px;
                }

                .module-card {
                    background: white;
                    border: 1px solid #dee2e6;
                    border-radius: 10px;
                    padding: 20px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }

                .module-card:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
                }

                .module-title {
                    font-size: 1.1em;
                    font-weight: 600;
                    margin-bottom: 8px;
                    color: #333;
                }

                .module-description {
                    font-size: 0.9em;
                    color: #666;
                    margin-bottom: 12px;
                }

                .module-features {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 5px;
                }

                .feature-badge {
                    background: #e9ecef;
                    color: #495057;
                    padding: 3px 8px;
                    border-radius: 12px;
                    font-size: 0.7em;
                    font-weight: 500;
                }

                .feature-badge.interactive {
                    background: #d1ecf1;
                    color: #0c5460;
                }

                .feature-badge.gemini {
                    background: #d4edda;
                    color: #155724;
                }

                .feature-badge.visualizer {
                    background: #fff3cd;
                    color: #856404;
                }

                .personalization-section {
                    background: #f8f9fa;
                    border-radius: 15px;
                    padding: 30px;
                    margin-bottom: 30px;
                }

                .personalization-form {
                    display: grid;
                    gap: 20px;
                }

                .form-group {
                    display: grid;
                    gap: 8px;
                }

                .form-group label {
                    font-weight: 600;
                    color: #333;
                }

                .form-group select,
                .form-group input,
                .form-group textarea {
                    padding: 10px;
                    border: 1px solid #dee2e6;
                    border-radius: 8px;
                    font-size: 0.9em;
                }

                .checkbox-group {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
                    gap: 10px;
                }

                .checkbox-item {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }

                .create-path-btn {
                    background: linear-gradient(135deg, #007bff 0%, #0056b3 100%);
                    color: white;
                    border: none;
                    padding: 15px 30px;
                    border-radius: 25px;
                    font-size: 1em;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    justify-self: center;
                }

                .create-path-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 5px 15px rgba(0, 123, 255, 0.3);
                }

                .achievements-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 15px;
                }

                .achievement-card {
                    background: white;
                    border: 2px solid #dee2e6;
                    border-radius: 10px;
                    padding: 20px;
                    text-align: center;
                    transition: all 0.3s ease;
                }

                .achievement-card.unlocked {
                    border-color: #28a745;
                    background: linear-gradient(135deg, #d4edda 0%, #c3e6cb 100%);
                }

                .achievement-card.locked {
                    opacity: 0.6;
                    filter: grayscale(100%);
                }

                .achievement-icon {
                    font-size: 2em;
                    margin-bottom: 10px;
                }

                .achievement-name {
                    font-weight: 600;
                    margin-bottom: 5px;
                }

                .achievement-description {
                    font-size: 0.8em;
                    color: #666;
                }

                .loading {
                    text-align: center;
                    padding: 40px;
                    color: #666;
                }

                .loading .spinner {
                    border: 4px solid #f3f3f3;
                    border-top: 4px solid #007bff;
                    border-radius: 50%;
                    width: 40px;
                    height: 40px;
                    animation: spin 1s linear infinite;
                    margin: 0 auto 20px;
                }

                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }

                .success {
                    background: #d4edda;
                    color: #155724;
                    padding: 15px;
                    border-radius: 8px;
                    margin: 15px 0;
                    border-left: 4px solid #28a745;
                }

                .error {
                    background: #f8d7da;
                    color: #721c24;
                    padding: 15px;
                    border-radius: 8px;
                    margin: 15px 0;
                    border-left: 4px solid #dc3545;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🎓 Algorithm Learning Center</h1>
                    <p>Aprenda algoritmos e complexidade com IA Gemini e visualizações interativas</p>
                </div>

                <div class="main-content">
                    <div class="navigation-tabs">
                        <button class="nav-tab active" onclick="showTab('paths')">🛤️ Caminhos de Aprendizado</button>
                        <button class="nav-tab" onclick="showTab('modules')">📚 Módulos</button>
                        <button class="nav-tab" onclick="showTab('personalized')">🎯 Personalizado</button>
                        <button class="nav-tab" onclick="showTab('achievements')">🏅 Conquistas</button>
                        <button class="nav-tab" onclick="showTab('progress')">📊 Progresso</button>
                    </div>

                    <!-- Caminhos de Aprendizado -->
                    <div id="paths" class="tab-content active">
                        <h2>Escolha seu Caminho de Aprendizado</h2>
                        <div class="learning-paths" id="learningPaths">
                            ${this.generateLearningPathsHTML()}
                        </div>
                    </div>

                    <!-- Módulos -->
                    <div id="modules" class="tab-content">
                        <h2>Módulos Disponíveis</h2>
                        <div class="modules-grid" id="modulesGrid">
                            ${this.generateModulesHTML()}
                        </div>
                    </div>

                    <!-- Personalizado -->
                    <div id="personalized" class="tab-content">
                        <h2>Crie seu Caminho Personalizado</h2>
                        <div class="personalization-section">
                            <div class="personalization-form">
                                <div class="form-group">
                                    <label>Nível Atual:</label>
                                    <select id="currentLevel">
                                        <option value="beginner">Iniciante</option>
                                        <option value="intermediate">Intermediário</option>
                                        <option value="advanced">Avançado</option>
                                        <option value="expert">Especialista</option>
                                    </select>
                                </div>

                                <div class="form-group">
                                    <label>Áreas de Interesse:</label>
                                    <div class="checkbox-group">
                                        <div class="checkbox-item">
                                            <input type="checkbox" id="sorting" value="sorting">
                                            <label for="sorting">Algoritmos de Ordenação</label>
                                        </div>
                                        <div class="checkbox-item">
                                            <input type="checkbox" id="graphs" value="graphs">
                                            <label for="graphs">Grafos</label>
                                        </div>
                                        <div class="checkbox-item">
                                            <input type="checkbox" id="dp" value="dp">
                                            <label for="dp">Programação Dinâmica</label>
                                        </div>
                                        <div class="checkbox-item">
                                            <input type="checkbox" id="ml" value="ml">
                                            <label for="ml">Machine Learning</label>
                                        </div>
                                    </div>
                                </div>

                                <div class="form-group">
                                    <label>Tempo Disponível por Semana:</label>
                                    <select id="timeAvailable">
                                        <option value="1-3h">1-3 horas</option>
                                        <option value="4-7h">4-7 horas</option>
                                        <option value="8-15h">8-15 horas</option>
                                        <option value="16+h">16+ horas</option>
                                    </select>
                                </div>

                                <div class="form-group">
                                    <label>Objetivos:</label>
                                    <textarea id="goals" rows="3" placeholder="Descreva seus objetivos de aprendizado..."></textarea>
                                </div>

                                <button class="create-path-btn" onclick="createPersonalizedPath()">
                                    🤖 Criar Caminho com IA Gemini
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Conquistas -->
                    <div id="achievements" class="tab-content">
                        <h2>Suas Conquistas</h2>
                        <div class="achievements-grid" id="achievementsGrid">
                            ${this.generateAchievementsHTML()}
                        </div>
                    </div>

                    <!-- Progresso -->
                    <div id="progress" class="tab-content">
                        <h2>Seu Progresso</h2>
                        <div id="progressContent">
                            <div class="loading">
                                <div class="spinner"></div>
                                <p>Carregando progresso...</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <script>
                const vscode = acquireVsCodeApi();

                function showTab(tabId) {
                    // Hide all tabs
                    document.querySelectorAll('.tab-content').forEach(tab => {
                        tab.classList.remove('active');
                    });
                    document.querySelectorAll('.nav-tab').forEach(tab => {
                        tab.classList.remove('active');
                    });

                    // Show selected tab
                    document.getElementById(tabId).classList.add('active');
                    event.target.classList.add('active');

                    // Load content if needed
                    if (tabId === 'progress') {
                        vscode.postMessage({ command: 'getProgress' });
                    }
                }

                function selectLearningPath(pathId) {
                    vscode.postMessage({
                        command: 'selectLearningPath',
                        pathId: pathId
                    });
                }

                function startModule(moduleId) {
                    vscode.postMessage({
                        command: 'startModule',
                        moduleId: moduleId
                    });
                }

                function createPersonalizedPath() {
                    const currentLevel = document.getElementById('currentLevel').value;
                    const timeAvailable = document.getElementById('timeAvailable').value;
                    const goals = document.getElementById('goals').value;

                    const interests = [];
                    document.querySelectorAll('.checkbox-item input:checked').forEach(checkbox => {
                        interests.push(checkbox.value);
                    });

                    vscode.postMessage({
                        command: 'requestPersonalizedPath',
                        preferences: {
                            currentLevel,
                            interests,
                            timeAvailable,
                            goals,
                            experience: ''
                        }
                    });
                }

                // Message listener
                window.addEventListener('message', event => {
                    const message = event.data;

                    switch (message.command) {
                        case 'pathStarted':
                            showPathContent(message.path);
                            break;
                        case 'moduleStarted':
                            showModuleContent(message.module);
                            break;
                        case 'personalizedPathCreated':
                            showPersonalizedPath(message.path);
                            break;
                        case 'error':
                            showError(message.message);
                            break;
                        case 'success':
                            showSuccess(message.message);
                            break;
                    }
                });

                function showPathContent(path) {
                    // Implementation for showing path content
                    console.log('Path started:', path);
                }

                function showModuleContent(module) {
                    // Implementation for showing module content
                    console.log('Module started:', module);
                }

                function showPersonalizedPath(path) {
                    // Implementation for showing personalized path
                    console.log('Personalized path created:', path);
                }

                function showError(message) {
                    const errorDiv = document.createElement('div');
                    errorDiv.className = 'error';
                    errorDiv.textContent = message;
                    document.querySelector('.main-content').prepend(errorDiv);

                    setTimeout(() => errorDiv.remove(), 5000);
                }

                function showSuccess(message) {
                    const successDiv = document.createElement('div');
                    successDiv.className = 'success';
                    successDiv.textContent = message;
                    document.querySelector('.main-content').prepend(successDiv);

                    setTimeout(() => successDiv.remove(), 5000);
                }
            </script>
        </body>
        </html>
        `;
    }

    generateLearningPathsHTML() {
        return Object.entries(this.learningPaths).map(([id, path]) => `
            <div class="path-card ${id}" onclick="selectLearningPath('${id}')">
                <div class="path-title">${path.name}</div>
                <div class="path-description">${path.description}</div>
                <div class="path-stats">
                    <span>📚 ${path.modules.length} módulos</span>
                    <span>⏱️ ${path.estimatedTime}</span>
                </div>
            </div>
        `).join('');
    }

    generateModulesHTML() {
        return Object.entries(this.modules).map(([id, module]) => `
            <div class="module-card" onclick="startModule('${id}')">
                <div class="module-title">${module.title}</div>
                <div class="module-description">${module.description}</div>
                <div class="module-features">
                    ${module.interactiveDemo ? '<span class="feature-badge interactive">🎮 Interativo</span>' : ''}
                    ${module.geminiQuizzes ? '<span class="feature-badge gemini">🤖 IA Gemini</span>' : ''}
                    ${module.visualizer ? '<span class="feature-badge visualizer">📊 Visualizador</span>' : ''}
                </div>
            </div>
        `).join('');
    }

    generateAchievementsHTML() {
        return Object.entries(this.achievements).map(([id, achievement]) => `
            <div class="achievement-card locked">
                <div class="achievement-icon">${achievement.name.split(' ')[0]}</div>
                <div class="achievement-name">${achievement.name}</div>
                <div class="achievement-description">${achievement.description}</div>
            </div>
        `).join('');
    }
}

module.exports = AlgorithmLearningCenter;