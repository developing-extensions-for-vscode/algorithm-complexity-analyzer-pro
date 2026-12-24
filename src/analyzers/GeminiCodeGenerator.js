const { chaveGemini } = require('../config/chave');
const https = require('https');
const environmentConfig = require('../config/environment');

class GeminiCodeGenerator {
    constructor() {
        this.GEMINI_API_KEY = chaveGemini();
        this.GEMINI_API_URL = environmentConfig.GEMINI_API_URL;

        // Complexidades e suas características
        this.complexities = {
            'O(1)': {
                name: 'Constant Time',
                description: 'Operations that always take the same amount of time',
                examples: ['Array access', 'Hash table lookup', 'Simple arithmetic']
            },
            'O(log n)': {
                name: 'Logarithmic Time',
                description: 'Operations that halve the problem size each step',
                examples: ['Binary search', 'Tree traversal', 'Divide and conquer']
            },
            'O(n)': {
                name: 'Linear Time',
                description: 'Operations that scale directly with input size',
                examples: ['Linear search', 'Single loop', 'Array traversal']
            },
            'O(n log n)': {
                name: 'Linearithmic Time',
                description: 'Efficient sorting algorithms',
                examples: ['Merge sort', 'Quick sort', 'Heap sort']
            },
            'O(n^2)': {
                name: 'Quadratic Time',
                description: 'Nested loops over the input',
                examples: ['Bubble sort', 'Selection sort', 'Nested iteration']
            },
            'O(n^3)': {
                name: 'Cubic Time',
                description: 'Triple nested loops',
                examples: ['Matrix multiplication', 'Floyd-Warshall', 'Triple loops']
            },
            'O(2^n)': {
                name: 'Exponential Time',
                description: 'Solutions that try all possibilities',
                examples: ['Recursive Fibonacci', 'Subset generation', 'Brute force']
            },
            'O(n!)': {
                name: 'Factorial Time',
                description: 'Algorithms that generate all permutations',
                examples: ['Traveling salesman', 'All permutations', 'Brute force optimization']
            }
        };

        // Linguagens suportadas
        this.languages = {
            'javascript': {
                name: 'JavaScript',
                extension: '.js',
                syntax: 'javascript',
                features: ['ES6+', 'Async/Await', 'Modern syntax']
            },
            'typescript': {
                name: 'TypeScript',
                extension: '.ts',
                syntax: 'typescript',
                features: ['Type safety', 'Interfaces', 'Generics']
            },
            'python': {
                name: 'Python',
                extension: '.py',
                syntax: 'python',
                features: ['List comprehensions', 'Generators', 'Clean syntax']
            },
            'java': {
                name: 'Java',
                extension: '.java',
                syntax: 'java',
                features: ['Object-oriented', 'Collections', 'Streams']
            },
            'cpp': {
                name: 'C++',
                extension: '.cpp',
                syntax: 'cpp',
                features: ['STL', 'Templates', 'Performance']
            },
            'go': {
                name: 'Go',
                extension: '.go',
                syntax: 'go',
                features: ['Goroutines', 'Channels', 'Simplicity']
            },
            'rust': {
                name: 'Rust',
                extension: '.rs',
                syntax: 'rust',
                features: ['Memory safety', 'Zero-cost abstractions', 'Performance']
            },
            'csharp': {
                name: 'C#',
                extension: '.cs',
                syntax: 'csharp',
                features: ['LINQ', 'Generics', '.NET ecosystem']
            }
        };
    }

    async generateCodeExamples(complexity, language, problemType = 'general') {
        try {
            const prompt = this.createCodeGenerationPrompt(complexity, language, problemType);
            const geminiResponse = await this.callGeminiAPI(prompt);
            return this.parseCodeResponse(geminiResponse, complexity, language);
        } catch (error) {
            console.error('Erro na geração de código com Gemini AI:', error);
            return this.getFallbackCodeExamples(complexity, language);
        }
    }

