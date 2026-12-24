const { chaveGemini } = require('../config/chave');
const { GoogleGenerativeAI } = require('@google/generative-ai');

class AlgorithmLearningAssistant {
    constructor() {
        const vscode = require('vscode');
        const config = vscode.workspace.getConfiguration('algorithmAnalyzer');
        const apiKey = config.get('geminiApiKey') || process.env.GEMINI_API_KEY || chaveGemini();

        this.genAI = new GoogleGenerativeAI(apiKey);
        this.model = this.genAI.getGenerativeModel({
            model: "gemini-pro",
            generationConfig: {
                temperature: 0.7,
                topP: 0.8,
                maxOutputTokens: 8192
            }
        });

        this.learningProgress = new Map();
        this.userPreferences = {
            learningStyle: 'visual', // visual, auditory, kinesthetic, reading
            difficultyLevel: 'beginner', // beginner, intermediate, advanced
            preferredLanguage: 'javascript',
            focusAreas: ['time-complexity', 'space-complexity', 'implementation']
        };
    }

    async explainAlgorithm(algorithmName, difficulty = 'beginner') {
        try {
            const prompt = `
Você é um professor especialista em algoritmos e estruturas de dados. Explique o algoritmo "${algorithmName}" de forma didática e adaptada para o nível ${difficulty}.

ESTRUTURE SUA EXPLICAÇÃO COM:

1. **Introdução e Motivação:**
   - O que é o algoritmo
   - Por que foi criado
   - Problemas que resolve
   - Contexto histórico relevante

2. **Conceitos Fundamentais:**
   - Princípios básicos
   - Pré-requisitos necessários
   - Terminologia importante

3. **Como Funciona (Passo a Passo):**
   - Descrição detalhada do funcionamento
   - Analogias do mundo real
   - Visualização mental

4. **Implementação Comentada:**
   - Código claro e bem comentado
   - Explicação linha por linha
   - Variações importantes

5. **Análise de Complexidade:**
   - Complexidade de tempo (melhor, médio, pior caso)
   - Complexidade de espaço
   - Comparação com outros algoritmos

6. **Exemplos Práticos:**
   - Caso de uso real
   - Execução passo a passo
   - Inputs e outputs

7. **Exercícios Interativos:**
   - Problemas para praticar
   - Variações do algoritmo
   - Desafios progressivos

8. **Dicas e Armadilhas:**
   - Erros comuns
   - Otimizações possíveis
   - Quando usar/não usar

Use linguagem ${difficulty === 'beginner' ? 'simples e acessível' : difficulty === 'intermediate' ? 'técnica mas clara' : 'avançada e precisa'}.
`;

            const result = await this.model.generateContent(prompt);
            const response = result.response;

            // Registrar progresso do aprendizado
            this.updateLearningProgress(algorithmName, 'explained');

            return response.text();

        } catch (error) {
            console.error('Erro na explicação do algoritmo:', error);
            return this.generateFallbackExplanation(algorithmName);
        }
    }

    async generateInteractiveExercises(algorithmName, difficulty = 'beginner') {
        try {
            const prompt = `
Crie exercícios interativos e progressivos para o algoritmo "${algorithmName}" no nível ${difficulty}.

GERE:

1. **Exercícios de Trace (3-5 exercícios):**
   - Dado um input, trace a execução
   - Mostre cada passo
   - Questões sobre o estado atual

2. **Exercícios de Implementação:**
   - Complete o código
   - Implemente variações
   - Corrija bugs intencionais

3. **Exercícios de Análise:**
   - Calcule complexidade
   - Compare performance
   - Identifique casos extremos

4. **Problemas de Aplicação:**
   - Problemas do mundo real
   - Adaptações do algoritmo
   - Otimizações necessárias

5. **Desafios Criativos:**
   - Modificações interessantes
   - Combinações com outros algoritmos
   - Problemas não convencionais

Para cada exercício:
- Forneça enunciado claro
- Inclua dicas quando necessário
- Dê a solução comentada
- Explique por que a solução funciona

Adapte a dificuldade para nível ${difficulty}.
`;

            const result = await this.model.generateContent(prompt);
            this.updateLearningProgress(algorithmName, 'exercised');
            return result.response.text();

        } catch (error) {
            return this.generateFallbackExercises(algorithmName);
        }
    }

