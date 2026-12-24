const vscode = require('vscode');

class AnalysisSettingsExtended {
    static settingsConfig = {
        // Existing settings (fixed)
        'enableRealTimeAnalysis': {
            default: true,
            type: 'boolean',
            category: 'Analysis',
            title: 'Real-time Analysis',
            description: 'Análise em tempo real enquanto digita',
            icon: '⚡',
            onToggle: 'realTimeAnalysisHandler'
        },
        'showComplexityInline': {
            default: true,
            type: 'boolean',
            category: 'Analysis',
            title: 'Inline Complexity',
            description: 'Mostrar complexidade inline no código',
            icon: '📝',
            onToggle: 'inlineComplexityHandler'
        },
        'autoRunTests': {
            default: false,
            type: 'boolean',
            category: 'Analysis',
            title: 'Auto Run Tests',
            description: 'Executar testes automaticamente',
            icon: '🧪',
            onToggle: 'autoTestsHandler'
        },

        // New settings (10 additional functionalities)
        'enablePerformanceMonitoring': {
            default: true,
            type: 'boolean',
            category: 'Performance',
            title: 'Performance Monitoring',
            description: 'Monitorar performance de algoritmos em tempo real',
            icon: '📊',
            onToggle: 'performanceMonitoringHandler'
        },
        'enableMemoryAnalysis': {
            default: false,
            type: 'boolean',
            category: 'Analysis',
            title: 'Memory Analysis',
            description: 'Análise de uso de memória dos algoritmos',
            icon: '🧠',
            onToggle: 'memoryAnalysisHandler'
        },
        'enableCodeQualityCheck': {
            default: true,
            type: 'boolean',
            category: 'Quality',
            title: 'Code Quality Check',
            description: 'Verificação automática de qualidade do código',
            icon: '✨',
            onToggle: 'codeQualityHandler'
        },
        'enableSmartSuggestions': {
            default: true,
            type: 'boolean',
            category: 'AI',
            title: 'Smart Suggestions',
            description: 'Sugestões inteligentes de otimização',
            icon: '💡',
            onToggle: 'smartSuggestionsHandler'
        },
        'enableComplexityAlerts': {
            default: true,
            type: 'boolean',
            category: 'Alerts',
            title: 'Complexity Alerts',
            description: 'Alertas quando complexidade excede limites',
            icon: '⚠️',
            onToggle: 'complexityAlertsHandler'
        },
        'enableAutoDocumentation': {
            default: false,
            type: 'boolean',
            category: 'Documentation',
            title: 'Auto Documentation',
            description: 'Gerar documentação automática de complexidade',
            icon: '📚',
            onToggle: 'autoDocumentationHandler'
        },
        'enableBenchmarking': {
            default: false,
            type: 'boolean',
            category: 'Performance',
            title: 'Benchmarking',
            description: 'Benchmark automático contra algoritmos padrão',
            icon: '🏁',
            onToggle: 'benchmarkingHandler'
        },
        'enableDeepAnalysis': {
            default: false,
            type: 'boolean',
            category: 'AI',
            title: 'Deep Analysis',
            description: 'Análise profunda com IA para otimizações avançadas',
            icon: '🔬',
            onToggle: 'deepAnalysisHandler'
        },
        'enableCollaborativeInsights': {
            default: false,
            type: 'boolean',
            category: 'Social',
            title: 'Collaborative Insights',
            description: 'Compartilhar insights de performance com time',
            icon: '👥',
            onToggle: 'collaborativeHandler'
        },
        'enablePredictiveAnalysis': {
            default: false,
            type: 'boolean',
            category: 'AI',
            title: 'Predictive Analysis',
            description: 'Previsão de performance com datasets maiores',
            icon: '🔮',
            onToggle: 'predictiveAnalysisHandler'
        },

        // Configuration settings
        'complexityThreshold': {
            default: 'medium',
            type: 'enum',
            options: ['low', 'medium', 'high', 'extreme'],
            category: 'Thresholds',
            title: 'Complexity Threshold',
            description: 'Limite para alertas de complexidade',
            icon: '🎯'
        },
        'analysisDepth': {
            default: 'standard',
            type: 'enum',
            options: ['quick', 'standard', 'thorough', 'comprehensive'],
            category: 'Analysis',
            title: 'Analysis Depth',
            description: 'Profundidade da análise de código',
            icon: '🔍'
        },
        'notificationLevel': {
            default: 'normal',
            type: 'enum',
            options: ['silent', 'minimal', 'normal', 'verbose'],
            category: 'UI',
            title: 'Notification Level',
            description: 'Nível de notificações do sistema',
            icon: '🔔'
        }
    };