    createCodeGenerationPrompt(complexity, language, problemType) {
        const complexityInfo = this.complexities[complexity];
        const languageInfo = this.languages[language];

        return `
Você é um especialista em algoritmos e programação. Gere exemplos de código COMPLETOS e FUNCIONAIS para a complexidade ${complexity} em ${languageInfo.name}.

COMPLEXIDADE ALVO: ${complexity} (${complexityInfo.name})
DESCRIÇÃO: ${complexityInfo.description}
LINGUAGEM: ${languageInfo.name}
CARACTERÍSTICAS: ${languageInfo.features.join(', ')}

Retorne APENAS um objeto JSON válido com a seguinte estrutura:
{
    "complexity": "${complexity}",
    "language": "${language}",
    "examples": [
        {
            "title": "Nome do Algoritmo",
            "description": "Descrição detalhada do que faz",
            "code": "Código completo e funcional",
            "explanation": "Explicação linha por linha da complexidade",
            "useCase": "Quando usar este algoritmo",
            "inputExample": "Exemplo de entrada",
            "outputExample": "Exemplo de saída esperada",
            "timeComplexity": "${complexity}",
            "spaceComplexity": "O(...)",
            "difficulty": "Beginner|Intermediate|Advanced",
            "tags": ["tag1", "tag2", "tag3"]
        }
    ],
    "comparisons": [
        {
            "alternative": "Nome do algoritmo alternativo",
            "complexity": "O(...)",
            "pros": ["Vantagem 1", "Vantagem 2"],
            "cons": ["Desvantagem 1", "Desvantagem 2"],
            "whenToUse": "Quando usar esta alternativa"
        }
    ],
    "optimizationTips": [
        "Dica específica de otimização 1",
        "Dica específica de otimização 2"
    ],
    "commonMistakes": [
        "Erro comum 1 e como evitar",
        "Erro comum 2 e como evitar"
    ],
    "relatedPatterns": [
        "Padrão relacionado 1",
        "Padrão relacionado 2"
    ]
}

REQUISITOS ESPECÍFICOS:
1. Gere 3-5 exemplos DIFERENTES para a complexidade ${complexity}
2. Código deve ser COMPLETO, FUNCIONAL e bem documentado
3. Use idiomas e recursos específicos de ${languageInfo.name}
4. Inclua casos de teste quando apropriado
5. Código deve ser production-ready, não pseudo-código
6. Explique POR QUE a complexidade é ${complexity}
7. Mostre variações (melhor/médio/pior caso) quando relevante
8. Use nomenclatura e convenções da linguagem ${languageInfo.name}

EXEMPLOS DEVEM INCLUIR:
- Algoritmo básico que demonstra a complexidade
- Versão otimizada quando possível
- Caso de uso real/prático
- Implementação com estruturas de dados adequadas
- Testes unitários básicos quando apropriado

Retorne APENAS o JSON, sem texto adicional.
`;
    }

