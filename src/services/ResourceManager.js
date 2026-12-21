const vscode = require('vscode');
const path = require('path');
const fs = require('fs');

class ResourceManager {
    constructor(extensionPath) {
        this.extensionPath = extensionPath;
    }

    async openWebsite(url) {
        try {
            await vscode.env.openExternal(vscode.Uri.parse(url));
            vscode.window.showInformationMessage(`✅ Abrindo: ${url}`);
        } catch (error) {
            vscode.window.showErrorMessage(`❌ Erro ao abrir site: ${error.message}`);
        }
    }

    async openBook(bookPath) {
        try {
            const fullPath = path.join(this.extensionPath, bookPath);

            // Verificar se o arquivo existe
            if (!fs.existsSync(fullPath)) {
                vscode.window.showErrorMessage(`❌ Livro não encontrado: ${bookPath}`);
                return;
            }

            // Abrir o arquivo com o aplicativo padrão do sistema
            const uri = vscode.Uri.file(fullPath);
            await vscode.env.openExternal(uri);

            vscode.window.showInformationMessage(`📚 Abrindo livro: ${path.basename(bookPath)}`);
        } catch (error) {
            vscode.window.showErrorMessage(`❌ Erro ao abrir livro: ${error.message}`);
        }
    }

    async downloadBook(bookPath) {
        try {
            const sourcePath = path.join(this.extensionPath, bookPath);

            if (!fs.existsSync(sourcePath)) {
                vscode.window.showErrorMessage(`❌ Livro não encontrado: ${bookPath}`);
                return;
            }

            // Solicitar local de download ao usuário
            const options = {
                canSelectFiles: false,
                canSelectFolders: true,
                canSelectMany: false,
                openLabel: 'Selecionar pasta para download'
            };

            const folderUri = await vscode.window.showOpenDialog(options);

            if (!folderUri || folderUri.length === 0) {
                return; // Usuário cancelou
            }

            const destinationFolder = folderUri[0].fsPath;
            const fileName = path.basename(bookPath);
            const destinationPath = path.join(destinationFolder, fileName);

            // Copiar arquivo
            fs.copyFileSync(sourcePath, destinationPath);

            const action = await vscode.window.showInformationMessage(
                `✅ Livro baixado com sucesso: ${fileName}`,
                'Abrir pasta',
                'Abrir arquivo'
            );

            if (action === 'Abrir pasta') {
                await vscode.env.openExternal(vscode.Uri.file(destinationFolder));
            } else if (action === 'Abrir arquivo') {
                await vscode.env.openExternal(vscode.Uri.file(destinationPath));
            }

        } catch (error) {
            vscode.window.showErrorMessage(`❌ Erro ao baixar livro: ${error.message}`);
        }
    }

    async showBookInfo(bookTitle) {
        const bookInfo = this.getBookInfo(bookTitle);

        if (!bookInfo) {
            vscode.window.showErrorMessage('❌ Informações do livro não encontradas');
            return;
        }

        const panel = vscode.window.createWebviewPanel(
            'bookInfo',
            `📚 ${bookInfo.title}`,
            vscode.ViewColumn.One,
            {
                enableScripts: true,
                retainContextWhenHidden: true
            }
        );

        panel.webview.html = this.getBookInfoHTML(bookInfo);
    }

    getBookInfo(bookTitle) {
        const books = {
            'Entendendo Algoritmos': {
                title: 'Entendendo Algoritmos: Um Guia Ilustrado Para Programadores e Outros Curiosos',
                author: 'Aditya Bhargava',
                isbn: '978-8575225639',
                publisher: 'Novatec Editora',
                year: '2017',
                pages: '263',
                description: 'Um guia amigável para algoritmos. Você aprenderá como aplicar algoritmos comuns nos problemas de programação do dia a dia. Descubra como e quando usar os algoritmos mais importantes através de exemplos e explicações diretas.',
                topics: [
                    'Busca Binária',
                    'Algoritmos de Ordenação',
                    'Grafos',
                    'Programação Dinâmica',
                    'Algoritmos Gulosos',
                    'Hash Tables',
                    'BFS e DFS'
                ],
                level: 'Iniciante a Intermediário',
                language: 'Português',
                file: 'doc/livro/EntendendoAlgoritmos.pdf'
            }
        };

        return books[bookTitle];
    }

