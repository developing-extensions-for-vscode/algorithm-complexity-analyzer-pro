const vscode = require('vscode');
const GeminiAIOptimizer = require('./GeminiAIOptimizer');

class AISuggestionEngine {
    constructor() {
        this.geminiOptimizer = new GeminiAIOptimizer();
        this.suggestionCache = new Map();
        this.activeSuggestions = new Map();
        this.userPreferences = {
            suggestionLevel: 'intermediate', // 'beginner', 'intermediate', 'advanced'
            autoApplySimple: false,
            showInlineHints: true,
            prioritizePerformance: true
        };

        // Configurações do motor de sugestões
        this.config = {
            maxSuggestions: 5,
            confidenceThreshold: 0.7,
            realtimeDelay: 1500,
            batchProcessing: true
        };

        // Métricas de sugestões
        this.metrics = {
            totalSuggestions: 0,
            acceptedSuggestions: 0,
            rejectedSuggestions: 0,
            autoAppliedSuggestions: 0,
            averageAcceptanceRate: 0
        };
    }

    // Gerar sugestões automáticas de melhoria
    async generateSmartSuggestions(code, language, context = {}) {
        try {
            const cacheKey = this.generateSuggestionCacheKey(code, language, context);

            // Verificar cache primeiro
            if (this.suggestionCache.has(cacheKey)) {
                return this.suggestionCache.get(cacheKey);
            }

            // Preparar prompt contextual para sugestões
            const suggestionPrompt = this.buildSuggestionPrompt(code, language, context);

            // Gerar sugestões com Gemini AI
            const response = await this.geminiOptimizer.callOptimizedGeminiAPI(suggestionPrompt, {
                temperature: 0.2,
                maxOutputTokens: 6144
            });

            const suggestions = this.geminiOptimizer.parseJSONResponse(response);

            // Processar e enriquecer sugestões
            const processedSuggestions = await this.processSuggestions(suggestions, code, language);

            // Armazenar no cache
            this.suggestionCache.set(cacheKey, processedSuggestions);

            // Atualizar métricas
            this.metrics.totalSuggestions += processedSuggestions.suggestions?.length || 0;

            return processedSuggestions;

        } catch (error) {
            console.error('Erro ao gerar sugestões:', error);
            return this.getFallbackSuggestions(code, language);
        }
    }

    // Construir prompt contextual para sugestões
    buildSuggestionPrompt(code, language, context) {
        const userLevel = this.userPreferences.suggestionLevel;
        const focusArea = this.userPreferences.prioritizePerformance ? 'performance' : 'readability';

        return `
        Você é um consultor senior em otimização de código especializado em fornecer sugestões ACIONÁVEIS e PRÁTICAS.

        CONTEXTO:
        - Linguagem: ${language}
        - Nível do usuário: ${userLevel}
        - Foco principal: ${focusArea}
        - Contexto adicional: ${JSON.stringify(context)}

        CÓDIGO PARA ANÁLISE:
        \`\`\`${language}
        ${code}
        \`\`\`

        Forneça sugestões INTELIGENTES e PERSONALIZADAS baseadas no nível do usuário:

        Para ${userLevel}:
        - Use linguagem apropriada ao nível
        - Foque em melhorias ${focusArea === 'performance' ? 'de performance' : 'de legibilidade'}
        - Forneça explicações ${userLevel === 'beginner' ? 'detalhadas e didáticas' : userLevel === 'intermediate' ? 'claras e práticas' : 'concisas e técnicas'}

        RETORNE JSON ESTRUTURADO:
        {
            "codeAnalysis": {
                "overallQuality": "1-10",
                "complexityLevel": "baixa|média|alta",
                "maintainabilityScore": "1-10",
                "performanceRating": "A|B|C|D|F",
                "identifiedPatterns": ["padrões detectados"],
                "potentialIssues": ["problemas identificados"]
            },
            "suggestions": [
                {
                    "id": "sugestao-1",
                    "type": "performance|readability|maintainability|security|best-practice",
                    "priority": "alta|média|baixa",
                    "title": "Título conciso da sugestão",
                    "description": "Descrição detalhada e educativa",
                    "impact": "impacto estimado da melhoria",
                    "difficulty": "fácil|médio|difícil",
                    "estimatedTimeReduction": "tempo economizado estimado",
                    "confidence": "0.0-1.0",
                    "applicableLines": [números das linhas],
                    "currentCode": "código atual relevante",
                    "suggestedCode": "código sugerido melhorado",
                    "explanation": "explicação da melhoria adaptada ao nível do usuário",
                    "learnMore": "recursos para aprender mais sobre o tópico",
                    "beforeAfterMetrics": {
                        "before": {
                            "complexity": "O(...)",
                            "readability": "1-10",
                            "performance": "1-10"
                        },
                        "after": {
                            "complexity": "O(...)",
                            "readability": "1-10",
                            "performance": "1-10"
                        }
                    }
                }
            ],
            "quickFixes": [
                {
                    "title": "Fix rápido",
                    "description": "Descrição do fix",
                    "autoApplicable": true,
                    "riskLevel": "baixo|médio|alto",
                    "fix": "código do fix"
                }
            ],
            "learningRecommendations": [
                {
                    "topic": "tópico de estudo",
                    "reason": "por que estudar isso",
                    "resources": ["recursos recomendados"],
                    "practiceExercises": ["exercícios sugeridos"]
                }
            ],
            "contextualInsights": {
                "codebaseHealthTips": ["dicas gerais para o projeto"],
                "architecturalSuggestions": ["sugestões arquiteturais"],
                "toolingRecommendations": ["ferramentas recomendadas"],
                "nextSteps": ["próximos passos recomendados"]
            }
        }
        `;
    }