    async callGeminiAPI(prompt) {
        return new Promise((resolve, reject) => {
            const data = JSON.stringify({
                contents: [{
                    parts: [{
                        text: prompt
                    }]
                }],
                generationConfig: {
                    temperature: 0.2,
                    topK: 1,
                    topP: 0.8,
                    maxOutputTokens: 8192,
                }
            });

            const url = new URL(`${this.GEMINI_API_URL}?key=${this.GEMINI_API_KEY}`);

            const options = {
                hostname: url.hostname,
                port: 443,
                path: url.pathname + url.search,
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Content-Length': data.length
                }
            };

            const req = https.request(options, (res) => {
                let responseData = '';

                res.on('data', (chunk) => {
                    responseData += chunk;
                });

                res.on('end', () => {
                    try {
                        const response = JSON.parse(responseData);
                        if (response.candidates && response.candidates[0] && response.candidates[0].content) {
                            resolve(response.candidates[0].content.parts[0].text);
                        } else {
                            reject(new Error('Resposta inválida do Gemini API: ' + responseData));
                        }
                    } catch (error) {
                        reject(new Error('Erro ao parsear resposta do Gemini: ' + error.message));
                    }
                });
            });

            req.on('error', (error) => {
                reject(new Error('Erro na requisição para Gemini: ' + error.message));
            });

            req.setTimeout(30000, () => {
                req.destroy();
                reject(new Error('Timeout na requisição para Gemini API'));
            });

            req.write(data);
            req.end();
        });
    }

    parseCodeResponse(geminiText, complexity, language) {
        try {
            // Extrair JSON da resposta do Gemini
            const jsonMatch = geminiText.match(/\{[\s\S]*\}/);
            if (!jsonMatch) {
                throw new Error('JSON não encontrado na resposta do Gemini');
            }

            const codeData = JSON.parse(jsonMatch[0]);

            // Validar e enriquecer a resposta
            return this.validateAndEnhanceCodeData(codeData, complexity, language);
        } catch (error) {
            console.error('Erro ao parsear resposta do Gemini:', error);
            return this.getFallbackCodeExamples(complexity, language);
        }
    }

    validateAndEnhanceCodeData(codeData, complexity, language) {
        // Garantir estrutura mínima
        if (!codeData.examples || !Array.isArray(codeData.examples)) {
            codeData.examples = [];
        }

        // Adicionar metadados
        codeData.metadata = {
            complexity: complexity,
            language: language,
            languageInfo: this.languages[language],
            complexityInfo: this.complexities[complexity],
            generatedAt: new Date().toISOString(),
            aiPowered: true,
            version: '1.0.0'
        };

        // Validar cada exemplo
        codeData.examples = codeData.examples.map(example => ({
            title: example.title || 'Algorithm Example',
            description: example.description || 'Algorithm implementation',
            code: example.code || '// Code example not generated',
            explanation: example.explanation || 'No explanation provided',
            useCase: example.useCase || 'General purpose',
            inputExample: example.inputExample || 'N/A',
            outputExample: example.outputExample || 'N/A',
            timeComplexity: example.timeComplexity || complexity,
            spaceComplexity: example.spaceComplexity || 'O(1)',
            difficulty: example.difficulty || 'Intermediate',
            tags: example.tags || ['algorithm', language],
            ...example
        }));

        return codeData;
    }

    getFallbackCodeExamples(complexity, language) {
        const languageInfo = this.languages[language];
        const complexityInfo = this.complexities[complexity];

        // Exemplos básicos de fallback
        const fallbackExamples = {
            'O(1)': {
                javascript: {
                    title: 'Array Access',
                    code: `// O(1) - Constant Time Access
function getFirstElement(arr) {
    return arr[0]; // Always takes same time
}

// Example usage
const numbers = [1, 2, 3, 4, 5];
console.log(getFirstElement(numbers)); // Output: 1`
                },
                python: {
                    title: 'Dictionary Lookup',
                    code: `# O(1) - Constant Time Lookup
def get_user_age(users, user_id):
    return users.get(user_id, 0)  # Hash table lookup

# Example usage
users = {"user1": 25, "user2": 30, "user3": 22}
print(get_user_age(users, "user1"))  # Output: 25`
                }
            },
            'O(log n)': {
                javascript: {
                    title: 'Binary Search',
                    code: `// O(log n) - Binary Search
function binarySearch(arr, target) {
    let left = 0, right = arr.length - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

// Example usage
const sortedArray = [1, 3, 5, 7, 9, 11, 13];
console.log(binarySearch(sortedArray, 7)); // Output: 3`
                }
            },
            'O(n)': {
                javascript: {
                    title: 'Linear Search',
                    code: `// O(n) - Linear Search
function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }
    return -1;
}

// Example usage
const numbers = [4, 2, 7, 1, 9, 3];
console.log(linearSearch(numbers, 7)); // Output: 2`
                }
            }
        };

        const example = fallbackExamples[complexity]?.[language] || {
            title: `${complexity} Example`,
            code: `// ${complexity} complexity example\n// Implementation for ${languageInfo.name}\nconsole.log("Example code for ${complexity} complexity");`
        };

        return {
            complexity: complexity,
            language: language,
            examples: [{
                ...example,
                description: `${complexity} complexity example in ${languageInfo.name}`,
                explanation: `This algorithm has ${complexity} time complexity`,
                useCase: `Use when you need ${complexityInfo.description}`,
                inputExample: 'Sample input',
                outputExample: 'Expected output',
                timeComplexity: complexity,
                spaceComplexity: 'O(1)',
                difficulty: 'Intermediate',
                tags: ['algorithm', language, 'fallback']
            }],
            comparisons: [],
            optimizationTips: [`Optimize for ${complexity} performance`],
            commonMistakes: ['Avoid common pitfalls'],
            relatedPatterns: ['Related algorithm patterns'],
            metadata: {
                complexity: complexity,
                language: language,
                languageInfo: languageInfo,
                complexityInfo: complexityInfo,
                generatedAt: new Date().toISOString(),
                aiPowered: false,
                fallback: true,
                version: '1.0.0'
            }
        };
    }

    async generateComplexityShowcase() {
        const showcase = {};

        for (const complexity of Object.keys(this.complexities)) {
            showcase[complexity] = {};

            for (const language of Object.keys(this.languages)) {
                try {
                    showcase[complexity][language] = await this.generateCodeExamples(complexity, language);
                } catch (error) {
                    console.warn(`Falha ao gerar ${complexity} para ${language}:`, error.message);
                    showcase[complexity][language] = this.getFallbackCodeExamples(complexity, language);
                }
            }
        }

        return showcase;
    }

    async generateByProblemType(problemType, language) {
        const problemPrompt = `
Gere exemplos de código para resolver problemas do tipo "${problemType}" em ${this.languages[language].name}.

Inclua exemplos com diferentes complexidades (O(1), O(log n), O(n), O(n log n), O(n²)) quando aplicável.

Retorne um JSON com exemplos organizados por complexidade.
`;

        try {
            const response = await this.callGeminiAPI(problemPrompt);
            return this.parseCodeResponse(response, 'multiple', language);
        } catch (error) {
            return this.getFallbackCodeExamples('O(n)', language);
        }
    }

    // Métodos auxiliares para prompts melhorados
    getComplexitySpecificRequirements(complexity, language) {
        const requirements = {
            'O(1)': `
• Demonstre acesso direto, operações hash, e operações aritméticas
• Mostre diferença entre O(1) real e O(1) amortizado
• Inclua exemplos de estruturas de dados com acesso constante
• Explique por que certas operações são verdadeiramente constantes`,

            'O(log n)': `
• Implemente algoritmos de divisão e conquista
• Mostre busca binária, árvores balanceadas, e exponenciação rápida
• Demonstre como cada iteração elimina metade do espaço de busca
• Compare com alternativas lineares para mostrar a vantagem`,

            'O(√n)': `
• Foque em algoritmos de teoria dos números
• Implemente verificação de primalidade, fatorização
• Explique por que só precisamos verificar até a raiz quadrada
• Compare com algoritmos O(n) mais ingênuos`,

            'O(n)': `
• Demonstre algoritmos de uma passada única
• Inclua Kadane, two pointers, sliding window
• Mostre operações funcionais (map, filter, reduce)
• Compare com soluções menos eficientes`,

            'O(n log n)': `
• Implemente algoritmos de ordenação eficientes
• Mostre merge sort, heap sort, quick sort
• Demonstre paradigma dividir para conquistar
• Compare com ordenação O(n²)`,

            'O(n²)': `
• Mostre quando loops aninhados são necessários
• Implemente bubble sort, selection sort
• Demonstre matriz operations
• Discuta quando é aceitável vs quando otimizar`,

            'O(n³)': `
• Foque em multiplicação de matrizes, Floyd-Warshall
• Mostre triple nested loops com justificativa
• Compare com versões otimizadas quando possível
• Discuta limitações práticas`,

            'O(2^n)': `
• Implemente algoritmos exponenciais clássicos
• Mostre fibonacci recursivo, subset generation
• Demonstre explosão combinatorial
• Compare com versões otimizadas (DP)`,

            'O(n!)': `
• Foque em permutações e TSP
• Mostre crescimento fatorial extremo
• Implemente apenas para n muito pequeno
• Discuta heurísticas para problemas maiores`
        };

        return requirements[complexity] || '• Implemente exemplo representativo da complexidade';
    }

    getComplexityExplanation(complexity) {
        const explanations = {
            'O(1)': 'executa sempre no mesmo tempo, independente do tamanho da entrada',
            'O(log n)': 'divide o problema pela metade a cada step, crescendo logaritmicamente',
            'O(√n)': 'precisa verificar apenas até a raiz quadrada da entrada',
            'O(n)': 'percorre os dados uma única vez, crescendo linearmente',
            'O(n log n)': 'combina divisão do problema (log n) com processamento linear (n)',
            'O(n²)': 'utiliza loops aninhados, cada elemento interage com todos os outros',
            'O(n³)': 'requer triple loops ou operações matriciais cúbicas',
            'O(2^n)': 'explora todas as combinações possíveis, crescimento exponencial',
            'O(n!)': 'gera todas as permutações possíveis, crescimento fatorial extremo'
        };

        return explanations[complexity] || 'possui crescimento específico relacionado ao tamanho da entrada';
    }

    getUseCaseExample(complexity) {
        const useCases = {
            'O(1)': 'cache, bases de dados hash, acesso direto',
            'O(log n)': 'busca em grandes datasets, sistemas de indexação',
            'O(√n)': 'criptografia, verificação de primalidade',
            'O(n)': 'processamento de streams, análise de dados',
            'O(n log n)': 'sistemas de ordenação, merge de dados',
            'O(n²)': 'análise de correlações, small datasets',
            'O(n³)': 'computação científica, small matrices',
            'O(2^n)': 'otimização combinatorial, small problem sets',
            'O(n!)': 'problemas de scheduling, very small optimization'
        };

        return useCases[complexity] || 'processamento especializado';
    }

    generateLanguageSpecificExample(complexity, language) {
        const examples = {
            javascript: {
                'O(1)': 'const result = map.get(key); // Hash table lookup',
                'O(log n)': 'const mid = Math.floor((left + right) / 2); // Binary search step',
                'O(n)': 'array.map(x => x * 2); // Single pass transformation',
                'O(n²)': 'for(let i = 0; i < n; i++) for(let j = 0; j < n; j++) // Nested loops'
            },
            python: {
                'O(1)': 'result = hash_dict[key]  # Dictionary lookup',
                'O(log n)': 'mid = (left + right) // 2  # Binary search',
                'O(n)': '[x * 2 for x in array]  # List comprehension',
                'O(n²)': 'for i in range(n): for j in range(n):  # Nested loops'
            }
        };

        return examples[language]?.[complexity] || `// ${complexity} example in ${language}`;
    }
}

module.exports = GeminiCodeGenerator;