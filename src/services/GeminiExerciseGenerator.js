const { chaveGemini } = require('../config/chave');
const https = require('https');

class GeminiExerciseGenerator {
    constructor() {
        this.apiKey = chaveGemini();
        this.apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';
    }

    generateUUID() {
        // Gera um UUID v4 válido
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
            const r = Math.random() * 16 | 0;
            const v = c == 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }

    async generateExercise(topic, difficulty, language = 'pt', previousExercises = []) {
        const prompt = this.buildExercisePrompt(topic, difficulty, language, previousExercises);

        try {
            const response = await this.callGeminiAPI(prompt);
            return this.parseExerciseResponse(response, topic, difficulty);
        } catch (error) {
            console.error('Erro ao gerar exercício com Gemini:', error);
            return this.getFallbackExercise(topic, difficulty, language);
        }
    }

    buildExercisePrompt(topic, difficulty, language, previousExercises) {
        const lang = language === 'pt' ? 'português' : 'English';
        const previousIds = previousExercises.map(ex => ex.id).join(', ');

        return `
        Você é um especialista em algoritmos e complexidade computacional. Gere um exercício ÚNICO e DIFERENTE sobre "${topic}"
        no nível "${difficulty}" em ${lang}.

        IMPORTANTE: Este exercício deve ser completamente diferente dos anteriores: [${previousIds}]

        O exercício deve incluir:
        1. Uma pergunta desafiadora sobre o tópico
        2. 4 opções de resposta (A, B, C, D) com apenas uma correta
        3. Uma explicação detalhada da resposta correta
        4. Um exemplo de código quando aplicável
        5. Dicas para entender melhor o conceito

        Formato de resposta obrigatório (JSON válido):
        {
            "id": "exercise-UUID-PLACEHOLDER",
            "topic": "${topic}",
            "difficulty": "${difficulty}",
            "language": "${language}",
            "question": "Pergunta clara e específica",
            "options": [
                {"letter": "A", "text": "Opção A", "correct": false},
                {"letter": "B", "text": "Opção B", "correct": true},
                {"letter": "C", "text": "Opção C", "correct": false},
                {"letter": "D", "text": "Opção D", "correct": false}
            ],
            "explanation": "Explicação detalhada da resposta correta",
            "codeExample": "// Código exemplo se aplicável",
            "tips": ["Dica 1", "Dica 2", "Dica 3"],
            "complexity": "O(?) se aplicável"
        }

        Certifique-se de:
        - Usar exemplos práticos e realistas
        - Fazer perguntas que testem compreensão real, não memorização
        - Incluir pegadinhas educativas nas opções incorretas
        - Adaptar o vocabulário ao nível de dificuldade
        - Gerar um ID único para evitar repetições
        `;
    }

