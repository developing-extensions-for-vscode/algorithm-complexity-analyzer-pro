const vscode = require('vscode');

class SettingsProvider {
    constructor() {
        this._onDidChangeTreeData = new vscode.EventEmitter();
        this.onDidChangeTreeData = this._onDidChangeTreeData.event;
    }

    refresh() {
        this._onDidChangeTreeData.fire();
    }

    getTreeItem(element) {
        return element;
    }

    getChildren(element) {
        if (!element) {
            const config = vscode.workspace.getConfiguration('algorithmAnalyzer');

            return [
                new SettingsSection('Analysis Settings', '⚙️', [
                    new SettingItem(
                        'Real-time Analysis',
                        config.get('enableRealTimeAnalysis') ? '✅' : '❌',
                        'algorithmAnalyzer.toggleRealTimeAnalysis',
                        `Currently: ${config.get('enableRealTimeAnalysis') ? 'Enabled' : 'Disabled'}`
                    ),
                    new SettingItem(
                        'Inline Complexity',
                        config.get('showComplexityInline') ? '✅' : '❌',
                        'algorithmAnalyzer.toggleInlineComplexity',
                        `Show complexity inline: ${config.get('showComplexityInline') ? 'Yes' : 'No'}`
                    ),
                    new SettingItem(
                        'Auto Run Tests',
                        config.get('autoRunTests') ? '✅' : '❌',
                        'algorithmAnalyzer.toggleAutoTests',
                        `Auto run tests: ${config.get('autoRunTests') ? 'Yes' : 'No'}`
                    )
                ]),
                new SettingsSection('AI Settings', '🤖', [
                    new SettingItem(
                        'Gemini AI',
                        config.get('useGeminiAI') ? '✅' : '❌',
                        'algorithmAnalyzer.toggleGeminiAI',
                        `Gemini AI: ${config.get('useGeminiAI') ? 'Enabled' : 'Disabled'}`
                    ),
                    new SettingItem(
                        'API Key Status',
                        config.get('geminiApiKey') ? '🔑' : '⚠️',
                        'algorithmAnalyzer.configureApiKey',
                        config.get('geminiApiKey') ? 'API Key configured' : 'No API Key set'
                    ),
                    new SettingItem(
                        'Test Connection',
                        '🔧',
                        'algorithmAnalyzer.testGeminiConnection',
                        'Test Gemini AI connection'
                    )
                ]),
                new SettingsSection('Tools & Features', '🛠️', [
                    new SettingItem(
                        'Clear History',
                        '🗑️',
                        'algorithmAnalyzer.clearHistory',
                        'Clear analysis history'
                    )
                ])
            ];
        } else if (element.children) {
            return element.children;
        }
        return [];
    }
}

class SettingsSection extends vscode.TreeItem {
    constructor(label, icon, children) {
        super(label, vscode.TreeItemCollapsibleState.Expanded);
        this.iconPath = new vscode.ThemeIcon('settings-gear');
        this.children = children;
        this.description = icon;
        this.tooltip = `${icon} ${label}`;
    }
}

class SettingItem extends vscode.TreeItem {
    constructor(label, icon, command, tooltip) {
        super(label, vscode.TreeItemCollapsibleState.None);
        this.iconPath = new vscode.ThemeIcon('settings');
        this.command = {
            command: command,
            title: label
        };
        this.tooltip = tooltip;
        this.description = icon;
    }
}

module.exports = SettingsProvider;