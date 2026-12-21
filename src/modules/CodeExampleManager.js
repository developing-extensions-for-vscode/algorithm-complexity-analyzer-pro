const vscode = require('vscode');
const SupabaseConnection = require('../database/SupabaseConnection');
const ComplexityTypeManager = require('./ComplexityTypeManager');

class CodeExampleManager {
    constructor() {
        this.db = new SupabaseConnection();
        this.complexityManager = new ComplexityTypeManager();
        this.currentUser = null;
        this.userRole = null;
    }

    setCurrentUser(user, role) {
        this.currentUser = user;
        this.userRole = role;
    }

    async openCodeExampleInterface() {
        const panel = vscode.window.createWebviewPanel(
            'codeExampleManager',
            '📝 Gerenciador de Exemplos de Código',
            vscode.ViewColumn.One,
            {
                enableScripts: true,
                retainContextWhenHidden: true,
                localResourceRoots: []
            }
        );

        panel.webview.html = this.getCodeExampleHTML();

        panel.webview.onDidReceiveMessage(async (message) => {
            try {
                switch (message.command) {
                    case 'submitCodeExample':
                        await this.handleCodeExampleSubmission(message.data, panel);
                        break;
                    case 'loadCodeExamples':
                        await this.loadCodeExamples(message.filters, panel);
                        break;
                    case 'searchCodeExamples':
                        await this.searchCodeExamples(message.query, message.filters, panel);
                        break;
                    case 'voteCodeExample':
                        await this.voteCodeExample(message.exampleId, message.voteType, panel);
                        break;
                    case 'addComment':
                        await this.addComment(message.exampleId, message.comment, message.parentId, panel);
                        break;
                    case 'moderateExample':
                        await this.moderateCodeExample(message.exampleId, message.action, message.notes, panel);
                        break;
                    case 'createCollection':
                        await this.createCollection(message.data, panel);
                        break;
                    case 'addToCollection':
                        await this.addToCollection(message.collectionId, message.exampleId, panel);
                        break;
                    case 'analyzeCode':
                        await this.analyzeCodeForSubmission(message.code, message.language, panel);
                        break;
                    case 'loadComplexityTypes':
                        await this.loadComplexityTypes(panel);
                        break;
                    case 'loadCategories':
                        await this.loadCategories(message.course, panel);
                        break;
                    case 'getPendingExamples':
                        await this.getPendingExamples(panel);
                        break;
                    case 'getMyExamples':
                        await this.getMyExamples(panel);
                        break;
                    case 'getFeatured':
                        await this.getFeaturedExamples(panel);
                        break;
                    case 'getPopular':
                        await this.getPopularExamples(panel);
                        break;
                }
            } catch (error) {
                panel.webview.postMessage({
                    command: 'error',
                    message: `Erro: ${error.message}`
                });
            }
        });

        // Carregar dados iniciais
        await this.loadInitialData(panel);

        return panel;
    }

    async handleCodeExampleSubmission(data, panel) {
        try {
            if (!this.currentUser) {
                panel.webview.postMessage({
                    command: 'error',
                    message: 'Usuário não logado'
                });
                return;
            }

            panel.webview.postMessage({
                command: 'submissionStarted',
                message: '🔍 Analisando código e criando exemplo...'
            });

            // Analisar complexidade do código
            const complexityAnalysis = await this.complexityManager.analyzeCodeComplexity(data.code, data.language);

            // Obter tipo de complexidade e categoria
            const complexityType = await this.complexityManager.getComplexityTypeForNotation(data.manualComplexity || complexityAnalysis?.analysis?.overallComplexity || 'O(n)');
            const categories = await this.complexityManager.getCategoriesForCourse(data.course);
            const category = categories.find(cat => cat.name === data.algorithmCategory) || categories[0];

            // Criar exemplo de código
            const codeExampleData = {
                title: data.title,
                description: data.description,
                code: data.code,
                language: data.language,
                complexity_type_id: complexityType?.id || null,
                algorithm_category_id: category?.id || null,
                course: data.course,
                difficulty_level: data.difficultyLevel,

                // Análise automática
                analyzed_complexity: complexityAnalysis?.analysis || null,
                manual_complexity: data.manualComplexity || null,
                complexity_verified: this.userRole === 'teacher',

                // Metadados
                lines_of_code: data.code.split('\n').length,
                tags: data.tags || [],
                is_optimized: data.isOptimized || false,
                optimization_notes: data.optimizationNotes || '',

                // Casos de teste
                test_cases: data.testCases || [],

                // Autor
                created_by_type: this.userRole,
                created_by_id: this.currentUser.id,
                created_by_name: this.currentUser.name,

                // Status inicial
                status: this.userRole === 'teacher' ? 'approved' : 'pending',
                is_public: data.isPublic !== false
            };

            const createdExample = await this.db.createCodeExample(codeExampleData);

            panel.webview.postMessage({
                command: 'submissionSuccess',
                example: createdExample,
                message: this.userRole === 'teacher'
                    ? '✅ Exemplo criado e aprovado automaticamente!'
                    : '✅ Exemplo enviado para moderação!'
            });

            // Recarregar lista
            await this.loadCodeExamples({}, panel);

        } catch (error) {
            console.error('Erro ao submeter exemplo:', error);
            panel.webview.postMessage({
                command: 'submissionError',
                message: `Erro ao criar exemplo: ${error.message}`
            });
        }
    }

