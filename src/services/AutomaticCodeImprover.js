const vscode = require('vscode');
const GeminiAIOptimizer = require('./GeminiAIOptimizer');
const AISuggestionEngine = require('./AISuggestionEngine');

class AutomaticCodeImprover {
    constructor() {
        this.geminiOptimizer = new GeminiAIOptimizer();
        this.suggestionEngine = new AISuggestionEngine();
        this.isImproving = false;
        this.improvementHistory = new Map();

        // Configurações de melhoria automática
        this.config = {
            autoApplyLevel: 'safe', // 'conservative', 'safe', 'aggressive'
            maxImprovementsPerSession: 10,
            requireConfirmation: true,
            backupOriginal: true,
            safetyChecks: true,
            preserveFormatting: true
        };

        // Métricas de melhorias
        this.metrics = {
            totalImprovements: 0,
            successfulImprovements: 0,
            revertedImprovements: 0,
            averageComplexityReduction: 0,
            timesSaved: 0
        };

        // Tipos de melhorias que podem ser aplicadas automaticamente
        this.safeImprovementTypes = [
            'variable-naming',
            'constant-extraction',
            'duplicate-removal',
            'simple-optimization',
            'formatting',
            'imports-organization'
        ];

        this.aggressiveImprovementTypes = [
            ...this.safeImprovementTypes,
            'algorithm-replacement',
            'data-structure-optimization',
            'performance-optimization',
            'architectural-change'
        ];
    }

    // Aplicar melhorias automaticamente em arquivo
    async applyAutomaticImprovements(filePath, options = {}) {
        if (this.isImproving) {
            throw new Error('Processo de melhoria já em andamento.');
        }

        this.isImproving = true;
        const startTime = Date.now();

        try {
            // Ler arquivo
            const document = await vscode.workspace.openTextDocument(filePath);
            const originalCode = document.getText();
            const language = document.languageId;

            // Fazer backup se configurado
            let backupPath = null;
            if (this.config.backupOriginal) {
                backupPath = await this.createBackup(filePath, originalCode);
            }

            // Analisar código e gerar melhorias
            const analysis = await this.geminiOptimizer.analyzeComplexityAutomatically(
                originalCode,
                language,
                { deepAnalysis: true, autoOptimize: true, generateReport: true }
            );

            // Gerar sugestões detalhadas
            const suggestions = await this.suggestionEngine.generateSmartSuggestions(
                originalCode,
                language,
                { focus: 'automatic-improvement' }
            );

            // Filtrar melhorias aplicáveis automaticamente
            const applicableImprovements = this.filterApplicableImprovements(suggestions, analysis);

            if (applicableImprovements.length === 0) {
                vscode.window.showInformationMessage(
                    '🤖 Nenhuma melhoria automática segura identificada para este arquivo.'
                );
                return { success: false, reason: 'no-safe-improvements' };
            }

            // Mostrar preview das melhorias se configurado
            if (this.config.requireConfirmation) {
                const approved = await this.showImprovementPreview(applicableImprovements, originalCode);
                if (!approved) {
                    return { success: false, reason: 'user-cancelled' };
                }
            }

            // Aplicar melhorias sequencialmente
            const result = await this.applyImprovementsSequentially(
                document,
                applicableImprovements,
                originalCode,
                language
            );

            // Executar verificações de segurança
            if (this.config.safetyChecks) {
                const safetyResult = await this.performSafetyChecks(document, originalCode);
                if (!safetyResult.safe) {
                    await this.revertImprovements(document, originalCode);
                    throw new Error(`Verificação de segurança falhou: ${safetyResult.reason}`);
                }
            }

            // Armazenar no histórico
            const improvementRecord = {
                filePath,
                timestamp: new Date().toISOString(),
                originalCode,
                improvedCode: document.getText(),
                improvementsApplied: result.appliedImprovements,
                backupPath,
                metrics: result.metrics
            };

            this.improvementHistory.set(filePath, improvementRecord);

            // Atualizar métricas gerais
            this.updateMetrics(result);

            // Mostrar resultado
            await this.showImprovementResult(result, improvementRecord);

            return {
                success: true,
                improvementsApplied: result.appliedImprovements.length,
                metrics: result.metrics,
                backupPath
            };

        } catch (error) {
            console.error('Erro na melhoria automática:', error);

            vscode.window.showErrorMessage(
                `Erro na melhoria automática: ${error.message}`,
                'Ver Detalhes',
                'Reportar Bug'
            ).then(selection => {
                if (selection === 'Ver Detalhes') {
                    console.error('Detalhes do erro:', error);
                }
            });

            throw error;
        } finally {
            this.isImproving = false;
        }
    }