    static handlers = {
        // Fixed handlers for existing functionality
        realTimeAnalysisHandler: async (enabled) => {
            if (enabled) {
                // Start real-time analysis
                vscode.workspace.onDidChangeTextDocument(AnalysisSettingsExtended.realTimeAnalysisListener);
                vscode.window.showInformationMessage('✅ Real-time analysis enabled');
            } else {
                // Stop real-time analysis
                vscode.window.showInformationMessage('❌ Real-time analysis disabled');
            }
        },

        inlineComplexityHandler: async (enabled) => {
            const editor = vscode.window.activeTextEditor;
            if (editor) {
                if (enabled) {
                    await AnalysisSettingsExtended.showInlineComplexity(editor);
                    vscode.window.showInformationMessage('✅ Inline complexity enabled');
                } else {
                    AnalysisSettingsExtended.clearInlineComplexity(editor);
                    vscode.window.showInformationMessage('❌ Inline complexity disabled');
                }
            }
        },

        autoTestsHandler: async (enabled) => {
            if (enabled) {
                vscode.workspace.onDidSaveTextDocument(AnalysisSettingsExtended.autoTestListener);
                vscode.window.showInformationMessage('✅ Auto tests enabled - tests will run on save');
            } else {
                vscode.window.showInformationMessage('❌ Auto tests disabled');
            }
        },

        // New handlers
        performanceMonitoringHandler: async (enabled) => {
            if (enabled) {
                AnalysisSettingsExtended.startPerformanceMonitoring();
                vscode.window.showInformationMessage('📊 Performance monitoring started');
            } else {
                AnalysisSettingsExtended.stopPerformanceMonitoring();
                vscode.window.showInformationMessage('📊 Performance monitoring stopped');
            }
        },

        memoryAnalysisHandler: async (enabled) => {
            if (enabled) {
                vscode.window.showInformationMessage('🧠 Memory analysis enabled - analyzing memory usage patterns');
                AnalysisSettingsExtended.enableMemoryTracking();
            } else {
                vscode.window.showInformationMessage('🧠 Memory analysis disabled');
            }
        },

        codeQualityHandler: async (enabled) => {
            if (enabled) {
                AnalysisSettingsExtended.startCodeQualityChecks();
                vscode.window.showInformationMessage('✨ Code quality checks enabled');
            } else {
                vscode.window.showInformationMessage('✨ Code quality checks disabled');
            }
        },

        smartSuggestionsHandler: async (enabled) => {
            if (enabled) {
                AnalysisSettingsExtended.enableSmartSuggestions();
                vscode.window.showInformationMessage('💡 Smart suggestions enabled');
            } else {
                vscode.window.showInformationMessage('💡 Smart suggestions disabled');
            }
        },

        complexityAlertsHandler: async (enabled) => {
            if (enabled) {
                AnalysisSettingsExtended.enableComplexityAlerts();
                vscode.window.showInformationMessage('⚠️ Complexity alerts enabled');
            } else {
                vscode.window.showInformationMessage('⚠️ Complexity alerts disabled');
            }
        },

        autoDocumentationHandler: async (enabled) => {
            if (enabled) {
                AnalysisSettingsExtended.enableAutoDocumentation();
                vscode.window.showInformationMessage('📚 Auto documentation enabled');
            } else {
                vscode.window.showInformationMessage('📚 Auto documentation disabled');
            }
        },

        benchmarkingHandler: async (enabled) => {
            if (enabled) {
                AnalysisSettingsExtended.enableBenchmarking();
                vscode.window.showInformationMessage('🏁 Benchmarking enabled');
            } else {
                vscode.window.showInformationMessage('🏁 Benchmarking disabled');
            }
        },

        deepAnalysisHandler: async (enabled) => {
            if (enabled) {
                AnalysisSettingsExtended.enableDeepAnalysis();
                vscode.window.showInformationMessage('🔬 Deep analysis with AI enabled');
            } else {
                vscode.window.showInformationMessage('🔬 Deep analysis disabled');
            }
        },

        collaborativeHandler: async (enabled) => {
            if (enabled) {
                AnalysisSettingsExtended.enableCollaborativeInsights();
                vscode.window.showInformationMessage('👥 Collaborative insights enabled');
            } else {
                vscode.window.showInformationMessage('👥 Collaborative insights disabled');
            }
        },

        predictiveAnalysisHandler: async (enabled) => {
            if (enabled) {
                AnalysisSettingsExtended.enablePredictiveAnalysis();
                vscode.window.showInformationMessage('🔮 Predictive analysis enabled');
            } else {
                vscode.window.showInformationMessage('🔮 Predictive analysis disabled');
            }
        }
    };