    async loadCodeExamples(filters, panel) {
        try {
            let examples = [];

            if (filters.course) {
                examples = await this.db.getCodeExamplesByCourse(filters.course, filters.status || 'approved');
            } else if (filters.complexity) {
                examples = await this.db.getCodeExamplesByComplexity(filters.complexity, filters.status || 'approved');
            } else {
                examples = await this.db.getPopularCodeExamples(50);
            }

            // Enriquecer com dados de complexidade e categoria
            const enrichedExamples = await this.enrichExamplesWithMetadata(examples);

            panel.webview.postMessage({
                command: 'examplesLoaded',
                examples: enrichedExamples,
                filters: filters
            });

        } catch (error) {
            console.error('Erro ao carregar exemplos:', error);
            panel.webview.postMessage({
                command: 'error',
                message: `Erro ao carregar exemplos: ${error.message}`
            });
        }
    }

    async searchCodeExamples(query, filters, panel) {
        try {
            const examples = await this.db.searchCodeExamples(query, filters);
            const enrichedExamples = await this.enrichExamplesWithMetadata(examples);

            panel.webview.postMessage({
                command: 'searchResults',
                examples: enrichedExamples,
                query: query,
                filters: filters
            });

        } catch (error) {
            console.error('Erro na busca:', error);
            panel.webview.postMessage({
                command: 'error',
                message: `Erro na busca: ${error.message}`
            });
        }
    }

    async enrichExamplesWithMetadata(examples) {
        const enriched = [];

        for (const example of examples) {
            // Obter dados de complexidade
            const complexityType = example.complexity_type_id
                ? await this.db.request(`complexity_types?id=eq.${example.complexity_type_id}`)
                : [];

            // Obter dados de categoria
            const category = example.algorithm_category_id
                ? await this.db.request(`algorithm_categories?id=eq.${example.algorithm_category_id}`)
                : [];

            // Obter estatísticas
            const stats = await this.db.getCodeExampleStats(example.id);

            enriched.push({
                ...example,
                complexity_type: complexityType.length > 0 ? complexityType[0] : null,
                algorithm_category: category.length > 0 ? category[0] : null,
                stats: stats
            });
        }

        return enriched;
    }

    async voteCodeExample(exampleId, voteType, panel) {
        try {
            if (!this.currentUser) {
                panel.webview.postMessage({
                    command: 'error',
                    message: 'Faça login para votar'
                });
                return;
            }

            const result = await this.db.voteCodeExample(
                exampleId,
                this.userRole,
                this.currentUser.id,
                voteType
            );

            panel.webview.postMessage({
                command: 'voteResult',
                exampleId: exampleId,
                result: result
            });

        } catch (error) {
            console.error('Erro ao votar:', error);
            panel.webview.postMessage({
                command: 'error',
                message: `Erro ao votar: ${error.message}`
            });
        }
    }

    async addComment(exampleId, comment, parentId, panel) {
        try {
            if (!this.currentUser) {
                panel.webview.postMessage({
                    command: 'error',
                    message: 'Faça login para comentar'
                });
                return;
            }

            const newComment = await this.db.addCodeExampleComment(
                exampleId,
                this.userRole,
                this.currentUser.id,
                this.currentUser.name,
                comment,
                parentId
            );

            panel.webview.postMessage({
                command: 'commentAdded',
                exampleId: exampleId,
                comment: newComment
            });

        } catch (error) {
            console.error('Erro ao adicionar comentário:', error);
            panel.webview.postMessage({
                command: 'error',
                message: `Erro ao comentar: ${error.message}`
            });
        }
    }

    async moderateCodeExample(exampleId, action, notes, panel) {
        try {
            if (this.userRole !== 'teacher') {
                panel.webview.postMessage({
                    command: 'error',
                    message: 'Apenas professores podem moderar exemplos'
                });
                return;
            }

            await this.db.moderateCodeExample(exampleId, this.currentUser.id, action, notes);

            panel.webview.postMessage({
                command: 'moderationComplete',
                exampleId: exampleId,
                action: action,
                message: `Exemplo ${action === 'approved' ? 'aprovado' : action === 'rejected' ? 'rejeitado' : 'sinalizado'} com sucesso`
            });

            // Recarregar lista de pendentes
            await this.getPendingExamples(panel);

        } catch (error) {
            console.error('Erro na moderação:', error);
            panel.webview.postMessage({
                command: 'error',
                message: `Erro na moderação: ${error.message}`
            });
        }
    }

