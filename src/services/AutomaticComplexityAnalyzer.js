const vscode = require('vscode');
const GeminiAIOptimizer = require('./GeminiAIOptimizer');

class AutomaticComplexityAnalyzer {
    constructor() {
        this.geminiOptimizer = new GeminiAIOptimizer();
        this.isAnalyzing = false;
        this.analysisHistory = new Map();
        this.realTimeEnabled = false;

        // Configurações de análise automática
        this.config = {
            autoApplyImprovements: false,
            deepAnalysis: true,
            generateReport: true,
            confidenceThreshold: 0.8,
            batchSize: 5
        };

        // Métricas de análise
        this.metrics = {
            totalAnalyses: 0,
            successfulAnalyses: 0,
            averageAnalysisTime: 0,
            improvementsApplied: 0,
            complexityReductionAvg: 0
        };
    }

    // Análise automática completa de arquivo
    async analyzeFileAutomatically(filePath, options = {}) {
        if (this.isAnalyzing) {
            throw new Error('Análise já em andamento. Aguarde a conclusão.');
        }

        this.isAnalyzing = true;
        const startTime = Date.now();

        try {
            // Ler conteúdo do arquivo
            const document = await vscode.workspace.openTextDocument(filePath);
            const code = document.getText();
            const language = document.languageId;

            // Verificar cache de análise
            const cacheKey = this.generateAnalysisCacheKey(code, language);
            const cachedResult = this.analysisHistory.get(cacheKey);

            if (cachedResult && !options.forceReanalysis) {
                this.showAnalysisResult(cachedResult, false);
                return cachedResult;
            }

            // Executar análise automática com Gemini AI
            const analysisOptions = {
                deepAnalysis: this.config.deepAnalysis,
                autoOptimize: true,
                generateReport: this.config.generateReport,
                applyImprovements: this.config.autoApplyImprovements
            };

            const result = await this.geminiOptimizer.analyzeComplexityAutomatically(
                code,
                language,
                analysisOptions
            );

            // Processar resultado
            const processedResult = await this.processAnalysisResult(result, filePath);

            // Armazenar no histórico
            this.analysisHistory.set(cacheKey, processedResult);

            // Atualizar métricas
            this.updateAnalysisMetrics(startTime, true);

            // Mostrar resultado
            await this.showAnalysisResult(processedResult, true);

            // Aplicar melhorias se solicitado
            if (this.config.autoApplyImprovements && processedResult.optimizedCode) {
                await this.applyAutomaticImprovements(filePath, processedResult);
            }

            return processedResult;

        } catch (error) {
            console.error('Erro na análise automática:', error);
            this.updateAnalysisMetrics(startTime, false);

            vscode.window.showErrorMessage(
                `Erro na análise automática: ${error.message}`,
                'Tentar Novamente'
            ).then(selection => {
                if (selection === 'Tentar Novamente') {
                    this.analyzeFileAutomatically(filePath, { forceReanalysis: true });
                }
            });

            throw error;
        } finally {
            this.isAnalyzing = false;
        }
    }

    // Análise em tempo real
    async enableRealTimeAnalysis() {
        if (this.realTimeEnabled) return;

        this.realTimeEnabled = true;

        // Listener para mudanças no documento
        const disposable = vscode.workspace.onDidChangeTextDocument(async (event) => {
            if (!this.realTimeEnabled) return;

            // Debounce para evitar análises excessivas
            clearTimeout(this.realTimeTimeout);
            this.realTimeTimeout = setTimeout(async () => {
                try {
                    const document = event.document;
                    const code = document.getText();

                    if (code.length < 50) return; // Ignorar códigos muito pequenos

                    // Análise rápida para tempo real
                    const quickResult = await this.geminiOptimizer.analyzeComplexityAutomatically(
                        code,
                        document.languageId,
                        { deepAnalysis: false, generateReport: false }
                    );

                    // Mostrar indicadores inline
                    this.updateInlineComplexityIndicators(document, quickResult);

                } catch (error) {
                    console.warn('Erro na análise em tempo real:', error);
                }
            }, 2000);
        });

        vscode.window.showInformationMessage(
            '🤖 Análise em tempo real ativada! Complexidade será analisada automaticamente.'
        );

        return disposable;
    }

