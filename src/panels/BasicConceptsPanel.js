class BasicConceptsPanel {
    static getHTML(conceptData, userLevel = 'beginner', language = 'pt') {
        const concept = conceptData.concept || {};
        const examples = conceptData.examples || {};
        const visualization = conceptData.visualization || {};
        const exercises = conceptData.exercises || [];
        const connections = conceptData.connections || [];
        const tips = conceptData.tips || [];

        return `
<!DOCTYPE html>
<html lang="${language}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>📚 Basic Concepts - ${concept.title || 'Learning'}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: #ffffff;
            overflow-x: hidden;
            min-height: 100vh;
            line-height: 1.6;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
        }

        .header {
            text-align: center;
            margin-bottom: 40px;
            padding: 40px 30px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 25px;
            backdrop-filter: blur(15px);
            border: 2px solid rgba(255, 255, 255, 0.2);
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
            background: conic-gradient(from 0deg, transparent, rgba(255, 255, 255, 0.1), transparent);
            animation: rotate 10s linear infinite;
            z-index: -1;
        }

        @keyframes rotate {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        .header h1 {
            font-size: 3em;
            margin-bottom: 15px;
            background: linear-gradient(45deg, #FFD700, #FFA500, #FF6B6B);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            font-weight: 800;
            text-shadow: 0 0 30px rgba(255, 215, 0, 0.3);
        }

        .concept-level {
            display: inline-block;
            padding: 8px 20px;
            background: linear-gradient(45deg, #4ECDC4, #44A08D);
            border-radius: 20px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 20px;
            box-shadow: 0 4px 15px rgba(78, 205, 196, 0.3);
        }

        .concept-description {
            font-size: 1.2em;
            opacity: 0.9;
            max-width: 800px;
            margin: 0 auto;
        }

        .content-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 30px;
            margin-bottom: 40px;
        }

        .content-card {
            background: rgba(255, 255, 255, 0.1);
            border-radius: 20px;
            padding: 30px;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
        }

        .content-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
            transition: left 0.5s ease;
        }

        .content-card:hover::before {
            left: 100%;
        }

        .content-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
            border-color: rgba(255, 255, 255, 0.3);
        }

        .card-header {
            display: flex;
            align-items: center;
            margin-bottom: 20px;
        }

        .card-icon {
            font-size: 2.5em;
            margin-right: 15px;
            background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        .card-title {
            font-size: 1.5em;
            font-weight: 700;
            color: #FFD700;
        }

        .definition-text {
            font-size: 1.1em;
            background: rgba(0, 0, 0, 0.2);
            padding: 20px;
            border-radius: 15px;
            border-left: 4px solid #4ECDC4;
            margin: 20px 0;
            font-style: italic;
        }

        .key-points {
            list-style: none;
            margin: 20px 0;
        }

        .key-points li {
            background: rgba(255, 255, 255, 0.1);
            margin: 10px 0;
            padding: 15px 20px;
            border-radius: 12px;
            border-left: 4px solid #FF6B6B;
            transition: all 0.3s ease;
            position: relative;
        }

        .key-points li::before {
            content: "✨";
            margin-right: 10px;
            font-size: 1.2em;
        }

        .key-points li:hover {
            background: rgba(255, 255, 255, 0.2);
            transform: translateX(10px);
        }

        .examples-section {
            grid-column: 1 / -1;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 20px;
            padding: 30px;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            margin: 20px 0;
        }

        .examples-tabs {
            display: flex;
            gap: 15px;
            margin-bottom: 25px;
            border-bottom: 2px solid rgba(255, 255, 255, 0.2);
            padding-bottom: 15px;
        }

        .example-tab {
            padding: 12px 25px;
            background: rgba(255, 255, 255, 0.1);
            border: none;
            border-radius: 25px;
            color: white;
            cursor: pointer;
            font-weight: 600;
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
        }

        .example-tab.active {
            background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
            box-shadow: 0 5px 20px rgba(255, 107, 107, 0.3);
        }

        .example-tab:hover:not(.active) {
            background: rgba(255, 255, 255, 0.2);
            transform: translateY(-2px);
        }

        .example-content {
            display: none;
        }

        .example-content.active {
            display: block;
            animation: fadeInUp 0.5s ease;
        }

        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .code-container {
            background: #1e1e1e;
            border-radius: 15px;
            overflow: hidden;
            margin: 20px 0;
            border: 1px solid rgba(255, 255, 255, 0.3);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }

        .code-header {
            background: #2d2d2d;
            padding: 15px 20px;
            display: flex;
            justify-content: between;
            align-items: center;
            border-bottom: 1px solid #444;
        }

        .code-lang {
            color: #4ECDC4;
            font-weight: bold;
            font-size: 0.9em;
        }

        .copy-btn {
            background: linear-gradient(45deg, #4ECDC4, #44A08D);
            border: none;
            color: white;
            padding: 8px 15px;
            border-radius: 8px;
            cursor: pointer;
            font-size: 0.9em;
            transition: all 0.3s ease;
        }

        .copy-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(78, 205, 196, 0.3);
        }

        .code-content {
            padding: 25px;
            font-family: 'Fira Code', 'Consolas', monospace;
            font-size: 14px;
            line-height: 1.6;
            color: #f8f8f2;
            white-space: pre-wrap;
            overflow-x: auto;
        }

        .visualization-section {
            background: linear-gradient(135deg, rgba(255, 107, 107, 0.2), rgba(78, 205, 196, 0.2));
            border-radius: 20px;
            padding: 30px;
            margin: 30px 0;
            border: 2px solid rgba(255, 255, 255, 0.3);
        }

        .visualization-steps {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
            margin: 20px 0;
        }

        .step-card {
            background: rgba(255, 255, 255, 0.1);
            padding: 20px;
            border-radius: 15px;
            text-align: center;
            transition: all 0.3s ease;
            border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .step-card:hover {
            background: rgba(255, 255, 255, 0.2);
            transform: scale(1.05);
        }

        .step-number {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 15px;
            font-weight: bold;
            font-size: 1.2em;
        }

        .exercises-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 25px;
            margin: 30px 0;
        }

        .exercise-card {
            background: rgba(255, 255, 255, 0.1);
            border-radius: 20px;
            padding: 25px;
            border: 1px solid rgba(255, 255, 255, 0.2);
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
        }

        .exercise-card::after {
            content: '';
            position: absolute;
            top: 0;
            right: 0;
            width: 0;
            height: 0;
            border-left: 20px solid transparent;
            border-top: 20px solid;
            border-top-color: ${this.getDifficultyColor('${exercice.difficulty}')};
        }

        .exercise-card:hover {
            background: rgba(255, 255, 255, 0.15);
            transform: translateY(-5px);
            box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
        }

        .exercise-title {
            font-size: 1.3em;
            font-weight: 700;
            color: #FFD700;
            margin-bottom: 15px;
        }

        .difficulty-badge {
            display: inline-block;
            padding: 4px 12px;
            border-radius: 15px;
            font-size: 0.8em;
            font-weight: 600;
            text-transform: uppercase;
            margin-bottom: 15px;
        }

        .difficulty-easy {
            background: linear-gradient(45deg, #4CAF50, #45a049);
        }

        .difficulty-medium {
            background: linear-gradient(45deg, #FF9800, #F57C00);
        }

        .difficulty-hard {
            background: linear-gradient(45deg, #f44336, #d32f2f);
        }

        .connections-web {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
            margin: 30px 0;
        }

        .connection-node {
            background: rgba(255, 255, 255, 0.1);
            border-radius: 15px;
            padding: 20px;
            text-align: center;
            position: relative;
            transition: all 0.3s ease;
            border: 2px solid rgba(255, 255, 255, 0.2);
        }

        .connection-node:hover {
            background: rgba(255, 255, 255, 0.2);
            transform: scale(1.05);
            border-color: #4ECDC4;
        }

        .connection-node::before {
            content: "🔗";
            font-size: 2em;
            display: block;
            margin-bottom: 10px;
        }

        .tips-carousel {
            display: flex;
            overflow-x: auto;
            gap: 20px;
            padding: 20px 0;
            margin: 20px 0;
        }

        .tip-card {
            min-width: 300px;
            background: linear-gradient(135deg, rgba(255, 215, 0, 0.2), rgba(255, 107, 107, 0.2));
            border-radius: 15px;
            padding: 25px;
            border: 2px solid rgba(255, 215, 0, 0.3);
            position: relative;
        }

        .tip-card::before {
            content: "💡";
            font-size: 2em;
            position: absolute;
            top: -10px;
            left: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 50%;
            width: 50px;
            height: 50px;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .action-buttons {
            display: flex;
            justify-content: center;
            gap: 20px;
            margin: 40px 0;
            flex-wrap: wrap;
        }

        .action-btn {
            padding: 15px 30px;
            border: none;
            border-radius: 25px;
            font-weight: 600;
            font-size: 1.1em;
            cursor: pointer;
            transition: all 0.3s ease;
            background: linear-gradient(45deg, #667eea, #764ba2);
            color: white;
            border: 2px solid rgba(255, 255, 255, 0.3);
            position: relative;
            overflow: hidden;
        }

        .action-btn::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
            transition: left 0.5s ease;
        }

        .action-btn:hover::before {
            left: 100%;
        }

        .action-btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }

        .action-btn.primary {
            background: linear-gradient(45deg, #4ECDC4, #44A08D);
        }

        .action-btn.secondary {
            background: linear-gradient(45deg, #FF6B6B, #FF8E53);
        }

        .progress-tracker {
            background: rgba(255, 255, 255, 0.1);
            border-radius: 15px;
            padding: 20px;
            margin: 30px 0;
            border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .progress-bar {
            background: rgba(255, 255, 255, 0.2);
            border-radius: 25px;
            height: 10px;
            overflow: hidden;
            margin: 10px 0;
        }

        .progress-fill {
            height: 100%;
            background: linear-gradient(45deg, #4ECDC4, #44A08D);
            border-radius: 25px;
            transition: width 1s ease;
        }

        .modal {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            backdrop-filter: blur(5px);
            z-index: 1000;
            animation: fadeIn 0.3s ease;
        }

        .modal-content {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 20px;
            padding: 40px;
            max-width: 80%;
            max-height: 80%;
            overflow-y: auto;
            border: 2px solid rgba(255, 255, 255, 0.3);
        }

        .close-btn {
            position: absolute;
            top: 20px;
            right: 20px;
            background: none;
            border: none;
            color: white;
            font-size: 2em;
            cursor: pointer;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: background 0.3s ease;
        }

        .close-btn:hover {
            background: rgba(255, 255, 255, 0.2);
        }

        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        .floating-nav {
            position: fixed;
            right: 30px;
            top: 50%;
            transform: translateY(-50%);
            display: flex;
            flex-direction: column;
            gap: 15px;
            z-index: 999;
        }

        .nav-dot {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            cursor: pointer;
            transition: all 0.3s ease;
            border: 2px solid transparent;
        }

        .nav-dot.active {
            background: #4ECDC4;
            border-color: rgba(255, 255, 255, 0.5);
            transform: scale(1.3);
        }

        .nav-dot:hover {
            background: rgba(255, 255, 255, 0.6);
            transform: scale(1.2);
        }

        @media (max-width: 768px) {
            .content-grid {
                grid-template-columns: 1fr;
            }

            .header h1 {
                font-size: 2em;
            }

            .floating-nav {
                display: none;
            }

            .action-buttons {
                flex-direction: column;
                align-items: center;
            }

            .examples-tabs {
                flex-direction: column;
            }

            .tips-carousel {
                flex-direction: column;
            }

            .tip-card {
                min-width: auto;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <!-- Header -->
        <div class="header">
            <h1>📚 ${concept.title || 'Basic Concepts'}</h1>
            <div class="concept-level">${this.getLevelBadge(userLevel)}</div>
            <div class="concept-description">
                ${concept.definition || 'Explore fundamental concepts with AI-powered explanations'}
            </div>
        </div>

        <!-- Progress Tracker -->
        <div class="progress-tracker">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                <span>📈 Learning Progress</span>
                <span id="progressPercent">0%</span>
            </div>
            <div class="progress-bar">
                <div class="progress-fill" id="progressFill" style="width: 0%"></div>
            </div>
        </div>

        <!-- Main Content Grid -->
        <div class="content-grid">
            <!-- Concept Definition -->
            <div class="content-card">
                <div class="card-header">
                    <div class="card-icon">💡</div>
                    <div class="card-title">Definition</div>
                </div>
                <div class="definition-text">
                    ${concept.explanation || 'AI-generated explanation will appear here'}
                </div>
                ${concept.keyPoints && concept.keyPoints.length > 0 ? `
                    <ul class="key-points">
                        ${concept.keyPoints.map(point => `<li>${point}</li>`).join('')}
                    </ul>
                ` : ''}
            </div>

            <!-- Visualization Guide -->
            <div class="content-card">
                <div class="card-header">
                    <div class="card-icon">🎨</div>
                    <div class="card-title">How to Visualize</div>
                </div>
                <p>${visualization.description || 'Visual representation techniques'}</p>
                ${visualization.steps && visualization.steps.length > 0 ? `
                    <div class="visualization-steps">
                        ${visualization.steps.map((step, index) => `
                            <div class="step-card">
                                <div class="step-number">${index + 1}</div>
                                <div>${step}</div>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
        </div>

        <!-- Examples Section -->
        <div class="examples-section">
            <div class="card-header">
                <div class="card-icon">🌟</div>
                <div class="card-title">Examples</div>
            </div>

            <div class="examples-tabs">
                <button class="example-tab active" onclick="showExampleType('realWorld')">
                    🌍 Real World
                </button>
                <button class="example-tab" onclick="showExampleType('programming')">
                    💻 Programming
                </button>
            </div>

            <div id="realWorld" class="example-content active">
                ${examples.realWorld && examples.realWorld.length > 0 ? `
                    <div class="examples-grid">
                        ${examples.realWorld.map(example => `
                            <div class="exercise-card">
                                <h4>Real-World Example</h4>
                                <p>${example}</p>
                            </div>
                        `).join('')}
                    </div>
                ` : '<p>Real-world examples will be generated by AI</p>'}
            </div>

            <div id="programming" class="example-content">
                ${examples.programming && examples.programming.length > 0 ? `
                    ${examples.programming.map(example => `
                        <div style="margin: 20px 0;">
                            <h4 style="color: #FFD700; margin-bottom: 15px;">${example.title}</h4>
                            <div class="code-container">
                                <div class="code-header">
                                    <span class="code-lang">CODE EXAMPLE</span>
                                    <button class="copy-btn" onclick="copyCode('code-${Math.random().toString(36).substr(2, 9)}')">
                                        📋 Copy
                                    </button>
                                </div>
                                <div class="code-content" id="code-${Math.random().toString(36).substr(2, 9)}">${this.escapeHtml(example.code)}</div>
                            </div>
                            <p style="margin-top: 15px; padding: 15px; background: rgba(0,0,0,0.2); border-radius: 10px;">
                                <strong>Explanation:</strong> ${example.explanation}
                            </p>
                        </div>
                    `).join('')}
                ` : '<p>Programming examples will be generated by AI</p>'}
            </div>
        </div>

        <!-- Exercises -->
        ${exercises.length > 0 ? `
            <div class="examples-section">
                <div class="card-header">
                    <div class="card-icon">💪</div>
                    <div class="card-title">Practice Exercises</div>
                </div>
                <div class="exercises-grid">
                    ${exercises.map((exercise, index) => `
                        <div class="exercise-card">
                            <div class="exercise-title">${exercise.title}</div>
                            <div class="difficulty-badge difficulty-${exercise.difficulty}">
                                ${exercise.difficulty}
                            </div>
                            <p>${exercise.description}</p>
                            <button class="action-btn primary" onclick="startExercise(${index})">
                                🚀 Start Exercise
                            </button>
                        </div>
                    `).join('')}
                </div>
            </div>
        ` : ''}

        <!-- Connections -->
        ${connections.length > 0 ? `
            <div class="examples-section">
                <div class="card-header">
                    <div class="card-icon">🔗</div>
                    <div class="card-title">Related Concepts</div>
                </div>
                <div class="connections-web">
                    ${connections.map(connection => `
                        <div class="connection-node" onclick="exploreConcept('${connection.concept}')">
                            <strong>${connection.concept}</strong>
                            <p style="font-size: 0.9em; margin-top: 10px;">${connection.relationship}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        ` : ''}

        <!-- Tips Carousel -->
        ${tips.length > 0 ? `
            <div class="examples-section">
                <div class="card-header">
                    <div class="card-icon">💡</div>
                    <div class="card-title">Learning Tips</div>
                </div>
                <div class="tips-carousel">
                    ${tips.map(tip => `
                        <div class="tip-card">
                            <p>${tip}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        ` : ''}

        <!-- Action Buttons -->
        <div class="action-buttons">
            <button class="action-btn primary" onclick="generateAIExplanation()">
                🤖 Get AI Explanation
            </button>
            <button class="action-btn secondary" onclick="requestPersonalizedExample()">
                🎯 Personalized Example
            </button>
            <button class="action-btn" onclick="takeQuiz()">
                📝 Quick Quiz
            </button>
            <button class="action-btn" onclick="nextConcept()">
                ➡️ Next Concept
            </button>
        </div>
    </div>

    <!-- Floating Navigation -->
    <div class="floating-nav">
        <div class="nav-dot active" data-section="definition" title="Definition"></div>
        <div class="nav-dot" data-section="examples" title="Examples"></div>
        <div class="nav-dot" data-section="exercises" title="Exercises"></div>
        <div class="nav-dot" data-section="connections" title="Connections"></div>
    </div>

    <!-- Modal for AI Interactions -->
    <div id="aiModal" class="modal">
        <div class="modal-content">
            <button class="close-btn" onclick="closeModal()">&times;</button>
            <div id="modalContent">
                <div style="text-align: center; padding: 40px;">
                    <div style="font-size: 3em; margin-bottom: 20px;">🤖</div>
                    <h2>AI is thinking...</h2>
                    <div class="progress-bar" style="margin: 20px 0;">
                        <div class="progress-fill" style="width: 100%; animation: pulse 1s infinite;"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script>
        // Global variables
        let currentProgress = 0;
        let currentSection = 'definition';
        const vscode = acquireVsCodeApi();

        // Initialize page
        document.addEventListener('DOMContentLoaded', function() {
            console.log('📚 Basic Concepts Panel loaded');
            updateProgress(25); // Initial progress
            setupScrollSpy();
            setupIntersectionObserver();
        });

        // Progress tracking
        function updateProgress(percent) {
            currentProgress = Math.min(100, Math.max(0, percent));
            document.getElementById('progressFill').style.width = currentProgress + '%';
            document.getElementById('progressPercent').textContent = currentProgress + '%';
        }

        // Example type switching
        function showExampleType(type) {
            // Hide all content
            document.querySelectorAll('.example-content').forEach(content => {
                content.classList.remove('active');
            });

            // Remove active class from all tabs
            document.querySelectorAll('.example-tab').forEach(tab => {
                tab.classList.remove('active');
            });

            // Show selected content and activate tab
            document.getElementById(type).classList.add('active');
            event.target.classList.add('active');

            updateProgress(currentProgress + 10);
        }

        // Code copying functionality
        function copyCode(elementId) {
            const codeElement = document.getElementById(elementId);
            const text = codeElement.textContent;

            navigator.clipboard.writeText(text).then(() => {
                showNotification('✅ Code copied to clipboard!', 'success');
                updateProgress(currentProgress + 5);
            }).catch(err => {
                showNotification('❌ Failed to copy code', 'error');
            });
        }

        // Exercise interaction
        function startExercise(exerciseIndex) {
            vscode.postMessage({
                command: 'startExercise',
                exerciseIndex: exerciseIndex,
                conceptTitle: '${concept.title || ""}'
            });
            updateProgress(currentProgress + 15);
            showNotification('🚀 Starting exercise...', 'info');
        }

        // Concept exploration
        function exploreConcept(conceptName) {
            vscode.postMessage({
                command: 'exploreConcept',
                conceptName: conceptName
            });
            showNotification(\`🔍 Exploring \${conceptName}...\`, 'info');
        }

        // AI-powered features
        function generateAIExplanation() {
            showModal('🤖 Generating AI Explanation', 'Getting personalized explanation from Google Gemini AI...');

            vscode.postMessage({
                command: 'generateAIExplanation',
                concept: '${concept.title || ""}',
                userLevel: '${userLevel}',
                currentProgress: currentProgress
            });

            updateProgress(currentProgress + 10);
        }

        function requestPersonalizedExample() {
            showModal('🎯 Creating Personalized Example', 'Generating example tailored to your learning style...');

            vscode.postMessage({
                command: 'requestPersonalizedExample',
                concept: '${concept.title || ""}',
                userLevel: '${userLevel}'
            });

            updateProgress(currentProgress + 10);
        }

        function takeQuiz() {
            vscode.postMessage({
                command: 'takeQuiz',
                concept: '${concept.title || ""}'
            });
            showNotification('📝 Loading quiz...', 'info');
        }

        function nextConcept() {
            updateProgress(100);
            vscode.postMessage({
                command: 'nextConcept',
                currentConcept: '${concept.title || ""}'
            });
        }

        // Modal functionality
        function showModal(title, content) {
            const modal = document.getElementById('aiModal');
            const modalContent = document.getElementById('modalContent');

            modalContent.innerHTML = \`
                <div style="text-align: center; padding: 40px;">
                    <div style="font-size: 3em; margin-bottom: 20px;">🤖</div>
                    <h2>\${title}</h2>
                    <p style="margin: 20px 0;">\${content}</p>
                    <div class="progress-bar" style="margin: 20px 0;">
                        <div class="progress-fill" style="width: 100%; animation: pulse 2s infinite;"></div>
                    </div>
                </div>
            \`;

            modal.style.display = 'block';
        }

        function closeModal() {
            document.getElementById('aiModal').style.display = 'none';
        }

        // Notification system
        function showNotification(message, type) {
            const notification = document.createElement('div');
            notification.style.cssText = \`
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 15px 25px;
                border-radius: 10px;
                color: white;
                font-weight: 600;
                z-index: 1001;
                animation: slideInRight 0.3s ease;
                background: \${type === 'success' ? 'linear-gradient(45deg, #4CAF50, #45a049)' :
                           type === 'error' ? 'linear-gradient(45deg, #f44336, #d32f2f)' :
                           'linear-gradient(45deg, #2196F3, #1976D2)'};
                box-shadow: 0 5px 20px rgba(0,0,0,0.3);
            \`;

            notification.textContent = message;
            document.body.appendChild(notification);

            setTimeout(() => {
                notification.style.animation = 'slideOutRight 0.3s ease';
                setTimeout(() => notification.remove(), 300);
            }, 3000);
        }

        // Scroll spy for navigation
        function setupScrollSpy() {
            const sections = document.querySelectorAll('.content-card, .examples-section');
            const navDots = document.querySelectorAll('.nav-dot');

            function updateActiveSection() {
                const scrollTop = window.pageYOffset;

                sections.forEach((section, index) => {
                    const offsetTop = section.offsetTop - 100;
                    const height = section.offsetHeight;

                    if (scrollTop >= offsetTop && scrollTop < offsetTop + height) {
                        navDots.forEach(dot => dot.classList.remove('active'));
                        if (navDots[index]) {
                            navDots[index].classList.add('active');
                        }
                    }
                });
            }

            window.addEventListener('scroll', updateActiveSection);
        }

        // Intersection Observer for animations
        function setupIntersectionObserver() {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            }, { threshold: 0.1 });

            document.querySelectorAll('.content-card, .exercise-card, .connection-node').forEach(el => {
                el.style.opacity = '0';
                el.style.transform = 'translateY(20px)';
                el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                observer.observe(el);
            });
        }

        // Navigation dot clicks
        document.querySelectorAll('.nav-dot').forEach(dot => {
            dot.addEventListener('click', () => {
                const section = dot.dataset.section;
                const targetElement = document.querySelector(\`[data-section="\${section}"], .\${section}-section\`);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                switch(e.key) {
                    case 'n':
                        e.preventDefault();
                        nextConcept();
                        break;
                    case 'q':
                        e.preventDefault();
                        takeQuiz();
                        break;
                    case 'e':
                        e.preventDefault();
                        generateAIExplanation();
                        break;
                }
            }
        });

        // Listen for messages from VS Code
        window.addEventListener('message', event => {
            const message = event.data;

            switch (message.command) {
                case 'updateAIExplanation':
                    document.getElementById('modalContent').innerHTML = \`
                        <h2>🤖 AI Explanation</h2>
                        <div style="text-align: left; padding: 20px; background: rgba(0,0,0,0.2); border-radius: 15px; margin: 20px 0;">
                            \${message.explanation}
                        </div>
                        <button class="action-btn primary" onclick="closeModal()">Got it!</button>
                    \`;
                    break;

                case 'updatePersonalizedExample':
                    document.getElementById('modalContent').innerHTML = \`
                        <h2>🎯 Personalized Example</h2>
                        <div style="text-align: left;">
                            \${message.example}
                        </div>
                        <button class="action-btn primary" onclick="closeModal()">Thanks!</button>
                    \`;
                    break;
            }
        });

        // CSS animations
        const style = document.createElement('style');
        style.textContent = \`
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }

            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }

            @keyframes pulse {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.5; }
            }
        \`;
        document.head.appendChild(style);
    </script>
</body>
</html>`;
    }

    static getLevelBadge(level) {
        const badges = {
            beginner: '🌱 Beginner',
            intermediate: '🌿 Intermediate',
            advanced: '🌳 Advanced',
            expert: '🎓 Expert'
        };
        return badges[level] || badges.beginner;
    }

    static getDifficultyColor(difficulty) {
        const colors = {
            easy: '#4CAF50',
            medium: '#FF9800',
            hard: '#f44336'
        };
        return colors[difficulty] || colors.medium;
    }

    static escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

module.exports = BasicConceptsPanel;