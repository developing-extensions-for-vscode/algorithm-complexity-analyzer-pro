const { chaveGemini } = require('../config/chave');
const vscode = require('vscode');
const fs = require('fs');
const path = require('path');
const environmentConfig = require('../config/environment');

class ComplexityReportGenerator {
    constructor() {
        this.GEMINI_API_KEY = chaveGemini();
        this.GEMINI_API_URL = environmentConfig.GEMINI_API_URL;
        this.httpClient = this.initializeHttpClient();
    }

    initializeHttpClient() {
        // Cliente HTTP adaptativo para diferentes ambientes
        if (typeof fetch !== 'undefined') {
            return fetch;
        }

        // Fallback para Node.js nativo
        try {
            const https = require('https');
            const http = require('http');
            return this.createNodeHttpClient(https, http);
        } catch (error) {
            console.error('Erro ao inicializar cliente HTTP:', error);
            return null;
        }
    }

    createNodeHttpClient(https, http) {
        return async (url, options) => {
            return new Promise((resolve, reject) => {
                const urlObj = new URL(url);
                const client = urlObj.protocol === 'https:' ? https : http;

                const requestOptions = {
                    hostname: urlObj.hostname,
                    port: urlObj.port,
                    path: urlObj.pathname + urlObj.search,
                    method: options.method || 'GET',
                    headers: options.headers || {}
                };

                const req = client.request(requestOptions, (res) => {
                    let data = '';
                    res.on('data', chunk => data += chunk);
                    res.on('end', () => {
                        resolve({
                            ok: res.statusCode >= 200 && res.statusCode < 300,
                            status: res.statusCode,
                            json: () => Promise.resolve(JSON.parse(data)),
                            text: () => Promise.resolve(data)
                        });
                    });
                });

                req.on('error', reject);

                if (options.body) {
                    req.write(options.body);
                }

                req.end();
            });
        };
    }

    async generateAdvancedComplexityReport() {
        try {
            const editor = vscode.window.activeTextEditor;
            if (!editor) {
                vscode.window.showErrorMessage('❌ Abra um arquivo para gerar o relatório de complexidade.');
                return;
            }

            // Mostrar progresso
            return vscode.window.withProgress({
                location: vscode.ProgressLocation.Notification,
                title: "Gerando Relatório de Complexidade Avançado",
                cancellable: false
            }, async (progress, token) => {
                progress.report({ increment: 10, message: "Analisando código..." });

                const document = editor.document;
                const fileName = path.basename(document.fileName);
                const language = document.languageId;
                const fullCode = document.getText();

                if (!fullCode || fullCode.trim().length === 0) {
                    vscode.window.showWarningMessage('❌ O arquivo está vazio.');
                    return;
                }

                progress.report({ increment: 20, message: "Extraindo funções..." });

                // Extrair funções do código
                const functions = this.extractFunctions(fullCode, language);

                progress.report({ increment: 30, message: "Analisando com IA Gemini..." });

                // Analisar cada função com IA
                const functionAnalyses = [];
                for (let i = 0; i < functions.length; i++) {
                    const func = functions[i];
                    progress.report({
                        increment: 5,
                        message: `Analisando função ${func.name}...`
                    });

                    const analysis = await this.analyzeFunctionWithAI(func, language);
                    functionAnalyses.push(analysis);
                }

                progress.report({ increment: 15, message: "Gerando análise global..." });

                // Análise global do código
                const globalAnalysis = await this.analyzeGlobalComplexity(fullCode, language, functionAnalyses);

                progress.report({ increment: 10, message: "Criando relatório..." });

                // Gerar relatório
                const report = this.generateReportDocument(
                    fileName,
                    language,
                    fullCode,
                    functionAnalyses,
                    globalAnalysis
                );

                progress.report({ increment: 5, message: "Salvando arquivo..." });

                // Salvar relatório
                const reportPath = await this.saveReport(fileName, report);

                progress.report({ increment: 5, message: "Exibindo resultados..." });

                // Exibir relatório
                await this.displayReport(report, reportPath);

                vscode.window.showInformationMessage(
                    `✅ Relatório de complexidade gerado com sucesso! Salvo em: ${reportPath}`
                );
            });

        } catch (error) {
            console.error('Erro ao gerar relatório de complexidade:', error);
            vscode.window.showErrorMessage(`❌ Erro ao gerar relatório: ${error.message}`);
        }
    }