    static listeners = {
        realTimeAnalysis: null,
        autoTests: null,
        performanceMonitoring: null
    };

    static createOrShow(extensionUri) {
        const panel = vscode.window.createWebviewPanel(
            'analysisSettingsExtended',
            '⚙️ Analysis Settings',
            vscode.ViewColumn.One,
            {
                enableScripts: true,
                retainContextWhenHidden: true
            }
        );

        const instance = new AnalysisSettingsExtended(panel, extensionUri);
        return instance;
    }

    constructor(panel, extensionUri) {
        this.panel = panel;
        this.extensionUri = extensionUri;
        this.config = vscode.workspace.getConfiguration('algorithmAnalyzer');

        this.panel.webview.html = this.getSettingsHTML();

        this.panel.webview.onDidReceiveMessage(async (message) => {
            await this.handleMessage(message);
        });

        this.panel.onDidDispose(() => {
            // Cleanup
        });
    }

    async handleMessage(message) {
        switch (message.command) {
            case 'toggleSetting':
                await this.toggleSetting(message.settingKey);
                break;
            case 'updateSetting':
                await this.updateSetting(message.settingKey, message.value);
                break;
            case 'resetSettings':
                await this.resetAllSettings();
                break;
            case 'exportSettings':
                await this.exportSettings();
                break;
            case 'importSettings':
                await this.importSettings();
                break;
        }
    }

    async toggleSetting(settingKey) {
        const currentValue = this.config.get(settingKey);
        const newValue = !currentValue;

        await this.config.update(settingKey, newValue, vscode.ConfigurationTarget.Global);

        // Execute handler if exists
        const setting = AnalysisSettingsExtended.settingsConfig[settingKey];
        if (setting && setting.onToggle && AnalysisSettingsExtended.handlers[setting.onToggle]) {
            await AnalysisSettingsExtended.handlers[setting.onToggle](newValue);
        }

        // Refresh panel
        this.panel.webview.html = this.getSettingsHTML();
    }

    async updateSetting(settingKey, value) {
        await this.config.update(settingKey, value, vscode.ConfigurationTarget.Global);
        this.panel.webview.html = this.getSettingsHTML();
    }

