const vscode = require('vscode');

/** Opção da extensão ou, na falta dela, variável de ambiente. Nada fica gravado no código. */
function opcao(nome, variavel) {
    return vscode.workspace.getConfiguration('algorithmAnalyzer').get(nome) || process.env[variavel] || '';
}

/** Chave do Google Gemini de quem usa a extensão. Vazia quando os recursos de IA não foram configurados. */
const chaveGemini = () => opcao('geminiApiKey', 'GEMINI_API_KEY');

module.exports = { opcao, chaveGemini };
