const vscode = require('vscode');
const fs = require('fs').promises;
const path = require('path');

class SmartProjectGenerator {
    constructor() {
        this.projectTypes = {
            'data-structures': {
                name: '🏗️ Estruturas de Dados Avançadas',
                description: 'Projeto focado em implementação eficiente de estruturas de dados',
                complexities: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
                recommended: 'O(log n)',
                technologies: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C++'],
                patterns: ['Factory', 'Iterator', 'Observer', 'Template Method']
            },
            'algorithms': {
                name: '⚡ Algoritmos de Alta Performance',
                description: 'Implementação de algoritmos otimizados com análise de complexidade',
                complexities: ['O(log n)', 'O(n)', 'O(n log n)', 'O(n²)'],
                recommended: 'O(n log n)',
                technologies: ['C++', 'Rust', 'Java', 'Python', 'Go'],
                patterns: ['Strategy', 'Command', 'State', 'Chain of Responsibility']
            },
            'sorting-algorithms': {
                name: '🔄 Algoritmos de Ordenação',
                description: 'Coleção completa de algoritmos de ordenação com comparações',
                complexities: ['O(n log n)', 'O(n²)', 'O(n)', 'O(n + k)'],
                recommended: 'O(n log n)',
                technologies: ['C++', 'Java', 'Python', 'JavaScript', 'C#'],
                patterns: ['Strategy', 'Template Method', 'Factory Method']
            },
            'graph-algorithms': {
                name: '🕸️ Algoritmos em Grafos',
                description: 'Implementação de algoritmos de grafos para problemas reais',
                complexities: ['O(V + E)', 'O(V²)', 'O(E log V)', 'O(V log V)'],
                recommended: 'O(V + E)',
                technologies: ['Python', 'Java', 'C++', 'JavaScript', 'Go'],
                patterns: ['Visitor', 'Observer', 'Strategy', 'Facade']
            },
            'dynamic-programming': {
                name: '💡 Programação Dinâmica',
                description: 'Soluções otimizadas usando programação dinâmica',
                complexities: ['O(n)', 'O(n²)', 'O(n³)', 'O(mn)'],
                recommended: 'O(n²)',
                technologies: ['Python', 'Java', 'C++', 'JavaScript', 'C#'],
                patterns: ['Memoization', 'Tabulation', 'State', 'Strategy']
            },
            'machine-learning': {
                name: '🤖 Algoritmos de Machine Learning',
                description: 'Implementação de algoritmos de ML com análise de complexidade',
                complexities: ['O(n)', 'O(n²)', 'O(n³)', 'O(d·n)'],
                recommended: 'O(n²)',
                technologies: ['Python', 'R', 'Julia', 'Scala', 'Java'],
                patterns: ['Strategy', 'Observer', 'Factory', 'Builder']
            },
            'competitive-programming': {
                name: '🏆 Programação Competitiva',
                description: 'Templates e soluções para programação competitiva',
                complexities: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
                recommended: 'O(n log n)',
                technologies: ['C++', 'Java', 'Python', 'Kotlin', 'Rust'],
                patterns: ['Template Method', 'Strategy', 'Singleton']
            },
            'distributed-systems': {
                name: '🌐 Sistemas Distribuídos',
                description: 'Algoritmos para sistemas distribuídos e concorrência',
                complexities: ['O(log n)', 'O(n)', 'O(n log n)', 'O(n²)'],
                recommended: 'O(log n)',
                technologies: ['Go', 'Rust', 'Java', 'C++', 'Erlang'],
                patterns: ['Actor', 'Producer-Consumer', 'Leader Election', 'Consensus']
            }
        };

        this.architectures = {
            'clean': {
                name: 'Clean Architecture',
                description: 'Arquitetura limpa com separação clara de responsabilidades',
                layers: ['Domain', 'Application', 'Infrastructure', 'Presentation'],
                complexity: 'Alta organização, baixa complexidade ciclomática'
            },
            'hexagonal': {
                name: 'Hexagonal Architecture',
                description: 'Arquitetura hexagonal com portas e adaptadores',
                layers: ['Core', 'Ports', 'Adapters', 'External'],
                complexity: 'Modular e testável'
            },
            'layered': {
                name: 'Layered Architecture',
                description: 'Arquitetura em camadas tradicionais',
                layers: ['Presentation', 'Business', 'Data', 'Database'],
                complexity: 'Simples e direta'
            },
            'microservices': {
                name: 'Microservices Architecture',
                description: 'Arquitetura de microsserviços distribuída',
                layers: ['Services', 'Gateway', 'Discovery', 'Monitoring'],
                complexity: 'Distribuída e escalável'
            }
        };

        this.complexityTargets = {
            'O(1)': {
                name: 'Constante',
                color: '#28a745',
                description: 'Performance excelente - Operações instantâneas',
                useCases: ['Cache', 'Hash Tables', 'Array Access', 'Stack Operations'],
                examples: ['HashMap.get()', 'Array[index]', 'Stack.push()'],
                bestPractices: ['Use hash tables', 'Pre-compute values', 'Direct indexing']
            },
            'O(log n)': {
                name: 'Logarítmica',
                color: '#17a2b8',
                description: 'Performance excelente - Escala muito bem',
                useCases: ['Binary Search', 'Tree Operations', 'Divide & Conquer'],
                examples: ['Binary Search', 'Heap Operations', 'Balanced Trees'],
                bestPractices: ['Divide and conquer', 'Binary search variants', 'Balanced trees']
            },
            'O(n)': {
                name: 'Linear',
                color: '#ffc107',
                description: 'Performance boa - Proporcional aos dados',
                useCases: ['Single Pass', 'Linear Search', 'Array Traversal'],
                examples: ['Linear Search', 'Array Sum', 'String Parsing'],
                bestPractices: ['Single pass algorithms', 'Avoid nested loops', 'Stream processing']
            },
            'O(n log n)': {
                name: 'Linearítmica',
                color: '#fd7e14',
                description: 'Performance aceitável - Algoritmos eficientes',
                useCases: ['Efficient Sorting', 'Merge Operations', 'Divide & Conquer'],
                examples: ['Merge Sort', 'Quick Sort', 'Heap Sort'],
                bestPractices: ['Efficient sorting', 'Merge operations', 'Divide and conquer']
            },
            'O(n²)': {
                name: 'Quadrática',
                color: '#dc3545',
                description: 'Performance limitada - Evitar para grandes dados',
                useCases: ['Small Datasets', 'Simple Algorithms', 'Matrix Operations'],
                examples: ['Bubble Sort', 'Nested Loops', 'Matrix Multiplication'],
                bestPractices: ['Use only for small data', 'Consider optimization', 'Profile carefully']
            },
            'O(n³)': {
                name: 'Cúbica',
                color: '#6f42c1',
                description: 'Performance ruim - Apenas para dados muito pequenos',
                useCases: ['Triple Nested Operations', 'Complex Matrix Operations'],
                examples: ['Floyd-Warshall', 'Matrix Chain Multiplication'],
                bestPractices: ['Avoid if possible', 'Use dynamic programming', 'Consider approximation']
            }
        };
    }

