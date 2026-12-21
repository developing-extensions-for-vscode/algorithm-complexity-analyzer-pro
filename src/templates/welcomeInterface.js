function getWelcomeHTML() {
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Algorithm Complexity Analyzer - Welcome</title>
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
                overflow-x: hidden;
                position: relative;
                min-height: 100vh;
            }

            .particles {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                pointer-events: none;
                z-index: 1;
            }

            .particle {
                position: absolute;
                width: 4px;
                height: 4px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                animation: float-particle 20s linear infinite;
            }

            .container {
                max-width: 1200px;
                margin: 0 auto;
                padding: 20px;
                position: relative;
                z-index: 2;
            }

            .welcome-header {
                text-align: center;
                padding: 50px 20px;
                animation: fadeInUp 1s ease-out;
            }

            .logo {
                width: 120px;
                height: 120px;
                margin: 0 auto 30px;
                background: linear-gradient(45deg, #ff6b6b, #ffa726);
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 60px;
                box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3);
                animation: pulse 2s infinite, float 4s ease-in-out infinite;
                position: relative;
                overflow: hidden;
            }

            .logo::before {
                content: '';
                position: absolute;
                top: -50%;
                left: -50%;
                width: 200%;
                height: 200%;
                background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
                transform: rotate(45deg);
                animation: shine 3s linear infinite;
            }

            .welcome-title {
                font-size: 3.5rem;
                font-weight: 700;
                margin-bottom: 20px;
                background: linear-gradient(45deg, #ff6b6b, #ffa726, #ff6b6b);
                background-size: 200% 200%;
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
                text-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
                animation: gradient-shift 3s ease-in-out infinite;
            }

            .welcome-subtitle {
                font-size: 1.4rem;
                margin-bottom: 30px;
                opacity: 0.9;
                max-width: 800px;
                margin-left: auto;
                margin-right: auto;
            }

            .features-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
                gap: 30px;
                margin: 50px 0;
                animation: fadeInUp 1s ease-out 0.3s both;
            }

            .feature-card {
                background: rgba(255, 255, 255, 0.1);
                backdrop-filter: blur(20px);
                border-radius: 20px;
                padding: 30px;
                border: 1px solid rgba(255, 255, 255, 0.2);
                box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
                transition: all 0.3s ease;
                cursor: pointer;
            }

            .feature-card:hover {
                transform: translateY(-10px);
                box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
                background: rgba(255, 255, 255, 0.15);
            }

            .feature-icon {
                font-size: 3rem;
                margin-bottom: 20px;
                display: block;
                text-align: center;
            }

            .feature-title {
                font-size: 1.5rem;
                font-weight: 600;
                margin-bottom: 15px;
                text-align: center;
                color: #fff;
            }

            .feature-description {
                font-size: 1rem;
                opacity: 0.9;
                text-align: center;
                line-height: 1.6;
            }

            .action-buttons {
                display: flex;
                gap: 20px;
                justify-content: center;
                margin: 50px 0;
                flex-wrap: wrap;
                animation: fadeInUp 1s ease-out 0.6s both;
            }

            .action-btn {
                background: linear-gradient(45deg, #667eea, #764ba2);
                color: white;
                border: none;
                padding: 15px 30px;
                border-radius: 50px;
                font-size: 1.1rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
                text-decoration: none;
                display: inline-flex;
                align-items: center;
                gap: 10px;
                box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
            }

            .action-btn:hover {
                transform: translateY(-3px);
                box-shadow: 0 12px 35px rgba(0, 0, 0, 0.3);
                background: linear-gradient(45deg, #764ba2, #667eea);
            }

            .quick-start {
                background: rgba(255, 255, 255, 0.1);
                backdrop-filter: blur(20px);
                border-radius: 20px;
                padding: 40px;
                margin: 50px 0;
                border: 1px solid rgba(255, 255, 255, 0.2);
                animation: fadeInUp 1s ease-out 0.9s both;
            }

            .quick-start h3 {
                font-size: 2rem;
                margin-bottom: 30px;
                text-align: center;
                color: #fff;
            }

            .steps {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 25px;
                margin-top: 30px;
            }

            .step {
                background: rgba(255, 255, 255, 0.05);
                border-radius: 15px;
                padding: 25px;
                text-align: center;
                border: 1px solid rgba(255, 255, 255, 0.1);
                transition: all 0.3s ease;
            }

            .step:hover {
                background: rgba(255, 255, 255, 0.1);
                transform: translateY(-5px);
            }

            .step-number {
                width: 50px;
                height: 50px;
                background: linear-gradient(45deg, #ff6b6b, #ffa726);
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                margin: 0 auto 20px;
                font-size: 1.5rem;
                font-weight: bold;
            }

            .keyboard-shortcuts {
                background: rgba(255, 255, 255, 0.1);
                backdrop-filter: blur(20px);
                border-radius: 20px;
                padding: 40px;
                margin: 50px 0;
                border: 1px solid rgba(255, 255, 255, 0.2);
                animation: fadeInUp 1s ease-out 1.2s both;
            }

            .shortcuts-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                gap: 20px;
                margin-top: 30px;
            }

            .shortcut-item {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 15px;
                background: rgba(255, 255, 255, 0.05);
                border-radius: 10px;
                border: 1px solid rgba(255, 255, 255, 0.1);
            }

            .shortcut-key {
                background: rgba(255, 255, 255, 0.2);
                padding: 5px 12px;
                border-radius: 8px;
                font-family: 'Consolas', monospace;
                font-weight: bold;
                font-size: 0.9rem;
            }

            .footer {
                text-align: center;
                padding: 50px 20px;
                opacity: 0.8;
                animation: fadeInUp 1s ease-out 1.5s both;
            }

            .footer-links {
                display: flex;
                justify-content: center;
                gap: 30px;
                margin: 20px 0;
                flex-wrap: wrap;
            }

            .footer-link {
                color: #fff;
                text-decoration: none;
                font-weight: 500;
                transition: all 0.3s ease;
                opacity: 0.8;
            }

            .footer-link:hover {
                opacity: 1;
                transform: translateY(-2px);
            }

            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(50px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }

            @keyframes pulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.05); }
            }

            @keyframes gradient-shift {
                0%, 100% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
            }

            @keyframes float {
                0%, 100% { transform: translateY(0px); }
                50% { transform: translateY(-10px); }
            }

            @keyframes shine {
                0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
                100% { transform: translateX(100%) translateY(100%) rotate(45deg); }
            }

            @keyframes float-particle {
                0% {
                    transform: translateY(100vh) translateX(0px);
                    opacity: 0;
                }
                10% {
                    opacity: 1;
                }
                90% {
                    opacity: 1;
                }
                100% {
                    transform: translateY(-100px) translateX(100px);
                    opacity: 0;
                }
            }

            @media (max-width: 768px) {
                .welcome-title {
                    font-size: 2.5rem;
                }

                .features-grid {
                    grid-template-columns: 1fr;
                }

                .action-buttons {
                    flex-direction: column;
                    align-items: center;
                }

                .shortcuts-grid {
                    grid-template-columns: 1fr;
                }
            }
        </style>
    </head>
    <body>
        <div class="particles" id="particles"></div>
        <div class="container">
            <!-- Header -->
            <div class="welcome-header">
                <div class="logo">🧮</div>
                <h1 class="welcome-title">Algorithm Complexity Analyzer</h1>
                <p class="welcome-subtitle">
                    Revolucione sua análise de algoritmos com inteligência artificial avançada.
                    Analise complexidade, otimize performance e domine Big O notation com facilidade.
                </p>
            </div>

            <!-- Action Buttons -->
            <div class="action-buttons">
                <button class="action-btn" onclick="executeCommand('algorithmAnalyzer.completeFileAnalysis')" style="background: linear-gradient(45deg, #ff6b6b, #ffa726); font-size: 1.2rem; padding: 18px 35px;">
                    🚀 Análise Completa & Profissional
                </button>
                <button class="action-btn" onclick="executeCommand('workbench.action.files.openFile')">
                    📂 Abrir Arquivo para Analisar
                </button>
                <button class="action-btn" onclick="executeCommand('algorithmAnalyzer.openDashboard')">
                    📊 Dashboard & Relatórios
                </button>
                <button class="action-btn" onclick="startTour()">
                    🎪 Tour da Extensão
                </button>
            </div>

            <!-- Features Grid -->
            <div class="features-grid">
                <div class="feature-card" onclick="executeCommand('algorithmAnalyzer.analyzeFile')">
                    <div class="feature-icon">⚡</div>
                    <h3 class="feature-title">Análise em Tempo Real</h3>
                    <p class="feature-description">
                        Análise instantânea de complexidade com IA Gemini. Detecta automaticamente padrões algorítmicos e sugere otimizações.
                    </p>
                </div>

                <div class="feature-card" onclick="executeCommand('algorithmAnalyzer.showCodeExamples')">
                    <div class="feature-icon">🤖</div>
                    <h3 class="feature-title">Geração de Código IA</h3>
                    <p class="feature-description">
                        Gere exemplos de algoritmos completos em 8 linguagens diferentes. De O(1) até O(n!) com explicações detalhadas.
                    </p>
                </div>

                <div class="feature-card" onclick="executeCommand('algorithmAnalyzer.runPerformanceTest')">
                    <div class="feature-icon">📊</div>
                    <h3 class="feature-title">Testes de Performance</h3>
                    <p class="feature-description">
                        Execute benchmarks detalhados, meça tempo de execução e compare diferentes implementações side-by-side.
                    </p>
                </div>

                <div class="feature-card" onclick="executeCommand('algorithmAnalyzer.complexityShowcase')">
                    <div class="feature-icon">🎯</div>
                    <h3 class="feature-title">Showcase Interativo</h3>
                    <p class="feature-description">
                        Explore exemplos interativos de todas as complexidades com interface elegante e navegação por tabs.
                    </p>
                </div>

                <div class="feature-card" onclick="showInlineFeatures()">
                    <div class="feature-icon">🔥</div>
                    <h3 class="feature-title">Botões Inline</h3>
                    <p class="feature-description">
                        Botões de ação aparecem diretamente no código: teste performance, analise loops e otimize com IA.
                    </p>
                </div>

                <div class="feature-card" onclick="executeCommand('algorithmAnalyzer.visualizeExecution')">
                    <div class="feature-icon">🎨</div>
                    <h3 class="feature-title">Visualização Avançada</h3>
                    <p class="feature-description">
                        Gráficos interativos, heatmaps de complexidade e representações visuais do comportamento algorítmico.
                    </p>
                </div>
            </div>

            <!-- Quick Start Guide -->
            <div class="quick-start">
                <h3>🚀 Análise Completa em Uma Única Etapa</h3>
                <div class="steps">
                    <div class="step">
                        <div class="step-number">📁</div>
                        <h4>Abra um Arquivo</h4>
                        <p>Selecione qualquer arquivo de código (.js, .py, .java, .cpp, etc.)</p>
                        <button class="action-btn" onclick="executeCommand('workbench.action.files.openFile')" style="margin-top: 15px; font-size: 0.9rem; padding: 10px 20px;">
                            📂 Selecionar Arquivo
                        </button>
                    </div>
                    <div class="step">
                        <div class="step-number">🔍</div>
                        <h4>Análise Automática Completa</h4>
                        <p>IA Gemini faz análise profunda: complexidade, performance, otimizações e relatório completo</p>
                        <button class="action-btn" onclick="executeCommand('algorithmAnalyzer.completeAnalysis')" style="margin-top: 15px; font-size: 0.9rem; padding: 10px 20px;">
                            🤖 Análise Completa
                        </button>
                    </div>
                    <div class="step">
                        <div class="step-number">📊</div>
                        <h4>Relatório Profissional</h4>
                        <p>Receba análise detalhada mesmo para arquivos com dezenas de milhares de linhas</p>
                    </div>
                    <div class="step">
                        <div class="step-number">⚡</div>
                        <h4>Otimizações IA</h4>
                        <p>Sugestões automáticas de melhorias e código otimizado pronto para usar</p>
                    </div>
                </div>
            </div>

            <!-- Keyboard Shortcuts -->
            <div class="keyboard-shortcuts">
                <h3>⌨️ Atalhos do Teclado</h3>
                <div class="shortcuts-grid">
                    <div class="shortcut-item">
                        <span>Analisar Arquivo</span>
                        <kbd class="shortcut-key">Ctrl+Shift+A</kbd>
                    </div>
                    <div class="shortcut-item">
                        <span>Gerar Códigos IA</span>
                        <kbd class="shortcut-key">Ctrl+Shift+G</kbd>
                    </div>
                    <div class="shortcut-item">
                        <span>Teste de Performance</span>
                        <kbd class="shortcut-key">Ctrl+Shift+P</kbd>
                    </div>
                    <div class="shortcut-item">
                        <span>Dashboard</span>
                        <kbd class="shortcut-key">Ctrl+Shift+D</kbd>
                    </div>
                    <div class="shortcut-item">
                        <span>Comparar Algoritmos</span>
                        <kbd class="shortcut-key">Ctrl+Shift+C</kbd>
                    </div>
                    <div class="shortcut-item">
                        <span>Big O Guide</span>
                        <kbd class="shortcut-key">Ctrl+Shift+B</kbd>
                    </div>
                </div>
            </div>

            <!-- Footer -->
            <div class="footer">
                <div class="footer-links">
                    <a href="#" class="footer-link" onclick="executeCommand('algorithmAnalyzer.showBigOGuide')">📚 Big O Guide</a>
                    <a href="#" class="footer-link" onclick="executeCommand('algorithmAnalyzer.algorithmLibrary')">📖 Algorithm Library</a>
                    <a href="#" class="footer-link" onclick="executeCommand('algorithmAnalyzer.testGeminiConnection')">🔧 Test AI Connection</a>
                    <a href="#" class="footer-link" onclick="showSettings()">⚙️ Settings</a>
                </div>
                <p>Powered by Google Gemini AI 2.0 Flash ⚡</p>
                <p style="margin-top: 10px; opacity: 0.7;">
                    Versão 1.0.0 • Criado por estevamsouza • Para VS Code 2024+
                </p>
            </div>
        </div>

        <script>
            // Comunicação com VS Code
            const vscode = acquireVsCodeApi();

            function executeCommand(command) {
                vscode.postMessage({
                    command: 'executeCommand',
                    commandId: command
                });
            }

            function showInlineFeatures() {
                vscode.postMessage({
                    command: 'showInfo',
                    message: '🔥 Botões inline aparecem automaticamente em funções e loops! Abra um arquivo .js, .py ou .java para ver.'
                });
            }

            function showSettings() {
                vscode.postMessage({
                    command: 'executeCommand',
                    commandId: 'workbench.action.openSettings',
                    args: ['algorithmAnalyzer']
                });
            }

            function startTour() {
                const features = [
                    {
                        title: '📊 Análise em Tempo Real',
                        description: 'Clique no botão "Analisar Arquivo Atual" para analisar qualquer código!',
                        action: () => executeCommand('algorithmAnalyzer.analyzeFile')
                    },
                    {
                        title: '🤖 IA Gemini',
                        description: 'Gere códigos completos com diferentes complexidades usando IA!',
                        action: () => executeCommand('algorithmAnalyzer.showCodeExamples')
                    },
                    {
                        title: '🎯 Activity Bar',
                        description: 'Acesse o ícone na barra lateral (🧮) para dashboard sempre disponível!',
                        action: () => vscode.postMessage({
                            command: 'showInfo',
                            message: '🎯 Procure o ícone 🧮 na barra lateral esquerda do VS Code!'
                        })
                    },
                    {
                        title: '⚡ Botões Inline',
                        description: 'Abra um arquivo .js/.py/.java para ver botões de ação diretamente no código!',
                        action: () => vscode.postMessage({
                            command: 'showInfo',
                            message: '⚡ Botões aparecem automaticamente ao lado de funções e loops!'
                        })
                    }
                ];

                let currentStep = 0;

                function showStep(step) {
                    const feature = features[step];
                    if (!feature) return;

                    const modal = document.createElement('div');
                    modal.style.cssText = \`
                        position: fixed;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 100%;
                        background: rgba(0, 0, 0, 0.8);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        z-index: 1000;
                        animation: fadeIn 0.3s ease;
                    \`;

                    modal.innerHTML = \`
                        <div style="
                            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                            border-radius: 20px;
                            padding: 40px;
                            max-width: 500px;
                            text-align: center;
                            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
                        ">
                            <h2 style="margin-bottom: 20px; color: white;">\${feature.title}</h2>
                            <p style="margin-bottom: 30px; color: white; font-size: 1.1em;">\${feature.description}</p>
                            <div style="display: flex; gap: 15px; justify-content: center;">
                                <button onclick="tryFeature()" style="
                                    background: linear-gradient(45deg, #ff6b6b, #ffa726);
                                    color: white;
                                    border: none;
                                    padding: 12px 24px;
                                    border-radius: 25px;
                                    cursor: pointer;
                                    font-weight: bold;
                                ">🚀 Experimentar</button>
                                <button onclick="nextStep()" style="
                                    background: rgba(255, 255, 255, 0.2);
                                    color: white;
                                    border: none;
                                    padding: 12px 24px;
                                    border-radius: 25px;
                                    cursor: pointer;
                                ">Próximo (\${step + 1}/\${features.length})</button>
                                <button onclick="closeTour()" style="
                                    background: rgba(255, 255, 255, 0.1);
                                    color: white;
                                    border: none;
                                    padding: 12px 24px;
                                    border-radius: 25px;
                                    cursor: pointer;
                                ">Pular Tour</button>
                            </div>
                        </div>
                    \`;

                    document.body.appendChild(modal);

                    window.tryFeature = () => {
                        feature.action();
                        modal.remove();
                    };

                    window.nextStep = () => {
                        modal.remove();
                        currentStep++;
                        if (currentStep < features.length) {
                            setTimeout(() => showStep(currentStep), 500);
                        } else {
                            vscode.postMessage({
                                command: 'showInfo',
                                message: '🎉 Tour concluído! Explore todas as funcionalidades da extensão!'
                            });
                        }
                    };

                    window.closeTour = () => {
                        modal.remove();
                    };
                }

                showStep(0);
            }

            // Criar partículas de fundo
            function createParticles() {
                const particlesContainer = document.getElementById('particles');
                const numParticles = 50;

                for (let i = 0; i < numParticles; i++) {
                    const particle = document.createElement('div');
                    particle.className = 'particle';

                    // Posição aleatória
                    particle.style.left = Math.random() * 100 + '%';
                    particle.style.animationDelay = Math.random() * 20 + 's';
                    particle.style.animationDuration = (15 + Math.random() * 10) + 's';

                    // Tamanho aleatório
                    const size = 2 + Math.random() * 4;
                    particle.style.width = size + 'px';
                    particle.style.height = size + 'px';

                    // Opacidade aleatória
                    particle.style.opacity = 0.1 + Math.random() * 0.3;

                    particlesContainer.appendChild(particle);
                }
            }

            // Animações e interatividade
            document.addEventListener('DOMContentLoaded', function() {
                // Criar partículas
                createParticles();
                // Adicionar efeito de hover nos cards
                const cards = document.querySelectorAll('.feature-card');
                cards.forEach((card, index) => {
                    // Aplicar delay escalonado nas animações
                    card.style.animationDelay = \`\${index * 0.1}s\`;

                    card.addEventListener('mouseenter', function() {
                        this.style.transform = 'translateY(-15px) scale(1.03)';
                        this.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.4)';

                        // Efeito de brilho no hover
                        this.style.background = 'rgba(255, 255, 255, 0.2)';
                    });

                    card.addEventListener('mouseleave', function() {
                        this.style.transform = 'translateY(0) scale(1)';
                        this.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.3)';
                        this.style.background = 'rgba(255, 255, 255, 0.1)';
                    });

                    // Adicionar efeito de clique
                    card.addEventListener('click', function() {
                        this.style.transform = 'scale(0.98)';
                        setTimeout(() => {
                            this.style.transform = 'translateY(-15px) scale(1.03)';
                        }, 100);
                    });
                });

                // Adicionar efeito de ripple nos botões
                const buttons = document.querySelectorAll('.action-btn');
                buttons.forEach(button => {
                    button.addEventListener('click', function(e) {
                        const ripple = document.createElement('span');
                        const rect = this.getBoundingClientRect();
                        const size = Math.max(rect.width, rect.height);
                        const x = e.clientX - rect.left - size / 2;
                        const y = e.clientY - rect.top - size / 2;

                        ripple.style.width = ripple.style.height = size + 'px';
                        ripple.style.left = x + 'px';
                        ripple.style.top = y + 'px';
                        ripple.classList.add('ripple');

                        this.appendChild(ripple);

                        setTimeout(() => {
                            ripple.remove();
                        }, 600);
                    });
                });
            });

            // Easter egg: detectar sequência de teclas
            let sequence = '';
            document.addEventListener('keydown', function(e) {
                sequence += e.key.toLowerCase();
                if (sequence.includes('bigO')) {
                    executeCommand('algorithmAnalyzer.showBigOGuide');
                    sequence = '';
                } else if (sequence.includes('ai')) {
                    executeCommand('algorithmAnalyzer.showCodeExamples');
                    sequence = '';
                }

                if (sequence.length > 10) {
                    sequence = sequence.slice(-5);
                }
            });
        </script>

        <style>
            /* Efeito ripple para botões */
            .action-btn {
                position: relative;
                overflow: hidden;
            }

            .ripple {
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.3);
                transform: scale(0);
                animation: ripple-animation 0.6s linear;
                pointer-events: none;
            }

            @keyframes ripple-animation {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        </style>
    </body>
    </html>
    `;
}

module.exports = { getWelcomeHTML };