    async createCollection(data, panel) {
        try {
            if (!this.currentUser) {
                panel.webview.postMessage({
                    command: 'error',
                    message: 'Faça login para criar coleção'
                });
                return;
            }

            const collectionData = {
                name: data.name,
                description: data.description,
                created_by_type: this.userRole,
                created_by_id: this.currentUser.id,
                created_by_name: this.currentUser.name,
                is_public: data.isPublic !== false,
                course: data.course,
                complexity_focus: data.complexityFocus
            };

            const collection = await this.db.createCodeExampleCollection(collectionData);

            panel.webview.postMessage({
                command: 'collectionCreated',
                collection: collection,
                message: '✅ Coleção criada com sucesso!'
            });

        } catch (error) {
            console.error('Erro ao criar coleção:', error);
            panel.webview.postMessage({
                command: 'error',
                message: `Erro ao criar coleção: ${error.message}`
            });
        }
    }

    async analyzeCodeForSubmission(code, language, panel) {
        try {
            const analysis = await this.complexityManager.analyzeCodeComplexity(code, language);

            panel.webview.postMessage({
                command: 'codeAnalyzed',
                analysis: analysis
            });

        } catch (error) {
            console.error('Erro na análise:', error);
            panel.webview.postMessage({
                command: 'error',
                message: `Erro na análise: ${error.message}`
            });
        }
    }

    async loadComplexityTypes(panel) {
        try {
            const types = await this.db.getAllComplexityTypes();

            panel.webview.postMessage({
                command: 'complexityTypesLoaded',
                types: types
            });

        } catch (error) {
            console.error('Erro ao carregar tipos de complexidade:', error);
        }
    }

    async loadCategories(course, panel) {
        try {
            const categories = await this.complexityManager.getCategoriesForCourse(course);

            panel.webview.postMessage({
                command: 'categoriesLoaded',
                categories: categories,
                course: course
            });

        } catch (error) {
            console.error('Erro ao carregar categorias:', error);
        }
    }

    async getPendingExamples(panel) {
        try {
            if (this.userRole !== 'teacher') {
                return;
            }

            const pendingExamples = await this.db.getPendingCodeExamples();
            const enrichedExamples = await this.enrichExamplesWithMetadata(pendingExamples);

            panel.webview.postMessage({
                command: 'pendingExamplesLoaded',
                examples: enrichedExamples
            });

        } catch (error) {
            console.error('Erro ao carregar exemplos pendentes:', error);
        }
    }

    async getMyExamples(panel) {
        try {
            if (!this.currentUser) return;

            const myExamples = await this.db.getCodeExamplesByAuthor(this.userRole, this.currentUser.id);
            const enrichedExamples = await this.enrichExamplesWithMetadata(myExamples);

            panel.webview.postMessage({
                command: 'myExamplesLoaded',
                examples: enrichedExamples
            });

        } catch (error) {
            console.error('Erro ao carregar meus exemplos:', error);
        }
    }

    async getFeaturedExamples(panel) {
        try {
            const featured = await this.db.getFeaturedCodeExamples();
            const enrichedExamples = await this.enrichExamplesWithMetadata(featured);

            panel.webview.postMessage({
                command: 'featuredExamplesLoaded',
                examples: enrichedExamples
            });

        } catch (error) {
            console.error('Erro ao carregar exemplos em destaque:', error);
        }
    }

    async getPopularExamples(panel) {
        try {
            const popular = await this.db.getPopularCodeExamples();
            const enrichedExamples = await this.enrichExamplesWithMetadata(popular);

            panel.webview.postMessage({
                command: 'popularExamplesLoaded',
                examples: enrichedExamples
            });

        } catch (error) {
            console.error('Erro ao carregar exemplos populares:', error);
        }
    }

    async loadInitialData(panel) {
        try {
            // Carregar tipos de complexidade
            await this.loadComplexityTypes(panel);

            // Carregar exemplos populares
            await this.getPopularExamples(panel);

            // Se for professor, carregar pendentes
            if (this.userRole === 'teacher') {
                await this.getPendingExamples(panel);
            }

            // Carregar meus exemplos se logado
            if (this.currentUser) {
                await this.getMyExamples(panel);
            }

        } catch (error) {
            console.error('Erro ao carregar dados iniciais:', error);
        }
    }