    getBookInfoHTML(bookInfo) {
        return `
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>${bookInfo.title}</title>
            <style>
                body {
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                    line-height: 1.6;
                    margin: 20px;
                    color: var(--vscode-foreground);
                    background-color: var(--vscode-editor-background);
                }
                .book-header {
                    border-bottom: 2px solid var(--vscode-panel-border);
                    padding-bottom: 20px;
                    margin-bottom: 20px;
                }
                .book-title {
                    font-size: 24px;
                    font-weight: bold;
                    margin-bottom: 10px;
                    color: var(--vscode-textLink-foreground);
                }
                .book-author {
                    font-size: 18px;
                    color: var(--vscode-descriptionForeground);
                    margin-bottom: 5px;
                }
                .book-meta {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 10px;
                    margin: 20px 0;
                    padding: 15px;
                    background-color: var(--vscode-editor-inactiveSelectionBackground);
                    border-radius: 5px;
                }
                .meta-item {
                    display: flex;
                    justify-content: space-between;
                }
                .meta-label {
                    font-weight: bold;
                    color: var(--vscode-textLink-foreground);
                }
                .description {
                    margin: 20px 0;
                    padding: 15px;
                    background-color: var(--vscode-textBlockQuote-background);
                    border-left: 4px solid var(--vscode-textLink-foreground);
                    border-radius: 0 5px 5px 0;
                }
                .topics {
                    margin: 20px 0;
                }
                .topics h3 {
                    color: var(--vscode-textLink-foreground);
                    margin-bottom: 10px;
                }
                .topic-list {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 8px;
                }
                .topic-tag {
                    background-color: var(--vscode-button-background);
                    color: var(--vscode-button-foreground);
                    padding: 5px 10px;
                    border-radius: 15px;
                    font-size: 12px;
                    font-weight: 500;
                }
                .actions {
                    margin-top: 30px;
                    display: flex;
                    gap: 10px;
                    flex-wrap: wrap;
                }
                .btn {
                    padding: 10px 20px;
                    border: none;
                    border-radius: 5px;
                    cursor: pointer;
                    font-size: 14px;
                    font-weight: 500;
                    transition: opacity 0.2s;
                }
                .btn:hover {
                    opacity: 0.8;
                }
                .btn-primary {
                    background-color: var(--vscode-button-background);
                    color: var(--vscode-button-foreground);
                }
                .btn-secondary {
                    background-color: var(--vscode-button-secondaryBackground);
                    color: var(--vscode-button-secondaryForeground);
                }
                .icon {
                    margin-right: 8px;
                }
            </style>
        </head>
        <body>
            <div class="book-header">
                <div class="book-title">📚 ${bookInfo.title}</div>
                <div class="book-author">✍️ Por: ${bookInfo.author}</div>
            </div>

            <div class="book-meta">
                <div class="meta-item">
                    <span class="meta-label">📅 Ano:</span>
                    <span>${bookInfo.year}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">📖 Páginas:</span>
                    <span>${bookInfo.pages}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">🏢 Editora:</span>
                    <span>${bookInfo.publisher}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">📊 Nível:</span>
                    <span>${bookInfo.level}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">🌐 Idioma:</span>
                    <span>${bookInfo.language}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">📚 ISBN:</span>
                    <span>${bookInfo.isbn}</span>
                </div>
            </div>

            <div class="description">
                <h3>📝 Descrição</h3>
                <p>${bookInfo.description}</p>
            </div>

            <div class="topics">
                <h3>🎯 Tópicos Abordados</h3>
                <div class="topic-list">
                    ${bookInfo.topics.map(topic => `<span class="topic-tag">${topic}</span>`).join('')}
                </div>
            </div>

            <div class="actions">
                <button class="btn btn-primary" onclick="openBook()">
                    <span class="icon">📖</span>Abrir Livro
                </button>
                <button class="btn btn-secondary" onclick="downloadBook()">
                    <span class="icon">💾</span>Baixar PDF
                </button>
            </div>

            <script>
                const vscode = acquireVsCodeApi();

                function openBook() {
                    vscode.postMessage({
                        command: 'openBook',
                        file: '${bookInfo.file}'
                    });
                }

                function downloadBook() {
                    vscode.postMessage({
                        command: 'downloadBook',
                        file: '${bookInfo.file}'
                    });
                }
            </script>
        </body>
        </html>
        `;
    }
}

module.exports = ResourceManager;