    async callGeminiAPI(prompt) {
        const payload = {
            contents: [{
                parts: [{
                    text: prompt
                }]
            }],
            generationConfig: {
                temperature: 0.9, // Alta criatividade para exercícios únicos
                topK: 40,
                topP: 0.95,
                maxOutputTokens: 4096, // Aumentado para respostas mais detalhadas
                candidateCount: 1
            }
        };

        return new Promise((resolve, reject) => {
            const postData = JSON.stringify(payload);

            const options = {
                hostname: 'generativelanguage.googleapis.com',
                port: 443,
                path: `/v1beta/models/gemini-2.0-flash:generateContent?key=${this.apiKey}`,
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Content-Length': Buffer.byteLength(postData)
                }
            };

            const req = https.request(options, (res) => {
                let data = '';

                res.on('data', (chunk) => {
                    data += chunk;
                });

                res.on('end', () => {
                    try {
                        const response = JSON.parse(data);
                        resolve(response);
                    } catch (error) {
                        reject(new Error('Erro ao parsear resposta da API: ' + error.message));
                    }
                });
            });

            req.on('error', (error) => {
                reject(error);
            });

            req.write(postData);
            req.end();
        });
    }

    parseExerciseResponse(response, topic, difficulty) {
        try {
            if (!response.candidates || !response.candidates[0] || !response.candidates[0].content) {
                throw new Error('Resposta inválida da API Gemini');
            }

            const content = response.candidates[0].content.parts[0].text;

            // Tenta extrair JSON da resposta
            const jsonMatch = content.match(/\{[\s\S]*\}/);
            if (!jsonMatch) {
                throw new Error('JSON não encontrado na resposta');
            }

            const exerciseData = JSON.parse(jsonMatch[0]);

            // Substitui o placeholder pelo UUID real
            if (exerciseData.id === "exercise-UUID-PLACEHOLDER") {
                exerciseData.id = this.generateUUID();
            }

            // Valida estrutura do exercício
            if (!this.validateExerciseStructure(exerciseData)) {
                throw new Error('Estrutura do exercício inválida');
            }

            return exerciseData;
        } catch (error) {
            console.error('Erro ao parsear exercício do Gemini:', error);
            throw error;
        }
    }

    validateExerciseStructure(exercise) {
        const required = ['id', 'topic', 'difficulty', 'question', 'options', 'explanation'];
        const hasAllRequired = required.every(field => exercise.hasOwnProperty(field));

        const hasCorrectOptions = exercise.options &&
                                 exercise.options.length === 4 &&
                                 exercise.options.filter(opt => opt.correct).length === 1;

        return hasAllRequired && hasCorrectOptions;
    }

    getFallbackExercise(topic, difficulty, language) {
        const fallbacks = {
            pt: {
                'Big O Notation': {
                    beginner: {
                        id: `fallback_${Date.now()}_${Math.random()}`,
                        topic: 'Big O Notation',
                        difficulty: 'beginner',
                        language: 'pt',
                        question: 'Qual é a complexidade de tempo para acessar um elemento em um array pelo índice?',
                        options: [
                            { letter: 'A', text: 'O(n)', correct: false },
                            { letter: 'B', text: 'O(1)', correct: true },
                            { letter: 'C', text: 'O(log n)', correct: false },
                            { letter: 'D', text: 'O(n²)', correct: false }
                        ],
                        explanation: 'Acessar um elemento por índice em um array é sempre O(1) porque o endereço de memória é calculado diretamente usando o índice.',
                        codeExample: 'const element = array[5]; // Sempre O(1)',
                        tips: [
                            'Arrays oferecem acesso direto por índice',
                            'O tempo não depende do tamanho do array',
                            'É uma das operações mais eficientes'
                        ],
                        complexity: 'O(1)'
                    },
                    intermediate: {
                        id: `fallback_${Date.now()}_${Math.random()}`,
                        topic: 'Big O Notation',
                        difficulty: 'intermediate',
                        language: 'pt',
                        question: 'Em um algoritmo com dois loops aninhados que percorrem o mesmo array de tamanho n, qual é a complexidade de tempo?',
                        options: [
                            { letter: 'A', text: 'O(n)', correct: false },
                            { letter: 'B', text: 'O(2n)', correct: false },
                            { letter: 'C', text: 'O(n²)', correct: true },
                            { letter: 'D', text: 'O(n log n)', correct: false }
                        ],
                        explanation: 'Dois loops aninhados que percorrem arrays de tamanho n resultam em n × n = n² operações no total.',
                        codeExample: 'for(let i=0; i<n; i++) {\n  for(let j=0; j<n; j++) {\n    // O(n²)\n  }\n}',
                        tips: [
                            'Loops aninhados multiplicam as complexidades',
                            'Cuidado com algoritmos quadráticos',
                            'Procure otimizações quando possível'
                        ],
                        complexity: 'O(n²)'
                    }
                },
                'Sorting Algorithms': {
                    beginner: {
                        id: `fallback_${Date.now()}_${Math.random()}`,
                        topic: 'Sorting Algorithms',
                        difficulty: 'beginner',
                        language: 'pt',
                        question: 'Qual algoritmo de ordenação tem a melhor complexidade no caso médio?',
                        options: [
                            { letter: 'A', text: 'Bubble Sort', correct: false },
                            { letter: 'B', text: 'Selection Sort', correct: false },
                            { letter: 'C', text: 'Quick Sort', correct: true },
                            { letter: 'D', text: 'Insertion Sort', correct: false }
                        ],
                        explanation: 'Quick Sort tem complexidade O(n log n) no caso médio, sendo mais eficiente que os algoritmos O(n²).',
                        codeExample: '// Quick Sort - O(n log n) médio\nfunction quickSort(arr) {\n  // Implementation\n}',
                        tips: [
                            'Quick Sort é amplamente usado na prática',
                            'Performance degrada para O(n²) no pior caso',
                            'Randomização do pivô ajuda na performance'
                        ],
                        complexity: 'O(n log n)'
                    }
                }
            },
            en: {
                'Big O Notation': {
                    beginner: {
                        id: `fallback_${Date.now()}_${Math.random()}`,
                        topic: 'Big O Notation',
                        difficulty: 'beginner',
                        language: 'en',
                        question: 'What is the time complexity for accessing an element in an array by index?',
                        options: [
                            { letter: 'A', text: 'O(n)', correct: false },
                            { letter: 'B', text: 'O(1)', correct: true },
                            { letter: 'C', text: 'O(log n)', correct: false },
                            { letter: 'D', text: 'O(n²)', correct: false }
                        ],
                        explanation: 'Accessing an element by index in an array is always O(1) because the memory address is calculated directly using the index.',
                        codeExample: 'const element = array[5]; // Always O(1)',
                        tips: [
                            'Arrays provide direct access by index',
                            'Time doesn\'t depend on array size',
                            'One of the most efficient operations'
                        ],
                        complexity: 'O(1)'
                    }
                }
            }
        };

        const langFallbacks = fallbacks[language] || fallbacks.pt;
        const topicFallbacks = langFallbacks[topic] || langFallbacks['Big O Notation'];
        const exerciseFallback = topicFallbacks[difficulty] || topicFallbacks.beginner;

        return exerciseFallback;
    }

    async generateMultipleExercises(topic, difficulty, language, count = 5) {
        const exercises = [];
        const previousExercises = [];

        for (let i = 0; i < count; i++) {
            try {
                const exercise = await this.generateExercise(topic, difficulty, language, previousExercises);
                exercises.push(exercise);
                previousExercises.push(exercise);

                // Adiciona delay para evitar rate limiting
                await new Promise(resolve => setTimeout(resolve, 1000));
            } catch (error) {
                console.error(`Erro ao gerar exercício ${i + 1}:`, error);
                // Adiciona exercício fallback em caso de erro
                const fallback = this.getFallbackExercise(topic, difficulty, language);
                fallback.id = `fallback_${Date.now()}_${i}`;
                exercises.push(fallback);
            }
        }

        return exercises;
    }

    async generateQuiz(topics, difficulty, language, questionsPerTopic = 2) {
        const allExercises = [];

        for (const topic of topics) {
            try {
                const topicExercises = await this.generateMultipleExercises(topic, difficulty, language, questionsPerTopic);
                allExercises.push(...topicExercises);
            } catch (error) {
                console.error(`Erro ao gerar exercícios para ${topic}:`, error);
            }
        }

        // Embaralha as questões
        return this.shuffleArray(allExercises);
    }

    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    async testAPIConnection() {
        try {
            const testExercise = await this.generateExercise('Big O Notation', 'beginner', 'pt');
            return {
                success: true,
                message: 'Conexão com Gemini AI estabelecida com sucesso!',
                exerciseId: testExercise.id
            };
        } catch (error) {
            return {
                success: false,
                message: 'Erro ao conectar com Gemini AI: ' + error.message,
                error: error
            };
        }
    }

    // Novos métodos avançados para utilizar 100% do Gemini AI

    async generateAdaptiveExercise(studentProfile, topic, difficulty) {
        const adaptivePrompt = `
        Você é um tutor de algoritmos especializado usando Gemini AI 2.0. Crie um exercício personalizado baseado no perfil do estudante:

        PERFIL DO ESTUDANTE:
        - Nível: ${studentProfile.level || 'intermediate'}
        - Conhecimentos: ${(studentProfile.knownTopics || []).join(', ') || 'básicos'}
        - Dificuldades: ${(studentProfile.weaknesses || []).join(', ') || 'não especificadas'}
        - Estilo de aprendizagem: ${studentProfile.learningStyle || 'visual'}
        - Linguagem preferida: ${studentProfile.preferredLanguage || 'javascript'}

        TÓPICO: ${topic}
        DIFICULDADE: ${difficulty}

        Personalize o exercício para este estudante específico:
        - Ajuste a complexidade do vocabulário
        - Use exemplos relevantes ao nível
        - Foque nas áreas de dificuldade
        - Adapte ao estilo de aprendizagem

        RETORNE JSON:
        {
            "id": "adaptive_${Date.now()}_${Math.random()}",
            "personalizedFor": "${studentProfile.level}",
            "topic": "${topic}",
            "difficulty": "${difficulty}",
            "question": "Pergunta personalizada",
            "options": [
                {"letter": "A", "text": "...", "correct": false, "explanation": "Por que está errada"},
                {"letter": "B", "text": "...", "correct": true, "explanation": "Por que está correta"},
                {"letter": "C", "text": "...", "correct": false, "explanation": "Por que está errada"},
                {"letter": "D", "text": "...", "correct": false, "explanation": "Por que está errada"}
            ],
            "explanation": "Explicação detalhada adaptada ao nível",
            "codeExample": "Código exemplo na linguagem preferida",
            "visualAid": "Descrição de diagrama ou visualização",
            "followUpQuestions": ["Perguntas para aprofundar o conhecimento"],
            "relatedConcepts": ["Conceitos relacionados a revisar"],
            "learningPath": ["Próximos tópicos recomendados"]
        }
        `;

        try {
            const response = await this.callGeminiAPI(adaptivePrompt);
            return this.parseExerciseResponse(response, topic, difficulty);
        } catch (error) {
            console.error('Erro ao gerar exercício adaptativo:', error);
            return this.getFallbackExercise(topic, difficulty, studentProfile.preferredLanguage || 'pt');
        }
    }

    async generateInteractiveScenario(topic, difficulty, scenario = 'realWorld') {
        const scenarioPrompts = {
            realWorld: 'situação do mundo real como engenheiro de software',
            gamedev: 'cenário de desenvolvimento de jogos',
            dataScience: 'problema de ciência de dados',
            webdev: 'desafio de desenvolvimento web',
            mobile: 'otimização para aplicativo mobile',
            startup: 'problema de startup em crescimento'
        };

        const scenarioPrompt = `
        Crie um exercício interativo de algoritmos em ${scenarioPrompts[scenario]}:

        CONTEXTO: ${scenarioPrompts[scenario]}
        TÓPICO: ${topic}
        NÍVEL: ${difficulty}

        Crie um cenário REALISTA e ENVOLVENTE que demonstre a aplicação prática do conceito.

        ESTRUTURA REQUERIDA:
        - História/contexto envolvente
        - Problema real que precisa ser resolvido
        - Múltiplas abordagens possíveis
        - Consequências de cada escolha
        - Elementos interativos

        RETORNE JSON:
        {
            "id": "scenario_${Date.now()}",
            "type": "interactive_scenario",
            "scenario": "${scenario}",
            "story": {
                "title": "Título envolvente",
                "background": "Contexto da situação",
                "challenge": "O problema a ser resolvido",
                "constraints": ["Restrições do problema"]
            },
            "question": "Pergunta principal baseada no cenário",
            "options": [
                {
                    "letter": "A",
                    "text": "Solução A",
                    "correct": false,
                    "consequences": "O que acontece se escolher esta opção",
                    "complexity": "O(...)",
                    "tradeoffs": ["trade-offs desta escolha"]
                }
            ],
            "explanation": "Análise completa da melhor solução",
            "realWorldApplication": "Como isso se aplica na prática",
            "followUpScenarios": ["Cenários de follow-up"],
            "metrics": {
                "performance": "Impacto na performance",
                "maintainability": "Impacto na manutenibilidade",
                "scalability": "Impacto na escalabilidade"
            }
        }
        `;

        try {
            const response = await this.callGeminiAPI(scenarioPrompt);
            return this.parseExerciseResponse(response, topic, difficulty);
        } catch (error) {
            console.error('Erro ao gerar cenário interativo:', error);
            return this.getFallbackExercise(topic, difficulty, 'pt');
        }
    }

    async generateCodeReviewExercise(code, language, focusArea = 'complexity') {
        const reviewPrompt = `
        Crie um exercício de revisão de código focado em ${focusArea}:

        CÓDIGO PARA REVISÃO:
        \`\`\`${language}
        ${code}
        \`\`\`

        FOCO: ${focusArea}

        Crie um exercício onde o estudante deve identificar problemas e sugerir melhorias.

        RETORNE JSON:
        {
            "id": "code_review_${Date.now()}",
            "type": "code_review",
            "focus": "${focusArea}",
            "originalCode": "${code}",
            "question": "O que pode ser melhorado neste código?",
            "options": [
                {
                    "letter": "A",
                    "text": "Problema identificado A",
                    "correct": true/false,
                    "explanation": "Por que esta é/não é uma melhoria válida",
                    "improvedCode": "Código melhorado (se aplicável)"
                }
            ],
            "issues": [
                {
                    "line": "número da linha",
                    "issue": "problema encontrado",
                    "severity": "low|medium|high",
                    "suggestion": "como melhorar"
                }
            ],
            "bestPractices": ["boas práticas relacionadas"],
            "refactoredCode": "versão melhorada do código",
            "complexityImprovement": "melhoria na complexidade"
        }
        `;

        try {
            const response = await this.callGeminiAPI(reviewPrompt);
            return this.parseExerciseResponse(response, 'Code Review', 'intermediate');
        } catch (error) {
            console.error('Erro ao gerar exercício de code review:', error);
            return this.getFallbackExercise('Code Review', 'intermediate', 'pt');
        }
    }

    async generateProgressiveExerciseSeries(topic, startDifficulty = 'beginner', count = 5) {
        const difficulties = ['beginner', 'intermediate', 'advanced', 'expert'];
        const startIndex = difficulties.indexOf(startDifficulty);
        const series = [];

        for (let i = 0; i < count; i++) {
            const difficultyIndex = Math.min(startIndex + Math.floor(i / 2), difficulties.length - 1);
            const currentDifficulty = difficulties[difficultyIndex];

            const progressivePrompt = `
            Crie o exercício ${i + 1} de uma série progressiva sobre ${topic}:

            POSIÇÃO NA SÉRIE: ${i + 1} de ${count}
            NÍVEL: ${currentDifficulty}
            EXERCÍCIOS ANTERIORES: ${series.length > 0 ? series.map(ex => ex.question).join('; ') : 'nenhum'}

            Este exercício deve:
            - Construir sobre conceitos dos exercícios anteriores
            - Introduzir gradualmente mais complexidade
            - Preparar para o próximo nível
            ${i === count - 1 ? '- Ser um desafio culminante da série' : ''}

            RETORNE JSON com estrutura padrão de exercício, mas adicione:
            {
                ...(estrutura padrão),
                "seriesInfo": {
                    "position": ${i + 1},
                    "totalInSeries": ${count},
                    "prerequisiteKnowledge": ["conceitos necessários"],
                    "introducedConcepts": ["novos conceitos introduzidos"],
                    "preparesFor": ["conceitos que prepara para próximo exercício"]
                }
            }
            `;

            try {
                const response = await this.callGeminiAPI(progressivePrompt);
                const exercise = this.parseExerciseResponse(response, topic, currentDifficulty);
                series.push(exercise);

                // Delay para evitar rate limiting
                await new Promise(resolve => setTimeout(resolve, 1500));
            } catch (error) {
                console.warn(`Erro no exercício ${i + 1} da série:`, error);
                const fallback = this.getFallbackExercise(topic, currentDifficulty, 'pt');
                fallback.seriesInfo = {
                    position: i + 1,
                    totalInSeries: count,
                    error: true
                };
                series.push(fallback);
            }
        }

        return {
            topic,
            seriesType: 'progressive',
            totalExercises: count,
            exercises: series,
            metadata: {
                generatedAt: new Date().toISOString(),
                startDifficulty,
                aiGenerated: true
            }
        };
    }

    async generateMultiModalExercise(topic, includeImages = false, includeAudio = false) {
        const multiModalPrompt = `
        Crie um exercício multimodal sobre ${topic}:

        MODALIDADES:
        - Texto: ✅ (sempre incluído)
        - Visual: ${includeImages ? '✅ Incluir descrições de diagramas/imagens' : '❌'}
        - Auditivo: ${includeAudio ? '✅ Incluir descrições de áudio' : '❌'}

        O exercício deve aproveitar múltiplos canais sensoriais para melhor aprendizagem.

        RETORNE JSON:
        {
            "id": "multimodal_${Date.now()}",
            "type": "multimodal",
            "topic": "${topic}",
            "question": "Pergunta principal",
            "textContent": {
                "question": "Pergunta escrita",
                "context": "Contexto textual"
            },
            ${includeImages ? `"visualContent": {
                "diagramDescription": "Descrição detalhada do diagrama",
                "imageAltText": "Texto alternativo para acessibilidade",
                "visualElements": ["elementos visuais importantes"]
            },` : ''}
            ${includeAudio ? `"audioContent": {
                "narrationText": "Texto para narração",
                "soundEffects": ["efeitos sonoros sugeridos"],
                "musicStyle": "estilo musical sugerido para fundo"
            },` : ''}
            "options": [/* opções padrão */],
            "explanation": "Explicação que integra todos os elementos",
            "accessibility": {
                "screenReader": "Versão otimizada para screen reader",
                "highContrast": "Versão para alto contraste",
                "largeText": "Versão com texto grande"
            }
        }
        `;

        try {
            const response = await this.callGeminiAPI(multiModalPrompt);
            return this.parseExerciseResponse(response, topic, 'intermediate');
        } catch (error) {
            console.error('Erro ao gerar exercício multimodal:', error);
            return this.getFallbackExercise(topic, 'intermediate', 'pt');
        }
    }

    async analyzeLearningPatterns(exerciseHistory, studentId) {
        const patternPrompt = `
        Analise os padrões de aprendizagem do estudante baseado no histórico:

        HISTÓRICO DE EXERCÍCIOS:
        ${exerciseHistory.map(ex => `
        - Tópico: ${ex.topic}
        - Dificuldade: ${ex.difficulty}
        - Acertou: ${ex.correct ? 'Sim' : 'Não'}
        - Tempo gasto: ${ex.timeSpent}s
        - Tentativas: ${ex.attempts}
        `).join('\n')}

        Identifique padrões e gere recomendações personalizadas.

        RETORNE JSON:
        {
            "studentId": "${studentId}",
            "analysis": {
                "strengths": ["pontos fortes identificados"],
                "weaknesses": ["áreas que precisam melhoria"],
                "learningSpeed": "slow|medium|fast",
                "preferredDifficulty": "beginner|intermediate|advanced",
                "problemAreas": ["tópicos com mais erros"]
            },
            "patterns": {
                "timePatterns": "padrões de tempo de resposta",
                "accuracyTrends": "tendências de acurácia",
                "improvementAreas": ["áreas com melhoria visível"]
            },
            "recommendations": {
                "nextTopics": ["tópicos recomendados"],
                "difficultyAdjustment": "como ajustar dificuldade",
                "practiceAreas": ["áreas que precisam mais prática"],
                "motivationalTips": ["dicas motivacionais"]
            },
            "customizedPath": {
                "shortTerm": ["objetivos de curto prazo"],
                "mediumTerm": ["objetivos de médio prazo"],
                "longTerm": ["objetivos de longo prazo"]
            }
        }
        `;

        try {
            const response = await this.callGeminiAPI(patternPrompt);
            return this.parseExerciseResponse(response, 'Learning Analysis', 'advanced');
        } catch (error) {
            console.error('Erro ao analisar padrões de aprendizagem:', error);
            return {
                error: error.message,
                fallback: true,
                basicRecommendation: 'Continue praticando exercícios variados'
            };
        }
    }
}

module.exports = GeminiExerciseGenerator;