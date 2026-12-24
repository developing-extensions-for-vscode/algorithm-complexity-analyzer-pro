const { chaveGemini } = require('../config/chave');
const { GoogleGenerativeAI } = require('@google/generative-ai');

class ParallelProcessingAnalyzer {
    constructor() {
        const vscode = require('vscode');
        const config = vscode.workspace.getConfiguration('algorithmAnalyzer');
        const apiKey = config.get('geminiApiKey') || process.env.GEMINI_API_KEY || chaveGemini();

        this.genAI = new GoogleGenerativeAI(apiKey);
        this.model = this.genAI.getGenerativeModel({
            model: "gemini-pro",
            generationConfig: {
                temperature: 0.2,
                topP: 0.8,
                maxOutputTokens: 8192
            }
        });
    }

    async analyzeParallelOpportunities(code, language = 'javascript') {
        try {
            const prompt = `
Você é um especialista em programação paralela e otimização de código. Analise o código fornecido e identifique oportunidades de paralelização.

CÓDIGO PARA ANÁLISE:
\`\`\`${language}
${code}
\`\`\`

FORNEÇA UMA ANÁLISE DETALHADA COM:

1. **Oportunidades de Paralelização Identificadas:**
   - Loops que podem ser paralelizados
   - Operações independentes que podem executar em paralelo
   - Processamento de dados que pode ser dividido
   - Tarefas I/O que podem ser assíncronas

2. **Análise de Dependencies:**
   - Dependências de dados identificadas
   - Race conditions potenciais
   - Recursos compartilhados que precisam sincronização

3. **Estratégias de Implementação:**
   - Para JavaScript: Web Workers, Worker Threads, Async/Await
   - Para Python: Threading, Multiprocessing, AsyncIO
   - Para Java: Fork/Join, Parallel Streams, CompletableFuture
   - Para C++: OpenMP, std::thread, std::async

4. **Estimativa de Ganho de Performance:**
   - Speedup teórico esperado
   - Overhead de sincronização
   - Escalabilidade com número de cores

5. **Exemplo de Código Paralelo:**
   - Implementação paralela otimizada
   - Padrões de design apropriados
   - Tratamento de erros e sincronização

6. **Considerações e Limitações:**
   - Quando a paralelização pode não ser benéfica
   - Trade-offs entre complexidade e performance
   - Requisitos de hardware

Seja específico e forneça exemplos práticos de implementação.
`;

            const result = await this.model.generateContent(prompt);
            const response = result.response;
            return response.text();

        } catch (error) {
            console.error('Erro na análise de paralelização:', error);
            return this.generateFallbackAnalysis(code);
        }
    }

    generateFallbackAnalysis(code) {
        const lines = code.split('\n');
        const analysis = {
            opportunities: [],
            dependencies: [],
            strategies: [],
            estimatedSpeedup: 1,
            recommendations: []
        };

        // Análise básica de loops
        lines.forEach((line, index) => {
            if (line.includes('for') || line.includes('while') || line.includes('forEach')) {
                analysis.opportunities.push({
                    type: 'Loop Parallelization',
                    line: index + 1,
                    description: `Loop detectado na linha ${index + 1} - pode ser candidato à paralelização`,
                    potentialSpeedup: '2-4x'
                });
            }
        });

        // Análise de operações independentes
        const independentOps = ['map', 'filter', 'reduce', 'sort'].filter(op =>
            code.includes(op)
        );

        independentOps.forEach(op => {
            analysis.opportunities.push({
                type: 'Array Operation Parallelization',
                operation: op,
                description: `Operação ${op} detectada - pode usar processamento paralelo`,
                potentialSpeedup: '1.5-3x'
            });
        });

        // Estratégias baseadas na linguagem
        if (code.includes('async') || code.includes('await') || code.includes('Promise')) {
            analysis.strategies.push({
                type: 'Async/Await Optimization',
                description: 'Código já usa async/await - considere Promise.all() para paralelização'
            });
        }

        analysis.estimatedSpeedup = Math.min(analysis.opportunities.length * 1.5, 8);

        return `
🔄 **ANÁLISE DE PARALELIZAÇÃO**

📊 **Oportunidades Identificadas:**
${analysis.opportunities.map(op =>
    `• ${op.type}: ${op.description} (Speedup: ${op.potentialSpeedup})`
).join('\n')}

⚡ **Speedup Estimado:** ${analysis.estimatedSpeedup.toFixed(1)}x

🛠️ **Estratégias Recomendadas:**
${analysis.strategies.length > 0 ?
    analysis.strategies.map(s => `• ${s.type}: ${s.description}`).join('\n') :
    '• Web Workers para computação intensiva\n• Promise.all() para operações assíncronas\n• Chunk processing para arrays grandes'
}

⚠️ **Considerações:**
• Overhead de criação de threads/workers
• Sincronização pode reduzir ganhos
• Teste performance em hardware real
• Considere complexidade vs benefício

💡 **Próximos Passos:**
1. Profile o código atual
2. Implemente paralelização incremental
3. Benchmark antes/depois
4. Monitor uso de CPU/memória
        `;
    }