    // Processar e enriquecer sugestões
    async processSuggestions(rawSuggestions, originalCode, language) {
        const processed = {
            ...rawSuggestions,
            metadata: {
                timestamp: new Date().toISOString(),
                language,
                userLevel: this.userPreferences.suggestionLevel,
                originalCodeLength: originalCode.length
            }
        };

        // Filtrar sugestões por confiança
        if (processed.suggestions) {
            processed.suggestions = processed.suggestions
                .filter(suggestion => parseFloat(suggestion.confidence) >= this.config.confidenceThreshold)
                .slice(0, this.config.maxSuggestions);

            // Enriquecer cada sugestão
            processed.suggestions = await Promise.all(
                processed.suggestions.map(suggestion => this.enrichSuggestion(suggestion, originalCode, language))
            );

            // Ordenar por prioridade e confiança
            processed.suggestions.sort((a, b) => {
                const priorityOrder = { 'alta': 3, 'média': 2, 'baixa': 1 };
                const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority];

                if (priorityDiff === 0) {
                    return parseFloat(b.confidence) - parseFloat(a.confidence);
                }

                return priorityDiff;
            });
        }

        return processed;
    }

    // Enriquecer sugestão individual
    async enrichSuggestion(suggestion, originalCode, language) {
        const enriched = {
            ...suggestion,
            metadata: {
                canAutoApply: this.canAutoApply(suggestion),
                estimatedSaveTime: this.estimateSaveTime(suggestion),
                relatedSuggestions: [],
                userFeedbackScore: null
            }
        };

        // Gerar código preview se não existir
        if (!suggestion.suggestedCode && suggestion.currentCode) {
            enriched.suggestedCode = await this.generateCodePreview(suggestion, originalCode, language);
        }

        // Adicionar validação de sintaxe
        if (enriched.suggestedCode) {
            enriched.metadata.syntaxValid = await this.validateSyntax(enriched.suggestedCode, language);
        }

        return enriched;
    }

    // Mostrar sugestões interativas
    async showInteractiveSuggestions(suggestions, document) {
        // Criar painel de sugestões
        const panel = vscode.window.createWebviewPanel(
            'aiSuggestions',
            '🤖 AI Code Suggestions',
            vscode.ViewColumn.Beside,
            {
                enableScripts: true,
                retainContextWhenHidden: true
            }
        );

        panel.webview.html = this.generateSuggestionsHTML(suggestions);

        // Handler para interações com sugestões
        panel.webview.onDidReceiveMessage(
            async message => {
                switch (message.command) {
                    case 'applySuggestion':
                        await this.applySuggestion(message.suggestionId, suggestions, document);
                        break;
                    case 'rejectSuggestion':
                        this.rejectSuggestion(message.suggestionId, message.reason);
                        break;
                    case 'requestMoreInfo':
                        await this.providMoreInfo(message.suggestionId, panel.webview);
                        break;
                    case 'generateAlternatives':
                        await this.generateAlternativeSuggestions(message.suggestionId, suggestions, panel.webview);
                        break;
                }
            },
            undefined,
            []
        );

        return panel;
    }

    // Gerar HTML das sugestões interativas
    generateSuggestionsHTML(suggestions) {
        const suggestionsList = suggestions.suggestions || [];
        const quickFixes = suggestions.quickFixes || [];

        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>AI Code Suggestions</title>
            <style>
                body {
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                    margin: 0;
                    padding: 20px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: #333;
                    min-height: 100vh;
                }

                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    background: rgba(255, 255, 255, 0.98);
                    border-radius: 20px;
                    padding: 30px;
                    box-shadow: 0 20px 40px rgba(0,0,0,0.1);
                    backdrop-filter: blur(10px);
                }

                .header {
                    text-align: center;
                    margin-bottom: 30px;
                    padding-bottom: 20px;
                    border-bottom: 3px solid #667eea;
                }

                .header h1 {
                    font-size: 2.2em;
                    margin: 0;
                    background: linear-gradient(45deg, #667eea, #764ba2);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .suggestions-summary {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 15px;
                    margin-bottom: 30px;
                }

                .summary-card {
                    background: linear-gradient(135deg, #f8f9ff 0%, #e3e9ff 100%);
                    padding: 20px;
                    border-radius: 15px;
                    text-align: center;
                    border-left: 4px solid #667eea;
                }

                .summary-number {
                    font-size: 2em;
                    font-weight: bold;
                    color: #667eea;
                    margin-bottom: 5px;
                }

                .suggestion-card {
                    background: white;
                    border-radius: 15px;
                    padding: 25px;
                    margin: 20px 0;
                    box-shadow: 0 10px 25px rgba(0,0,0,0.08);
                    border-left: 5px solid #667eea;
                    transition: all 0.3s ease;
                    position: relative;
                }

                .suggestion-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 15px 35px rgba(0,0,0,0.15);
                }

                .suggestion-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 15px;
                    flex-wrap: wrap;
                    gap: 10px;
                }

                .suggestion-title {
                    font-size: 1.3em;
                    font-weight: bold;
                    color: #333;
                    margin: 0;
                }

                .suggestion-badges {
                    display: flex;
                    gap: 8px;
                    flex-wrap: wrap;
                }

                .badge {
                    padding: 4px 12px;
                    border-radius: 15px;
                    font-size: 0.8em;
                    font-weight: bold;
                    color: white;
                }

                .priority-alta { background: #dc3545; }
                .priority-média { background: #ffc107; color: #333; }
                .priority-baixa { background: #28a745; }

                .type-performance { background: #007bff; }
                .type-readability { background: #6f42c1; }
                .type-maintainability { background: #17a2b8; }
                .type-security { background: #dc3545; }
                .type-best-practice { background: #28a745; }

                .difficulty-fácil { background: #28a745; }
                .difficulty-médio { background: #ffc107; color: #333; }
                .difficulty-difícil { background: #dc3545; }

                .suggestion-description {
                    margin: 15px 0;
                    line-height: 1.6;
                    color: #555;
                }

                .code-comparison {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 20px;
                    margin: 20px 0;
                }

                .code-block {
                    background: #1e1e1e;
                    color: #d4d4d4;
                    padding: 20px;
                    border-radius: 10px;
                    font-family: 'Consolas', 'Monaco', monospace;
                    overflow-x: auto;
                    position: relative;
                    font-size: 0.9em;
                    line-height: 1.5;
                }

                .code-block::before {
                    content: attr(data-label);
                    position: absolute;
                    top: 5px;
                    right: 10px;
                    background: rgba(255,255,255,0.1);
                    padding: 2px 8px;
                    border-radius: 3px;
                    font-size: 0.7em;
                    color: #888;
                }

                .metrics-comparison {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
                    gap: 15px;
                    margin: 20px 0;
                    padding: 15px;
                    background: #f8f9fa;
                    border-radius: 10px;
                }

                .metric-item {
                    text-align: center;
                }

                .metric-label {
                    font-size: 0.8em;
                    color: #666;
                    margin-bottom: 5px;
                }

                .metric-value {
                    font-weight: bold;
                    font-size: 1.1em;
                }

                .metric-improvement {
                    color: #28a745;
                }

                .suggestion-actions {
                    display: flex;
                    gap: 10px;
                    justify-content: center;
                    margin-top: 20px;
                    flex-wrap: wrap;
                }

                .btn {
                    padding: 10px 20px;
                    border: none;
                    border-radius: 20px;
                    font-weight: bold;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    font-size: 0.9em;
                }

                .btn-apply {
                    background: linear-gradient(45deg, #28a745, #20c997);
                    color: white;
                }

                .btn-reject {
                    background: linear-gradient(45deg, #dc3545, #e74c3c);
                    color: white;
                }

                .btn-info {
                    background: linear-gradient(45deg, #17a2b8, #6f42c1);
                    color: white;
                }

                .btn-secondary {
                    background: linear-gradient(45deg, #6c757d, #495057);
                    color: white;
                }

                .btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                }

                .confidence-bar {
                    width: 100%;
                    height: 6px;
                    background: #e9ecef;
                    border-radius: 3px;
                    margin: 10px 0;
                    overflow: hidden;
                }

                .confidence-fill {
                    height: 100%;
                    background: linear-gradient(45deg, #28a745, #20c997);
                    transition: width 0.3s ease;
                }

                .quick-fixes {
                    background: #e3f2fd;
                    border-radius: 15px;
                    padding: 20px;
                    margin: 20px 0;
                    border-left: 5px solid #2196f3;
                }

                .learning-section {
                    background: #fff3e0;
                    border-radius: 15px;
                    padding: 20px;
                    margin: 20px 0;
                    border-left: 5px solid #ff9800;
                }

                @media (max-width: 768px) {
                    .code-comparison {
                        grid-template-columns: 1fr;
                    }

                    .container {
                        padding: 15px;
                        margin: 10px;
                    }
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🤖 AI Code Suggestions</h1>
                    <p>Sugestões inteligentes para otimizar seu código</p>
                </div>

                <div class="suggestions-summary">
                    <div class="summary-card">
                        <div class="summary-number">${suggestionsList.length}</div>
                        <div>Sugestões</div>
                    </div>
                    <div class="summary-card">
                        <div class="summary-number">${suggestionsList.filter(s => s.priority === 'alta').length}</div>
                        <div>Alta Prioridade</div>
                    </div>
                    <div class="summary-card">
                        <div class="summary-number">${suggestionsList.filter(s => s.metadata?.canAutoApply).length}</div>
                        <div>Auto-aplicáveis</div>
                    </div>
                    <div class="summary-card">
                        <div class="summary-number">${quickFixes.length}</div>
                        <div>Quick Fixes</div>
                    </div>
                </div>

                ${quickFixes.length > 0 ? `
                    <div class="quick-fixes">
                        <h3>⚡ Quick Fixes Disponíveis</h3>
                        ${quickFixes.map(fix => `
                            <div style="margin: 10px 0; padding: 10px; background: white; border-radius: 8px;">
                                <strong>${fix.title}</strong><br>
                                <span style="color: #666;">${fix.description}</span>
                                <button class="btn btn-apply" style="margin-left: 10px; padding: 5px 15px; font-size: 0.8em;"
                                        onclick="applyQuickFix('${fix.title}')">
                                    Aplicar
                                </button>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}

                ${suggestionsList.map(suggestion => `
                    <div class="suggestion-card" data-suggestion-id="${suggestion.id}">
                        <div class="suggestion-header">
                            <h3 class="suggestion-title">${suggestion.title}</h3>
                            <div class="suggestion-badges">
                                <span class="badge priority-${suggestion.priority}">
                                    ${suggestion.priority.toUpperCase()}
                                </span>
                                <span class="badge type-${suggestion.type}">
                                    ${suggestion.type.toUpperCase()}
                                </span>
                                <span class="badge difficulty-${suggestion.difficulty}">
                                    ${suggestion.difficulty.toUpperCase()}
                                </span>
                            </div>
                        </div>

                        <div class="suggestion-description">
                            ${suggestion.description}
                        </div>

                        <div style="margin: 15px 0;">
                            <strong>💡 Impacto:</strong> ${suggestion.impact}<br>
                            ${suggestion.estimatedTimeReduction ? `<strong>⏱️ Economia estimada:</strong> ${suggestion.estimatedTimeReduction}<br>` : ''}
                            <strong>🎯 Confiança:</strong> ${Math.round(parseFloat(suggestion.confidence || 0) * 100)}%
                            <div class="confidence-bar">
                                <div class="confidence-fill" style="width: ${Math.round(parseFloat(suggestion.confidence || 0) * 100)}%"></div>
                            </div>
                        </div>

                        ${suggestion.currentCode && suggestion.suggestedCode ? `
                            <div class="code-comparison">
                                <div class="code-block" data-label="Antes">
                                    <pre>${suggestion.currentCode}</pre>
                                </div>
                                <div class="code-block" data-label="Depois">
                                    <pre>${suggestion.suggestedCode}</pre>
                                </div>
                            </div>
                        ` : ''}

                        ${suggestion.beforeAfterMetrics ? `
                            <div class="metrics-comparison">
                                <div class="metric-item">
                                    <div class="metric-label">Complexidade</div>
                                    <div class="metric-value">
                                        ${suggestion.beforeAfterMetrics.before.complexity} →
                                        <span class="metric-improvement">${suggestion.beforeAfterMetrics.after.complexity}</span>
                                    </div>
                                </div>
                                <div class="metric-item">
                                    <div class="metric-label">Legibilidade</div>
                                    <div class="metric-value">
                                        ${suggestion.beforeAfterMetrics.before.readability} →
                                        <span class="metric-improvement">${suggestion.beforeAfterMetrics.after.readability}</span>
                                    </div>
                                </div>
                                <div class="metric-item">
                                    <div class="metric-label">Performance</div>
                                    <div class="metric-value">
                                        ${suggestion.beforeAfterMetrics.before.performance} →
                                        <span class="metric-improvement">${suggestion.beforeAfterMetrics.after.performance}</span>
                                    </div>
                                </div>
                            </div>
                        ` : ''}

                        <div class="suggestion-actions">
                            <button class="btn btn-apply" onclick="applySuggestion('${suggestion.id}')">
                                ✅ Aplicar Sugestão
                            </button>
                            <button class="btn btn-info" onclick="requestMoreInfo('${suggestion.id}')">
                                ℹ️ Mais Informações
                            </button>
                            <button class="btn btn-secondary" onclick="generateAlternatives('${suggestion.id}')">
                                🔄 Alternativas
                            </button>
                            <button class="btn btn-reject" onclick="rejectSuggestion('${suggestion.id}')">
                                ❌ Rejeitar
                            </button>
                        </div>
                    </div>
                `).join('')}

                ${suggestions.learningRecommendations && suggestions.learningRecommendations.length > 0 ? `
                    <div class="learning-section">
                        <h3>📚 Recomendações de Aprendizado</h3>
                        ${suggestions.learningRecommendations.map(rec => `
                            <div style="margin: 15px 0; padding: 15px; background: white; border-radius: 10px;">
                                <h4 style="margin-top: 0;">${rec.topic}</h4>
                                <p><strong>Por que estudar:</strong> ${rec.reason}</p>
                                <p><strong>Recursos:</strong> ${rec.resources?.join(', ')}</p>
                                ${rec.practiceExercises ? `<p><strong>Exercícios:</strong> ${rec.practiceExercises.join(', ')}</p>` : ''}
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
            </div>

            <script>
                const vscode = acquireVsCodeApi();

                function applySuggestion(suggestionId) {
                    vscode.postMessage({
                        command: 'applySuggestion',
                        suggestionId: suggestionId
                    });
                }

                function rejectSuggestion(suggestionId) {
                    const reason = prompt('Por que você está rejeitando esta sugestão? (opcional)');
                    vscode.postMessage({
                        command: 'rejectSuggestion',
                        suggestionId: suggestionId,
                        reason: reason || 'Não informado'
                    });
                }

                function requestMoreInfo(suggestionId) {
                    vscode.postMessage({
                        command: 'requestMoreInfo',
                        suggestionId: suggestionId
                    });
                }

                function generateAlternatives(suggestionId) {
                    vscode.postMessage({
                        command: 'generateAlternatives',
                        suggestionId: suggestionId
                    });
                }

                function applyQuickFix(fixTitle) {
                    vscode.postMessage({
                        command: 'applyQuickFix',
                        fixTitle: fixTitle
                    });
                }
            </script>
        </body>
        </html>
        `;
    }

    // Aplicar sugestão selecionada
    async applySuggestion(suggestionId, suggestions, document) {
        const suggestion = suggestions.suggestions.find(s => s.id === suggestionId);
        if (!suggestion) return;

        try {
            let success = false;

            if (suggestion.suggestedCode) {
                // Aplicar código sugerido
                const edit = new vscode.WorkspaceEdit();

                if (suggestion.applicableLines && suggestion.applicableLines.length > 0) {
                    // Aplicar em linhas específicas
                    const startLine = Math.min(...suggestion.applicableLines) - 1;
                    const endLine = Math.max(...suggestion.applicableLines);

                    const range = new vscode.Range(startLine, 0, endLine, 0);
                    edit.replace(document.uri, range, suggestion.suggestedCode + '\n');
                } else {
                    // Substituir código específico se disponível
                    if (suggestion.currentCode) {
                        const text = document.getText();
                        const index = text.indexOf(suggestion.currentCode);
                        if (index !== -1) {
                            const startPos = document.positionAt(index);
                            const endPos = document.positionAt(index + suggestion.currentCode.length);
                            const range = new vscode.Range(startPos, endPos);
                            edit.replace(document.uri, range, suggestion.suggestedCode);
                        }
                    }
                }

                success = await vscode.workspace.applyEdit(edit);
            }

            if (success) {
                this.metrics.acceptedSuggestions++;
                vscode.window.showInformationMessage(
                    `✅ Sugestão aplicada com sucesso: ${suggestion.title}`,
                    'Ver Resultado'
                );
            } else {
                vscode.window.showWarningMessage(
                    `⚠️ Não foi possível aplicar a sugestão automaticamente: ${suggestion.title}`,
                    'Aplicar Manualmente'
                );
            }

        } catch (error) {
            console.error('Erro ao aplicar sugestão:', error);
            vscode.window.showErrorMessage(`Erro ao aplicar sugestão: ${error.message}`);
        }
    }

    // Rejeitar sugestão
    rejectSuggestion(suggestionId, reason) {
        this.metrics.rejectedSuggestions++;

        // Armazenar feedback para melhorar futuras sugestões
        const feedback = {
            suggestionId,
            reason,
            timestamp: new Date().toISOString()
        };

        console.log('Sugestão rejeitada:', feedback);
        vscode.window.showInformationMessage('Feedback registrado. Obrigado!');
    }

    // Métodos auxiliares
    generateSuggestionCacheKey(code, language, context) {
        const contextStr = JSON.stringify(context);
        const hash = require('crypto').createHash('md5')
            .update(code + language + contextStr + this.userPreferences.suggestionLevel)
            .digest('hex');
        return `suggestions_${hash.substring(0, 16)}`;
    }

    canAutoApply(suggestion) {
        return suggestion.difficulty === 'fácil' &&
               parseFloat(suggestion.confidence) > 0.9 &&
               suggestion.type !== 'security' &&
               this.userPreferences.autoApplySimple;
    }

    estimateSaveTime(suggestion) {
        const difficultyMultiplier = {
            'fácil': 0.5,
            'médio': 1,
            'difícil': 2
        };

        const baseTime = 15; // minutos
        return Math.round(baseTime * (difficultyMultiplier[suggestion.difficulty] || 1));
    }

    async validateSyntax(code, language) {
        // Implementação simplificada - pode ser expandida
        try {
            // Para JavaScript/TypeScript, podemos usar uma validação básica
            if (language === 'javascript' || language === 'typescript') {
                new Function(code);
                return true;
            }
            return true; // Assumir válido para outras linguagens
        } catch (error) {
            return false;
        }
    }

    getFallbackSuggestions(code, language) {
        return {
            codeAnalysis: {
                overallQuality: '5',
                complexityLevel: 'média',
                maintainabilityScore: '6',
                performanceRating: 'C',
                identifiedPatterns: ['Padrão não identificado'],
                potentialIssues: ['Análise detalhada indisponível']
            },
            suggestions: [{
                id: 'fallback-1',
                type: 'best-practice',
                priority: 'média',
                title: 'Revisão manual recomendada',
                description: 'A análise automática está temporariamente indisponível. Recomenda-se uma revisão manual do código.',
                impact: 'Análise manual pode identificar oportunidades de melhoria',
                difficulty: 'médio',
                confidence: '0.5',
                explanation: 'Execute uma análise manual focando em legibilidade e performance.'
            }],
            quickFixes: [],
            learningRecommendations: [{
                topic: 'Análise manual de código',
                reason: 'Desenvolver habilidades de revisão independente',
                resources: ['Clean Code', 'Code Review best practices']
            }],
            error: 'Sugestões automáticas temporariamente indisponíveis',
            fallback: true
        };
    }

    // Obter métricas de uso das sugestões
    getSuggestionMetrics() {
        const total = this.metrics.acceptedSuggestions + this.metrics.rejectedSuggestions;
        this.metrics.averageAcceptanceRate = total > 0 ?
            (this.metrics.acceptedSuggestions / total * 100).toFixed(1) : 0;

        return {
            ...this.metrics,
            cacheSize: this.suggestionCache.size,
            activeSuggestions: this.activeSuggestions.size
        };
    }
}

module.exports = AISuggestionEngine;