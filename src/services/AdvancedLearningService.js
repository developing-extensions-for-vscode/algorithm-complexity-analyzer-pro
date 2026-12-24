const fs = require('fs');
const path = require('path');

class AdvancedLearningService {
    constructor() {
        this.loadEnvironmentVariables();
        this.initializeLearningModules();
        this.setupProgressTracking();
        this.initializeAIPersonalization();
        this.loadUserPreferences();

        console.log('🎓 Advanced Learning Service inicializado com IA Google Gemini');
    }

    loadEnvironmentVariables() {
        try {
            const envPath = path.join(process.cwd(), '.env');
            if (fs.existsSync(envPath)) {
                const envContent = fs.readFileSync(envPath, 'utf8');
                const lines = envContent.split('\n');

                lines.forEach(line => {
                    const [key, value] = line.split('=');
                    if (key && value && !line.startsWith('#')) {
                        process.env[key.trim()] = value.trim().replace(/["']/g, '');
                    }
                });
            }
        } catch (error) {
            console.warn('Erro ao carregar variáveis de ambiente:', error.message);
        }
    }

    initializeLearningModules() {
        this.learningModules = {
            // 1. Basic Concepts - Conceitos fundamentais com IA adaptativa
            basicConcepts: {
                name: 'Basic Concepts',
                icon: '📚',
                description: 'Conceitos fundamentais de complexidade algorítmica com explicações adaptativas da IA',
                topics: [
                    'Big O Notation',
                    'Time Complexity',
                    'Space Complexity',
                    'Best, Average, Worst Cases',
                    'Common Complexity Classes',
                    'Algorithm Analysis',
                    'Data Structure Complexity',
                    'Optimization Strategies'
                ],
                difficulty: 'beginner',
                aiFeatures: ['adaptive_explanations', 'personalized_examples', 'real_time_questions']
            },

            // 2. Interactive Lessons - Lições interativas com simulações
            interactiveLessons: {
                name: 'Interactive Lessons',
                icon: '🎮',
                description: 'Lições interativas com simulações visuais e exercícios práticos',
                lessons: [
                    'Sorting Algorithm Visualization',
                    'Search Algorithm Comparison',
                    'Data Structure Operations',
                    'Recursive vs Iterative',
                    'Graph Traversal Algorithms',
                    'Dynamic Programming Concepts',
                    'Greedy Algorithm Strategies',
                    'Divide and Conquer Techniques'
                ],
                difficulty: 'intermediate',
                aiFeatures: ['interactive_simulations', 'step_by_step_guidance', 'mistake_correction']
            },

            // 3. Practice Exercises - Exercícios práticos com feedback IA
            practiceExercises: {
                name: 'Practice Exercises',
                icon: '💪',
                description: 'Exercícios práticos com feedback em tempo real da IA',
                categories: [
                    'Complexity Analysis',
                    'Algorithm Implementation',
                    'Code Optimization',
                    'Performance Prediction',
                    'Pattern Recognition',
                    'Problem Solving',
                    'Code Review',
                    'Architecture Design'
                ],
                difficulty: 'intermediate',
                aiFeatures: ['instant_feedback', 'hint_system', 'progress_adaptation']
            },

            // 4. Visualization Tools - Ferramentas de visualização avançadas
            visualizationTools: {
                name: 'Visualization Tools',
                icon: '📊',
                description: 'Ferramentas avançadas de visualização com análise IA',
                tools: [
                    'Algorithm Animation Studio',
                    'Complexity Graph Generator',
                    'Performance Comparison Charts',
                    'Memory Usage Visualizer',
                    'Execution Flow Diagrams',
                    '3D Data Structure Explorer',
                    'Interactive Complexity Calculator',
                    'Real-time Performance Monitor'
                ],
                difficulty: 'advanced',
                aiFeatures: ['dynamic_visualizations', 'custom_scenarios', 'predictive_analysis']
            },

            // 5. Progress & Achievements - Sistema de progresso gamificado
            progressAchievements: {
                name: 'Progress & Achievements',
                icon: '🏆',
                description: 'Sistema gamificado de progresso com conquistas IA-powered',
                features: [
                    'Learning Path Tracking',
                    'Skill Assessment',
                    'Achievement Badges',
                    'Performance Analytics',
                    'Competency Mapping',
                    'Learning Streaks',
                    'Peer Comparison',
                    'AI-Generated Challenges'
                ],
                difficulty: 'all_levels',
                aiFeatures: ['personalized_goals', 'adaptive_challenges', 'intelligent_recommendations']
            }
        };
    }

    setupProgressTracking() {
        this.progressData = {
            user: {
                level: 1,
                experience: 0,
                completedLessons: [],
                achievements: [],
                skillPoints: {
                    analysis: 0,
                    implementation: 0,
                    optimization: 0,
                    visualization: 0
                },
                learningPath: [],
                preferences: {
                    difficulty: 'adaptive',
                    pace: 'normal',
                    style: 'visual',
                    language: 'portuguese'
                }
            },
            statistics: {
                totalTime: 0,
                lessonsCompleted: 0,
                exercisesCompleted: 0,
                averageScore: 0,
                streakDays: 0,
                lastActivity: null
            }
        };
    }

    initializeAIPersonalization() {
        this.aiPersonalization = {
            learningStyle: 'adaptive', // visual, auditory, kinesthetic, reading
            difficultyLevel: 'auto',   // beginner, intermediate, advanced, auto
            pace: 'normal',            // slow, normal, fast, auto
            interests: [],             // areas of particular interest
            weakAreas: [],             // areas needing more focus
            strongAreas: [],           // areas of strength
            preferredExamples: 'real_world', // abstract, real_world, programming
            feedbackStyle: 'encouraging' // direct, encouraging, detailed
        };
    }

    loadUserPreferences() {
        // Carregar preferências salvas do usuário
        try {
            const prefsPath = path.join(process.cwd(), 'learning_preferences.json');
            if (fs.existsSync(prefsPath)) {
                const prefs = JSON.parse(fs.readFileSync(prefsPath, 'utf8'));
                this.progressData.user.preferences = { ...this.progressData.user.preferences, ...prefs };
            }
        } catch (error) {
            console.warn('Erro ao carregar preferências:', error.message);
        }
    }

    // Método principal para gerar conteúdo de Basic Concepts
    async generateBasicConcepts(topic, userLevel = 'beginner', locale = 'pt') {
        const prompt = this.buildBasicConceptsPrompt(topic, userLevel, locale);
        const response = await this.callGeminiAPI(prompt);
        return this.parseBasicConceptsResponse(response, locale);
    }

    buildBasicConceptsPrompt(topic, userLevel, locale) {
        const isPortuguese = locale === 'pt';

        if (isPortuguese) {
            return `Você é um professor expert em algoritmos e complexidade computacional. Crie uma explicação completa e didática sobre "${topic}" para um aluno de nível ${userLevel}.

INSTRUÇÕES ESPECÍFICAS:
1. **Explicação Conceitual**: Explique o conceito de forma clara e progressiva
2. **Exemplos Práticos**: Forneça exemplos do mundo real e de programação
3. **Visualização**: Descreva como visualizar o conceito
4. **Exercícios**: Sugira exercícios práticos para fixação
5. **Conexões**: Relacione com outros conceitos importantes
6. **Dicas**: Forneça dicas para memorização e compreensão

NÍVEL DE DIFICULDADE: ${userLevel}
- Se beginner: Use linguagem simples, analogias do dia a dia, exemplos básicos
- Se intermediate: Inclua detalhes técnicos, comparações, casos práticos
- Se advanced: Aborde aspectos matemáticos, otimizações, casos complexos

Responda em JSON estruturado:
{
  "concept": {
    "title": "${topic}",
    "definition": "Definição clara e concisa",
    "explanation": "Explicação detalhada e didática",
    "keyPoints": ["Ponto 1", "Ponto 2", "Ponto 3"]
  },
  "examples": {
    "realWorld": ["Exemplo do mundo real 1", "Exemplo 2"],
    "programming": [
      {
        "title": "Título do exemplo",
        "code": "código exemplo",
        "explanation": "explicação do código"
      }
    ]
  },
  "visualization": {
    "description": "Como visualizar este conceito",
    "steps": ["Passo 1", "Passo 2", "Passo 3"],
    "tools": ["Ferramenta 1", "Ferramenta 2"]
  },
  "exercises": [
    {
      "title": "Título do exercício",
      "description": "Descrição do que fazer",
      "difficulty": "easy|medium|hard",
      "solution": "Explicação da solução"
    }
  ],
  "connections": [
    {
      "concept": "Conceito relacionado",
      "relationship": "Como se relaciona"
    }
  ],
  "tips": [
    "Dica para memorização 1",
    "Dica para compreensão 2"
  ],
  "nextSteps": [
    "O que estudar em seguida",
    "Conceitos para aprofundar"
  ]
}`;
        } else {
            return `You are an expert professor in algorithms and computational complexity. Create a complete and didactic explanation about "${topic}" for a ${userLevel} level student.

SPECIFIC INSTRUCTIONS:
1. **Conceptual Explanation**: Explain the concept clearly and progressively
2. **Practical Examples**: Provide real-world and programming examples
3. **Visualization**: Describe how to visualize the concept
4. **Exercises**: Suggest practical exercises for learning
5. **Connections**: Relate to other important concepts
6. **Tips**: Provide tips for memorization and understanding

DIFFICULTY LEVEL: ${userLevel}
- If beginner: Use simple language, everyday analogies, basic examples
- If intermediate: Include technical details, comparisons, practical cases
- If advanced: Address mathematical aspects, optimizations, complex cases

Respond in structured JSON:
{
  "concept": {
    "title": "${topic}",
    "definition": "Clear and concise definition",
    "explanation": "Detailed and didactic explanation",
    "keyPoints": ["Point 1", "Point 2", "Point 3"]
  },
  "examples": {
    "realWorld": ["Real world example 1", "Example 2"],
    "programming": [
      {
        "title": "Example title",
        "code": "example code",
        "explanation": "code explanation"
      }
    ]
  },
  "visualization": {
    "description": "How to visualize this concept",
    "steps": ["Step 1", "Step 2", "Step 3"],
    "tools": ["Tool 1", "Tool 2"]
  },
  "exercises": [
    {
      "title": "Exercise title",
      "description": "What to do description",
      "difficulty": "easy|medium|hard",
      "solution": "Solution explanation"
    }
  ],
  "connections": [
    {
      "concept": "Related concept",
      "relationship": "How they relate"
    }
  ],
  "tips": [
    "Memorization tip 1",
    "Understanding tip 2"
  ],
  "nextSteps": [
    "What to study next",
    "Concepts to deepen"
  ]
}`;
        }
    }

    // Método para gerar lições interativas
    async generateInteractiveLesson(lessonType, userProgress, locale = 'pt') {
        const prompt = this.buildInteractiveLessonPrompt(lessonType, userProgress, locale);
        const response = await this.callGeminiAPI(prompt);
        return this.parseInteractiveLessonResponse(response, locale);
    }

    buildInteractiveLessonPrompt(lessonType, userProgress, locale) {
        const isPortuguese = locale === 'pt';

        if (isPortuguese) {
            return `Crie uma lição interativa completa sobre "${lessonType}" considerando o progresso do usuário: ${JSON.stringify(userProgress)}.

OBJETIVO: Criar uma experiência de aprendizado interativa e envolvente

COMPONENTES OBRIGATÓRIOS:
1. **Introdução Motivacional**: Por que este tópico é importante
2. **Demonstração Interativa**: Simulação passo a passo
3. **Exercícios Práticos**: Atividades hands-on
4. **Checkpoints**: Verificações de compreensão
5. **Desafios**: Problemas para aplicar o conhecimento
6. **Reflexão**: Perguntas para consolidar o aprendizado

Responda em JSON:
{
  "lesson": {
    "title": "${lessonType}",
    "duration": "tempo estimado em minutos",
    "difficulty": "beginner|intermediate|advanced",
    "objectives": ["Objetivo 1", "Objetivo 2"],
    "prerequisites": ["Pré-requisito 1", "Pré-requisito 2"]
  },
  "introduction": {
    "motivation": "Por que estudar isso",
    "realWorldApplication": "Aplicação prática",
    "overview": "Visão geral da lição"
  },
  "interactiveDemo": {
    "scenario": "Cenário da demonstração",
    "steps": [
      {
        "stepNumber": 1,
        "title": "Título do passo",
        "action": "O que fazer",
        "explanation": "Por que fazer",
        "visualization": "Como visualizar"
      }
    ]
  },
  "practicalExercises": [
    {
      "title": "Título do exercício",
      "type": "coding|analysis|design",
      "instructions": "Instruções detalhadas",
      "startingCode": "código inicial se aplicável",
      "expectedOutput": "resultado esperado",
      "hints": ["Dica 1", "Dica 2"]
    }
  ],
  "checkpoints": [
    {
      "question": "Pergunta de verificação",
      "type": "multiple_choice|true_false|open_ended",
      "options": ["Opção A", "Opção B", "Opção C"],
      "correctAnswer": "resposta correta",
      "explanation": "explicação da resposta"
    }
  ],
  "challenges": [
    {
      "title": "Título do desafio",
      "description": "Descrição do problema",
      "difficulty": "easy|medium|hard",
      "timeLimit": "tempo limite em minutos",
      "evaluation": "Como será avaliado"
    }
  ],
  "reflection": {
    "questions": ["Pergunta reflexiva 1", "Pergunta 2"],
    "summary": "Resumo dos pontos principais",
    "nextSteps": "Próximos passos sugeridos"
  }
}`;
        } else {
            return `Create a complete interactive lesson about "${lessonType}" considering user progress: ${JSON.stringify(userProgress)}.

OBJECTIVE: Create an interactive and engaging learning experience

REQUIRED COMPONENTS:
1. **Motivational Introduction**: Why this topic is important
2. **Interactive Demonstration**: Step-by-step simulation
3. **Practical Exercises**: Hands-on activities
4. **Checkpoints**: Comprehension checks
5. **Challenges**: Problems to apply knowledge
6. **Reflection**: Questions to consolidate learning

Respond in JSON:
{
  "lesson": {
    "title": "${lessonType}",
    "duration": "estimated time in minutes",
    "difficulty": "beginner|intermediate|advanced",
    "objectives": ["Objective 1", "Objective 2"],
    "prerequisites": ["Prerequisite 1", "Prerequisite 2"]
  },
  "introduction": {
    "motivation": "Why study this",
    "realWorldApplication": "Practical application",
    "overview": "Lesson overview"
  },
  "interactiveDemo": {
    "scenario": "Demonstration scenario",
    "steps": [
      {
        "stepNumber": 1,
        "title": "Step title",
        "action": "What to do",
        "explanation": "Why to do it",
        "visualization": "How to visualize"
      }
    ]
  },
  "practicalExercises": [
    {
      "title": "Exercise title",
      "type": "coding|analysis|design",
      "instructions": "Detailed instructions",
      "startingCode": "initial code if applicable",
      "expectedOutput": "expected result",
      "hints": ["Hint 1", "Hint 2"]
    }
  ],
  "checkpoints": [
    {
      "question": "Verification question",
      "type": "multiple_choice|true_false|open_ended",
      "options": ["Option A", "Option B", "Option C"],
      "correctAnswer": "correct answer",
      "explanation": "answer explanation"
    }
  ],
  "challenges": [
    {
      "title": "Challenge title",
      "description": "Problem description",
      "difficulty": "easy|medium|hard",
      "timeLimit": "time limit in minutes",
      "evaluation": "How it will be evaluated"
    }
  ],
  "reflection": {
    "questions": ["Reflective question 1", "Question 2"],
    "summary": "Summary of main points",
    "nextSteps": "Suggested next steps"
  }
}`;
        }
    }

    // Método para gerar exercícios práticos
    async generatePracticeExercise(category, difficulty, userSkills, locale = 'pt') {
        const prompt = this.buildPracticeExercisePrompt(category, difficulty, userSkills, locale);
        const response = await this.callGeminiAPI(prompt);
        return this.parsePracticeExerciseResponse(response, locale);
    }

    buildPracticeExercisePrompt(category, difficulty, userSkills, locale) {
        const isPortuguese = locale === 'pt';

        if (isPortuguese) {
            return `Gere um exercício prático desafiador para a categoria "${category}" com dificuldade "${difficulty}".

PERFIL DO USUÁRIO: ${JSON.stringify(userSkills)}

REQUISITOS DO EXERCÍCIO:
1. **Problema Real**: Baseado em situações práticas
2. **Múltiplas Soluções**: Permita diferentes abordagens
3. **Feedback Inteligente**: Sistema de dicas progressivas
4. **Avaliação Automática**: Critérios claros de avaliação
5. **Extensões**: Variações para aprofundamento

Responda em JSON:
{
  "exercise": {
    "title": "Título envolvente do exercício",
    "category": "${category}",
    "difficulty": "${difficulty}",
    "estimatedTime": "tempo em minutos",
    "tags": ["tag1", "tag2", "tag3"]
  },
  "problem": {
    "context": "Contexto do problema real",
    "statement": "Enunciado claro do problema",
    "constraints": ["Restrição 1", "Restrição 2"],
    "inputFormat": "Formato da entrada",
    "outputFormat": "Formato da saída",
    "examples": [
      {
        "input": "exemplo de entrada",
        "output": "exemplo de saída",
        "explanation": "explicação do exemplo"
      }
    ]
  },
  "solutions": {
    "approaches": [
      {
        "name": "Abordagem 1",
        "complexity": "O(...)",
        "description": "Descrição da abordagem",
        "pseudocode": "pseudocódigo",
        "pros": ["Vantagem 1", "Vantagem 2"],
        "cons": ["Desvantagem 1", "Desvantagem 2"]
      }
    ],
    "optimal": {
      "approach": "Melhor abordagem",
      "code": "código da solução ótima",
      "explanation": "explicação detalhada"
    }
  },
  "hints": {
    "progressive": [
      {
        "level": 1,
        "hint": "Dica inicial sutil",
        "revealAfter": "5 minutos"
      },
      {
        "level": 2,
        "hint": "Dica mais específica",
        "revealAfter": "10 minutos"
      }
    ],
    "conceptual": [
      "Conceito relevante 1",
      "Conceito relevante 2"
    ]
  },
  "evaluation": {
    "criteria": [
      {
        "aspect": "Correção",
        "weight": 40,
        "description": "Solução produz saída correta"
      },
      {
        "aspect": "Eficiência",
        "weight": 30,
        "description": "Complexidade temporal adequada"
      },
      {
        "aspect": "Clareza",
        "weight": 20,
        "description": "Código limpo e bem estruturado"
      },
      {
        "aspect": "Criatividade",
        "weight": 10,
        "description": "Abordagem inovadora ou elegante"
      }
    ],
    "testCases": [
      {
        "input": "caso de teste 1",
        "expectedOutput": "saída esperada 1",
        "isHidden": false
      }
    ]
  },
  "extensions": [
    {
      "title": "Extensão 1",
      "description": "Como expandir o problema",
      "difficulty": "increased_difficulty"
    }
  ],
  "learningObjectives": [
    "Objetivo de aprendizado 1",
    "Objetivo de aprendizado 2"
  ]
}`;
        } else {
            return `Generate a challenging practical exercise for category "${category}" with difficulty "${difficulty}".

USER PROFILE: ${JSON.stringify(userSkills)}

EXERCISE REQUIREMENTS:
1. **Real Problem**: Based on practical situations
2. **Multiple Solutions**: Allow different approaches
3. **Intelligent Feedback**: Progressive hint system
4. **Automatic Evaluation**: Clear evaluation criteria
5. **Extensions**: Variations for deepening

Respond in JSON:
{
  "exercise": {
    "title": "Engaging exercise title",
    "category": "${category}",
    "difficulty": "${difficulty}",
    "estimatedTime": "time in minutes",
    "tags": ["tag1", "tag2", "tag3"]
  },
  "problem": {
    "context": "Real problem context",
    "statement": "Clear problem statement",
    "constraints": ["Constraint 1", "Constraint 2"],
    "inputFormat": "Input format",
    "outputFormat": "Output format",
    "examples": [
      {
        "input": "example input",
        "output": "example output",
        "explanation": "example explanation"
      }
    ]
  },
  "solutions": {
    "approaches": [
      {
        "name": "Approach 1",
        "complexity": "O(...)",
        "description": "Approach description",
        "pseudocode": "pseudocode",
        "pros": ["Advantage 1", "Advantage 2"],
        "cons": ["Disadvantage 1", "Disadvantage 2"]
      }
    ],
    "optimal": {
      "approach": "Best approach",
      "code": "optimal solution code",
      "explanation": "detailed explanation"
    }
  },
  "hints": {
    "progressive": [
      {
        "level": 1,
        "hint": "Initial subtle hint",
        "revealAfter": "5 minutes"
      },
      {
        "level": 2,
        "hint": "More specific hint",
        "revealAfter": "10 minutes"
      }
    ],
    "conceptual": [
      "Relevant concept 1",
      "Relevant concept 2"
    ]
  },
  "evaluation": {
    "criteria": [
      {
        "aspect": "Correctness",
        "weight": 40,
        "description": "Solution produces correct output"
      },
      {
        "aspect": "Efficiency",
        "weight": 30,
        "description": "Adequate time complexity"
      },
      {
        "aspect": "Clarity",
        "weight": 20,
        "description": "Clean and well-structured code"
      },
      {
        "aspect": "Creativity",
        "weight": 10,
        "description": "Innovative or elegant approach"
      }
    ],
    "testCases": [
      {
        "input": "test case 1",
        "expectedOutput": "expected output 1",
        "isHidden": false
      }
    ]
  },
  "extensions": [
    {
      "title": "Extension 1",
      "description": "How to expand the problem",
      "difficulty": "increased_difficulty"
    }
  ],
  "learningObjectives": [
    "Learning objective 1",
    "Learning objective 2"
  ]
}`;
        }
    }

    // Método para gerar ferramentas de visualização
    async generateVisualizationTool(toolType, complexity, userLevel, locale = 'pt') {
        const prompt = this.buildVisualizationToolPrompt(toolType, complexity, userLevel, locale);
        const response = await this.callGeminiAPI(prompt);
        return this.parseVisualizationToolResponse(response, locale);
    }

    buildVisualizationToolPrompt(toolType, complexity, userLevel, locale) {
        const isPortuguese = locale === 'pt';

        if (isPortuguese) {
            return `Crie uma ferramenta de visualização interativa para "${toolType}" focada em complexidade "${complexity}" para usuário nível "${userLevel}".

OBJETIVO: Tornar conceitos abstratos em visualizações concretas e interativas

ESPECIFICAÇÕES:
1. **Visualização Dinâmica**: Animações e interações em tempo real
2. **Controles Intuitivos**: Interface fácil de usar
3. **Explicações Contextuais**: Tooltips e explicações durante a visualização
4. **Cenários Múltiplos**: Diferentes casos para explorar
5. **Análise Comparativa**: Comparar diferentes abordagens

Responda em JSON:
{
  "tool": {
    "name": "${toolType}",
    "type": "visualization",
    "complexity": "${complexity}",
    "targetLevel": "${userLevel}",
    "category": "algorithm|data_structure|performance|analysis"
  },
  "interface": {
    "layout": "Descrição do layout da interface",
    "controls": [
      {
        "name": "Nome do controle",
        "type": "slider|button|dropdown|input",
        "purpose": "Finalidade do controle",
        "range": "valores possíveis"
      }
    ],
    "visualArea": {
      "type": "canvas|svg|webgl",
      "dimensions": "largura x altura",
      "features": ["feature1", "feature2"]
    }
  },
  "visualization": {
    "elements": [
      {
        "name": "Elemento visual",
        "representation": "Como é representado",
        "color": "esquema de cores",
        "animation": "tipo de animação"
      }
    ],
    "interactions": [
      {
        "action": "Ação do usuário",
        "response": "Resposta visual",
        "purpose": "Objetivo educacional"
      }
    ]
  },
  "scenarios": [
    {
      "name": "Cenário 1",
      "description": "Descrição do cenário",
      "parameters": {
        "param1": "valor1",
        "param2": "valor2"
      },
      "expectedBehavior": "Comportamento esperado",
      "learningPoint": "O que ensina"
    }
  ],
  "features": {
    "stepByStep": {
      "enabled": true,
      "description": "Execução passo a passo",
      "benefits": "Benefícios educacionais"
    },
    "speedControl": {
      "enabled": true,
      "speeds": ["0.5x", "1x", "2x", "5x"],
      "purpose": "Controle de velocidade"
    },
    "comparison": {
      "enabled": true,
      "compareWith": ["Algoritmo A", "Algoritmo B"],
      "metrics": ["tempo", "memória", "operações"]
    }
  },
  "educational": {
    "concepts": ["Conceito principal 1", "Conceito 2"],
    "objectives": ["Objetivo 1", "Objetivo 2"],
    "assessments": [
      {
        "question": "Pergunta para verificar compreensão",
        "type": "observation|prediction|analysis",
        "correctAnswer": "Resposta esperada"
      }
    ]
  },
  "implementation": {
    "technologies": ["HTML5", "CSS3", "JavaScript", "WebGL"],
    "libraries": ["D3.js", "Three.js", "outros"],
    "complexity": "Complexidade de implementação",
    "estimatedTime": "Tempo estimado de desenvolvimento"
  }
}`;
        } else {
            return `Create an interactive visualization tool for "${toolType}" focused on complexity "${complexity}" for user level "${userLevel}".

OBJECTIVE: Turn abstract concepts into concrete and interactive visualizations

SPECIFICATIONS:
1. **Dynamic Visualization**: Real-time animations and interactions
2. **Intuitive Controls**: Easy-to-use interface
3. **Contextual Explanations**: Tooltips and explanations during visualization
4. **Multiple Scenarios**: Different cases to explore
5. **Comparative Analysis**: Compare different approaches

Respond in JSON:
{
  "tool": {
    "name": "${toolType}",
    "type": "visualization",
    "complexity": "${complexity}",
    "targetLevel": "${userLevel}",
    "category": "algorithm|data_structure|performance|analysis"
  },
  "interface": {
    "layout": "Interface layout description",
    "controls": [
      {
        "name": "Control name",
        "type": "slider|button|dropdown|input",
        "purpose": "Control purpose",
        "range": "possible values"
      }
    ],
    "visualArea": {
      "type": "canvas|svg|webgl",
      "dimensions": "width x height",
      "features": ["feature1", "feature2"]
    }
  },
  "visualization": {
    "elements": [
      {
        "name": "Visual element",
        "representation": "How it's represented",
        "color": "color scheme",
        "animation": "animation type"
      }
    ],
    "interactions": [
      {
        "action": "User action",
        "response": "Visual response",
        "purpose": "Educational objective"
      }
    ]
  },
  "scenarios": [
    {
      "name": "Scenario 1",
      "description": "Scenario description",
      "parameters": {
        "param1": "value1",
        "param2": "value2"
      },
      "expectedBehavior": "Expected behavior",
      "learningPoint": "What it teaches"
    }
  ],
  "features": {
    "stepByStep": {
      "enabled": true,
      "description": "Step-by-step execution",
      "benefits": "Educational benefits"
    },
    "speedControl": {
      "enabled": true,
      "speeds": ["0.5x", "1x", "2x", "5x"],
      "purpose": "Speed control"
    },
    "comparison": {
      "enabled": true,
      "compareWith": ["Algorithm A", "Algorithm B"],
      "metrics": ["time", "memory", "operations"]
    }
  },
  "educational": {
    "concepts": ["Main concept 1", "Concept 2"],
    "objectives": ["Objective 1", "Objective 2"],
    "assessments": [
      {
        "question": "Question to verify understanding",
        "type": "observation|prediction|analysis",
        "correctAnswer": "Expected answer"
      }
    ]
  },
  "implementation": {
    "technologies": ["HTML5", "CSS3", "JavaScript", "WebGL"],
    "libraries": ["D3.js", "Three.js", "others"],
    "complexity": "Implementation complexity",
    "estimatedTime": "Estimated development time"
  }
}`;
        }
    }

    // Método para análise de progresso e conquistas
    async analyzeProgressAndAchievements(userId, activityData, locale = 'pt') {
        const prompt = this.buildProgressAnalysisPrompt(userId, activityData, locale);
        const response = await this.callGeminiAPI(prompt);
        return this.parseProgressAnalysisResponse(response, locale);
    }

    buildProgressAnalysisPrompt(userId, activityData, locale) {
        const isPortuguese = locale === 'pt';

        if (isPortuguese) {
            return `Analise o progresso de aprendizado do usuário e gere conquistas personalizadas.

DADOS DO USUÁRIO: ${JSON.stringify(activityData)}

ANÁLISE REQUERIDA:
1. **Padrões de Aprendizado**: Identificar tendências e preferências
2. **Pontos Fortes**: Áreas onde o usuário se destaca
3. **Áreas de Melhoria**: Conceitos que precisam de reforço
4. **Conquistas Desbloqueadas**: Badges e marcos alcançados
5. **Próximos Objetivos**: Metas personalizadas
6. **Recomendações**: Sugestões de estudo

Responda em JSON:
{
  "analysis": {
    "learningProfile": {
      "style": "visual|auditory|kinesthetic|mixed",
      "pace": "slow|normal|fast",
      "preferences": ["preferência1", "preferência2"],
      "motivation": "achievement|knowledge|challenge|social"
    },
    "performance": {
      "overallScore": "score de 0-100",
      "strengths": ["força1", "força2"],
      "weaknesses": ["fraqueza1", "fraqueza2"],
      "improvement": "porcentagem de melhoria",
      "consistency": "regularidade de estudos"
    }
  },
  "achievements": {
    "unlocked": [
      {
        "id": "achievement_id",
        "name": "Nome da conquista",
        "description": "Descrição da conquista",
        "icon": "ícone ou emoji",
        "category": "learning|performance|consistency|mastery",
        "rarity": "common|rare|epic|legendary",
        "unlockedAt": "timestamp",
        "requirements": "O que foi necessário fazer"
      }
    ],
    "progress": [
      {
        "id": "progress_achievement_id",
        "name": "Conquista em progresso",
        "currentProgress": 75,
        "totalRequired": 100,
        "description": "O que falta para desbloquear"
      }
    ]
  },
  "skills": {
    "mastered": ["habilidade1", "habilidade2"],
    "developing": [
      {
        "skill": "habilidade em desenvolvimento",
        "level": "level atual de 0-5",
        "progress": "progresso em porcentagem"
      }
    ],
    "recommended": ["próxima habilidade", "habilidade avançada"]
  },
  "goals": {
    "shortTerm": [
      {
        "goal": "Meta de curto prazo",
        "timeframe": "1-2 semanas",
        "actions": ["ação1", "ação2"],
        "reward": "recompensa ao completar"
      }
    ],
    "longTerm": [
      {
        "goal": "Meta de longo prazo",
        "timeframe": "1-3 meses",
        "milestones": ["marco1", "marco2"],
        "benefits": "benefícios ao alcançar"
      }
    ]
  },
  "recommendations": {
    "studyPath": [
      {
        "topic": "Próximo tópico recomendado",
        "reason": "Por que é recomendado",
        "difficulty": "easy|medium|hard",
        "estimatedTime": "tempo estimado"
      }
    ],
    "activities": [
      {
        "type": "practice|lesson|visualization|challenge",
        "title": "Título da atividade",
        "description": "Descrição da atividade",
        "priority": "high|medium|low"
      }
    ]
  },
  "insights": [
    "Insight 1 sobre o aprendizado do usuário",
    "Insight 2 sobre padrões identificados"
  ]
}`;
        } else {
            return `Analyze user learning progress and generate personalized achievements.

USER DATA: ${JSON.stringify(activityData)}

REQUIRED ANALYSIS:
1. **Learning Patterns**: Identify trends and preferences
2. **Strengths**: Areas where user excels
3. **Improvement Areas**: Concepts needing reinforcement
4. **Unlocked Achievements**: Badges and milestones reached
5. **Next Objectives**: Personalized goals
6. **Recommendations**: Study suggestions

Respond in JSON:
{
  "analysis": {
    "learningProfile": {
      "style": "visual|auditory|kinesthetic|mixed",
      "pace": "slow|normal|fast",
      "preferences": ["preference1", "preference2"],
      "motivation": "achievement|knowledge|challenge|social"
    },
    "performance": {
      "overallScore": "score from 0-100",
      "strengths": ["strength1", "strength2"],
      "weaknesses": ["weakness1", "weakness2"],
      "improvement": "improvement percentage",
      "consistency": "study regularity"
    }
  },
  "achievements": {
    "unlocked": [
      {
        "id": "achievement_id",
        "name": "Achievement name",
        "description": "Achievement description",
        "icon": "icon or emoji",
        "category": "learning|performance|consistency|mastery",
        "rarity": "common|rare|epic|legendary",
        "unlockedAt": "timestamp",
        "requirements": "What was needed to achieve"
      }
    ],
    "progress": [
      {
        "id": "progress_achievement_id",
        "name": "Achievement in progress",
        "currentProgress": 75,
        "totalRequired": 100,
        "description": "What's missing to unlock"
      }
    ]
  },
  "skills": {
    "mastered": ["skill1", "skill2"],
    "developing": [
      {
        "skill": "skill in development",
        "level": "current level 0-5",
        "progress": "progress percentage"
      }
    ],
    "recommended": ["next skill", "advanced skill"]
  },
  "goals": {
    "shortTerm": [
      {
        "goal": "Short-term goal",
        "timeframe": "1-2 weeks",
        "actions": ["action1", "action2"],
        "reward": "reward upon completion"
      }
    ],
    "longTerm": [
      {
        "goal": "Long-term goal",
        "timeframe": "1-3 months",
        "milestones": ["milestone1", "milestone2"],
        "benefits": "benefits when achieved"
      }
    ]
  },
  "recommendations": {
    "studyPath": [
      {
        "topic": "Next recommended topic",
        "reason": "Why it's recommended",
        "difficulty": "easy|medium|hard",
        "estimatedTime": "estimated time"
      }
    ],
    "activities": [
      {
        "type": "practice|lesson|visualization|challenge",
        "title": "Activity title",
        "description": "Activity description",
        "priority": "high|medium|low"
      }
    ]
  },
  "insights": [
    "Insight 1 about user learning",
    "Insight 2 about identified patterns"
  ]
}`;
        }
    }

    // Chamada para API do Gemini
    async callGeminiAPI(prompt) {
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            throw new Error('GEMINI_API_KEY não encontrada no arquivo .env');
        }

        try {
            const https = require('https');

            const requestData = JSON.stringify({
                contents: [{
                    parts: [{
                        text: prompt
                    }]
                }],
                generationConfig: {
                    temperature: 0.3,
                    topK: 40,
                    topP: 0.95,
                    maxOutputTokens: 8192
                }
            });

            const options = {
                hostname: 'generativelanguage.googleapis.com',
                port: 443,
                path: `/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`,
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Content-Length': Buffer.byteLength(requestData)
                }
            };

            return new Promise((resolve, reject) => {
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
                            reject(error);
                        }
                    });
                });

                req.on('error', (error) => {
                    reject(error);
                });

                req.write(requestData);
                req.end();
            });

        } catch (error) {
            console.error('Erro na chamada da API Gemini:', error);
            throw error;
        }
    }

    // Métodos de parsing
    parseBasicConceptsResponse(response, locale) {
        try {
            if (response?.candidates?.[0]?.content?.parts?.[0]?.text) {
                const text = response.candidates[0].content.parts[0].text;
                return JSON.parse(text.replace(/```json\n?|\n?```/g, ''));
            }
        } catch (error) {
            console.warn('Erro ao parsear Basic Concepts:', error);
        }
        return this.getFallbackBasicConcepts(locale);
    }

    parseInteractiveLessonResponse(response, locale) {
        try {
            if (response?.candidates?.[0]?.content?.parts?.[0]?.text) {
                const text = response.candidates[0].content.parts[0].text;
                return JSON.parse(text.replace(/```json\n?|\n?```/g, ''));
            }
        } catch (error) {
            console.warn('Erro ao parsear Interactive Lesson:', error);
        }
        return this.getFallbackInteractiveLesson(locale);
    }

    parsePracticeExerciseResponse(response, locale) {
        try {
            if (response?.candidates?.[0]?.content?.parts?.[0]?.text) {
                const text = response.candidates[0].content.parts[0].text;
                return JSON.parse(text.replace(/```json\n?|\n?```/g, ''));
            }
        } catch (error) {
            console.warn('Erro ao parsear Practice Exercise:', error);
        }
        return this.getFallbackPracticeExercise(locale);
    }

    parseVisualizationToolResponse(response, locale) {
        try {
            if (response?.candidates?.[0]?.content?.parts?.[0]?.text) {
                const text = response.candidates[0].content.parts[0].text;
                return JSON.parse(text.replace(/```json\n?|\n?```/g, ''));
            }
        } catch (error) {
            console.warn('Erro ao parsear Visualization Tool:', error);
        }
        return this.getFallbackVisualizationTool(locale);
    }

    parseProgressAnalysisResponse(response, locale) {
        try {
            if (response?.candidates?.[0]?.content?.parts?.[0]?.text) {
                const text = response.candidates[0].content.parts[0].text;
                return JSON.parse(text.replace(/```json\n?|\n?```/g, ''));
            }
        } catch (error) {
            console.warn('Erro ao parsear Progress Analysis:', error);
        }
        return this.getFallbackProgressAnalysis(locale);
    }

    // Métodos de fallback
    getFallbackBasicConcepts(locale) {
        const isPortuguese = locale === 'pt';
        return {
            concept: {
                title: isPortuguese ? 'Conceito Básico' : 'Basic Concept',
                definition: isPortuguese ? 'Definição básica do conceito' : 'Basic concept definition',
                explanation: isPortuguese ? 'Explicação detalhada será gerada' : 'Detailed explanation will be generated',
                keyPoints: [
                    isPortuguese ? 'Ponto principal 1' : 'Main point 1',
                    isPortuguese ? 'Ponto principal 2' : 'Main point 2'
                ]
            },
            examples: {
                realWorld: [isPortuguese ? 'Exemplo do mundo real' : 'Real world example'],
                programming: [{
                    title: isPortuguese ? 'Exemplo de código' : 'Code example',
                    code: '// Código de exemplo\nconsole.log("Hello, World!");',
                    explanation: isPortuguese ? 'Explicação do código' : 'Code explanation'
                }]
            }
        };
    }

    getFallbackInteractiveLesson(locale) {
        const isPortuguese = locale === 'pt';
        return {
            lesson: {
                title: isPortuguese ? 'Lição Interativa' : 'Interactive Lesson',
                duration: '30 minutos',
                difficulty: 'beginner',
                objectives: [isPortuguese ? 'Compreender conceitos básicos' : 'Understand basic concepts']
            },
            introduction: {
                motivation: isPortuguese ? 'Motivação para aprender' : 'Motivation to learn',
                overview: isPortuguese ? 'Visão geral da lição' : 'Lesson overview'
            }
        };
    }

    getFallbackPracticeExercise(locale) {
        const isPortuguese = locale === 'pt';
        return {
            exercise: {
                title: isPortuguese ? 'Exercício Prático' : 'Practice Exercise',
                category: 'general',
                difficulty: 'medium',
                estimatedTime: '20 minutos'
            },
            problem: {
                context: isPortuguese ? 'Contexto do problema' : 'Problem context',
                statement: isPortuguese ? 'Enunciado do problema' : 'Problem statement'
            }
        };
    }

    getFallbackVisualizationTool(locale) {
        const isPortuguese = locale === 'pt';
        return {
            tool: {
                name: isPortuguese ? 'Ferramenta de Visualização' : 'Visualization Tool',
                type: 'visualization',
                category: 'algorithm'
            },
            interface: {
                layout: isPortuguese ? 'Layout da interface' : 'Interface layout',
                controls: []
            }
        };
    }

    getFallbackProgressAnalysis(locale) {
        const isPortuguese = locale === 'pt';
        return {
            analysis: {
                learningProfile: {
                    style: 'mixed',
                    pace: 'normal',
                    motivation: 'knowledge'
                },
                performance: {
                    overallScore: '75',
                    strengths: [isPortuguese ? 'Análise conceitual' : 'Conceptual analysis'],
                    weaknesses: [isPortuguese ? 'Implementação prática' : 'Practical implementation']
                }
            },
            achievements: {
                unlocked: [],
                progress: []
            }
        };
    }

    // Métodos utilitários
    updateUserProgress(userId, activityType, data) {
        // Atualizar progresso do usuário
        const activity = {
            timestamp: new Date().toISOString(),
            type: activityType,
            data: data
        };

        if (!this.progressData.user.learningPath) {
            this.progressData.user.learningPath = [];
        }

        this.progressData.user.learningPath.push(activity);
        this.saveUserProgress();
    }

    saveUserProgress() {
        try {
            const progressPath = path.join(process.cwd(), 'user_progress.json');
            fs.writeFileSync(progressPath, JSON.stringify(this.progressData, null, 2));
        } catch (error) {
            console.warn('Erro ao salvar progresso:', error.message);
        }
    }

    getUserStatistics() {
        return {
            ...this.progressData.statistics,
            totalActivities: this.progressData.user.learningPath?.length || 0,
            currentLevel: this.progressData.user.level,
            experience: this.progressData.user.experience,
            achievements: this.progressData.user.achievements.length
        };
    }
}

module.exports = AdvancedLearningService;