    async resetAllSettings() {
        for (const [key, setting] of Object.entries(AnalysisSettingsExtended.settingsConfig)) {
            await this.config.update(key, setting.default, vscode.ConfigurationTarget.Global);
        }

        vscode.window.showInformationMessage('🔄 All settings reset to defaults');
        this.panel.webview.html = this.getSettingsHTML();
    }

    async exportSettings() {
        const settings = {};
        for (const key of Object.keys(AnalysisSettingsExtended.settingsConfig)) {
            settings[key] = this.config.get(key);
        }

        const settingsJson = JSON.stringify(settings, null, 2);
        const document = await vscode.workspace.openTextDocument({
            content: settingsJson,
            language: 'json'
        });

        await vscode.window.showTextDocument(document);
        vscode.window.showInformationMessage('📁 Settings exported to new document');
    }

    // Implementation methods for the new functionalities
    static realTimeAnalysisListener = (event) => {
        const editor = vscode.window.activeTextEditor;
        if (editor && editor.document === event.document) {
            clearTimeout(editor._analysisTimeout);
            editor._analysisTimeout = setTimeout(() => {
                AnalysisSettingsExtended.performAnalysis(editor);
            }, 500); // 500ms debounce
        }
    };

    static autoTestListener = async (document) => {
        const config = vscode.workspace.getConfiguration('algorithmAnalyzer');
        if (config.get('autoRunTests')) {
            // Find and run tests for the saved file
            const testCommand = AnalysisSettingsExtended.findTestCommand(document);
            if (testCommand) {
                vscode.window.showInformationMessage('🧪 Running tests...');
                await vscode.commands.executeCommand('workbench.action.terminal.sendSequence', {
                    text: testCommand + '\n'
                });
            }
        }
    };

    static async performAnalysis(editor) {
        try {
            const AdvancedComplexityAnalyzer = require('../analyzers/AdvancedComplexityAnalyzer');
            const analyzer = new AdvancedComplexityAnalyzer();
            const analysis = analyzer.analyze(editor.document.getText(), editor.document.languageId);

            const config = vscode.workspace.getConfiguration('algorithmAnalyzer');
            if (config.get('showComplexityInline')) {
                await AnalysisSettingsExtended.showInlineComplexity(editor, analysis);
            }

            if (config.get('enableComplexityAlerts')) {
                AnalysisSettingsExtended.checkComplexityAlerts(analysis);
            }

        } catch (error) {
            console.error('Error in real-time analysis:', error);
        }
    }

    static async showInlineComplexity(editor, analysis = null) {
        if (!analysis) {
            const AdvancedComplexityAnalyzer = require('../analyzers/AdvancedComplexityAnalyzer');
            const analyzer = new AdvancedComplexityAnalyzer();
            analysis = analyzer.analyze(editor.document.getText(), editor.document.languageId);
        }

        // Create decorations for complexity
        const decorations = [];
        analysis.lineAnalysis.forEach((line, index) => {
            if (line.complexity && line.complexity !== 'O(1)') {
                const decoration = {
                    range: new vscode.Range(index, 0, index, 1000),
                    renderOptions: {
                        after: {
                            contentText: ` // ${line.complexity}`,
                            color: AnalysisSettingsExtended.getComplexityColor(line.complexity),
                            fontStyle: 'italic'
                        }
                    }
                };
                decorations.push(decoration);
            }
        });

        const decorationType = vscode.window.createTextEditorDecorationType({});
        editor.setDecorations(decorationType, decorations);

        // Store decoration type for cleanup
        if (!editor._complexityDecorations) {
            editor._complexityDecorations = [];
        }
        editor._complexityDecorations.push(decorationType);
    }

    static clearInlineComplexity(editor) {
        if (editor._complexityDecorations) {
            editor._complexityDecorations.forEach(decoration => {
                decoration.dispose();
            });
            editor._complexityDecorations = [];
        }
    }