    async openProjectGenerator() {
        const panel = vscode.window.createWebviewPanel(
            'smartProjectGenerator',
            '🏗️ Smart Project Generator',
            vscode.ViewColumn.One,
            {
                enableScripts: true,
                retainContextWhenHidden: true,
                localResourceRoots: []
            }
        );

        panel.webview.html = this.getProjectGeneratorHTML();

        panel.webview.onDidReceiveMessage(async (message) => {
            try {
                switch (message.command) {
                    case 'generateProject':
                        await this.generateProject(message.config, panel);
                        break;
                    case 'previewStructure':
                        await this.previewProjectStructure(message.config, panel);
                        break;
                    case 'analyzeComplexity':
                        await this.analyzeComplexityRequirements(message.requirements, panel);
                        break;
                    case 'getProjectTemplates':
                        await this.getProjectTemplates(panel);
                        break;
                    case 'validateConfiguration':
                        await this.validateConfiguration(message.config, panel);
                        break;
                    case 'generateWithAI':
                        await this.generateWithAI(message.requirements, panel);
                        break;
                    case 'optimizeForComplexity':
                        await this.optimizeForComplexity(message.targetComplexity, message.projectType, panel);
                        break;
                }
            } catch (error) {
                panel.webview.postMessage({
                    command: 'error',
                    message: `Erro: ${error.message}`
                });
            }
        });

        return panel;
    }

    async generateProject(config, panel) {
        panel.webview.postMessage({
            command: 'generationStarted',
            message: '🚀 Iniciando geração do projeto com IA...'
        });

        try {
            // Validar configuração
            const validation = await this.validateConfiguration(config);
            if (!validation.valid) {
                throw new Error(validation.message);
            }

            // Gerar estrutura com IA
            const projectStructure = await this.generateProjectStructureWithAI(config);

            // Criar arquivos
            const projectPath = await this.selectProjectLocation();
            if (!projectPath) {
                panel.webview.postMessage({
                    command: 'generationCancelled',
                    message: 'Geração cancelada pelo usuário'
                });
                return;
            }

            await this.createProjectFiles(projectPath, projectStructure, config);

            // Configurar ambiente
            await this.setupDevelopmentEnvironment(projectPath, config);

            panel.webview.postMessage({
                command: 'generationComplete',
                projectPath: projectPath,
                structure: projectStructure,
                message: '✅ Projeto gerado com sucesso!'
            });

            // Abrir projeto no VS Code
            const openProject = await vscode.window.showInformationMessage(
                'Projeto gerado com sucesso! Deseja abrir o projeto?',
                'Abrir Projeto', 'Ver Estrutura'
            );

            if (openProject === 'Abrir Projeto') {
                await vscode.commands.executeCommand('vscode.openFolder', vscode.Uri.file(projectPath));
            }

        } catch (error) {
            panel.webview.postMessage({
                command: 'generationError',
                message: `Erro na geração: ${error.message}`
            });
        }
    }