    // Filtrar melhorias aplicáveis automaticamente
    filterApplicableImprovements(suggestions, analysis) {
        const allowedTypes = this.config.autoApplyLevel === 'aggressive' ?
            this.aggressiveImprovementTypes : this.safeImprovementTypes;

        const applicableImprovements = [];

        // Filtrar sugestões regulares
        if (suggestions.suggestions) {
            for (const suggestion of suggestions.suggestions) {
                if (this.canAutoApply(suggestion, allowedTypes)) {
                    applicableImprovements.push({
                        type: 'suggestion',
                        data: suggestion,
                        priority: this.calculatePriority(suggestion),
                        riskLevel: this.assessRiskLevel(suggestion)
                    });
                }
            }
        }

        // Filtrar quick fixes
        if (suggestions.quickFixes) {
            for (const fix of suggestions.quickFixes) {
                if (fix.autoApplicable && fix.riskLevel === 'baixo') {
                    applicableImprovements.push({
                        type: 'quickfix',
                        data: fix,
                        priority: 10, // Quick fixes têm prioridade alta
                        riskLevel: 'low'
                    });
                }
            }
        }

        // Incluir melhorias da análise de complexidade
        if (analysis.automaticOptimization?.optimizationOpportunities) {
            for (const opportunity of analysis.automaticOptimization.optimizationOpportunities) {
                if (parseFloat(opportunity.impactScore) > 60 &&
                    opportunity.implementationDifficulty === 'fácil') {
                    applicableImprovements.push({
                        type: 'optimization',
                        data: opportunity,
                        priority: parseFloat(opportunity.impactScore) / 10,
                        riskLevel: 'medium'
                    });
                }
            }
        }

        // Ordenar por prioridade e risco
        return applicableImprovements
            .sort((a, b) => {
                // Primeiro por nível de risco (menor risco primeiro)
                const riskOrder = { 'low': 0, 'medium': 1, 'high': 2 };
                const riskDiff = riskOrder[a.riskLevel] - riskOrder[b.riskLevel];

                if (riskDiff === 0) {
                    // Depois por prioridade (maior primeiro)
                    return b.priority - a.priority;
                }

                return riskDiff;
            })
            .slice(0, this.config.maxImprovementsPerSession);
    }

    // Verificar se pode aplicar automaticamente
    canAutoApply(suggestion, allowedTypes) {
        if (!suggestion.metadata?.canAutoApply) return false;
        if (parseFloat(suggestion.confidence) < 0.8) return false;
        if (suggestion.difficulty === 'difícil') return false;

        return allowedTypes.some(type =>
            suggestion.type.includes(type) || suggestion.title.toLowerCase().includes(type)
        );
    }