    // Desabilitar análise em tempo real
    disableRealTimeAnalysis() {
        this.realTimeEnabled = false;
        clearTimeout(this.realTimeTimeout);

        vscode.window.showInformationMessage(
            '⏸️ Análise em tempo real desativada.'
        );
    }

    // Processar resultado da análise
    async processAnalysisResult(rawResult, filePath) {
        const processed = {
            ...rawResult,
            filePath,
            timestamp: new Date().toISOString(),
            isAutomatic: true
        };

        // Calcular scores de confiança
        if (rawResult.aiInsights && rawResult.aiInsights.confidenceScore) {
            processed.confidence = parseFloat(rawResult.aiInsights.confidenceScore) / 100;
        }

        // Identificar melhorias críticas
        if (rawResult.automaticOptimization?.optimizationOpportunities) {
            processed.criticalImprovements = rawResult.automaticOptimization.optimizationOpportunities
                .filter(opp => parseFloat(opp.impactScore) > 70)
                .slice(0, 3);
        }

        // Gerar resumo executivo
        processed.executiveSummary = this.generateExecutiveSummary(rawResult);

        return processed;
    }

    // Gerar resumo executivo
    generateExecutiveSummary(result) {
        const complexity = result.automaticComplexityAnalysis?.timeComplexity || 'Desconhecida';
        const rating = result.automaticComplexityAnalysis?.performanceRating || 'C';
        const score = result.automaticComplexityAnalysis?.complexityScore || '50';

        let summary = `📊 Complexidade: ${complexity} | ⭐ Rating: ${rating} | 🎯 Score: ${score}/100`;

        if (result.automaticOptimization?.optimizationOpportunities?.length > 0) {
            const opportunities = result.automaticOptimization.optimizationOpportunities.length;
            summary += ` | 🚀 ${opportunities} oportunidades de otimização`;
        }

        return summary;
    }

    // Aplicar melhorias automaticamente
    async applyAutomaticImprovements(filePath, analysisResult) {
        if (!analysisResult.optimizedCode?.automaticallyOptimized) {
            return false;
        }

        try {
            const document = await vscode.workspace.openTextDocument(filePath);
            const edit = new vscode.WorkspaceEdit();

            const fullRange = new vscode.Range(
                document.positionAt(0),
                document.positionAt(document.getText().length)
            );

            edit.replace(
                document.uri,
                fullRange,
                analysisResult.optimizedCode.automaticallyOptimized
            );

            const applied = await vscode.workspace.applyEdit(edit);

            if (applied) {
                this.metrics.improvementsApplied++;

                vscode.window.showInformationMessage(
                    `✅ Melhorias aplicadas automaticamente! Complexidade reduzida em ${analysisResult.optimizedCode.complexityReduction}`,
                    'Ver Relatório'
                ).then(selection => {
                    if (selection === 'Ver Relatório') {
                        this.showDetailedReport(analysisResult);
                    }
                });

                return true;
            }

            return false;

        } catch (error) {
            console.error('Erro ao aplicar melhorias:', error);
            vscode.window.showErrorMessage(`Erro ao aplicar melhorias: ${error.message}`);
            return false;
        }
    }

    // Mostrar resultado da análise
    async showAnalysisResult(result, isNew = false) {
        const panel = vscode.window.createWebviewPanel(
            'aiOptimizeResults',
            '🤖 AI Optimization Results',
            vscode.ViewColumn.Beside,
            {
                enableScripts: true,
                retainContextWhenHidden: true
            }
        );

        panel.webview.html = this.generateResultsHTML(result, isNew);

        // Handlers para interações
        panel.webview.onDidReceiveMessage(
            async message => {
                switch (message.command) {
                    case 'applyOptimization':
                        await this.applyAutomaticImprovements(result.filePath, result);
                        break;
                    case 'exportReport':
                        await this.exportAnalysisReport(result);
                        break;
                    case 'reanalyze':
                        await this.analyzeFileAutomatically(result.filePath, { forceReanalysis: true });
                        break;
                }
            },
            undefined,
            []
        );

        return panel;
    }