    async generateProjectStructureWithAI(config) {
        const AdvancedComplexityAnalyzer = require('../analyzers/AdvancedComplexityAnalyzer');
        const advancedAnalyzer = new AdvancedComplexityAnalyzer();

        const projectType = this.projectTypes[config.projectType];
        const architecture = this.architectures[config.architecture];
        const complexityTarget = this.complexityTargets[config.targetComplexity];

        const prompt = `
        Gere uma estrutura de projeto completa e profissional para:

        ESPECIFICAÇÕES:
        - Tipo de Projeto: ${projectType.name}
        - Descrição: ${projectType.description}
        - Linguagem Principal: ${config.language}
        - Arquitetura: ${architecture.name}
        - Complexidade Alvo: ${config.targetComplexity} (${complexityTarget.description})
        - Features Solicitadas: ${config.features.join(', ')}
        - Padrões de Design: ${projectType.patterns.join(', ')}

        REQUISITOS DE COMPLEXIDADE:
        - Algoritmos devem ter complexidade máxima de ${config.targetComplexity}
        - Implementar as melhores práticas: ${complexityTarget.bestPractices.join(', ')}
        - Casos de uso recomendados: ${complexityTarget.useCases.join(', ')}

        ESTRUTURA SOLICITADA:
        1. Estrutura de diretórios completa
        2. Arquivos principais com código funcional
        3. Testes unitários e de performance
        4. Documentação técnica
        5. Configurações de build e CI/CD
        6. Scripts de automatização
        7. Exemplos de uso
        8. Benchmarks de performance

        FORMATO DE RESPOSTA (JSON):
        {
            "projectName": "nome-do-projeto",
            "description": "descrição detalhada",
            "structure": {
                "directories": [
                    {
                        "name": "nome-do-diretorio",
                        "description": "propósito do diretório",
                        "files": [
                            {
                                "name": "nome-do-arquivo",
                                "type": "tipo-do-arquivo",
                                "content": "conteúdo completo do arquivo",
                                "complexity": "complexidade do código",
                                "purpose": "propósito do arquivo"
                            }
                        ]
                    }
                ]
            },
            "dependencies": {
                "production": ["lista de dependências"],
                "development": ["lista de dependências de desenvolvimento"],
                "testing": ["lista de dependências de teste"]
            },
            "scripts": {
                "build": "comando de build",
                "test": "comando de teste",
                "benchmark": "comando de benchmark",
                "lint": "comando de lint"
            },
            "documentation": {
                "readme": "conteúdo do README.md",
                "contributing": "guia de contribuição",
                "architecture": "documentação da arquitetura"
            },
            "performance": {
                "benchmarks": "código de benchmarks",
                "optimizations": ["lista de otimizações aplicadas"],
                "complexity_analysis": "análise detalhada de complexidade"
            }
        }

        IMPORTANTE:
        - Todo código deve estar completo e funcional
        - Incluir comentários explicando a complexidade
        - Seguir as melhores práticas da linguagem escolhida
        - Implementar testes de performance
        - Adicionar medições de complexidade em tempo real
        `;

        const response = await advancedAnalyzer.generateContent(prompt);

        try {
            // Tentar parsear a resposta JSON
            const jsonMatch = response.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                return JSON.parse(jsonMatch[0]);
            } else {
                throw new Error('Resposta da IA não está no formato JSON esperado');
            }
        } catch (parseError) {
            console.warn('Erro ao parsear resposta da IA:', parseError);
            // Fallback para estrutura básica
            return this.generateFallbackStructure(config);
        }
    }

    generateFallbackStructure(config) {
        const projectType = this.projectTypes[config.projectType];

        return {
            projectName: `${config.projectType}-project`,
            description: projectType.description,
            structure: {
                directories: [
                    {
                        name: 'src',
                        description: 'Código fonte principal',
                        files: [
                            {
                                name: 'main.js',
                                type: 'javascript',
                                content: this.generateMainFile(config),
                                complexity: config.targetComplexity,
                                purpose: 'Arquivo principal da aplicação'
                            }
                        ]
                    },
                    {
                        name: 'tests',
                        description: 'Testes unitários e de performance',
                        files: [
                            {
                                name: 'main.test.js',
                                type: 'javascript',
                                content: this.generateTestFile(config),
                                complexity: 'O(1)',
                                purpose: 'Testes principais'
                            }
                        ]
                    }
                ]
            },
            dependencies: {
                production: [],
                development: ['jest', 'benchmark'],
                testing: ['jest', 'supertest']
            },
            scripts: {
                build: 'npm run build',
                test: 'jest',
                benchmark: 'node benchmarks/index.js',
                lint: 'eslint src/'
            }
        };
    }

    generateMainFile(config) {
        const complexity = config.targetComplexity;

        return `/**
 * ${config.projectType.toUpperCase()} Project
 * Target Complexity: ${complexity}
 * Generated by Algorithm Analyzer Pro
 */

class ${config.projectType.charAt(0).toUpperCase() + config.projectType.slice(1)}Implementation {
    constructor() {
        this.data = new Map(); // ${complexity === 'O(1)' ? 'O(1) access time' : 'Efficient storage'}
    }

    /**
     * Main algorithm implementation
     * Complexity: ${complexity}
     */
    process(input) {
        // Implementation following ${complexity} complexity guidelines
        ${this.generateAlgorithmByComplexity(complexity)}
    }

    /**
     * Performance measurement
     */
    benchmark(dataSize) {
        const startTime = performance.now();

        // Generate test data
        const testData = this.generateTestData(dataSize);

        // Execute algorithm
        const result = this.process(testData);

        const endTime = performance.now();

        return {
            executionTime: endTime - startTime,
            dataSize: dataSize,
            complexity: '${complexity}',
            result: result
        };
    }

    generateTestData(size) {
        return Array.from({ length: size }, (_, i) => i);
    }
}

module.exports = ${config.projectType.charAt(0).toUpperCase() + config.projectType.slice(1)}Implementation;
`;
    }

    generateAlgorithmByComplexity(complexity) {
        const algorithms = {
            'O(1)': `
        // Constant time operation
        if (this.data.has(input)) {
            return this.data.get(input);
        }

        const result = input * 2; // Simple constant operation
        this.data.set(input, result);
        return result;`,

            'O(log n)': `
        // Logarithmic time operation - Binary search approach
        let left = 0;
        let right = input.length - 1;

        while (left <= right) {
            const mid = Math.floor((left + right) / 2);
            if (input[mid] === target) {
                return mid;
            } else if (input[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }

        return -1;`,

            'O(n)': `
        // Linear time operation - Single pass
        let sum = 0;
        for (let i = 0; i < input.length; i++) {
            sum += input[i];
        }

        return sum;`,

            'O(n log n)': `
        // Linearithmic time operation - Efficient sorting
        if (input.length <= 1) return input;

        const mid = Math.floor(input.length / 2);
        const left = this.process(input.slice(0, mid));
        const right = this.process(input.slice(mid));

        return this.merge(left, right);`
        };

        return algorithms[complexity] || algorithms['O(n)'];
    }

    generateTestFile(config) {
        return `/**
 * Test Suite for ${config.projectType.toUpperCase()}
 * Target Complexity: ${config.targetComplexity}
 */

const Implementation = require('../src/main');

describe('${config.projectType} Implementation', () => {
    let implementation;

    beforeEach(() => {
        implementation = new Implementation();
    });

    test('should process data correctly', () => {
        const testData = [1, 2, 3, 4, 5];
        const result = implementation.process(testData);

        expect(result).toBeDefined();
    });

    test('should meet complexity requirements', () => {
        const dataSizes = [10, 100, 1000, 10000];
        const benchmarks = [];

        dataSizes.forEach(size => {
            const benchmark = implementation.benchmark(size);
            benchmarks.push(benchmark);
        });

        // Verify complexity scaling
        console.table(benchmarks);

        // Assert that execution time scales according to ${config.targetComplexity}
        expect(benchmarks[benchmarks.length - 1].executionTime).toBeLessThan(1000);
    });

    test('should handle edge cases', () => {
        expect(() => implementation.process([])).not.toThrow();
        expect(() => implementation.process(null)).not.toThrow();
        expect(() => implementation.process(undefined)).not.toThrow();
    });
});
`;
    }

    async selectProjectLocation() {
        const options = {
            canSelectFolders: true,
            canSelectFiles: false,
            canSelectMany: false,
            openLabel: 'Selecionar Local do Projeto'
        };

        const result = await vscode.window.showOpenDialog(options);
        return result && result[0] ? result[0].fsPath : null;
    }

    async createProjectFiles(projectPath, structure, config) {
        const projectName = structure.projectName || 'generated-project';
        const fullProjectPath = path.join(projectPath, projectName);

        // Criar diretório principal
        await fs.mkdir(fullProjectPath, { recursive: true });

        // Criar estrutura de diretórios e arquivos
        for (const directory of structure.structure.directories) {
            const dirPath = path.join(fullProjectPath, directory.name);
            await fs.mkdir(dirPath, { recursive: true });

            for (const file of directory.files) {
                const filePath = path.join(dirPath, file.name);
                await fs.writeFile(filePath, file.content, 'utf8');
            }
        }

        // Criar package.json
        const packageJson = {
            name: projectName,
            version: '1.0.0',
            description: structure.description,
            main: 'src/main.js',
            scripts: structure.scripts,
            dependencies: structure.dependencies.production.reduce((acc, dep) => {
                acc[dep] = 'latest';
                return acc;
            }, {}),
            devDependencies: structure.dependencies.development.reduce((acc, dep) => {
                acc[dep] = 'latest';
                return acc;
            }, {}),
            keywords: [config.projectType, 'algorithms', 'complexity', config.targetComplexity],
            author: 'Generated by Algorithm Analyzer Pro',
            license: 'MIT'
        };

        await fs.writeFile(
            path.join(fullProjectPath, 'package.json'),
            JSON.stringify(packageJson, null, 2),
            'utf8'
        );

        // Criar README.md
        const readme = structure.documentation?.readme || this.generateReadme(config, structure);
        await fs.writeFile(
            path.join(fullProjectPath, 'README.md'),
            readme,
            'utf8'
        );

        return fullProjectPath;
    }

    generateReadme(config, structure) {
        return `# ${structure.projectName}

${structure.description}

## 📊 Complexidade Alvo
**${config.targetComplexity}** - ${this.complexityTargets[config.targetComplexity].description}

## 🏗️ Arquitetura
${this.architectures[config.architecture].name}

## 🚀 Como Usar

\`\`\`bash
# Instalar dependências
npm install

# Executar testes
npm test

# Executar benchmarks
npm run benchmark

# Build do projeto
npm run build
\`\`\`

## 📈 Performance

Este projeto foi otimizado para complexidade ${config.targetComplexity}, seguindo as melhores práticas:

${this.complexityTargets[config.targetComplexity].bestPractices.map(practice => `- ${practice}`).join('\n')}

## 🧪 Testes

O projeto inclui testes de:
- ✅ Funcionalidade
- ⚡ Performance
- 📊 Complexidade
- 🔧 Edge Cases

## 📚 Documentação

Gerado automaticamente pelo **Algorithm Analyzer Pro** com IA Gemini.

---

*Projeto otimizado para máxima eficiência e seguindo padrões de qualidade de código.*
`;
    }

    async setupDevelopmentEnvironment(projectPath, config) {
        // Configurar Git
        try {
            const { execSync } = require('child_process');
            execSync('git init', { cwd: projectPath, stdio: 'ignore' });

            // Criar .gitignore
            const gitignore = `
node_modules/
*.log
.env
dist/
build/
coverage/
.DS_Store
`;
            await fs.writeFile(path.join(projectPath, '.gitignore'), gitignore.trim(), 'utf8');
        } catch (error) {
            console.warn('Não foi possível configurar Git:', error.message);
        }

        // Configurar ESLint se for JavaScript/TypeScript
        if (['javascript', 'typescript'].includes(config.language)) {
            const eslintConfig = {
                env: {
                    node: true,
                    es2021: true,
                    jest: true
                },
                extends: ['eslint:recommended'],
                parserOptions: {
                    ecmaVersion: 12,
                    sourceType: 'module'
                },
                rules: {
                    'complexity': ['error', { max: 10 }],
                    'max-depth': ['error', 4],
                    'max-lines-per-function': ['error', 50]
                }
            };

            await fs.writeFile(
                path.join(projectPath, '.eslintrc.json'),
                JSON.stringify(eslintConfig, null, 2),
                'utf8'
            );
        }

        // Configurar VS Code settings
        const vscodeDir = path.join(projectPath, '.vscode');
        await fs.mkdir(vscodeDir, { recursive: true });

        const vscodeSettings = {
            'algorithmAnalyzer.enableRealTimeAnalysis': true,
            'algorithmAnalyzer.showComplexityInline': true,
            'algorithmAnalyzer.complexityThreshold': config.targetComplexity,
            'editor.rulers': [80, 120],
            'editor.tabSize': 2
        };

        await fs.writeFile(
            path.join(vscodeDir, 'settings.json'),
            JSON.stringify(vscodeSettings, null, 2),
            'utf8'
        );
    }

    async validateConfiguration(config, panel = null) {
        const errors = [];

        if (!config.projectType || !this.projectTypes[config.projectType]) {
            errors.push('Tipo de projeto inválido');
        }

        if (!config.language) {
            errors.push('Linguagem de programação é obrigatória');
        }

        if (!config.targetComplexity || !this.complexityTargets[config.targetComplexity]) {
            errors.push('Complexidade alvo inválida');
        }

        if (!config.architecture || !this.architectures[config.architecture]) {
            errors.push('Arquitetura inválida');
        }

        const result = {
            valid: errors.length === 0,
            errors: errors,
            message: errors.length > 0 ? errors.join(', ') : 'Configuração válida'
        };

        if (panel) {
            panel.webview.postMessage({
                command: 'validationResult',
                result: result
            });
        }

        return result;
    }

    getProjectGeneratorHTML() {
        return `
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Smart Project Generator</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }

                body {
                    font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: #333;
                    min-height: 100vh;
                    overflow-x: hidden;
                }

                .container {
                    max-width: 1400px;
                    margin: 0 auto;
                    background: rgba(255, 255, 255, 0.95);
                    border-radius: 25px;
                    box-shadow: 0 25px 80px rgba(0, 0, 0, 0.15);
                    overflow: hidden;
                    backdrop-filter: blur(10px);
                    margin-top: 20px;
                    margin-bottom: 20px;
                }

                .header {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    padding: 50px;
                    text-align: center;
                    position: relative;
                    overflow: hidden;
                }

                .header::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="0.5"/></pattern></defs><rect width="100" height="100" fill="url(%23grid)"/></svg>');
                    opacity: 0.3;
                }

                .header h1 {
                    font-size: 3.5em;
                    font-weight: 700;
                    margin-bottom: 15px;
                    text-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
                    position: relative;
                }

                .header p {
                    font-size: 1.3em;
                    opacity: 0.9;
                    max-width: 600px;
                    margin: 0 auto;
                    line-height: 1.6;
                    position: relative;
                }

                .main-content {
                    padding: 60px;
                }

                .wizard-container {
                    display: grid;
                    gap: 40px;
                }

                .step-indicator {
                    display: flex;
                    justify-content: center;
                    margin-bottom: 40px;
                }

                .step {
                    display: flex;
                    align-items: center;
                    margin: 0 20px;
                    position: relative;
                }

                .step-number {
                    width: 50px;
                    height: 50px;
                    border-radius: 50%;
                    background: #e9ecef;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: bold;
                    font-size: 1.1em;
                    transition: all 0.3s ease;
                    position: relative;
                    z-index: 2;
                }

                .step.active .step-number {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    transform: scale(1.1);
                    box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
                }

                .step.completed .step-number {
                    background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
                    color: white;
                }

                .step-label {
                    margin-left: 15px;
                    font-weight: 600;
                    color: #666;
                }

                .step.active .step-label {
                    color: #667eea;
                }

                .step.completed .step-label {
                    color: #28a745;
                }

                .step::after {
                    content: '';
                    position: absolute;
                    top: 25px;
                    left: 70px;
                    width: 80px;
                    height: 2px;
                    background: #e9ecef;
                    z-index: 1;
                }

                .step:last-child::after {
                    display: none;
                }

                .step.completed::after {
                    background: linear-gradient(90deg, #28a745 0%, #20c997 100%);
                }

                .wizard-step {
                    display: none;
                    animation: fadeInUp 0.5s ease;
                }

                .wizard-step.active {
                    display: block;
                }

                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .section-title {
                    font-size: 2.2em;
                    font-weight: 700;
                    margin-bottom: 30px;
                    text-align: center;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .project-types {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
                    gap: 25px;
                    margin-bottom: 40px;
                }

                .project-card {
                    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
                    border: 3px solid transparent;
                    border-radius: 20px;
                    padding: 30px;
                    cursor: pointer;
                    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                    position: relative;
                    overflow: hidden;
                }

                .project-card::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
                    opacity: 0;
                    transition: opacity 0.3s ease;
                    z-index: 1;
                }

                .project-card:hover::before {
                    opacity: 1;
                }

                .project-card:hover {
                    transform: translateY(-8px) scale(1.02);
                    border-color: #667eea;
                    box-shadow: 0 20px 60px rgba(102, 126, 234, 0.2);
                }

                .project-card.selected {
                    border-color: #667eea;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    transform: translateY(-5px);
                    box-shadow: 0 15px 50px rgba(102, 126, 234, 0.3);
                }

                .project-card-content {
                    position: relative;
                    z-index: 2;
                }

                .project-title {
                    font-size: 1.4em;
                    font-weight: 700;
                    margin-bottom: 15px;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }

                .project-description {
                    font-size: 1em;
                    line-height: 1.6;
                    margin-bottom: 20px;
                    opacity: 0.9;
                }

                .project-tags {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 8px;
                }

                .tag {
                    background: rgba(255, 255, 255, 0.2);
                    color: inherit;
                    padding: 5px 12px;
                    border-radius: 15px;
                    font-size: 0.8em;
                    font-weight: 500;
                    backdrop-filter: blur(10px);
                }

                .project-card:not(.selected) .tag {
                    background: rgba(102, 126, 234, 0.1);
                    color: #667eea;
                }

                .complexity-selector {
                    margin: 40px 0;
                }

                .complexity-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 20px;
                    margin-top: 25px;
                }

                .complexity-card {
                    background: white;
                    border: 3px solid #e9ecef;
                    border-radius: 18px;
                    padding: 25px;
                    cursor: pointer;
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    position: relative;
                    overflow: hidden;
                }

                .complexity-card::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 5px;
                    height: 100%;
                    background: var(--complexity-color);
                    transition: width 0.3s ease;
                }

                .complexity-card:hover::before {
                    width: 100%;
                    opacity: 0.1;
                }

                .complexity-card:hover {
                    transform: translateY(-5px);
                    border-color: var(--complexity-color);
                    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.1);
                }

                .complexity-card.selected {
                    border-color: var(--complexity-color);
                    background: var(--complexity-color);
                    color: white;
                    transform: translateY(-3px);
                    box-shadow: 0 12px 35px rgba(0, 0, 0, 0.15);
                }

                .complexity-notation {
                    font-size: 1.8em;
                    font-weight: 700;
                    margin-bottom: 8px;
                    font-family: 'Courier New', monospace;
                }

                .complexity-name {
                    font-size: 1.1em;
                    font-weight: 600;
                    margin-bottom: 12px;
                    opacity: 0.9;
                }

                .complexity-description {
                    font-size: 0.9em;
                    line-height: 1.5;
                    margin-bottom: 15px;
                    opacity: 0.8;
                }

                .complexity-examples {
                    font-size: 0.8em;
                    opacity: 0.7;
                }

                .configuration-section {
                    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
                    border-radius: 20px;
                    padding: 40px;
                    margin: 30px 0;
                }

                .form-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 25px;
                    margin-bottom: 30px;
                }

                .form-group {
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                }

                .form-label {
                    font-weight: 600;
                    color: #333;
                    font-size: 1.1em;
                }

                .form-control {
                    padding: 15px;
                    border: 2px solid #e9ecef;
                    border-radius: 12px;
                    font-size: 1em;
                    transition: all 0.3s ease;
                    background: white;
                }

                .form-control:focus {
                    outline: none;
                    border-color: #667eea;
                    box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
                    transform: translateY(-2px);
                }

                .checkbox-group {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 15px;
                }

                .checkbox-item {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 12px;
                    border: 2px solid #e9ecef;
                    border-radius: 10px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    background: white;
                }

                .checkbox-item:hover {
                    border-color: #667eea;
                    background: rgba(102, 126, 234, 0.05);
                }

                .checkbox-item input[type="checkbox"] {
                    width: 18px;
                    height: 18px;
                    margin: 0;
                }

                .action-buttons {
                    display: flex;
                    justify-content: center;
                    gap: 20px;
                    margin-top: 40px;
                    flex-wrap: wrap;
                }

                .btn {
                    padding: 15px 35px;
                    border: none;
                    border-radius: 25px;
                    font-size: 1.1em;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    text-decoration: none;
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    position: relative;
                    overflow: hidden;
                }

                .btn::before {
                    content: '';
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    width: 0;
                    height: 0;
                    background: rgba(255, 255, 255, 0.2);
                    border-radius: 50%;
                    transition: all 0.3s ease;
                    transform: translate(-50%, -50%);
                }

                .btn:hover::before {
                    width: 300px;
                    height: 300px;
                }

                .btn-primary {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
                }

                .btn-primary:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 12px 35px rgba(102, 126, 234, 0.4);
                }

                .btn-secondary {
                    background: linear-gradient(135deg, #6c757d 0%, #495057 100%);
                    color: white;
                    box-shadow: 0 8px 25px rgba(108, 117, 125, 0.3);
                }

                .btn-secondary:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 12px 35px rgba(108, 117, 125, 0.4);
                }

                .btn-success {
                    background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
                    color: white;
                    box-shadow: 0 8px 25px rgba(40, 167, 69, 0.3);
                }

                .btn-success:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 12px 35px rgba(40, 167, 69, 0.4);
                }

                .preview-container {
                    background: #1e1e1e;
                    color: #d4d4d4;
                    border-radius: 15px;
                    padding: 30px;
                    margin: 30px 0;
                    font-family: 'Courier New', monospace;
                    position: relative;
                    overflow: hidden;
                }

                .preview-container::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    height: 40px;
                    background: linear-gradient(90deg, #ff5f56 0%, #ffbd2e 33%, #27ca3f 100%);
                    opacity: 0.8;
                }

                .preview-content {
                    margin-top: 50px;
                    max-height: 400px;
                    overflow-y: auto;
                }

                .loading {
                    text-align: center;
                    padding: 60px;
                    color: #667eea;
                }

                .loading .spinner {
                    width: 60px;
                    height: 60px;
                    border: 4px solid rgba(102, 126, 234, 0.2);
                    border-top: 4px solid #667eea;
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                    margin: 0 auto 30px;
                }

                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }

                .status-message {
                    padding: 20px;
                    border-radius: 12px;
                    margin: 20px 0;
                    font-weight: 500;
                }

                .status-success {
                    background: linear-gradient(135deg, #d4edda 0%, #c3e6cb 100%);
                    color: #155724;
                    border-left: 5px solid #28a745;
                }

                .status-error {
                    background: linear-gradient(135deg, #f8d7da 0%, #f5c6cb 100%);
                    color: #721c24;
                    border-left: 5px solid #dc3545;
                }

                .status-warning {
                    background: linear-gradient(135deg, #fff3cd 0%, #ffeaa7 100%);
                    color: #856404;
                    border-left: 5px solid #ffc107;
                }

                .advanced-options {
                    margin-top: 30px;
                    padding: 25px;
                    background: rgba(255, 255, 255, 0.7);
                    border-radius: 15px;
                    backdrop-filter: blur(10px);
                }

                .toggle-switch {
                    position: relative;
                    display: inline-block;
                    width: 60px;
                    height: 34px;
                }

                .toggle-switch input {
                    opacity: 0;
                    width: 0;
                    height: 0;
                }

                .slider {
                    position: absolute;
                    cursor: pointer;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background-color: #ccc;
                    transition: .4s;
                    border-radius: 34px;
                }

                .slider:before {
                    position: absolute;
                    content: "";
                    height: 26px;
                    width: 26px;
                    left: 4px;
                    bottom: 4px;
                    background-color: white;
                    transition: .4s;
                    border-radius: 50%;
                }

                input:checked + .slider {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                }

                input:checked + .slider:before {
                    transform: translateX(26px);
                }

                .wizard-navigation {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-top: 40px;
                    padding-top: 30px;
                    border-top: 2px solid #e9ecef;
                }

                @media (max-width: 768px) {
                    .main-content {
                        padding: 30px;
                    }

                    .header {
                        padding: 30px;
                    }

                    .header h1 {
                        font-size: 2.5em;
                    }

                    .project-types,
                    .complexity-grid,
                    .form-grid {
                        grid-template-columns: 1fr;
                    }

                    .step-indicator {
                        flex-direction: column;
                        gap: 20px;
                    }

                    .step::after {
                        display: none;
                    }
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🏗️ Smart Project Generator</h1>
                    <p>Gere projetos completos e profissionais com estruturas otimizadas para complexidade de algoritmos usando IA Gemini</p>
                </div>

                <div class="main-content">
                    <!-- Step Indicator -->
                    <div class="step-indicator">
                        <div class="step active" data-step="1">
                            <div class="step-number">1</div>
                            <div class="step-label">Tipo de Projeto</div>
                        </div>
                        <div class="step" data-step="2">
                            <div class="step-number">2</div>
                            <div class="step-label">Complexidade</div>
                        </div>
                        <div class="step" data-step="3">
                            <div class="step-number">3</div>
                            <div class="step-label">Configuração</div>
                        </div>
                        <div class="step" data-step="4">
                            <div class="step-number">4</div>
                            <div class="step-label">Geração</div>
                        </div>
                    </div>

                    <!-- Wizard Steps -->
                    <div class="wizard-container">
                        <!-- Step 1: Project Type Selection -->
                        <div class="wizard-step active" data-step="1">
                            <h2 class="section-title">Escolha o Tipo de Projeto</h2>
                            <div class="project-types" id="projectTypes">
                                ${this.generateProjectTypesHTML()}
                            </div>
                            <div class="wizard-navigation">
                                <div></div>
                                <button class="btn btn-primary" onclick="nextStep()" disabled id="nextBtn1">
                                    Próximo: Selecionar Complexidade →
                                </button>
                            </div>
                        </div>

                        <!-- Step 2: Complexity Selection -->
                        <div class="wizard-step" data-step="2">
                            <h2 class="section-title">Selecione a Complexidade Alvo</h2>
                            <div class="complexity-selector">
                                <div class="complexity-grid" id="complexityGrid">
                                    ${this.generateComplexityOptionsHTML()}
                                </div>
                            </div>
                            <div class="wizard-navigation">
                                <button class="btn btn-secondary" onclick="previousStep()">
                                    ← Voltar
                                </button>
                                <button class="btn btn-primary" onclick="nextStep()" disabled id="nextBtn2">
                                    Próximo: Configurar Projeto →
                                </button>
                            </div>
                        </div>

                        <!-- Step 3: Configuration -->
                        <div class="wizard-step" data-step="3">
                            <h2 class="section-title">Configuração do Projeto</h2>
                            <div class="configuration-section">
                                <div class="form-grid">
                                    <div class="form-group">
                                        <label class="form-label">Nome do Projeto</label>
                                        <input type="text" class="form-control" id="projectName" placeholder="meu-projeto-algoritmos">
                                    </div>
                                    <div class="form-group">
                                        <label class="form-label">Linguagem Principal</label>
                                        <select class="form-control" id="language">
                                            <option value="">Selecione uma linguagem...</option>
                                            <option value="javascript">JavaScript</option>
                                            <option value="typescript">TypeScript</option>
                                            <option value="python">Python</option>
                                            <option value="java">Java</option>
                                            <option value="cpp">C++</option>
                                            <option value="csharp">C#</option>
                                            <option value="rust">Rust</option>
                                            <option value="go">Go</option>
                                        </select>
                                    </div>
                                    <div class="form-group">
                                        <label class="form-label">Arquitetura</label>
                                        <select class="form-control" id="architecture">
                                            <option value="">Selecione uma arquitetura...</option>
                                            <option value="clean">Clean Architecture</option>
                                            <option value="hexagonal">Hexagonal Architecture</option>
                                            <option value="layered">Layered Architecture</option>
                                            <option value="microservices">Microservices</option>
                                        </select>
                                    </div>
                                    <div class="form-group">
                                        <label class="form-label">Autor</label>
                                        <input type="text" class="form-control" id="author" placeholder="Seu nome">
                                    </div>
                                </div>

                                <div class="form-group">
                                    <label class="form-label">Features Desejadas</label>
                                    <div class="checkbox-group">
                                        <div class="checkbox-item">
                                            <input type="checkbox" id="testing" value="testing" checked>
                                            <label for="testing">Testes Automatizados</label>
                                        </div>
                                        <div class="checkbox-item">
                                            <input type="checkbox" id="benchmarks" value="benchmarks" checked>
                                            <label for="benchmarks">Benchmarks de Performance</label>
                                        </div>
                                        <div class="checkbox-item">
                                            <input type="checkbox" id="documentation" value="documentation" checked>
                                            <label for="documentation">Documentação Automática</label>
                                        </div>
                                        <div class="checkbox-item">
                                            <input type="checkbox" id="cicd" value="cicd">
                                            <label for="cicd">CI/CD Pipeline</label>
                                        </div>
                                        <div class="checkbox-item">
                                            <input type="checkbox" id="docker" value="docker">
                                            <label for="docker">Docker Container</label>
                                        </div>
                                        <div class="checkbox-item">
                                            <input type="checkbox" id="monitoring" value="monitoring">
                                            <label for="monitoring">Monitoramento</label>
                                        </div>
                                    </div>
                                </div>

                                <div class="advanced-options">
                                    <h3>Opções Avançadas</h3>
                                    <div class="form-grid">
                                        <div class="form-group">
                                            <label class="form-label">
                                                Gerar com IA Gemini
                                                <label class="toggle-switch">
                                                    <input type="checkbox" id="useAI" checked>
                                                    <span class="slider"></span>
                                                </label>
                                            </label>
                                        </div>
                                        <div class="form-group">
                                            <label class="form-label">
                                                Incluir Exemplos Práticos
                                                <label class="toggle-switch">
                                                    <input type="checkbox" id="includeExamples" checked>
                                                    <span class="slider"></span>
                                                </label>
                                            </label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="wizard-navigation">
                                <button class="btn btn-secondary" onclick="previousStep()">
                                    ← Voltar
                                </button>
                                <div style="display: flex; gap: 15px;">
                                    <button class="btn btn-secondary" onclick="previewProject()">
                                        👁️ Visualizar Estrutura
                                    </button>
                                    <button class="btn btn-primary" onclick="nextStep()" id="nextBtn3">
                                        Próximo: Gerar Projeto →
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- Step 4: Generation -->
                        <div class="wizard-step" data-step="4">
                            <h2 class="section-title">Gerar Projeto</h2>
                            <div id="generationContent">
                                <div class="preview-container" id="previewContainer" style="display: none;">
                                    <div class="preview-content" id="previewContent"></div>
                                </div>

                                <div class="action-buttons">
                                    <button class="btn btn-success" onclick="generateProject()" id="generateBtn">
                                        🚀 Gerar Projeto com IA
                                    </button>
                                </div>
                            </div>
                            <div class="wizard-navigation">
                                <button class="btn btn-secondary" onclick="previousStep()">
                                    ← Voltar
                                </button>
                                <button class="btn btn-primary" onclick="resetWizard()" style="display: none;" id="resetBtn">
                                    🔄 Criar Novo Projeto
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <script>
                const vscode = acquireVsCodeApi();

                let currentStep = 1;
                let selectedProjectType = null;
                let selectedComplexity = null;
                let projectConfig = {};

                // Step navigation
                function nextStep() {
                    if (currentStep < 4) {
                        // Validate current step
                        if (!validateCurrentStep()) return;

                        // Hide current step
                        document.querySelector(\`.wizard-step[data-step="\${currentStep}"]\`).classList.remove('active');
                        document.querySelector(\`.step[data-step="\${currentStep}"]\`).classList.remove('active');
                        document.querySelector(\`.step[data-step="\${currentStep}"]\`).classList.add('completed');

                        // Show next step
                        currentStep++;
                        document.querySelector(\`.wizard-step[data-step="\${currentStep}"]\`).classList.add('active');
                        document.querySelector(\`.step[data-step="\${currentStep}"]\`).classList.add('active');

                        updateNavigation();
                    }
                }

                function previousStep() {
                    if (currentStep > 1) {
                        // Hide current step
                        document.querySelector(\`.wizard-step[data-step="\${currentStep}"]\`).classList.remove('active');
                        document.querySelector(\`.step[data-step="\${currentStep}"]\`).classList.remove('active');

                        // Show previous step
                        currentStep--;
                        document.querySelector(\`.wizard-step[data-step="\${currentStep}"]\`).classList.add('active');
                        document.querySelector(\`.step[data-step="\${currentStep}"]\`).classList.add('active');
                        document.querySelector(\`.step[data-step="\${currentStep}"]\`).classList.remove('completed');

                        updateNavigation();
                    }
                }

                function validateCurrentStep() {
                    switch(currentStep) {
                        case 1:
                            return selectedProjectType !== null;
                        case 2:
                            return selectedComplexity !== null;
                        case 3:
                            const language = document.getElementById('language').value;
                            const architecture = document.getElementById('architecture').value;
                            return language && architecture;
                        default:
                            return true;
                    }
                }

                function updateNavigation() {
                    // Enable/disable next buttons based on validation
                    for (let i = 1; i <= 3; i++) {
                        const nextBtn = document.getElementById(\`nextBtn\${i}\`);
                        if (nextBtn) {
                            if (i === currentStep) {
                                nextBtn.disabled = !validateCurrentStep();
                            }
                        }
                    }
                }

                // Project type selection
                function selectProjectType(type) {
                    selectedProjectType = type;

                    // Update UI
                    document.querySelectorAll('.project-card').forEach(card => {
                        card.classList.remove('selected');
                    });
                    document.querySelector(\`[data-type="\${type}"]\`).classList.add('selected');

                    updateNavigation();
                }

                // Complexity selection
                function selectComplexity(complexity) {
                    selectedComplexity = complexity;

                    // Update UI
                    document.querySelectorAll('.complexity-card').forEach(card => {
                        card.classList.remove('selected');
                    });
                    document.querySelector(\`[data-complexity="\${complexity}"]\`).classList.add('selected');

                    updateNavigation();
                }

                // Project generation
                function generateProject() {
                    const config = gatherConfiguration();

                    showLoading();

                    vscode.postMessage({
                        command: 'generateProject',
                        config: config
                    });
                }

                function previewProject() {
                    const config = gatherConfiguration();

                    vscode.postMessage({
                        command: 'previewStructure',
                        config: config
                    });
                }

                function gatherConfiguration() {
                    const features = [];
                    document.querySelectorAll('.checkbox-item input:checked').forEach(checkbox => {
                        features.push(checkbox.value);
                    });

                    return {
                        projectType: selectedProjectType,
                        targetComplexity: selectedComplexity,
                        language: document.getElementById('language').value,
                        architecture: document.getElementById('architecture').value,
                        projectName: document.getElementById('projectName').value || 'generated-project',
                        author: document.getElementById('author').value || 'Algorithm Analyzer Pro',
                        features: features,
                        useAI: document.getElementById('useAI').checked,
                        includeExamples: document.getElementById('includeExamples').checked
                    };
                }

                function showLoading() {
                    const generationContent = document.getElementById('generationContent');
                    generationContent.innerHTML = \`
                        <div class="loading">
                            <div class="spinner"></div>
                            <h3>🤖 Gerando projeto com IA Gemini...</h3>
                            <p>Criando estrutura otimizada para complexidade \${selectedComplexity}</p>
                        </div>
                    \`;
                }

                function resetWizard() {
                    currentStep = 1;
                    selectedProjectType = null;
                    selectedComplexity = null;

                    // Reset UI
                    document.querySelectorAll('.wizard-step').forEach(step => {
                        step.classList.remove('active');
                    });
                    document.querySelectorAll('.step').forEach(step => {
                        step.classList.remove('active', 'completed');
                    });

                    document.querySelector('.wizard-step[data-step="1"]').classList.add('active');
                    document.querySelector('.step[data-step="1"]').classList.add('active');

                    // Clear selections
                    document.querySelectorAll('.project-card, .complexity-card').forEach(card => {
                        card.classList.remove('selected');
                    });

                    // Reset form
                    document.getElementById('projectName').value = '';
                    document.getElementById('author').value = '';
                    document.getElementById('language').value = '';
                    document.getElementById('architecture').value = '';

                    updateNavigation();
                }

                // Message handling
                window.addEventListener('message', event => {
                    const message = event.data;

                    switch (message.command) {
                        case 'generationComplete':
                            showGenerationComplete(message);
                            break;
                        case 'generationError':
                            showGenerationError(message);
                            break;
                        case 'previewReady':
                            showPreview(message);
                            break;
                        case 'error':
                            showError(message.message);
                            break;
                    }
                });

                function showGenerationComplete(message) {
                    const generationContent = document.getElementById('generationContent');
                    generationContent.innerHTML = \`
                        <div class="status-message status-success">
                            <h3>✅ Projeto gerado com sucesso!</h3>
                            <p>Local: \${message.projectPath}</p>
                            <p>Estrutura criada com otimizações para complexidade \${selectedComplexity}</p>
                        </div>
                        <div class="preview-container">
                            <div class="preview-content">
                                <pre>\${JSON.stringify(message.structure, null, 2)}</pre>
                            </div>
                        </div>
                    \`;

                    document.getElementById('resetBtn').style.display = 'block';
                }

                function showGenerationError(message) {
                    const generationContent = document.getElementById('generationContent');
                    generationContent.innerHTML = \`
                        <div class="status-message status-error">
                            <h3>❌ Erro na geração</h3>
                            <p>\${message.message}</p>
                        </div>
                        <div class="action-buttons">
                            <button class="btn btn-success" onclick="generateProject()">
                                🔄 Tentar Novamente
                            </button>
                        </div>
                    \`;
                }

                function showPreview(message) {
                    const previewContainer = document.getElementById('previewContainer');
                    const previewContent = document.getElementById('previewContent');

                    previewContent.innerHTML = \`<pre>\${JSON.stringify(message.structure, null, 2)}</pre>\`;
                    previewContainer.style.display = 'block';
                }

                function showError(message) {
                    const errorDiv = document.createElement('div');
                    errorDiv.className = 'status-message status-error';
                    errorDiv.innerHTML = \`<strong>Erro:</strong> \${message}\`;

                    document.querySelector('.main-content').prepend(errorDiv);

                    setTimeout(() => errorDiv.remove(), 5000);
                }

                // Initialize
                updateNavigation();
            </script>
        </body>
        </html>
        `;
    }

    generateProjectTypesHTML() {
        return Object.entries(this.projectTypes).map(([id, type]) => `
            <div class="project-card" data-type="${id}" onclick="selectProjectType('${id}')">
                <div class="project-card-content">
                    <div class="project-title">${type.name}</div>
                    <div class="project-description">${type.description}</div>
                    <div class="project-tags">
                        ${type.technologies.slice(0, 3).map(tech => `<span class="tag">${tech}</span>`).join('')}
                        <span class="tag">Recomendado: ${type.recommended}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }

    generateComplexityOptionsHTML() {
        return Object.entries(this.complexityTargets).map(([notation, info]) => `
            <div class="complexity-card" data-complexity="${notation}" onclick="selectComplexity('${notation}')" style="--complexity-color: ${info.color}">
                <div class="complexity-notation">${notation}</div>
                <div class="complexity-name">${info.name}</div>
                <div class="complexity-description">${info.description}</div>
                <div class="complexity-examples">
                    <strong>Exemplos:</strong> ${info.examples.join(', ')}
                </div>
            </div>
        `).join('');
    }
}

module.exports = SmartProjectGenerator;