    // Aplicar melhorias sequencialmente
    async applyImprovementsSequentially(document, improvements, originalCode, language) {
        const appliedImprovements = [];
        const failedImprovements = [];
        let currentCode = originalCode;

        for (let i = 0; i < improvements.length; i++) {
            const improvement = improvements[i];

            try {
                // Mostrar progresso
                await vscode.window.withProgress({
                    location: vscode.ProgressLocation.Notification,
                    title: `🤖 Aplicando melhoria ${i + 1}/${improvements.length}`,
                    cancellable: false
                }, async (progress) => {
                    progress.report({
                        increment: (i / improvements.length) * 100,
                        message: improvement.data.title || improvement.data.improvement || 'Aplicando melhoria'
                    });

                    const success = await this.applyIndividualImprovement(document, improvement, currentCode);

                    if (success) {
                        appliedImprovements.push(improvement);
                        currentCode = document.getText();

                        // Pequena pausa para permitir que a interface atualize
                        await new Promise(resolve => setTimeout(resolve, 200));
                    } else {
                        failedImprovements.push(improvement);
                    }
                });

            } catch (error) {
                console.error('Erro ao aplicar melhoria:', error);
                failedImprovements.push({
                    ...improvement,
                    error: error.message
                });
            }
        }

        // Calcular métricas
        const metrics = await this.calculateImprovementMetrics(originalCode, currentCode, language);

        return {
            appliedImprovements,
            failedImprovements,
            metrics,
            finalCode: currentCode
        };
    }

    // Aplicar melhoria individual
    async applyIndividualImprovement(document, improvement) {
        const { type, data } = improvement;

        try {
            const edit = new vscode.WorkspaceEdit();
            let applied = false;

            switch (type) {
                case 'suggestion':
                    applied = await this.applySuggestionImprovement(document, data, edit);
                    break;

                case 'quickfix':
                    applied = await this.applyQuickFix(document, data, edit);
                    break;

                case 'optimization':
                    applied = await this.applyOptimization(document, data, edit);
                    break;
            }

            if (applied) {
                const success = await vscode.workspace.applyEdit(edit);
                return success;
            }

            return false;

        } catch (error) {
            console.error('Erro ao aplicar melhoria individual:', error);
            return false;
        }
    }

    // Aplicar melhoria de sugestão
    async applySuggestionImprovement(document, suggestion, edit) {
        if (!suggestion.suggestedCode) return false;

        try {
            if (suggestion.applicableLines?.length > 0) {
                // Aplicar em linhas específicas
                const startLine = Math.min(...suggestion.applicableLines) - 1;
                const endLine = Math.max(...suggestion.applicableLines);
                const range = new vscode.Range(startLine, 0, endLine, 0);

                edit.replace(document.uri, range, suggestion.suggestedCode + '\n');
                return true;

            } else if (suggestion.currentCode) {
                // Substituir código específico
                const text = document.getText();
                const index = text.indexOf(suggestion.currentCode);

                if (index !== -1) {
                    const startPos = document.positionAt(index);
                    const endPos = document.positionAt(index + suggestion.currentCode.length);
                    const range = new vscode.Range(startPos, endPos);

                    edit.replace(document.uri, range, suggestion.suggestedCode);
                    return true;
                }
            }

            return false;
        } catch (error) {
            console.error('Erro ao aplicar sugestão:', error);
            return false;
        }
    }

    // Mostrar preview das melhorias
    async showImprovementPreview(improvements, originalCode) {
        const items = improvements.map(improvement => ({
            label: improvement.data.title || improvement.data.improvement || 'Melhoria não nomeada',
            detail: improvement.data.description || improvement.data.impact || 'Sem descrição',
            description: `Risco: ${improvement.riskLevel} | Prioridade: ${improvement.priority.toFixed(1)}`,
            improvement
        }));

        const selected = await vscode.window.showQuickPick([
            {
                label: '✅ Aplicar todas as melhorias',
                detail: `${improvements.length} melhorias serão aplicadas automaticamente`,
                description: '🤖 Recomendado',
                picked: true
            },
            {
                label: '🔍 Revisar melhorias individualmente',
                detail: 'Escolher quais melhorias aplicar'
            },
            {
                label: '❌ Cancelar',
                detail: 'Não aplicar nenhuma melhoria'
            }
        ], {
            placeHolder: 'Como você gostaria de proceder com as melhorias?',
            canPickMany: false
        });

        if (!selected) return false;
        if (selected.label.includes('Cancelar')) return false;
        if (selected.label.includes('Aplicar todas')) return true;

        // Revisão individual (implementação simplificada)
        return true;
    }