    async createVisualization(algorithmName, inputData = null) {
        try {
            const prompt = `
Crie uma descrição detalhada para visualização do algoritmo "${algorithmName}" ${inputData ? `com o input: ${JSON.stringify(inputData)}` : ''}.

FORNEÇA:

1. **Estrutura Visual:**
   - Como representar os dados
   - Elementos visuais necessários
   - Layout recomendado

2. **Animação Passo a Passo:**
   - Sequência de frames
   - Transições entre estados
   - Elementos que mudam

3. **Código de Visualização:**
   - HTML/CSS para estrutura
   - JavaScript para animação
   - Controles interativos

4. **Estados Importantes:**
   - Momentos chave para destacar
   - Comparações sendo feitas
   - Mudanças significativas

5. **Indicadores Visuais:**
   - Cores para diferentes estados
   - Setas para movimento
   - Números/contadores

Crie visualização interativa e educativa.
`;

            const result = await this.model.generateContent(prompt);
            this.updateLearningProgress(algorithmName, 'visualized');
            return result.response.text();

        } catch (error) {
            return 'Visualização não disponível no momento. Tente novamente.';
        }
    }

    async generateQuiz(topic, numQuestions = 5) {
        try {
            const prompt = `
Crie um quiz de ${numQuestions} questões sobre "${topic}" para testar conhecimento.

PARA CADA QUESTÃO:

1. **Tipo de Questão:**
   - Múltipla escolha (4 opções)
   - Verdadeiro/Falso
   - Análise de código
   - Cálculo de complexidade

2. **Estrutura:**
   - Pergunta clara e específica
   - Opções plausíveis (para múltipla escolha)
   - Resposta correta
   - Explicação detalhada da resposta

3. **Níveis de Dificuldade:**
   - Questões conceituais básicas
   - Aplicação prática
   - Análise avançada

4. **Formato JSON:**
{
  "questions": [
    {
      "id": 1,
      "type": "multiple_choice",
      "question": "...",
      "options": ["A", "B", "C", "D"],
      "correct": 0,
      "explanation": "...",
      "difficulty": "beginner"
    }
  ]
}

Cubra aspectos teóricos e práticos do tópico.
`;

            const result = await this.model.generateContent(prompt);
            return result.response.text();

        } catch (error) {
            return this.generateFallbackQuiz(topic, numQuestions);
        }
    }

    async provideFeedback(userAnswer, correctAnswer, context) {
        try {
            const prompt = `
Analise a resposta do usuário e forneça feedback pedagógico construtivo.

CONTEXTO: ${context}
RESPOSTA CORRETA: ${correctAnswer}
RESPOSTA DO USUÁRIO: ${userAnswer}

FORNEÇA FEEDBACK QUE:

1. **Valide o Esforço:**
   - Reconheça pontos positivos
   - Identifique raciocínio correto

2. **Corrija Erros:**
   - Explique onde errou
   - Por que a resposta está incorreta
   - Conceitos mal compreendidos

3. **Ensine:**
   - Explique a resposta correta
   - Conecte com conceitos fundamentais
   - Dê exemplos adicionais

4. **Oriente Próximos Passos:**
   - Tópicos para revisar
   - Exercícios recomendados
   - Recursos adicionais

5. **Motive:**
   - Encorajamento apropriado
   - Celebre progresso
   - Mantenha engajamento

Seja construtivo, paciente e educativo.
`;

            const result = await this.model.generateContent(prompt);
            return result.response.text();

        } catch (error) {
            return `Feedback: ${userAnswer === correctAnswer ? 'Correto!' : 'Incorreto.'} A resposta correta é: ${correctAnswer}`;
        }
    }