    extractFunctions(code, language) {
        const functions = [];
        let functionRegex;

        // Diferentes regex para diferentes linguagens
        switch (language) {
            case 'javascript':
            case 'typescript':
                functionRegex = /(?:function\s+(\w+)\s*\([^)]*\)\s*\{[^}]*\})|(?:(?:const|let|var)\s+(\w+)\s*=\s*(?:\([^)]*\)\s*=>\s*\{[^}]*\}|function\s*\([^)]*\)\s*\{[^}]*\}))|(?:(\w+)\s*:\s*function\s*\([^)]*\)\s*\{[^}]*\})|(?:(?:async\s+)?(\w+)\s*\([^)]*\)\s*\{[^}]*\})/g;
                break;
            case 'python':
                functionRegex = /def\s+(\w+)\s*\([^)]*\):[^]*?(?=\ndef|\nclass|\n\S|\Z)/g;
                break;
            case 'java':
            case 'csharp':
                functionRegex = /(?:public|private|protected|static|\s)*\s*\w+\s+(\w+)\s*\([^)]*\)\s*\{[^}]*\}/g;
                break;
            case 'cpp':
            case 'c':
                functionRegex = /\w+\s+(\w+)\s*\([^)]*\)\s*\{[^}]*\}/g;
                break;
            default:
                functionRegex = /function\s+(\w+)\s*\([^)]*\)\s*\{[^}]*\}/g;
        }

        let match;
        while ((match = functionRegex.exec(code)) !== null) {
            const functionName = match[1] || match[2] || match[3] || match[4] || 'anonymous';
            const functionCode = match[0];
            const startIndex = match.index;
            const endIndex = match.index + functionCode.length;

            // Calcular número da linha
            const beforeFunction = code.substring(0, startIndex);
            const lineNumber = beforeFunction.split('\n').length;

            functions.push({
                name: functionName,
                code: functionCode,
                startLine: lineNumber,
                endLine: lineNumber + functionCode.split('\n').length - 1,
                length: functionCode.length
            });
        }

        return functions;
    }

    async analyzeFunctionWithAI(functionData, language) {
        try {
            const prompt = this.buildFunctionAnalysisPrompt(functionData, language);
            const aiResponse = await this.callGeminiAPI(prompt);

            return {
                ...functionData,
                aiAnalysis: aiResponse,
                complexity: {
                    time: aiResponse.timeComplexity || 'O(n)',
                    space: aiResponse.spaceComplexity || 'O(1)',
                    worstCase: aiResponse.worstCase || 'O(n)',
                    bestCase: aiResponse.bestCase || 'O(1)',
                    averageCase: aiResponse.averageCase || 'O(n)'
                },
                algorithmType: aiResponse.algorithmType || 'Unknown',
                optimizations: aiResponse.optimizations || [],
                issues: aiResponse.issues || [],
                score: aiResponse.qualityScore || 7
            };
        } catch (error) {
            console.error(`Erro ao analisar função ${functionData.name}:`, error);
            return {
                ...functionData,
                complexity: { time: 'O(n)', space: 'O(1)', worstCase: 'O(n)', bestCase: 'O(1)', averageCase: 'O(n)' },
                algorithmType: 'Unknown',
                optimizations: ['Análise local aplicada'],
                issues: ['IA indisponível - análise básica'],
                score: 5,
                error: error.message
            };
        }
    }

    buildFunctionAnalysisPrompt(functionData, language) {
        return `
Analise a seguinte função ${language} e forneça uma análise detalhada de complexidade algorítmica:

FUNÇÃO: ${functionData.name}
CÓDIGO:
\`\`\`${language}
${functionData.code}
\`\`\`

Forneça uma análise EXTREMAMENTE DETALHADA incluindo:

1. COMPLEXIDADE TEMPORAL:
   - Melhor caso (best case)
   - Caso médio (average case)
   - Pior caso (worst case)
   - Análise linha por linha se necessário

2. COMPLEXIDADE ESPACIAL:
   - Memória auxiliar utilizada
   - Stack space para recursão
   - Estruturas de dados criadas

3. TIPO DE ALGORITMO:
   - Classificação (busca, ordenação, recursão, etc.)
   - Padrão algorítmico utilizado
   - Estruturas de dados envolvidas

4. ANÁLISE DE QUALIDADE:
   - Score de 1-10 para qualidade do código
   - Pontos fortes
   - Pontos fracos

5. IDENTIFICAÇÃO DE PROBLEMAS:
   - Gargalos de performance
   - Anti-patterns detectados
   - Vulnerabilidades de complexidade

6. SUGESTÕES DE OTIMIZAÇÃO:
   - Melhorias específicas possíveis
   - Algoritmos alternativos
   - Estruturas de dados mais eficientes

RESPONDA EM JSON VÁLIDO:
{
    "timeComplexity": "complexidade temporal dominante",
    "spaceComplexity": "complexidade espacial",
    "bestCase": "melhor caso",
    "averageCase": "caso médio",
    "worstCase": "pior caso",
    "algorithmType": "tipo/categoria do algoritmo",
    "algorithmPattern": "padrão algorítmico (divide-and-conquer, greedy, etc.)",
    "dataStructures": ["estruturas", "de", "dados", "utilizadas"],
    "qualityScore": numero_de_1_a_10,
    "strengths": ["pontos", "fortes"],
    "weaknesses": ["pontos", "fracos"],
    "issues": ["problemas", "identificados"],
    "optimizations": ["sugestões", "de", "otimização"],
    "alternativeAlgorithms": ["algoritmos", "alternativos"],
    "realWorldUsage": "aplicação no mundo real",
    "scalability": "análise de escalabilidade",
    "detailedAnalysis": "análise detalhada em texto"
}`;
    }

    async analyzeGlobalComplexity(fullCode, language, functionAnalyses) {
        try {
            const prompt = this.buildGlobalAnalysisPrompt(fullCode, language, functionAnalyses);
            const aiResponse = await this.callGeminiAPI(prompt);

            return {
                ...aiResponse,
                totalFunctions: functionAnalyses.length,
                totalLines: fullCode.split('\n').length,
                averageComplexity: this.calculateAverageComplexity(functionAnalyses),
                complexityDistribution: this.calculateComplexityDistribution(functionAnalyses),
                overallScore: this.calculateOverallScore(functionAnalyses)
            };
        } catch (error) {
            console.error('Erro na análise global:', error);
            return {
                overallComplexity: 'O(n)',
                architecturalPatterns: ['Análise básica'],
                codeQuality: 'Médio',
                maintainability: 'Aceitável',
                recommendations: ['Revisar com IA quando disponível'],
                totalFunctions: functionAnalyses.length,
                totalLines: fullCode.split('\n').length,
                error: error.message
            };
        }
    }

    buildGlobalAnalysisPrompt(fullCode, language, functionAnalyses) {
        const functionSummary = functionAnalyses.map(f => ({
            name: f.name,
            complexity: f.complexity.time,
            score: f.score
        }));

        return `
Analise o seguinte código ${language} COMPLETO e forneça uma análise arquitetural e de complexidade global:

ESTATÍSTICAS:
- Total de funções: ${functionAnalyses.length}
- Total de linhas: ${fullCode.split('\n').length}
- Linguagem: ${language}

RESUMO DAS FUNÇÕES:
${JSON.stringify(functionSummary, null, 2)}

CÓDIGO COMPLETO:
\`\`\`${language}
${fullCode.substring(0, 3000)}${fullCode.length > 3000 ? '\n... [código truncado]' : ''}
\`\`\`

Forneça uma análise ARQUITETURAL AVANÇADA incluindo:

1. COMPLEXIDADE GLOBAL:
   - Complexidade algorítmica dominante do projeto
   - Bottlenecks principais identificados
   - Padrões de complexidade observados

2. ARQUITETURA E DESIGN:
   - Padrões arquiteturais utilizados
   - Qualidade da estrutura de código
   - Separação de responsabilidades

3. MANUTENIBILIDADE:
   - Facilidade de manutenção
   - Acoplamento entre componentes
   - Coesão das funções

4. PERFORMANCE E ESCALABILIDADE:
   - Pontos de gargalo de performance
   - Capacidade de escalabilidade
   - Previsões para grandes volumes de dados

5. RECOMENDAÇÕES ESTRATÉGICAS:
   - Melhorias prioritárias
   - Refatorações recomendadas
   - Padrões a serem aplicados

RESPONDA EM JSON VÁLIDO:
{
    "overallComplexity": "complexidade dominante do projeto",
    "architecturalPatterns": ["padrões", "arquiteturais", "identificados"],
    "designPatterns": ["padrões", "de", "design", "utilizados"],
    "codeQuality": "score qualitativo geral",
    "maintainability": "nível de manutenibilidade",
    "scalability": "análise de escalabilidade",
    "performanceBottlenecks": ["principais", "gargalos"],
    "codeCoverage": "estimativa de cobertura conceitual",
    "technicalDebt": "nível de débito técnico",
    "recommendations": ["recomendações", "estratégicas"],
    "refactoringPriorities": ["prioridades", "de", "refatoração"],
    "futureConsiderations": ["considerações", "futuras"],
    "globalAnalysis": "análise detalhada global em texto"
}`;
    }

    async callGeminiAPI(prompt) {
        if (!this.httpClient) {
            throw new Error('Cliente HTTP não disponível');
        }

        const requestData = {
            contents: [{
                parts: [{ text: prompt }]
            }],
            generationConfig: {
                temperature: 0.1,
                topK: 40,
                topP: 0.95,
                maxOutputTokens: 4096,
            }
        };

        const response = await this.httpClient(`${this.GEMINI_API_URL}?key=${this.GEMINI_API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestData)
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Erro HTTP ${response.status}: ${errorText}`);
        }

        const data = await response.json();

        if (data.error) {
            throw new Error(`Erro da API: ${data.error.message}`);
        }

        if (data.candidates && data.candidates[0]) {
            const content = data.candidates[0].content?.parts?.[0]?.text;

            if (!content) {
                throw new Error('Resposta da API vazia');
            }

            // Extrair JSON da resposta
            const jsonMatch = content.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                try {
                    return JSON.parse(jsonMatch[0]);
                } catch (parseError) {
                    console.error('Erro ao fazer parse do JSON:', parseError);
                    throw new Error('Resposta da IA inválida');
                }
            } else {
                throw new Error('JSON não encontrado na resposta da IA');
            }
        }

        throw new Error('Resposta inválida da API');
    }

    calculateAverageComplexity(functionAnalyses) {
        const complexities = functionAnalyses.map(f => f.complexity.time);
        const complexityMap = {
            'O(1)': 1,
            'O(log n)': 2,
            'O(n)': 3,
            'O(n log n)': 4,
            'O(n²)': 5,
            'O(n³)': 6,
            'O(2^n)': 7,
            'O(n!)': 8
        };

        const scores = complexities.map(c => complexityMap[c] || 3);
        const average = scores.reduce((a, b) => a + b, 0) / scores.length;

        const reverseMap = ['', 'O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n²)', 'O(n³)', 'O(2^n)', 'O(n!)'];
        return reverseMap[Math.round(average)] || 'O(n)';
    }

    calculateComplexityDistribution(functionAnalyses) {
        const distribution = {};
        functionAnalyses.forEach(f => {
            const complexity = f.complexity.time;
            distribution[complexity] = (distribution[complexity] || 0) + 1;
        });
        return distribution;
    }

    calculateOverallScore(functionAnalyses) {
        const scores = functionAnalyses.map(f => f.score || 5);
        return (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1);
    }

    generateReportDocument(fileName, language, fullCode, functionAnalyses, globalAnalysis) {
        const timestamp = new Date().toLocaleString('pt-BR');
        const totalLines = fullCode.split('\n').length;

        return `# 📊 Relatório Avançado de Complexidade Algorítmica

**Arquivo:** \`${fileName}\`
**Linguagem:** ${language}
**Data:** ${timestamp}
**Total de Linhas:** ${totalLines}
**Total de Funções:** ${functionAnalyses.length}

---

## 🎯 Resumo Executivo

### Métricas Globais
- **Complexidade Dominante:** ${globalAnalysis.overallComplexity || 'O(n)'}
- **Score Geral:** ${globalAnalysis.overallScore || 'N/A'}/10
- **Qualidade do Código:** ${globalAnalysis.codeQuality || 'Média'}
- **Manutenibilidade:** ${globalAnalysis.maintainability || 'Aceitável'}
- **Complexidade Média:** ${globalAnalysis.averageComplexity || 'O(n)'}

### Distribuição de Complexidade
${Object.entries(globalAnalysis.complexityDistribution || {})
    .map(([complexity, count]) => `- **${complexity}**: ${count} função(ões)`)
    .join('\n')}

---

## 🔍 Análise por Função

${functionAnalyses.map((func, index) => `
### ${index + 1}. \`${func.name}()\`

**Localização:** Linhas ${func.startLine}-${func.endLine}
**Complexidade Temporal:** ${func.complexity.time}
**Complexidade Espacial:** ${func.complexity.space}
**Tipo de Algoritmo:** ${func.algorithmType}
**Score de Qualidade:** ${func.score}/10

#### Análise Detalhada
${func.aiAnalysis?.detailedAnalysis || 'Análise não disponível'}

#### Complexidade por Caso
- **Melhor Caso:** ${func.complexity.bestCase}
- **Caso Médio:** ${func.complexity.averageCase}
- **Pior Caso:** ${func.complexity.worstCase}

#### Pontos Fortes
${(func.aiAnalysis?.strengths || []).map(s => `- ${s}`).join('\n')}

#### Pontos Fracos
${(func.aiAnalysis?.weaknesses || []).map(w => `- ${w}`).join('\n')}

#### Problemas Identificados
${(func.issues || []).map(issue => `- ⚠️ ${issue}`).join('\n')}

#### Sugestões de Otimização
${(func.optimizations || []).map(opt => `- 💡 ${opt}`).join('\n')}

#### Estruturas de Dados Utilizadas
${(func.aiAnalysis?.dataStructures || []).map(ds => `- ${ds}`).join('\n')}

---
`).join('')}

## 🏗️ Análise Arquitetural

### Padrões Arquiteturais Identificados
${(globalAnalysis.architecturalPatterns || []).map(pattern => `- ${pattern}`).join('\n')}

### Padrões de Design
${(globalAnalysis.designPatterns || []).map(pattern => `- ${pattern}`).join('\n')}

### Gargalos de Performance
${(globalAnalysis.performanceBottlenecks || []).map(bottleneck => `- 🔴 ${bottleneck}`).join('\n')}

---

## 📈 Análise de Escalabilidade

${globalAnalysis.scalability || 'Análise de escalabilidade não disponível'}

---

## 🔧 Recomendações Estratégicas

### Prioridades de Refatoração
${(globalAnalysis.refactoringPriorities || []).map((priority, i) => `${i + 1}. ${priority}`).join('\n')}

### Recomendações Gerais
${(globalAnalysis.recommendations || []).map(rec => `- 💡 ${rec}`).join('\n')}

### Considerações Futuras
${(globalAnalysis.futureConsiderations || []).map(consideration => `- 🔮 ${consideration}`).join('\n')}

---

## 📊 Métricas Técnicas

### Distribuição de Score por Função
${functionAnalyses.map(f => `- \`${f.name}()\`: ${f.score}/10`).join('\n')}