    async analyzeLoadBalancing(code) {
        try {
            const prompt = `
Analise este código para oportunidades de balanceamento de carga e distribuição de trabalho:

\`\`\`javascript
${code}
\`\`\`

Forneça recomendações para:
1. Divisão eficiente de trabalho
2. Balanceamento dinâmico de carga
3. Patterns de distribuição
4. Monitoramento de performance
5. Estratégias de fallback
`;

            const result = await this.model.generateContent(prompt);
            return result.response.text();

        } catch (error) {
            return 'Análise de balanceamento não disponível. Verifique sua conexão com a API.';
        }
    }

    async suggestOptimizations(code, targetPlatform = 'web') {
        const platformSpecificPrompt = {
            web: 'Web Workers, Service Workers, e otimizações de browser',
            node: 'Worker Threads, Cluster module, e otimizações de servidor',
            mobile: 'Background tasks, threading nativo, e otimizações de bateria',
            desktop: 'Multi-threading nativo, GPU computing, e otimizações de sistema'
        };

        try {
            const prompt = `
Como especialista em otimização para ${targetPlatform}, analise este código e sugira melhorias de paralelização específicas para ${platformSpecificPrompt[targetPlatform]}:

\`\`\`javascript
${code}
\`\`\`

Foque em:
1. Padrões específicos da plataforma
2. APIs e bibliotecas recomendadas
3. Limitações e considerações
4. Exemplo de implementação otimizada
5. Métricas de monitoramento
`;

            const result = await this.model.generateContent(prompt);
            return result.response.text();

        } catch (error) {
            return `Otimizações para ${targetPlatform}: Use técnicas apropriadas de threading e processamento assíncrono.`;
        }
    }

    async generateBenchmarkCode(originalCode, parallelCode) {
        try {
            const prompt = `
Gere código de benchmark para comparar estas duas implementações:

CÓDIGO ORIGINAL:
\`\`\`javascript
${originalCode}
\`\`\`

CÓDIGO PARALELO:
\`\`\`javascript
${parallelCode}
\`\`\`

Crie um benchmark completo que:
1. Teste ambas as implementações
2. Meça tempo de execução
3. Monitore uso de recursos
4. Forneça estatísticas detalhadas
5. Teste com diferentes tamanhos de input
6. Calcule speedup e eficiência
`;

            const result = await this.model.generateContent(prompt);
            return result.response.text();

        } catch (error) {
            return `
// Benchmark Template
console.time('Original');
// Execute original code
console.timeEnd('Original');

console.time('Parallel');
// Execute parallel code
console.timeEnd('Parallel');

// Compare results and calculate speedup
            `;
        }
    }
}

module.exports = ParallelProcessingAnalyzer;