    getCodeExampleHTML() {
        return `
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Code Example Manager</title>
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
                }

                .container {
                    max-width: 1600px;
                    margin: 0 auto;
                    background: rgba(255, 255, 255, 0.95);
                    border-radius: 25px;
                    box-shadow: 0 25px 80px rgba(0, 0, 0, 0.15);
                    overflow: hidden;
                    backdrop-filter: blur(10px);
                    margin-top: 20px;
                    margin-bottom: 20px;
                    min-height: 95vh;
                }

                .header {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    padding: 40px;
                    text-align: center;
                }

                .header h1 {
                    font-size: 2.5em;
                    font-weight: 700;
                    margin-bottom: 15px;
                }

                .nav-tabs {
                    display: flex;
                    background: #f8f9fa;
                    border-bottom: 2px solid #e9ecef;
                    overflow-x: auto;
                }

                .nav-tab {
                    padding: 15px 25px;
                    cursor: pointer;
                    border: none;
                    background: none;
                    font-weight: 600;
                    color: #666;
                    transition: all 0.3s ease;
                    border-bottom: 3px solid transparent;
                    white-space: nowrap;
                }

                .nav-tab:hover {
                    background: rgba(102, 126, 234, 0.1);
                    color: #667eea;
                }

                .nav-tab.active {
                    color: #667eea;
                    border-bottom-color: #667eea;
                    background: white;
                }

                .tab-content {
                    display: none;
                    padding: 40px;
                }

                .tab-content.active {
                    display: block;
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

                .code-editor {
                    width: 100%;
                    min-height: 300px;
                    font-family: 'Courier New', monospace;
                    font-size: 14px;
                    padding: 20px;
                    border: 2px solid #e9ecef;
                    border-radius: 12px;
                    background: #1e1e1e;
                    color: #d4d4d4;
                    resize: vertical;
                }

                .code-editor:focus {
                    border-color: #667eea;
                    box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
                }

                .btn {
                    padding: 15px 30px;
                    border: none;
                    border-radius: 25px;
                    font-size: 1.1em;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    margin: 5px;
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
                }

                .btn-success {
                    background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
                    color: white;
                }

                .btn-danger {
                    background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
                    color: white;
                }

                .example-card {
                    background: white;
                    border-radius: 15px;
                    padding: 25px;
                    margin-bottom: 20px;
                    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
                    transition: transform 0.3s ease;
                }

                .example-card:hover {
                    transform: translateY(-5px);
                }

                .example-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    margin-bottom: 15px;
                }

                .example-title {
                    font-size: 1.4em;
                    font-weight: 700;
                    color: #333;
                    margin-bottom: 5px;
                }

                .example-meta {
                    display: flex;
                    gap: 10px;
                    flex-wrap: wrap;
                    margin-bottom: 15px;
                }

                .meta-tag {
                    padding: 5px 12px;
                    border-radius: 15px;
                    font-size: 0.85em;
                    font-weight: 500;
                }

                .complexity-tag {
                    color: white;
                }

                .language-tag {
                    background: #e9ecef;
                    color: #495057;
                }

                .course-tag {
                    background: rgba(102, 126, 234, 0.1);
                    color: #667eea;
                }

                .code-preview {
                    background: #1e1e1e;
                    color: #d4d4d4;
                    padding: 20px;
                    border-radius: 10px;
                    font-family: 'Courier New', monospace;
                    font-size: 13px;
                    overflow-x: auto;
                    margin: 15px 0;
                    max-height: 200px;
                    overflow-y: auto;
                }

                .example-actions {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-top: 20px;
                    padding-top: 15px;
                    border-top: 1px solid #e9ecef;
                }

                .vote-buttons {
                    display: flex;
                    gap: 10px;
                }

                .vote-btn {
                    background: none;
                    border: 1px solid #e9ecef;
                    padding: 8px 15px;
                    border-radius: 20px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    display: flex;
                    align-items: center;
                    gap: 5px;
                }

                .vote-btn:hover {
                    background: #f8f9fa;
                }

                .vote-btn.active {
                    background: #667eea;
                    color: white;
                    border-color: #667eea;
                }

                .stats {
                    display: flex;
                    gap: 15px;
                    color: #666;
                    font-size: 0.9em;
                }

                .search-section {
                    background: #f8f9fa;
                    padding: 25px;
                    border-radius: 15px;
                    margin-bottom: 30px;
                }

                .search-grid {
                    display: grid;
                    grid-template-columns: 2fr 1fr 1fr 1fr auto;
                    gap: 15px;
                    align-items: end;
                }

                .filter-section {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 15px;
                    margin-top: 20px;
                }

                .moderation-panel {
                    background: #fff3cd;
                    border: 1px solid #ffeaa7;
                    border-radius: 10px;
                    padding: 20px;
                    margin-bottom: 20px;
                }

                .status-message {
                    padding: 15px;
                    border-radius: 10px;
                    margin: 15px 0;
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

                .loading {
                    text-align: center;
                    padding: 40px;
                    color: #667eea;
                }

                .spinner {
                    width: 40px;
                    height: 40px;
                    border: 4px solid rgba(102, 126, 234, 0.2);
                    border-top: 4px solid #667eea;
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                    margin: 0 auto 20px;
                }

                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }

                .hidden {
                    display: none !important;
                }

                @media (max-width: 768px) {
                    .container {
                        margin: 10px;
                        border-radius: 15px;
                    }

                    .header {
                        padding: 30px 20px;
                    }

                    .header h1 {
                        font-size: 2em;
                    }

                    .tab-content {
                        padding: 20px;
                    }

                    .search-grid {
                        grid-template-columns: 1fr;
                    }

                    .example-header {
                        flex-direction: column;
                        align-items: flex-start;
                    }

                    .example-actions {
                        flex-direction: column;
                        gap: 15px;
                        align-items: flex-start;
                    }
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>📝 Gerenciador de Exemplos de Código</h1>
                    <p>Compartilhe e explore exemplos de código com análise de complexidade</p>
                </div>

                <div class="nav-tabs">
                    <button class="nav-tab active" onclick="showTab('explore')">🔍 Explorar</button>
                    <button class="nav-tab" onclick="showTab('submit')">📝 Enviar Código</button>
                    <button class="nav-tab" onclick="showTab('my-examples')">👤 Meus Exemplos</button>
                    <button class="nav-tab" onclick="showTab('featured')">⭐ Em Destaque</button>
                    <button class="nav-tab" onclick="showTab('moderation')" id="moderationTab" style="display: none;">🛡️ Moderação</button>
                    <button class="nav-tab" onclick="showTab('collections')">📚 Coleções</button>
                </div>

                <!-- Explore Tab -->
                <div class="tab-content active" id="explore">
                    <div class="search-section">
                        <h3>🔍 Buscar Exemplos</h3>
                        <div class="search-grid">
                            <input type="text" class="form-control" id="searchQuery" placeholder="Buscar por título, descrição ou tags...">
                            <select class="form-control" id="filterCourse">
                                <option value="">Todos os cursos</option>
                                <option value="Logica de algoritmos">Lógica de Algoritmos</option>
                                <option value="Estruturas de dados 1">Estruturas de Dados 1</option>
                                <option value="Estruturas de dados 2">Estruturas de Dados 2</option>
                                <option value="Algoritmos e complexidade 1">Algoritmos e Complexidade 1</option>
                                <option value="Algoritmos e complexidade 2">Algoritmos e Complexidade 2</option>
                            </select>
                            <select class="form-control" id="filterLanguage">
                                <option value="">Todas as linguagens</option>
                                <option value="javascript">JavaScript</option>
                                <option value="python">Python</option>
                                <option value="java">Java</option>
                                <option value="cpp">C++</option>
                                <option value="c">C</option>
                            </select>
                            <select class="form-control" id="filterComplexity">
                                <option value="">Todas as complexidades</option>
                            </select>
                            <button class="btn btn-primary" onclick="performSearch()">🔍 Buscar</button>
                        </div>
                    </div>

                    <div id="examplesContainer">
                        <div class="loading">
                            <div class="spinner"></div>
                            <p>Carregando exemplos...</p>
                        </div>
                    </div>
                </div>

                <!-- Submit Tab -->
                <div class="tab-content" id="submit">
                    <h3>📝 Enviar Novo Exemplo de Código</h3>

                    <form id="submitForm">
                        <div class="form-grid">
                            <div class="form-group">
                                <label class="form-label">Título</label>
                                <input type="text" class="form-control" id="exampleTitle" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Curso</label>
                                <select class="form-control" id="exampleCourse" required onchange="loadCategoriesForCourse()">
                                    <option value="">Selecione um curso</option>
                                    <option value="Logica de algoritmos">Lógica de Algoritmos</option>
                                    <option value="Estruturas de dados 1">Estruturas de Dados 1</option>
                                    <option value="Estruturas de dados 2">Estruturas de Dados 2</option>
                                    <option value="Algoritmos e complexidade 1">Algoritmos e Complexidade 1</option>
                                    <option value="Algoritmos e complexidade 2">Algoritmos e Complexidade 2</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Linguagem</label>
                                <select class="form-control" id="exampleLanguage" required>
                                    <option value="">Selecione uma linguagem</option>
                                    <option value="javascript">JavaScript</option>
                                    <option value="python">Python</option>
                                    <option value="java">Java</option>
                                    <option value="cpp">C++</option>
                                    <option value="c">C</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Nível de Dificuldade</label>
                                <select class="form-control" id="exampleDifficulty" required>
                                    <option value="1">⭐ Iniciante</option>
                                    <option value="2">⭐⭐ Básico</option>
                                    <option value="3">⭐⭐⭐ Intermediário</option>
                                    <option value="4">⭐⭐⭐⭐ Avançado</option>
                                    <option value="5">⭐⭐⭐⭐⭐ Expert</option>
                                </select>
                            </div>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Descrição</label>
                            <textarea class="form-control" id="exampleDescription" rows="3" placeholder="Descreva o que o código faz e seu propósito..." required></textarea>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Código</label>
                            <textarea class="code-editor" id="exampleCode" placeholder="Cole seu código aqui..." required></textarea>
                            <button type="button" class="btn btn-secondary" onclick="analyzeCurrentCode()">🔍 Analisar Complexidade</button>
                        </div>

                        <div id="analysisResult" class="hidden">
                            <h4>📊 Resultado da Análise</h4>
                            <div id="analysisContent"></div>
                        </div>

                        <div class="form-grid">
                            <div class="form-group">
                                <label class="form-label">Categoria do Algoritmo</label>
                                <select class="form-control" id="exampleCategory">
                                    <option value="">Detectar automaticamente</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Complexidade Manual (Opcional)</label>
                                <select class="form-control" id="exampleComplexity">
                                    <option value="">Usar análise automática</option>
                                </select>
                            </div>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Tags (separadas por vírgula)</label>
                            <input type="text" class="form-control" id="exampleTags" placeholder="algoritmo, busca, eficiente...">
                        </div>

                        <div class="form-group">
                            <label>
                                <input type="checkbox" id="isPublic" checked> Tornar público
                            </label>
                        </div>

                        <button type="submit" class="btn btn-primary">📤 Enviar Exemplo</button>
                    </form>
                </div>

                <!-- My Examples Tab -->
                <div class="tab-content" id="my-examples">
                    <h3>👤 Meus Exemplos</h3>
                    <div id="myExamplesContainer">
                        <div class="loading">
                            <div class="spinner"></div>
                            <p>Carregando seus exemplos...</p>
                        </div>
                    </div>
                </div>

                <!-- Featured Tab -->
                <div class="tab-content" id="featured">
                    <h3>⭐ Exemplos em Destaque</h3>
                    <div id="featuredContainer">
                        <div class="loading">
                            <div class="spinner"></div>
                            <p>Carregando exemplos em destaque...</p>
                        </div>
                    </div>
                </div>

                <!-- Moderation Tab -->
                <div class="tab-content" id="moderation">
                    <h3>🛡️ Moderação de Exemplos</h3>
                    <div id="moderationContainer">
                        <div class="loading">
                            <div class="spinner"></div>
                            <p>Carregando exemplos pendentes...</p>
                        </div>
                    </div>
                </div>

                <!-- Collections Tab -->
                <div class="tab-content" id="collections">
                    <h3>📚 Coleções de Exemplos</h3>
                    <button class="btn btn-primary" onclick="showCreateCollectionForm()">➕ Criar Nova Coleção</button>

                    <div id="createCollectionForm" class="hidden" style="margin-top: 20px;">
                        <div class="form-grid">
                            <div class="form-group">
                                <label class="form-label">Nome da Coleção</label>
                                <input type="text" class="form-control" id="collectionName" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Curso (Opcional)</label>
                                <select class="form-control" id="collectionCourse">
                                    <option value="">Todos os cursos</option>
                                    <option value="Logica de algoritmos">Lógica de Algoritmos</option>
                                    <option value="Estruturas de dados 1">Estruturas de Dados 1</option>
                                    <option value="Estruturas de dados 2">Estruturas de Dados 2</option>
                                    <option value="Algoritmos e complexidade 1">Algoritmos e Complexidade 1</option>
                                    <option value="Algoritmos e complexidade 2">Algoritmos e Complexidade 2</option>
                                </select>
                            </div>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Descrição</label>
                            <textarea class="form-control" id="collectionDescription" rows="3"></textarea>
                        </div>
                        <div class="form-group">
                            <label>
                                <input type="checkbox" id="collectionPublic" checked> Coleção pública
                            </label>
                        </div>
                        <button class="btn btn-success" onclick="createCollection()">✅ Criar Coleção</button>
                        <button class="btn btn-secondary" onclick="hideCreateCollectionForm()">❌ Cancelar</button>
                    </div>

                    <div id="collectionsContainer">
                        <!-- Collections will be loaded here -->
                    </div>
                </div>

                <!-- Status Messages -->
                <div id="statusMessages"></div>
            </div>

            <script>
                const vscode = acquireVsCodeApi();

                let currentUser = null;
                let userRole = null;
                let complexityTypes = [];
                let categories = [];

                // Tab management
                function showTab(tabName) {
                    // Hide all tabs
                    document.querySelectorAll('.tab-content').forEach(tab => {
                        tab.classList.remove('active');
                    });
                    document.querySelectorAll('.nav-tab').forEach(tab => {
                        tab.classList.remove('active');
                    });

                    // Show selected tab
                    document.getElementById(tabName).classList.add('active');
                    event.target.classList.add('active');

                    // Load tab-specific data
                    switch(tabName) {
                        case 'explore':
                            loadPopularExamples();
                            break;
                        case 'my-examples':
                            loadMyExamples();
                            break;
                        case 'featured':
                            loadFeaturedExamples();
                            break;
                        case 'moderation':
                            loadPendingExamples();
                            break;
                    }
                }

                // Form submission
                document.getElementById('submitForm').addEventListener('submit', (e) => {
                    e.preventDefault();

                    const formData = {
                        title: document.getElementById('exampleTitle').value,
                        description: document.getElementById('exampleDescription').value,
                        code: document.getElementById('exampleCode').value,
                        language: document.getElementById('exampleLanguage').value,
                        course: document.getElementById('exampleCourse').value,
                        difficultyLevel: parseInt(document.getElementById('exampleDifficulty').value),
                        algorithmCategory: document.getElementById('exampleCategory').value,
                        manualComplexity: document.getElementById('exampleComplexity').value,
                        tags: document.getElementById('exampleTags').value.split(',').map(tag => tag.trim()).filter(tag => tag),
                        isPublic: document.getElementById('isPublic').checked
                    };

                    vscode.postMessage({
                        command: 'submitCodeExample',
                        data: formData
                    });

                    showLoading('Enviando exemplo...');
                });

                // Search functionality
                function performSearch() {
                    const query = document.getElementById('searchQuery').value;
                    const filters = {
                        course: document.getElementById('filterCourse').value,
                        language: document.getElementById('filterLanguage').value,
                        complexity: document.getElementById('filterComplexity').value
                    };

                    vscode.postMessage({
                        command: 'searchCodeExamples',
                        query: query,
                        filters: filters
                    });

                    showLoading('Buscando...', 'examplesContainer');
                }

                function analyzeCurrentCode() {
                    const code = document.getElementById('exampleCode').value;
                    const language = document.getElementById('exampleLanguage').value;

                    if (!code || !language) {
                        showMessage('Preencha o código e selecione a linguagem primeiro', 'error');
                        return;
                    }

                    vscode.postMessage({
                        command: 'analyzeCode',
                        code: code,
                        language: language
                    });

                    showLoading('Analisando código...');
                }

                function loadCategoriesForCourse() {
                    const course = document.getElementById('exampleCourse').value;
                    if (course) {
                        vscode.postMessage({
                            command: 'loadCategories',
                            course: course
                        });
                    }
                }

                function loadPopularExamples() {
                    vscode.postMessage({ command: 'getPopular' });
                }

                function loadMyExamples() {
                    vscode.postMessage({ command: 'getMyExamples' });
                }

                function loadFeaturedExamples() {
                    vscode.postMessage({ command: 'getFeatured' });
                }

                function loadPendingExamples() {
                    vscode.postMessage({ command: 'getPendingExamples' });
                }

                function voteExample(exampleId, voteType) {
                    vscode.postMessage({
                        command: 'voteCodeExample',
                        exampleId: exampleId,
                        voteType: voteType
                    });
                }

                function moderateExample(exampleId, action) {
                    const notes = prompt('Notas da moderação (opcional):') || '';

                    vscode.postMessage({
                        command: 'moderateExample',
                        exampleId: exampleId,
                        action: action,
                        notes: notes
                    });
                }

                function showCreateCollectionForm() {
                    document.getElementById('createCollectionForm').classList.remove('hidden');
                }

                function hideCreateCollectionForm() {
                    document.getElementById('createCollectionForm').classList.add('hidden');
                }

                function createCollection() {
                    const data = {
                        name: document.getElementById('collectionName').value,
                        description: document.getElementById('collectionDescription').value,
                        course: document.getElementById('collectionCourse').value,
                        isPublic: document.getElementById('collectionPublic').checked
                    };

                    vscode.postMessage({
                        command: 'createCollection',
                        data: data
                    });
                }

                function showLoading(message, containerId = 'statusMessages') {
                    const container = document.getElementById(containerId);
                    container.innerHTML = \`
                        <div class="loading">
                            <div class="spinner"></div>
                            <p>\${message}</p>
                        </div>
                    \`;
                }

                function showMessage(message, type = 'success') {
                    const statusDiv = document.getElementById('statusMessages');
                    statusDiv.innerHTML = \`
                        <div class="status-message status-\${type}">
                            \${message}
                        </div>
                    \`;

                    setTimeout(() => {
                        statusDiv.innerHTML = '';
                    }, 5000);
                }

                function renderExamples(examples, containerId) {
                    const container = document.getElementById(containerId);

                    if (examples.length === 0) {
                        container.innerHTML = '<p>Nenhum exemplo encontrado.</p>';
                        return;
                    }

                    container.innerHTML = examples.map(example => \`
                        <div class="example-card">
                            <div class="example-header">
                                <div>
                                    <div class="example-title">\${example.title}</div>
                                    <div class="example-meta">
                                        \${example.complexity_type ? \`<span class="meta-tag complexity-tag" style="background-color: \${example.complexity_type.color}">\${example.complexity_type.display_name}</span>\` : ''}
                                        <span class="meta-tag language-tag">\${example.language.toUpperCase()}</span>
                                        <span class="meta-tag course-tag">\${example.course}</span>
                                        <span class="meta-tag">⭐ Nível \${example.difficulty_level}</span>
                                    </div>
                                </div>
                                <div class="stats">
                                    <span>👍 \${example.stats.likes}</span>
                                    <span>💬 \${example.stats.comments}</span>
                                    <span>👁️ \${example.stats.views}</span>
                                </div>
                            </div>
                            <p>\${example.description}</p>
                            <div class="code-preview">
                                <pre><code>\${example.code.substring(0, 200)}\${example.code.length > 200 ? '...' : ''}</code></pre>
                            </div>
                            <div class="example-actions">
                                <div class="vote-buttons">
                                    <button class="vote-btn" onclick="voteExample('\${example.id}', 'like')">
                                        👍 Curtir
                                    </button>
                                    <button class="vote-btn" onclick="voteExample('\${example.id}', 'helpful')">
                                        💡 Útil
                                    </button>
                                </div>
                                \${userRole === 'teacher' ? \`
                                    <div>
                                        <button class="btn btn-success" onclick="moderateExample('\${example.id}', 'approved')">✅ Aprovar</button>
                                        <button class="btn btn-danger" onclick="moderateExample('\${example.id}', 'rejected')">❌ Rejeitar</button>
                                    </div>
                                \` : ''}
                            </div>
                        </div>
                    \`).join('');
                }

                // Message handling
                window.addEventListener('message', event => {
                    const message = event.data;

                    switch (message.command) {
                        case 'complexityTypesLoaded':
                            complexityTypes = message.types;
                            populateComplexitySelects();
                            break;

                        case 'categoriesLoaded':
                            categories = message.categories;
                            populateCategorySelect();
                            break;

                        case 'examplesLoaded':
                        case 'searchResults':
                            renderExamples(message.examples, 'examplesContainer');
                            break;

                        case 'myExamplesLoaded':
                            renderExamples(message.examples, 'myExamplesContainer');
                            break;

                        case 'featuredExamplesLoaded':
                            renderExamples(message.examples, 'featuredContainer');
                            break;

                        case 'popularExamplesLoaded':
                            renderExamples(message.examples, 'examplesContainer');
                            break;

                        case 'pendingExamplesLoaded':
                            renderExamples(message.examples, 'moderationContainer');
                            // Show moderation tab for teachers
                            if (message.examples.length > 0) {
                                document.getElementById('moderationTab').style.display = 'block';
                            }
                            break;

                        case 'submissionSuccess':
                            showMessage(message.message, 'success');
                            document.getElementById('submitForm').reset();
                            document.getElementById('analysisResult').classList.add('hidden');
                            break;

                        case 'submissionError':
                            showMessage(message.message, 'error');
                            break;

                        case 'codeAnalyzed':
                            displayAnalysisResult(message.analysis);
                            break;

                        case 'moderationComplete':
                            showMessage(message.message, 'success');
                            loadPendingExamples();
                            break;

                        case 'collectionCreated':
                            showMessage(message.message, 'success');
                            hideCreateCollectionForm();
                            break;

                        case 'error':
                            showMessage(message.message, 'error');
                            break;
                    }
                });

                function populateComplexitySelects() {
                    const selects = ['filterComplexity', 'exampleComplexity'];

                    selects.forEach(selectId => {
                        const select = document.getElementById(selectId);
                        complexityTypes.forEach(type => {
                            const option = document.createElement('option');
                            option.value = type.id;
                            option.textContent = \`\${type.name} - \${type.display_name}\`;
                            select.appendChild(option);
                        });
                    });
                }

                function populateCategorySelect() {
                    const select = document.getElementById('exampleCategory');
                    select.innerHTML = '<option value="">Detectar automaticamente</option>';

                    categories.forEach(category => {
                        const option = document.createElement('option');
                        option.value = category.name;
                        option.textContent = \`\${category.icon} \${category.display_name}\`;
                        select.appendChild(option);
                    });
                }

                function displayAnalysisResult(analysis) {
                    const resultDiv = document.getElementById('analysisResult');
                    const contentDiv = document.getElementById('analysisContent');

                    if (analysis && analysis.analysis) {
                        contentDiv.innerHTML = \`
                            <div class="status-message status-success">
                                <strong>Complexidade detectada:</strong> \${analysis.analysis.overallComplexity || 'N/A'}<br>
                                <strong>Categoria sugerida:</strong> \${analysis.category || 'Não detectada'}<br>
                                <strong>Linhas de código:</strong> \${analysis.metadata.lines_of_code}<br>
                                <strong>Contém loops:</strong> \${analysis.metadata.has_loops ? 'Sim' : 'Não'}<br>
                                <strong>Contém recursão:</strong> \${analysis.metadata.has_recursion ? 'Sim' : 'Não'}
                            </div>
                        \`;
                        resultDiv.classList.remove('hidden');
                    } else {
                        showMessage('Não foi possível analisar o código', 'error');
                    }
                }

                // Initialize
                vscode.postMessage({ command: 'loadComplexityTypes' });
                loadPopularExamples();
            </script>
        </body>
        </html>
        `;
    }
}

module.exports = CodeExampleManager;