    async adaptLearningPath(userProgress, strengths, weaknesses) {
        try {
            const prompt = `
Baseado no progresso de aprendizado do usuário, adapte o caminho de estudo.

DADOS DO USUÁRIO:
- Progresso: ${JSON.stringify(userProgress)}
- Pontos Fortes: ${strengths.join(', ')}
- Pontos Fracos: ${weaknesses.join(', ')}

CRIE UM PLANO PERSONALIZADO:

1. **Próximos Tópicos:**
   - Sequência recomendada
   - Pré-requisitos necessários
   - Tempo estimado

2. **Estratégias de Ensino:**
   - Métodos mais eficazes para o usuário
   - Tipos de exercícios
   - Frequência de revisão

3. **Áreas de Foco:**
   - Conceitos para reforçar
   - Habilidades para desenvolver
   - Lacunas para preencher

4. **Motivação e Metas:**
   - Objetivos de curto prazo
   - Marcos de progresso
   - Recompensas sugeridas

5. **Recursos Recomendados:**
   - Tipos de material
   - Ferramentas de estudo
   - Projetos práticos

Personalize para maximizar aprendizado.
`;

            const result = await this.model.generateContent(prompt);
            return result.response.text();

        } catch (error) {
            return 'Caminho de aprendizado padrão recomendado.';
        }
    }

    updateLearningProgress(topic, activity) {
        if (!this.learningProgress.has(topic)) {
            this.learningProgress.set(topic, {
                topic: topic,
                activities: [],
                score: 0,
                timeSpent: 0,
                lastAccessed: new Date()
            });
        }

        const progress = this.learningProgress.get(topic);
        progress.activities.push({
            activity: activity,
            timestamp: new Date(),
            completed: true
        });
        progress.lastAccessed = new Date();

        this.learningProgress.set(topic, progress);
    }

    getLearningStatistics() {
        const stats = {
            totalTopics: this.learningProgress.size,
            totalActivities: 0,
            averageScore: 0,
            recentTopics: [],
            strengths: [],
            weaknesses: []
        };

        for (const [topic, progress] of this.learningProgress) {
            stats.totalActivities += progress.activities.length;
            stats.averageScore += progress.score;

            if (progress.lastAccessed > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)) {
                stats.recentTopics.push(topic);
            }

            if (progress.score > 80) {
                stats.strengths.push(topic);
            } else if (progress.score < 60) {
                stats.weaknesses.push(topic);
            }
        }

        if (this.learningProgress.size > 0) {
            stats.averageScore /= this.learningProgress.size;
        }

        return stats;
    }

    generateFallbackExplanation(algorithmName) {
        return `
# ${algorithmName}

## Explicação Básica
${algorithmName} é um algoritmo fundamental em ciência da computação.

## Como Funciona
1. Analise o problema
2. Aplique a lógica do algoritmo
3. Execute os passos necessários
4. Obtenha o resultado

## Implementação Exemplo
\`\`\`javascript
function ${algorithmName.toLowerCase().replace(/\s+/g, '')}(input) {
    // Implementação básica
    return processedResult;
}
\`\`\`

## Complexidade
- Tempo: Varia conforme implementação
- Espaço: Depende da estrutura de dados

Para uma explicação mais detalhada, verifique sua conexão com a API.
        `;
    }

    generateFallbackExercises(algorithmName) {
        return `
# Exercícios para ${algorithmName}

## Exercício 1: Trace de Execução
Execute o algoritmo passo a passo com input [1, 2, 3, 4, 5].

## Exercício 2: Implementação
Complete a implementação do algoritmo.

## Exercício 3: Análise
Calcule a complexidade de tempo e espaço.

## Exercício 4: Aplicação
Como você usaria este algoritmo em um projeto real?

Exercícios detalhados estarão disponíveis quando a conexão com a API for restaurada.
        `;
    }

    generateFallbackQuiz(topic, numQuestions) {
        return JSON.stringify({
            questions: Array.from({length: numQuestions}, (_, i) => ({
                id: i + 1,
                type: "multiple_choice",
                question: `Questão ${i + 1} sobre ${topic}`,
                options: ["Opção A", "Opção B", "Opção C", "Opção D"],
                correct: 0,
                explanation: "Explicação detalhada da resposta",
                difficulty: "beginner"
            }))
        }, null, 2);
    }
}

module.exports = AlgorithmLearningAssistant;