### Débito Técnico
**Nível:** ${globalAnalysis.technicalDebt || 'Médio'}

### Cobertura Conceitual
**Estimativa:** ${globalAnalysis.codeCoverage || 'N/A'}

---

## 🎯 Conclusão

${globalAnalysis.globalAnalysis || 'Este relatório fornece uma análise detalhada da complexidade algorítmica do código. Utilize as recomendações para melhorar a performance e manutenibilidade do sistema.'}

---

**Relatório gerado automaticamente pela extensão Algorithm Complexity Analyzer**
**Powered by Google Gemini AI 2.0 Flash**
**Data: ${timestamp}**
`;
    }

    async saveReport(fileName, reportContent) {
        try {
            const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
            if (!workspaceFolder) {
                throw new Error('Nenhuma pasta de trabalho aberta');
            }

            const baseName = path.parse(fileName).name;
            const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
            const reportFileName = `complexity-report-${baseName}-${timestamp}.md`;
            const reportPath = path.join(workspaceFolder.uri.fsPath, reportFileName);

            await fs.promises.writeFile(reportPath, reportContent, 'utf8');
            return reportPath;
        } catch (error) {
            console.error('Erro ao salvar relatório:', error);
            throw new Error(`Erro ao salvar relatório: ${error.message}`);
        }
    }

    async displayReport(reportContent, reportPath) {
        try {
            // Criar painel do webview para exibir o relatório
            const panel = vscode.window.createWebviewPanel(
                'complexityReport',
                '📊 Relatório de Complexidade Avançado',
                vscode.ViewColumn.Beside,
                {
                    enableScripts: true,
                    retainContextWhenHidden: true
                }
            );

            // Converter Markdown para HTML
            const htmlContent = this.markdownToHtml(reportContent, reportPath);
            panel.webview.html = htmlContent;

            // Configurar message handler
            panel.webview.onDidReceiveMessage(async (message) => {
                switch (message.command) {
                    case 'openFile':
                        const document = await vscode.workspace.openTextDocument(message.path);
                        await vscode.window.showTextDocument(document);
                        break;
                    case 'saveAs':
                        const saveUri = await vscode.window.showSaveDialog({
                            defaultUri: vscode.Uri.file(reportPath),
                            filters: {
                                'Markdown': ['md'],
                                'Text': ['txt']
                            }
                        });
                        if (saveUri) {
                            await fs.promises.writeFile(saveUri.fsPath, reportContent, 'utf8');
                            vscode.window.showInformationMessage(`✅ Relatório salvo em: ${saveUri.fsPath}`);
                        }
                        break;
                }
            });

        } catch (error) {
            console.error('Erro ao exibir relatório:', error);
            vscode.window.showErrorMessage(`Erro ao exibir relatório: ${error.message}`);
        }
    }

    markdownToHtml(markdown, reportPath) {
        // Converter Markdown básico para HTML
        const html = markdown
            .replace(/^# (.*$)/gim, '<h1>$1</h1>')
            .replace(/^## (.*$)/gim, '<h2>$1</h2>')
            .replace(/^### (.*$)/gim, '<h3>$1</h3>')
            .replace(/^#### (.*$)/gim, '<h4>$1</h4>')
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/`(.*?)`/g, '<code>$1</code>')
            .replace(/^- (.*$)/gim, '<li>$1</li>')
            .replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>')
            .replace(/\n\n/g, '</p><p>')
            .replace(/\n/g, '<br>');

        return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Relatório de Complexidade</title>
            <style>
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    line-height: 1.6;
                    margin: 0;
                    padding: 20px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: #333;
                }
                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    background: white;
                    padding: 30px;
                    border-radius: 10px;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                }
                h1 { color: #2c3e50; border-bottom: 3px solid #3498db; padding-bottom: 10px; }
                h2 { color: #34495e; border-bottom: 2px solid #ecf0f1; padding-bottom: 5px; margin-top: 30px; }
                h3 { color: #2c3e50; margin-top: 25px; }
                h4 { color: #7f8c8d; margin-top: 20px; }
                code {
                    background: #f8f9fa;
                    padding: 2px 6px;
                    border-radius: 3px;
                    font-family: 'Courier New', monospace;
                    color: #e74c3c;
                }
                strong { color: #2c3e50; }
                ul { margin: 10px 0; }
                li { margin: 5px 0; }
                .actions {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    display: flex;
                    gap: 10px;
                }
                .btn {
                    background: linear-gradient(135deg, #3498db, #2980b9);
                    color: white;
                    border: none;
                    padding: 10px 20px;
                    border-radius: 5px;
                    cursor: pointer;
                    font-size: 14px;
                    transition: all 0.3s ease;
                }
                .btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                }
                .btn-secondary {
                    background: linear-gradient(135deg, #95a5a6, #7f8c8d);
                }
                hr {
                    border: none;
                    height: 2px;
                    background: linear-gradient(90deg, #3498db, #9b59b6);
                    margin: 30px 0;
                }
            </style>
        </head>
        <body>
            <div class="actions">
                <button class="btn" onclick="openFile()">📂 Abrir Arquivo</button>
                <button class="btn btn-secondary" onclick="saveAs()">💾 Salvar Como</button>
            </div>
            <div class="container">
                <p>${html}</p>
            </div>
            <script>
                const vscode = acquireVsCodeApi();

                function openFile() {
                    vscode.postMessage({
                        command: 'openFile',
                        path: '${reportPath}'
                    });
                }

                function saveAs() {
                    vscode.postMessage({
                        command: 'saveAs'
                    });
                }
            </script>
        </body>
        </html>`;
    }
}

module.exports = ComplexityReportGenerator;