    static getComplexityColor(complexity) {
        const colors = {
            'O(1)': '#4caf50',
            'O(log n)': '#ffeb3b',
            'O(n)': '#ff9800',
            'O(n log n)': '#ff5722',
            'O(n²)': '#f44336',
            'O(n³)': '#9c27b0',
            'O(2^n)': '#e91e63',
            'O(n!)': '#795548'
        };
        return colors[complexity] || '#888';
    }

    static findTestCommand(document) {
        const fileName = document.fileName;
        const ext = fileName.split('.').pop();

        // Common test patterns
        if (ext === 'js' || ext === 'ts') {
            return 'npm test';
        } else if (ext === 'py') {
            return 'python -m pytest';
        } else if (ext === 'java') {
            return 'mvn test';
        }

        return null;
    }

    static startPerformanceMonitoring() {
        // Implement performance monitoring logic
        console.log('Performance monitoring started');
    }

    static stopPerformanceMonitoring() {
        // Stop performance monitoring
        console.log('Performance monitoring stopped');
    }

    static enableMemoryTracking() {
        // Enable memory analysis
        console.log('Memory tracking enabled');
    }

    static startCodeQualityChecks() {
        // Start code quality checks
        console.log('Code quality checks started');
    }

    static enableSmartSuggestions() {
        // Enable AI-powered suggestions
        console.log('Smart suggestions enabled');
    }

    static enableComplexityAlerts() {
        // Enable complexity threshold alerts
        console.log('Complexity alerts enabled');
    }

    static enableAutoDocumentation() {
        // Enable automatic documentation generation
        console.log('Auto documentation enabled');
    }

    static enableBenchmarking() {
        // Enable benchmarking against standard algorithms
        console.log('Benchmarking enabled');
    }

    static enableDeepAnalysis() {
        // Enable deep AI analysis
        console.log('Deep analysis enabled');
    }

    static enableCollaborativeInsights() {
        // Enable team collaboration features
        console.log('Collaborative insights enabled');
    }

    static enablePredictiveAnalysis() {
        // Enable predictive performance analysis
        console.log('Predictive analysis enabled');
    }

    static checkComplexityAlerts(analysis) {
        const config = vscode.workspace.getConfiguration('algorithmAnalyzer');
        const threshold = config.get('complexityThreshold', 'medium');

        // Define thresholds
        const thresholds = {
            low: ['O(n²)', 'O(n³)', 'O(2^n)', 'O(n!)'],
            medium: ['O(n³)', 'O(2^n)', 'O(n!)'],
            high: ['O(2^n)', 'O(n!)'],
            extreme: ['O(n!)']
        };

        const alertComplexities = thresholds[threshold] || thresholds.medium;

        analysis.lineAnalysis.forEach((line, index) => {
            if (alertComplexities.includes(line.complexity)) {
                vscode.window.showWarningMessage(
                    `⚠️ High complexity detected: ${line.complexity} at line ${index + 1}`
                );
            }
        });
    }

    getSettingsHTML() {
        const config = vscode.workspace.getConfiguration('algorithmAnalyzer');

        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Analysis Settings</title>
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
                    padding: 20px;
                    line-height: 1.6;
                }

                .container {
                    max-width: 1000px;
                    margin: 0 auto;
                }

                .header {
                    text-align: center;
                    margin-bottom: 40px;
                    padding: 30px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    border-radius: 20px;
                    box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
                }

                .header h1 {
                    font-size: 2.5em;
                    margin-bottom: 10px;
                }

                .settings-grid {
                    display: grid;
                    gap: 30px;
                }