    // Gerar HTML dos resultados
    generateResultsHTML(result, isNew) {
        const isError = result.error || result.fallback;
        const complexity = result.automaticComplexityAnalysis;
        const optimization = result.automaticOptimization;
        const report = result.professionalReport;

        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>AI Optimization Results</title>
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
                    background: rgba(255, 255, 255, 0.95);
                    border-radius: 20px;
                    padding: 30px;
                    box-shadow: 0 20px 40px rgba(0,0,0,0.1);
                    backdrop-filter: blur(10px);
                }

                .header {
                    text-align: center;
                    margin-bottom: 40px;
                    padding-bottom: 20px;
                    border-bottom: 3px solid #667eea;
                }

                .header h1 {
                    font-size: 2.5em;
                    margin: 0;
                    background: linear-gradient(45deg, #667eea, #764ba2);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .status-badge {
                    display: inline-block;
                    padding: 8px 16px;
                    border-radius: 20px;
                    font-weight: bold;
                    margin: 10px;
                    font-size: 0.9em;
                }

                .status-success { background: #d4edda; color: #155724; }
                .status-warning { background: #fff3cd; color: #856404; }
                .status-error { background: #f8d7da; color: #721c24; }

                .metrics-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 20px;
                    margin: 30px 0;
                }

                .metric-card {
                    background: linear-gradient(135deg, #f8f9ff 0%, #e3e9ff 100%);
                    padding: 25px;
                    border-radius: 15px;
                    border-left: 5px solid #667eea;
                    box-shadow: 0 5px 15px rgba(0,0,0,0.05);
                    transition: transform 0.3s ease;
                }

                .metric-card:hover {
                    transform: translateY(-5px);
                }

                .metric-title {
                    font-size: 1.1em;
                    font-weight: bold;
                    color: #667eea;
                    margin-bottom: 10px;
                }

                .metric-value {
                    font-size: 2em;
                    font-weight: bold;
                    margin: 10px 0;
                }

                .rating-A { color: #28a745; }
                .rating-B { color: #6f42c1; }
                .rating-C { color: #ffc107; }
                .rating-D { color: #fd7e14; }
                .rating-F { color: #dc3545; }

                .section {
                    margin: 30px 0;
                    padding: 25px;
                    border-radius: 15px;
                    background: #f8f9ff;
                    border-left: 4px solid #667eea;
                }

                .section h3 {
                    color: #667eea;
                    border-bottom: 2px solid #e3e9ff;
                    padding-bottom: 10px;
                    margin-bottom: 20px;
                }

                .optimization-opportunity {
                    background: white;
                    padding: 15px;
                    border-radius: 10px;
                    margin: 10px 0;
                    border-left: 4px solid #28a745;
                    box-shadow: 0 2px 10px rgba(0,0,0,0.05);
                }

                .impact-high { border-left-color: #dc3545; }
                .impact-medium { border-left-color: #ffc107; }
                .impact-low { border-left-color: #28a745; }

                .code-block {
                    background: #1e1e1e;
                    color: #d4d4d4;
                    padding: 20px;
                    border-radius: 10px;
                    font-family: 'Consolas', 'Monaco', monospace;
                    overflow-x: auto;
                    margin: 15px 0;
                    font-size: 0.9em;
                    line-height: 1.6;
                }

                .action-buttons {
                    display: flex;
                    gap: 15px;
                    justify-content: center;
                    margin-top: 40px;
                    flex-wrap: wrap;
                }

                .btn {
                    padding: 12px 24px;
                    border: none;
                    border-radius: 25px;
                    font-weight: bold;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    font-size: 0.95em;
                }

                .btn-primary {
                    background: linear-gradient(45deg, #667eea, #764ba2);
                    color: white;
                }

                .btn-success {
                    background: linear-gradient(45deg, #28a745, #20c997);
                    color: white;
                }

                .btn-info {
                    background: linear-gradient(45deg, #17a2b8, #6f42c1);
                    color: white;
                }

                .btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                }

                .progress-bar {
                    width: 100%;
                    height: 8px;
                    background: #e9ecef;
                    border-radius: 4px;
                    margin: 10px 0;
                    overflow: hidden;
                }

                .progress-fill {
                    height: 100%;
                    background: linear-gradient(45deg, #28a745, #20c997);
                    transition: width 0.3s ease;
                }

                .alert {
                    padding: 15px;
                    border-radius: 10px;
                    margin: 20px 0;
                }

                .alert-success {
                    background: #d4edda;
                    color: #155724;
                    border: 1px solid #c3e6cb;
                }

                .alert-warning {
                    background: #fff3cd;
                    color: #856404;
                    border: 1px solid #ffeaa7;
                }

                .alert-info {
                    background: #d1ecf1;
                    color: #0c5460;
                    border: 1px solid #bee5eb;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🤖 AI Optimization Results</h1>
                    <div class="status-badge ${isError ? 'status-error' : isNew ? 'status-success' : 'status-warning'}">
                        ${isError ? '❌ Análise com Erro' : isNew ? '✅ Nova Análise' : '📋 Análise Cached'}
                    </div>
                    ${result.executiveSummary ? `<p><strong>${result.executiveSummary}</strong></p>` : ''}
                </div>

                ${!isError ? `
                    <div class="metrics-grid">
                        <div class="metric-card">
                            <div class="metric-title">📊 Complexidade Temporal</div>
                            <div class="metric-value">${complexity?.timeComplexity || 'N/A'}</div>
                        </div>
                        <div class="metric-card">
                            <div class="metric-title">💾 Complexidade Espacial</div>
                            <div class="metric-value">${complexity?.spaceComplexity || 'N/A'}</div>
                        </div>
                        <div class="metric-card">
                            <div class="metric-title">⭐ Rating de Performance</div>
                            <div class="metric-value rating-${complexity?.performanceRating || 'C'}">${complexity?.performanceRating || 'C'}</div>
                        </div>
                        <div class="metric-card">
                            <div class="metric-title">🎯 Score de Complexidade</div>
                            <div class="metric-value">${complexity?.complexityScore || '50'}/100</div>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: ${complexity?.complexityScore || 50}%"></div>
                            </div>
                        </div>
                    </div>

                    ${optimization?.optimizationOpportunities?.length > 0 ? `
                        <div class="section">
                            <h3>🚀 Oportunidades de Otimização</h3>
                            ${optimization.optimizationOpportunities.slice(0, 5).map(opp => `
                                <div class="optimization-opportunity impact-${opp.impactScore > 70 ? 'high' : opp.impactScore > 40 ? 'medium' : 'low'}">
                                    <strong>📍 ${opp.location}</strong><br>
                                    <strong>Melhoria:</strong> ${opp.improvement}<br>
                                    <strong>Complexidade:</strong> ${opp.currentComplexity} → ${opp.optimizedComplexity}<br>
                                    <strong>Impacto:</strong> ${opp.impactScore}/100 |
                                    <strong>Dificuldade:</strong> ${opp.implementationDifficulty}
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}

                    ${result.optimizedCode?.automaticallyOptimized && result.optimizedCode.automaticallyOptimized.length < 2000 ? `
                        <div class="section">
                            <h3>✨ Código Otimizado pela IA</h3>
                            <div class="alert alert-success">
                                <strong>🎉 Melhorias Aplicadas:</strong> ${result.optimizedCode.improvementsApplied?.join(', ')}<br>
                                <strong>📉 Redução de Complexidade:</strong> ${result.optimizedCode.complexityReduction}<br>
                                <strong>⚡ Ganho de Performance:</strong> ${result.optimizedCode.performanceGain}
                            </div>
                            <div class="code-block">${result.optimizedCode.automaticallyOptimized}</div>
                        </div>
                    ` : ''}

                    ${report?.executiveSummary ? `
                        <div class="section">
                            <h3>📋 Relatório Profissional</h3>
                            <div class="alert alert-info">
                                <strong>📝 Resumo Executivo:</strong><br>
                                ${report.executiveSummary}
                            </div>

                            ${report.keyFindings?.length > 0 ? `
                                <h4>🔍 Descobertas Principais:</h4>
                                <ul>${report.keyFindings.map(finding => `<li>${finding}</li>`).join('')}</ul>
                            ` : ''}

                            ${report.quickWins?.length > 0 ? `
                                <h4>⚡ Quick Wins:</h4>
                                <ul>${report.quickWins.map(win => `<li>${win}</li>`).join('')}</ul>
                            ` : ''}
                        </div>
                    ` : ''}
                ` : `
                    <div class="alert alert-warning">
                        <h3>⚠️ Análise Limitada</h3>
                        <p>${result.error || 'Análise automática com Gemini AI temporariamente indisponível.'}</p>
                        <p><strong>Fallback ativo:</strong> Análise básica sendo utilizada.</p>
                    </div>
                `}

                <div class="action-buttons">
                    ${!isError && result.optimizedCode ? `
                        <button class="btn btn-success" onclick="applyOptimization()">
                            ✅ Aplicar Otimizações
                        </button>
                    ` : ''}
                    <button class="btn btn-info" onclick="exportReport()">
                        📤 Exportar Relatório
                    </button>
                    <button class="btn btn-primary" onclick="reanalyze()">
                        🔄 Reanalisar
                    </button>
                </div>
            </div>

            <script>
                const vscode = acquireVsCodeApi();

                function applyOptimization() {
                    vscode.postMessage({ command: 'applyOptimization' });
                }

                function exportReport() {
                    vscode.postMessage({ command: 'exportReport' });
                }

                function reanalyze() {
                    vscode.postMessage({ command: 'reanalyze' });
                }
            </script>
        </body>
        </html>
        `;
    }

    // Atualizar indicadores inline
    updateInlineComplexityIndicators(document, result) {
        // Implementar decorações inline para mostrar complexidade em tempo real
        // Esta é uma versão simplificada - pode ser expandida
        if (!result.automaticComplexityAnalysis) return;

        const decorationType = vscode.window.createTextEditorDecorationType({
            after: {
                contentText: ` ${result.automaticComplexityAnalysis.timeComplexity}`,
                color: 'rgba(255, 255, 255, 0.5)',
                fontStyle: 'italic'
            }
        });

        const editor = vscode.window.activeTextEditor;
        if (editor && editor.document === document) {
            const firstLine = new vscode.Range(0, 0, 0, 0);
            editor.setDecorations(decorationType, [firstLine]);
        }
    }

    // Métodos auxiliares
    generateAnalysisCacheKey(code, language) {
        const hash = require('crypto').createHash('md5').update(code + language).digest('hex');
        return `analysis_${hash.substring(0, 16)}`;
    }

    updateAnalysisMetrics(startTime, success) {
        this.metrics.totalAnalyses++;
        if (success) {
            this.metrics.successfulAnalyses++;
            const analysisTime = Date.now() - startTime;
            this.metrics.averageAnalysisTime = (
                (this.metrics.averageAnalysisTime * (this.metrics.successfulAnalyses - 1) + analysisTime) /
                this.metrics.successfulAnalyses
            );
        }
    }

    // Exportar relatório de análise
    async exportAnalysisReport(result) {
        const reportContent = JSON.stringify(result, null, 2);
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const fileName = `ai-analysis-report-${timestamp}.json`;

        const saveUri = await vscode.window.showSaveDialog({
            defaultUri: vscode.Uri.file(fileName),
            filters: {
                'JSON Files': ['json'],
                'All Files': ['*']
            }
        });

        if (saveUri) {
            await vscode.workspace.fs.writeFile(saveUri, Buffer.from(reportContent));
            vscode.window.showInformationMessage(`📄 Relatório exportado: ${saveUri.fsPath}`);
        }
    }

    // Obter métricas de uso
    getUsageMetrics() {
        return {
            ...this.metrics,
            cacheSize: this.analysisHistory.size,
            realTimeEnabled: this.realTimeEnabled,
            currentlyAnalyzing: this.isAnalyzing
        };
    }

    // Limpar histórico de análises
    clearAnalysisHistory() {
        this.analysisHistory.clear();
        vscode.window.showInformationMessage('🗑️ Histórico de análises limpo.');
    }
}

module.exports = AutomaticComplexityAnalyzer;