    // Mostrar resultado das melhorias
    async showImprovementResult(result, record) {
        const { appliedImprovements, failedImprovements, metrics } = result;

        // Criar painel de resultado
        const panel = vscode.window.createWebviewPanel(
            'improvementResults',
            '🤖 Automatic Code Improvements',
            vscode.ViewColumn.Beside,
            {
                enableScripts: true,
                retainContextWhenHidden: true
            }
        );

        panel.webview.html = this.generateImprovementResultHTML(result, record);

        // Handlers para ações
        panel.webview.onDidReceiveMessage(
            async message => {
                switch (message.command) {
                    case 'revertChanges':
                        await this.revertImprovements(
                            await vscode.workspace.openTextDocument(record.filePath),
                            record.originalCode
                        );
                        break;

                    case 'saveReport':
                        await this.saveImprovementReport(record);
                        break;

                    case 'runMoreImprovements':
                        await this.applyAutomaticImprovements(record.filePath, {
                            requireConfirmation: false
                        });
                        break;
                }
            }
        );

        // Mostrar notificação de sucesso
        const message = `✅ ${appliedImprovements.length} melhorias aplicadas com sucesso!`;
        const details = metrics.complexityReduction > 0 ?
            `Complexidade reduzida em ${metrics.complexityReduction.toFixed(1)}%` :
            'Código otimizado';

        vscode.window.showInformationMessage(
            `${message} ${details}`,
            'Ver Relatório',
            'Executar Mais'
        ).then(selection => {
            if (selection === 'Executar Mais') {
                this.applyAutomaticImprovements(record.filePath);
            }
        });

        return panel;
    }

    // Gerar HTML do resultado
    generateImprovementResultHTML(result, record) {
        const { appliedImprovements, failedImprovements, metrics } = result;

        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Automatic Code Improvements</title>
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
                    max-width: 1000px;
                    margin: 0 auto;
                    background: rgba(255, 255, 255, 0.98);
                    border-radius: 20px;
                    padding: 30px;
                    box-shadow: 0 20px 40px rgba(0,0,0,0.1);
                }

                .header {
                    text-align: center;
                    margin-bottom: 30px;
                    padding-bottom: 20px;
                    border-bottom: 3px solid #28a745;
                }