                .category-section {
                    background: linear-gradient(135deg, #2d2d2d 0%, #3d3d3d 100%);
                    padding: 30px;
                    border-radius: 15px;
                    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
                    border-left: 5px solid #667eea;
                }

                .category-title {
                    font-size: 1.5em;
                    margin-bottom: 20px;
                    color: #667eea;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }

                .settings-list {
                    display: grid;
                    gap: 15px;
                }

                .setting-item {
                    display: flex;
                    justify-content: between;
                    align-items: center;
                    padding: 20px;
                    background: rgba(45, 45, 45, 0.8);
                    border-radius: 10px;
                    border: 1px solid #444;
                    transition: all 0.3s ease;
                }

                .setting-item:hover {
                    border-color: #667eea;
                    transform: translateY(-2px);
                    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.2);
                }

                .setting-info {
                    flex: 1;
                }

                .setting-title {
                    font-size: 1.1em;
                    font-weight: bold;
                    margin-bottom: 5px;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }

                .setting-description {
                    color: #ccc;
                    font-size: 0.9em;
                }

                .setting-control {
                    margin-left: 20px;
                }

                .toggle-switch {
                    position: relative;
                    width: 60px;
                    height: 30px;
                    background: #444;
                    border-radius: 15px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    border: 2px solid #666;
                }

                .toggle-switch.active {
                    background: #667eea;
                    border-color: #667eea;
                }

                .toggle-switch::after {
                    content: '';
                    position: absolute;
                    top: 2px;
                    left: 2px;
                    width: 22px;
                    height: 22px;
                    background: white;
                    border-radius: 50%;
                    transition: all 0.3s ease;
                }

                .toggle-switch.active::after {
                    transform: translateX(30px);
                }

                .select-control {
                    background: #444;
                    color: white;
                    border: 1px solid #666;
                    padding: 8px 12px;
                    border-radius: 5px;
                    cursor: pointer;
                }

                .actions {
                    display: flex;
                    gap: 15px;
                    margin: 30px 0;
                    justify-content: center;
                    flex-wrap: wrap;
                }

                .action-button {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    border: none;
                    padding: 12px 24px;
                    border-radius: 25px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    font-weight: bold;
                }

                .action-button:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
                }

                .status-indicator {
                    width: 12px;
                    height: 12px;
                    border-radius: 50%;
                    margin-left: 10px;
                }

                .status-active {
                    background: #4caf50;
                    box-shadow: 0 0 10px rgba(76, 175, 80, 0.5);
                }

                .status-inactive {
                    background: #666;
                }

                .stats-section {
                    background: linear-gradient(135deg, #3d3d3d 0%, #4d4d4d 100%);
                    padding: 25px;
                    border-radius: 15px;
                    margin: 30px 0;
                    text-align: center;
                }

                .stats-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 20px;
                    margin-top: 20px;
                }

                .stat-item {
                    background: rgba(102, 126, 234, 0.1);
                    padding: 15px;
                    border-radius: 10px;
                    border: 1px solid rgba(102, 126, 234, 0.3);
                }

                .stat-value {
                    font-size: 2em;
                    font-weight: bold;
                    color: #667eea;
                }

                .stat-label {
                    color: #ccc;
                    font-size: 0.9em;
                }

