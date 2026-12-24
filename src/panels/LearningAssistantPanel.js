const vscode = require('vscode');

class LearningAssistantPanel {
    static currentPanel = undefined;

    static createOrShow(extensionUri) {
        if (LearningAssistantPanel.currentPanel) {
            LearningAssistantPanel.currentPanel.reveal();
        } else {
            const panel = vscode.window.createWebviewPanel(
                'learningAssistant',
                '🎓 Algorithm Learning Assistant',
                vscode.ViewColumn.One,
                { enableScripts: true, retainContextWhenHidden: true }
            );

            LearningAssistantPanel.currentPanel = panel;
            panel.webview.html = this.getWebviewContent();

            panel.onDidDispose(() => {
                LearningAssistantPanel.currentPanel = undefined;
            });
        }
        return LearningAssistantPanel.currentPanel;
    }

    static getWebviewContent() {
        return `
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body { font-family: 'Segoe UI', sans-serif; background: #1e1e1e; color: #fff; padding: 20px; }
                .container { max-width: 1200px; margin: 0 auto; }
                .header { text-align: center; margin-bottom: 30px; }
                .header h1 { color: #8bc34a; }
                .lesson-card { background: rgba(255, 255, 255, 0.1); padding: 20px; border-radius: 10px; margin: 10px 0; }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🎓 Algorithm Learning Assistant</h1>
                    <p>Interactive learning tool with explanations and examples</p>
                </div>
                <div class="lesson-card">
                    <h3>Today's Lesson: Big O Notation</h3>
                    <p>Learn about algorithmic complexity analysis</p>
                </div>
                <div class="lesson-card">
                    <h3>Practice: Sorting Algorithms</h3>
                    <p>Interactive examples and exercises</p>
                </div>
                <div class="lesson-card">
                    <h3>Quiz: Time Complexity</h3>
                    <p>Test your understanding</p>
                </div>
            </div>
        </body>
        </html>`;
    }
}

module.exports = LearningAssistantPanel;