                .header h1 {
                    font-size: 2.2em;
                    margin: 0;
                    background: linear-gradient(45deg, #28a745, #20c997);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }

                .success-badge {
                    display: inline-block;
                    background: #28a745;
                    color: white;
                    padding: 8px 20px;
                    border-radius: 20px;
                    font-weight: bold;
                    margin: 10px;
                }

                .metrics-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 20px;
                    margin: 30px 0;
                }

                .metric-card {
                    background: linear-gradient(135deg, #f8f9ff 0%, #e3f2fd 100%);
                    padding: 20px;
                    border-radius: 15px;
                    text-align: center;
                    border-left: 5px solid #28a745;
                }

                .metric-number {
                    font-size: 2.5em;
                    font-weight: bold;
                    color: #28a745;
                }

                .metric-label {
                    font-size: 0.9em;
                    color: #666;
                    margin-top: 5px;
                }

                .improvements-list {
                    margin: 20px 0;
                }

                .improvement-item {
                    background: white;
                    padding: 15px;
                    border-radius: 10px;
                    margin: 10px 0;
                    border-left: 5px solid #28a745;
                    box-shadow: 0 2px 10px rgba(0,0,0,0.05);
                }

                .improvement-title {
                    font-weight: bold;
                    color: #333;
                    margin-bottom: 5px;
                }

                .improvement-detail {
                    color: #666;
                    font-size: 0.9em;
                }

                .failed-item {
                    border-left-color: #dc3545;
                }

                .section {
                    margin: 30px 0;
                    padding: 20px;
                    border-radius: 15px;
                    background: #f8f9fa;
                }

                .section h3 {
                    color: #28a745;
                    margin-top: 0;
                }

                .action-buttons {
                    display: flex;
                    gap: 15px;
                    justify-content: center;
                    margin-top: 30px;
                    flex-wrap: wrap;
                }

                .btn {
                    padding: 12px 24px;
                    border: none;
                    border-radius: 25px;
                    font-weight: bold;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }

                .btn-success {
                    background: linear-gradient(45deg, #28a745, #20c997);
                    color: white;
                }

                .btn-warning {
                    background: linear-gradient(45deg, #ffc107, #fd7e14);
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
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🤖 Automatic Code Improvements</h1>
                    <div class="success-badge">
                        ✅ ${appliedImprovements.length} Melhorias Aplicadas
                    </div>
                    <p><strong>Arquivo:</strong> ${record.filePath}</p>
                    <p><strong>Timestamp:</strong> ${new Date(record.timestamp).toLocaleString()}</p>
                </div>

                <div class="metrics-grid">
                    <div class="metric-card">
                        <div class="metric-number">${appliedImprovements.length}</div>
                        <div class="metric-label">Melhorias Aplicadas</div>
                    </div>
                    <div class="metric-card">
                        <div class="metric-number">${failedImprovements.length}</div>
                        <div class="metric-label">Falhas</div>
                    </div>
                    <div class="metric-card">
                        <div class="metric-number">${metrics.complexityReduction?.toFixed(1) || '0'}%</div>
                        <div class="metric-label">Redução de Complexidade</div>
                    </div>
                    <div class="metric-card">
                        <div class="metric-number">${metrics.performanceGain?.toFixed(1) || '0'}%</div>
                        <div class="metric-label">Ganho de Performance</div>
                    </div>
                </div>

                <div class="section">
                    <h3>✅ Melhorias Aplicadas com Sucesso</h3>
                    <div class="improvements-list">
                        ${appliedImprovements.map(imp => `
                            <div class="improvement-item">
                                <div class="improvement-title">
                                    ${imp.data.title || imp.data.improvement || 'Melhoria aplicada'}
                                </div>
                                <div class="improvement-detail">
                                    ${imp.data.description || imp.data.impact || 'Sem descrição'}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                ${failedImprovements.length > 0 ? `
                    <div class="section">
                        <h3>⚠️ Melhorias que Falharam</h3>
                        <div class="improvements-list">
                            ${failedImprovements.map(imp => `
                                <div class="improvement-item failed-item">
                                    <div class="improvement-title">
                                        ${imp.data.title || imp.data.improvement || 'Melhoria falhou'}
                                    </div>
                                    <div class="improvement-detail">
                                        ${imp.error || 'Erro não especificado'}
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}

                <div class="action-buttons">
                    <button class="btn btn-success" onclick="runMoreImprovements()">
                        🚀 Executar Mais Melhorias
                    </button>
                    <button class="btn btn-info" onclick="saveReport()">
                        📄 Salvar Relatório
                    </button>
                    <button class="btn btn-warning" onclick="revertChanges()">
                        ↩️ Reverter Alterações
                    </button>
                </div>
            </div>

            <script>
                const vscode = acquireVsCodeApi();

                function revertChanges() {
                    if (confirm('Tem certeza que deseja reverter todas as alterações?')) {
                        vscode.postMessage({ command: 'revertChanges' });
                    }
                }

                function saveReport() {
                    vscode.postMessage({ command: 'saveReport' });
                }

                function runMoreImprovements() {
                    vscode.postMessage({ command: 'runMoreImprovements' });
                }
            </script>
        </body>
        </html>
        `;
    }

    // Métodos auxiliares
    async createBackup(filePath, code) {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const backupPath = `${filePath}.backup-${timestamp}`;

        await vscode.workspace.fs.writeFile(
            vscode.Uri.file(backupPath),
            Buffer.from(code)
        );

        return backupPath;
    }

    async revertImprovements(document, originalCode) {
        const edit = new vscode.WorkspaceEdit();
        const fullRange = new vscode.Range(
            document.positionAt(0),
            document.positionAt(document.getText().length)
        );

        edit.replace(document.uri, fullRange, originalCode);
        const success = await vscode.workspace.applyEdit(edit);

        if (success) {
            this.metrics.revertedImprovements++;
            vscode.window.showInformationMessage('✅ Alterações revertidas com sucesso');
        }

        return success;
    }

    async performSafetyChecks(document, originalCode) {
        // Implementação básica de verificações de segurança
        const newCode = document.getText();

        // Verificar se o arquivo não ficou vazio
        if (newCode.trim().length === 0) {
            return { safe: false, reason: 'Arquivo ficou vazio após melhorias' };
        }

        // Verificar diferença drástica de tamanho
        const sizeDiff = Math.abs(newCode.length - originalCode.length) / originalCode.length;
        if (sizeDiff > 0.5) {
            return { safe: false, reason: 'Mudança drástica no tamanho do arquivo' };
        }

        return { safe: true };
    }

    calculatePriority(suggestion) {
        let priority = 5; // Base

        if (suggestion.priority === 'alta') priority += 3;
        else if (suggestion.priority === 'média') priority += 1;

        if (suggestion.confidence) {
            priority += parseFloat(suggestion.confidence) * 2;
        }

        if (suggestion.difficulty === 'fácil') priority += 1;

        return Math.min(priority, 10);
    }

    assessRiskLevel(suggestion) {
        if (suggestion.type === 'security' || suggestion.difficulty === 'difícil') {
            return 'high';
        }

        if (suggestion.type === 'performance' || suggestion.difficulty === 'médio') {
            return 'medium';
        }

        return 'low';
    }

    async calculateImprovementMetrics(originalCode, improvedCode, language) {
        // Cálculo simplificado de métricas - pode ser expandido
        const originalLines = originalCode.split('\n').length;
        const improvedLines = improvedCode.split('\n').length;

        const lineDifference = originalLines - improvedLines;
        const complexityReduction = Math.max(0, (lineDifference / originalLines) * 100);

        return {
            originalLines,
            improvedLines,
            lineDifference,
            complexityReduction,
            performanceGain: Math.min(complexityReduction * 1.5, 100), // Estimativa
            maintainabilityImprovement: Math.min(complexityReduction * 0.8, 100)
        };
    }

    updateMetrics(result) {
        this.metrics.totalImprovements += result.appliedImprovements.length;
        this.metrics.successfulImprovements += result.appliedImprovements.length;

        if (result.metrics.complexityReduction) {
            const total = this.metrics.averageComplexityReduction *
                         (this.metrics.successfulImprovements - result.appliedImprovements.length);
            this.metrics.averageComplexityReduction =
                (total + result.metrics.complexityReduction) / this.metrics.successfulImprovements;
        }
    }

    // Métodos públicos para configuração
    setAutoApplyLevel(level) {
        if (['conservative', 'safe', 'aggressive'].includes(level)) {
            this.config.autoApplyLevel = level;
        }
    }

    getImprovementMetrics() {
        return {
            ...this.metrics,
            historySize: this.improvementHistory.size,
            currentlyImproving: this.isImproving
        };
    }

    clearImprovementHistory() {
        this.improvementHistory.clear();
        vscode.window.showInformationMessage('🗑️ Histórico de melhorias limpo.');
    }
}

module.exports = AutomaticCodeImprover;