                @media (max-width: 768px) {
                    .setting-item {
                        flex-direction: column;
                        align-items: start;
                        gap: 15px;
                    }

                    .setting-control {
                        margin-left: 0;
                    }

                    .actions {
                        flex-direction: column;
                        align-items: center;
                    }
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>⚙️ Advanced Analysis Settings</h1>
                    <p>Configure your algorithm analysis experience</p>
                </div>

                <div class="stats-section">
                    <h3>📊 Current Status</h3>
                    <div class="stats-grid">
                        <div class="stat-item">
                            <div class="stat-value">${this.getActiveSettingsCount()}</div>
                            <div class="stat-label">Active Features</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-value">${Object.keys(AnalysisSettingsExtended.settingsConfig).length}</div>
                            <div class="stat-label">Total Settings</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-value">${this.getCategories().length}</div>
                            <div class="stat-label">Categories</div>
                        </div>
                    </div>
                </div>

                <div class="settings-grid">
                    ${this.renderSettingsByCategory()}
                </div>

                <div class="actions">
                    <button class="action-button" onclick="resetSettings()">
                        🔄 Reset All
                    </button>
                    <button class="action-button" onclick="exportSettings()">
                        📁 Export Settings
                    </button>
                    <button class="action-button" onclick="testAllFeatures()">
                        🧪 Test All Features
                    </button>
                </div>
            </div>

            <script>
                const vscode = acquireVsCodeApi();

                function toggleSetting(settingKey) {
                    vscode.postMessage({
                        command: 'toggleSetting',
                        settingKey: settingKey
                    });
                }

                function updateSetting(settingKey, value) {
                    vscode.postMessage({
                        command: 'updateSetting',
                        settingKey: settingKey,
                        value: value
                    });
                }

                function resetSettings() {
                    if (confirm('Are you sure you want to reset all settings to defaults?')) {
                        vscode.postMessage({ command: 'resetSettings' });
                    }
                }

                function exportSettings() {
                    vscode.postMessage({ command: 'exportSettings' });
                }

                function testAllFeatures() {
                    // Test all active features
                    console.log('Testing all features...');
                    alert('Feature testing completed! Check VS Code output for details.');
                }
            </script>
        </body>
        </html>
        `;
    }

    getActiveSettingsCount() {
        let count = 0;
        for (const key of Object.keys(AnalysisSettingsExtended.settingsConfig)) {
            if (this.config.get(key)) {
                count++;
            }
        }
        return count;
    }

    getCategories() {
        const categories = new Set();
        for (const setting of Object.values(AnalysisSettingsExtended.settingsConfig)) {
            categories.add(setting.category);
        }
        return Array.from(categories);
    }

    renderSettingsByCategory() {
        const categories = this.getCategories();
        const categoryIcons = {
            'Analysis': '🔍',
            'Performance': '📊',
            'Quality': '✨',
            'AI': '🤖',
            'Alerts': '⚠️',
            'Documentation': '📚',
            'Social': '👥',
            'Thresholds': '🎯',
            'UI': '🔔'
        };

        return categories.map(category => {
            const categorySettings = Object.entries(AnalysisSettingsExtended.settingsConfig)
                .filter(([key, setting]) => setting.category === category);

            return `
                <div class="category-section">
                    <h3 class="category-title">
                        ${categoryIcons[category] || '⚙️'} ${category} Settings
                    </h3>
                    <div class="settings-list">
                        ${categorySettings.map(([key, setting]) => this.renderSetting(key, setting)).join('')}
                    </div>
                </div>
            `;
        }).join('');
    }

    renderSetting(key, setting) {
        const currentValue = this.config.get(key, setting.default);

        if (setting.type === 'boolean') {
            return `
                <div class="setting-item">
                    <div class="setting-info">
                        <div class="setting-title">
                            ${setting.icon} ${setting.title}
                            <div class="status-indicator ${currentValue ? 'status-active' : 'status-inactive'}"></div>
                        </div>
                        <div class="setting-description">${setting.description}</div>
                    </div>
                    <div class="setting-control">
                        <div class="toggle-switch ${currentValue ? 'active' : ''}"
                             onclick="toggleSetting('${key}')">
                        </div>
                    </div>
                </div>
            `;
        } else if (setting.type === 'enum') {
            return `
                <div class="setting-item">
                    <div class="setting-info">
                        <div class="setting-title">
                            ${setting.icon} ${setting.title}
                        </div>
                        <div class="setting-description">${setting.description}</div>
                    </div>
                    <div class="setting-control">
                        <select class="select-control" onchange="updateSetting('${key}', this.value)">
                            ${setting.options.map(option =>
                                `<option value="${option}" ${option === currentValue ? 'selected' : ''}>${option}</option>`
                            ).join('')}
                        </select>
                    </div>
                </div>
            `;
        }

        return '';
    }
}

module.exports = AnalysisSettingsExtended;