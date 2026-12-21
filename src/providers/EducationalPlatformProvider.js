const { chaveGemini } = require('../config/chave');
/**
 * 🎓 Provider da Plataforma Educacional para Activity Bar
 * Interface completa para alunos e professores
 */

const vscode = require('vscode');
const SupabaseEducationalService = require('../services/SupabaseEducationalService');

class EducationalPlatformProvider {
    constructor(context) {
        this.context = context;
        this.educationalService = new SupabaseEducationalService();
        this._onDidChangeTreeData = new vscode.EventEmitter();
        this.onDidChangeTreeData = this._onDidChangeTreeData.event;

        // Estado da árvore
        this.treeData = [];
        this.currentUser = null;
        this.userType = null;

        this.refresh();
    }

    /**
     * 🔄 Atualizar árvore
     */
    refresh() {
        const userInfo = this.educationalService.getCurrentUser();
        this.currentUser = userInfo.user;
        this.userType = userInfo.userType;

        this.treeData = this.buildTreeData();
        this._onDidChangeTreeData.fire();
    }

    /**
     * 🌳 Construir dados da árvore
     */
    buildTreeData() {
        if (!this.currentUser) {
            return this.buildLoginTree();
        }

        if (this.userType === 'student') {
            return this.buildStudentTree();
        } else if (this.userType === 'teacher') {
            return this.buildTeacherTree();
        }

        return [];
    }

    /**
     * 🔐 Árvore de Login
     */
    buildLoginTree() {
        return [
            new EducationalTreeItem('🎓 Plataforma Educacional', 'header', vscode.TreeItemCollapsibleState.Expanded, [
                new EducationalTreeItem('👨‍🎓 Login Aluno', 'student-login', vscode.TreeItemCollapsibleState.None),
                new EducationalTreeItem('📝 Cadastro Aluno', 'student-register', vscode.TreeItemCollapsibleState.None),
                new EducationalTreeItem('👨‍🏫 Login Professor', 'teacher-login', vscode.TreeItemCollapsibleState.None)
            ])
        ];
    }

    /**
     * 👨‍🎓 Árvore do Aluno
     */
    buildStudentTree() {
        return [
            new EducationalTreeItem(`👋 ${this.currentUser.name}`, 'student-profile', vscode.TreeItemCollapsibleState.Expanded, [
                new EducationalTreeItem(`📊 Nível: ${this.currentUser.level}`, 'student-level', vscode.TreeItemCollapsibleState.None),
                new EducationalTreeItem(`🏆 Pontos: ${this.currentUser.total_points || 0}`, 'student-points', vscode.TreeItemCollapsibleState.None),
                new EducationalTreeItem(`✅ Atividades: ${this.currentUser.completed_activities || 0}`, 'student-activities', vscode.TreeItemCollapsibleState.None)
            ]),
            new EducationalTreeItem('📚 Estudos', 'studies', vscode.TreeItemCollapsibleState.Expanded, [
                new EducationalTreeItem('🧮 Big O Notation', 'study-bigo', vscode.TreeItemCollapsibleState.None),
                new EducationalTreeItem('🔄 Algoritmos Básicos', 'study-basic', vscode.TreeItemCollapsibleState.None),
                new EducationalTreeItem('📈 Complexidade Avançada', 'study-advanced', vscode.TreeItemCollapsibleState.None),
                new EducationalTreeItem('🎯 Exemplos Práticos', 'study-examples', vscode.TreeItemCollapsibleState.None),
                new EducationalTreeItem('🤖 Chat com Gemini', 'gemini-chat', vscode.TreeItemCollapsibleState.None)
            ]),
            new EducationalTreeItem('📝 Atividades', 'activities', vscode.TreeItemCollapsibleState.Expanded, [
                new EducationalTreeItem('📋 Ver Atividades', 'view-activities', vscode.TreeItemCollapsibleState.None),
                new EducationalTreeItem('✏️ Minhas Submissões', 'my-submissions', vscode.TreeItemCollapsibleState.None),
                new EducationalTreeItem('🏆 Ranking', 'ranking', vscode.TreeItemCollapsibleState.None)
            ]),
            new EducationalTreeItem('📊 Dashboard', 'student-dashboard', vscode.TreeItemCollapsibleState.None),
            new EducationalTreeItem('🚪 Logout', 'logout', vscode.TreeItemCollapsibleState.None)
        ];
    }

    /**
     * 👨‍🏫 Árvore do Professor
     */
    buildTeacherTree() {
        return [
            new EducationalTreeItem(`👨‍🏫 Prof. Vagner Cordeiro`, 'teacher-profile', vscode.TreeItemCollapsibleState.Expanded, [
                new EducationalTreeItem('📊 Dashboard Geral', 'teacher-dashboard', vscode.TreeItemCollapsibleState.None),
                new EducationalTreeItem('👥 Gerenciar Alunos', 'manage-students', vscode.TreeItemCollapsibleState.None)
            ]),
            new EducationalTreeItem('📝 Atividades', 'teacher-activities', vscode.TreeItemCollapsibleState.Expanded, [
                new EducationalTreeItem('➕ Criar Atividade', 'create-activity', vscode.TreeItemCollapsibleState.None),
                new EducationalTreeItem('📋 Listar Atividades', 'list-activities', vscode.TreeItemCollapsibleState.None),
                new EducationalTreeItem('✏️ Corrigir Submissões', 'grade-submissions', vscode.TreeItemCollapsibleState.None)
            ]),
            new EducationalTreeItem('📊 Relatórios', 'reports', vscode.TreeItemCollapsibleState.Expanded, [
                new EducationalTreeItem('👥 Desempenho dos Alunos', 'student-performance', vscode.TreeItemCollapsibleState.None),
                new EducationalTreeItem('📈 Estatísticas Gerais', 'general-stats', vscode.TreeItemCollapsibleState.None),
                new EducationalTreeItem('🏆 Ranking da Turma', 'class-ranking', vscode.TreeItemCollapsibleState.None)
            ]),
            new EducationalTreeItem('⚙️ Configurações', 'teacher-settings', vscode.TreeItemCollapsibleState.None),
            new EducationalTreeItem('🚪 Logout', 'logout', vscode.TreeItemCollapsibleState.None)
        ];
    }

    /**
     * TreeDataProvider interface methods
     */
    getTreeItem(element) {
        return element;
    }

    getChildren(element) {
        if (!element) {
            return this.treeData;
        }
        return element.children || [];
    }

    /**
     * 🖱️ Manipular cliques nos itens
     */
    async handleItemClick(item) {
        const command = item.commandId;
        if (!command) return;

        switch (command) {
            case 'student-login':
                await this.showStudentLogin();
                break;
            case 'student-register':
                await this.showStudentRegister();
                break;
            case 'teacher-login':
                await this.showTeacherLogin();
                break;
            case 'study-bigo':
                await this.showBigOStudyMaterial();
                break;
            case 'study-basic':
                await this.showBasicAlgorithms();
                break;
            case 'study-advanced':
                await this.showAdvancedComplexity();
                break;
            case 'study-examples':
                await this.showPracticalExamples();
                break;
            case 'gemini-chat':
                await this.openGeminiChat();
                break;
            case 'view-activities':
                await this.showStudentActivities();
                break;
            case 'my-submissions':
                await this.showMySubmissions();
                break;
            case 'student-dashboard':
                await this.showStudentDashboard();
                break;
            case 'teacher-dashboard':
                await this.showTeacherDashboard();
                break;
            case 'create-activity':
                await this.showCreateActivity();
                break;
            case 'list-activities':
                await this.showTeacherActivities();
                break;
            case 'grade-submissions':
                await this.showGradeSubmissions();
                break;
            case 'manage-students':
                await this.showManageStudents();
                break;
            case 'student-performance':
                await this.showStudentPerformance();
                break;
            case 'general-stats':
                await this.showGeneralStats();
                break;
            case 'class-ranking':
                await this.showClassRanking();
                break;
            case 'ranking':
                await this.showStudentRanking();
                break;
            case 'logout':
                await this.logout();
                break;
        }
    }

    /**
     * 🔐 Telas de Login e Cadastro
     */
    async showStudentLogin() {
        const panel = vscode.window.createWebviewPanel(
            'studentLogin',
            '👨‍🎓 Login do Aluno',
            vscode.ViewColumn.One,
            { enableScripts: true }
        );

        panel.webview.html = this.getStudentLoginHTML();

        panel.webview.onDidReceiveMessage(async (message) => {
            if (message.command === 'login') {
                const result = await this.educationalService.loginStudent(message.email, message.studentId);

                if (result.success) {
                    vscode.window.showInformationMessage(result.message);
                    panel.dispose();
                    this.refresh();
                } else {
                    panel.webview.postMessage({
                        command: 'loginError',
                        error: result.error
                    });
                }
            } else if (message.command === 'showRegister') {
                panel.dispose();
                await this.showStudentRegister();
            }
        });
    }

    async showStudentRegister() {
        const panel = vscode.window.createWebviewPanel(
            'studentRegister',
            '📝 Cadastro do Aluno',
            vscode.ViewColumn.One,
            { enableScripts: true }
        );

        panel.webview.html = this.getStudentRegisterHTML();

        panel.webview.onDidReceiveMessage(async (message) => {
            if (message.command === 'register') {
                const result = await this.educationalService.registerStudent(message.data);

                if (result.success) {
                    vscode.window.showInformationMessage(result.message);
                    panel.dispose();
                    // Fazer login automático
                    await this.educationalService.loginStudent(message.data.email, message.data.studentId);
                    this.refresh();
                } else {
                    panel.webview.postMessage({
                        command: 'registerError',
                        error: result.error
                    });
                }
            } else if (message.command === 'showLogin') {
                panel.dispose();
                await this.showStudentLogin();
            }
        });
    }

    async showTeacherLogin() {
        const panel = vscode.window.createWebviewPanel(
            'teacherLogin',
            '👨‍🏫 Login do Professor',
            vscode.ViewColumn.One,
            { enableScripts: true }
        );

        panel.webview.html = this.getTeacherLoginHTML();

        panel.webview.onDidReceiveMessage(async (message) => {
            if (message.command === 'login') {
                const result = await this.educationalService.loginTeacher(message.email, message.password);

                if (result.success) {
                    vscode.window.showInformationMessage(result.message);
                    panel.dispose();
                    this.refresh();
                } else {
                    panel.webview.postMessage({
                        command: 'loginError',
                        error: result.error
                    });
                }
            }
        });
    }

    /**
     * 📚 Materiais de Estudo
     */
    async showBigOStudyMaterial() {
        const panel = vscode.window.createWebviewPanel(
            'bigOStudy',
            '🧮 Big O Notation - Guia Completo',
            vscode.ViewColumn.One,
            { enableScripts: true }
        );

        panel.webview.html = this.getBigOStudyHTML();
    }

    async showBasicAlgorithms() {
        const panel = vscode.window.createWebviewPanel(
            'basicAlgorithms',
            '🔄 Algoritmos Básicos',
            vscode.ViewColumn.One,
            { enableScripts: true }
        );

        panel.webview.html = this.getBasicAlgorithmsHTML();
    }

    async showAdvancedComplexity() {
        const panel = vscode.window.createWebviewPanel(
            'advancedComplexity',
            '📈 Complexidade Avançada',
            vscode.ViewColumn.One,
            { enableScripts: true }
        );

        panel.webview.html = this.getAdvancedComplexityHTML();
    }

    async showPracticalExamples() {
        const panel = vscode.window.createWebviewPanel(
            'practicalExamples',
            '🎯 Exemplos Práticos',
            vscode.ViewColumn.One,
            { enableScripts: true }
        );

        panel.webview.html = this.getPracticalExamplesHTML();
    }

    /**
     * 🤖 Chat com Gemini
     */
    async openGeminiChat() {
        const panel = vscode.window.createWebviewPanel(
            'geminiChat',
            '🤖 Chat com Gemini - Tire suas dúvidas',
            vscode.ViewColumn.One,
            { enableScripts: true }
        );

        panel.webview.html = this.getGeminiChatHTML();

        panel.webview.onDidReceiveMessage(async (message) => {
            if (message.command === 'sendMessage') {
                // Aqui você pode integrar com a API do Gemini
                const response = await this.sendMessageToGemini(message.text);
                panel.webview.postMessage({
                    command: 'receiveMessage',
                    text: response
                });
            }
        });
    }

    /**
     * 📊 Dashboards
     */
    async showStudentDashboard() {
        const stats = await this.educationalService.getStudentStats(this.currentUser.id);

        // Adicionar notificações inteligentes baseadas no progresso
        const notifications = this.generateSmartNotifications(this.currentUser, stats);

        const panel = vscode.window.createWebviewPanel(
            'studentDashboard',
            '📊 Meu Dashboard',
            vscode.ViewColumn.One,
            { enableScripts: true }
        );

        panel.webview.html = this.getStudentDashboardHTML(this.currentUser, stats, notifications);

        // Configurar comunicação com o webview para interações em tempo real
        panel.webview.onDidReceiveMessage(async (message) => {
            switch (message.command) {
                case 'markNotificationRead':
                    await this.markNotificationAsRead(message.notificationId);
                    break;
                case 'requestMotivation':
                    const motivation = this.getMotivationalMessage(this.currentUser, stats);
                    panel.webview.postMessage({
                        command: 'showMotivation',
                        message: motivation
                    });
                    break;
                case 'refreshDashboard':
                    const newStats = await this.educationalService.getStudentStats(this.currentUser.id);
                    const newNotifications = this.generateSmartNotifications(this.currentUser, newStats);
                    panel.webview.postMessage({
                        command: 'updateData',
                        stats: newStats,
                        notifications: newNotifications
                    });
                    break;
            }
        });
    }

    async showTeacherDashboard() {
        try {
            // Buscar dados completos para o dashboard
            const [students, activities, submissions, stats] = await Promise.all([
                this.educationalService.getAllStudents(),
                this.educationalService.getActivities(),
                this.educationalService.getAllSubmissions(),
                this.educationalService.getGeneralStats()
            ]);

            // Enriquecer dados dos estudantes com estatísticas
            const enrichedStudents = await Promise.all(students.map(async student => {
                const studentStats = await this.educationalService.getStudentStats(student.id);
                const recentSubmissions = submissions.filter(s => s.student_id === student.id)
                    .sort((a, b) => new Date(b.submitted_at) - new Date(a.submitted_at))
                    .slice(0, 5);

                return {
                    ...student,
                    stats: studentStats,
                    recentSubmissions,
                    lastActivity: recentSubmissions[0]?.submitted_at || null,
                    performance: this.calculateStudentPerformance(studentStats),
                    trend: this.calculateTrend(studentStats)
                };
            }));

            const dashboardData = {
                students: enrichedStudents,
                activities,
                submissions,
                stats: {
                    totalStudents: students.length,
                    totalActivities: activities.length,
                    totalSubmissions: submissions.length,
                    averageScore: stats.averageScore || 0,
                    activeStudents: enrichedStudents.filter(s => s.lastActivity &&
                        new Date(s.lastActivity) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)).length,
                    topPerformers: enrichedStudents
                        .sort((a, b) => (b.stats.averageScore || 0) - (a.stats.averageScore || 0))
                        .slice(0, 5),
                    recentActivity: submissions
                        .sort((a, b) => new Date(b.submitted_at) - new Date(a.submitted_at))
                        .slice(0, 10)
                }
            };

            const panel = vscode.window.createWebviewPanel(
                'teacherDashboard',
                '📊 Dashboard do Professor',
                vscode.ViewColumn.One,
                { enableScripts: true }
            );

            panel.webview.html = this.getTeacherDashboardHTML(dashboardData);

            // Configurar comunicação com o webview
            panel.webview.onDidReceiveMessage(async (message) => {
                switch (message.command) {
                    case 'refreshDashboard':
                        const newData = await this.getTeacherDashboardData();
                        panel.webview.postMessage({
                            command: 'updateDashboard',
                            data: newData
                        });
                        break;

                    case 'viewStudentDetails':
                        await this.showStudentDetails(message.studentId);
                        break;

                    case 'exportData':
                        await this.exportTeacherData(message.type);
                        break;

                    case 'sendNotification':
                        await this.sendNotificationToStudent(message.studentId, message.notification);
                        break;
                }
            });

        } catch (error) {
            console.error('Erro ao carregar dashboard do professor:', error);
            vscode.window.showErrorMessage('Erro ao carregar dados do dashboard');
        }
    }

    /**
     * 📝 Atividades para Alunos - Versão Melhorada
     */
    async showStudentActivities() {
        const activities = await this.educationalService.getActivities({ status: 'active' });
        const studentProgress = await this.educationalService.getStudentProgress(this.currentUser.id);

        // Enriquecer atividades com dados de progresso
        const enrichedActivities = activities.map(activity => ({
            ...activity,
            isCompleted: studentProgress.some(p => p.activity_id === activity.id && p.status === 'completed'),
            lastSubmission: studentProgress.find(p => p.activity_id === activity.id)?.submitted_at,
            score: studentProgress.find(p => p.activity_id === activity.id)?.score,
            difficulty: this.calculateDifficulty(activity),
            estimatedTime: this.estimateCompletionTime(activity),
            prerequisites: this.getPrerequisites(activity),
            tags: this.generateActivityTags(activity)
        }));

        const panel = vscode.window.createWebviewPanel(
            'studentActivities',
            '📝 Atividades Disponíveis',
            vscode.ViewColumn.One,
            { enableScripts: true }
        );

        panel.webview.html = this.getEnhancedStudentActivitiesHTML(enrichedActivities, this.currentUser);

        panel.webview.onDidReceiveMessage(async (message) => {
            switch (message.command) {
                case 'submitSolution':
                    const result = await this.educationalService.submitSolution({
                        studentId: this.currentUser.id,
                        activityId: message.activityId,
                        code: message.code,
                        language: message.language
                    });

                    if (result.success) {
                        vscode.window.showInformationMessage(result.message);
                        panel.webview.postMessage({
                            command: 'submissionSuccess',
                            activity: message.activityId,
                            score: result.score
                        });
                    } else {
                        panel.webview.postMessage({
                            command: 'submissionError',
                            error: result.error
                        });
                    }
                    break;

                case 'filterActivities':
                    const filtered = this.filterActivities(enrichedActivities, message.filters);
                    panel.webview.postMessage({
                        command: 'updateActivities',
                        activities: filtered
                    });
                    break;

                case 'requestHint':
                    const hint = await this.generateActivityHint(message.activityId);
                    panel.webview.postMessage({
                        command: 'showHint',
                        activityId: message.activityId,
                        hint: hint
                    });
                    break;

                case 'saveProgress':
                    await this.educationalService.saveActivityProgress({
                        studentId: this.currentUser.id,
                        activityId: message.activityId,
                        code: message.code,
                        progress: message.progress
                    });
                    break;
            }
        });
    }

    /**
     * ✏️ Submissões do Aluno
     */
    async showMySubmissions() {
        // Implementar busca de submissões do aluno
        const panel = vscode.window.createWebviewPanel(
            'mySubmissions',
            '✏️ Minhas Submissões',
            vscode.ViewColumn.One,
            { enableScripts: true }
        );

        panel.webview.html = this.getMySubmissionsHTML();
    }

    /**
     * 👨‍🏫 Funcionalidades do Professor
     */
    async showCreateActivity() {
        const panel = vscode.window.createWebviewPanel(
            'createActivity',
            '➕ Criar Nova Atividade',
            vscode.ViewColumn.One,
            { enableScripts: true }
        );

        panel.webview.html = this.getCreateActivityHTML();

        panel.webview.onDidReceiveMessage(async (message) => {
            switch (message.command) {
                case 'createActivity':
                    try {
                        // Validar dados da atividade
                        const validationResult = this.validateActivityData(message.data);
                        if (!validationResult.isValid) {
                            panel.webview.postMessage({
                                command: 'validationError',
                                errors: validationResult.errors
                            });
                            return;
                        }

                        // Enriquecer dados da atividade
                        const enrichedActivity = {
                            ...message.data,
                            created_by: this.currentUser?.id || 'teacher',
                            created_at: new Date().toISOString(),
                            status: 'active',
                            difficulty_level: this.calculateActivityDifficulty(message.data),
                            estimated_time: this.estimateActivityTime(message.data),
                            tags: this.generateActivityTags(message.data),
                            points: this.calculateActivityPoints(message.data)
                        };

                        const result = await this.educationalService.createActivity(enrichedActivity);

                        if (result.success) {
                            vscode.window.showInformationMessage(`Atividade "${message.data.title}" criada com sucesso!`);

                            // Notificar alunos sobre nova atividade
                            await this.notifyStudentsNewActivity(result.activity);

                            panel.webview.postMessage({
                                command: 'activityCreated',
                                activity: result.activity
                            });

                            // Auto-fechar após 2 segundos
                            setTimeout(() => panel.dispose(), 2000);
                        } else {
                            panel.webview.postMessage({
                                command: 'createError',
                                error: result.error
                            });
                        }
                    } catch (error) {
                        console.error('Erro ao criar atividade:', error);
                        panel.webview.postMessage({
                            command: 'createError',
                            error: 'Erro interno ao criar atividade'
                        });
                    }
                    break;

                case 'previewActivity':
                    const preview = this.generateActivityPreview(message.data);
                    panel.webview.postMessage({
                        command: 'showPreview',
                        preview
                    });
                    break;

                case 'validateField':
                    const fieldValidation = this.validateActivityField(message.field, message.value);
                    panel.webview.postMessage({
                        command: 'fieldValidation',
                        field: message.field,
                        isValid: fieldValidation.isValid,
                        message: fieldValidation.message
                    });
                    break;

                case 'generateTestCases':
                    const testCases = await this.generateTestCases(message.data);
                    panel.webview.postMessage({
                        command: 'testCasesGenerated',
                        testCases
                    });
                    break;
            }
        });
    }

    async showTeacherActivities() {
        try {
            const [activities, submissions] = await Promise.all([
                this.educationalService.getActivities(),
                this.educationalService.getAllSubmissions()
            ]);

            // Enriquecer atividades com estatísticas
            const enrichedActivities = activities.map(activity => {
                const activitySubmissions = submissions.filter(s => s.activity_id === activity.id);
                const scores = activitySubmissions.map(s => s.score).filter(s => s !== null);

                return {
                    ...activity,
                    totalSubmissions: activitySubmissions.length,
                    averageScore: scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : 0,
                    completionRate: activitySubmissions.length > 0 ?
                        (activitySubmissions.filter(s => s.status === 'completed').length / activitySubmissions.length) * 100 : 0,
                    lastSubmission: activitySubmissions.length > 0 ?
                        Math.max(...activitySubmissions.map(s => new Date(s.submitted_at))) : null,
                    difficulty: this.calculateActivityDifficulty(activity),
                    status: activity.status || 'active'
                };
            });

            const panel = vscode.window.createWebviewPanel(
                'teacherActivities',
                '📋 Gerenciar Atividades',
                vscode.ViewColumn.One,
                { enableScripts: true }
            );

            panel.webview.html = this.getTeacherActivitiesHTML(enrichedActivities);

            panel.webview.onDidReceiveMessage(async (message) => {
                switch (message.command) {
                    case 'editActivity':
                        await this.showEditActivityForm(message.activityId);
                        break;

                    case 'duplicateActivity':
                        const result = await this.duplicateActivity(message.activityId);
                        if (result.success) {
                            vscode.window.showInformationMessage('Atividade duplicada com sucesso');
                            // Refresh list
                            this.refreshActivitiesList(panel);
                        } else {
                            vscode.window.showErrorMessage(result.error);
                        }
                        break;

                    case 'toggleActivityStatus':
                        const toggleResult = await this.toggleActivityStatus(message.activityId);
                        if (toggleResult.success) {
                            panel.webview.postMessage({
                                command: 'activityStatusChanged',
                                activityId: message.activityId,
                                newStatus: toggleResult.newStatus
                            });
                        }
                        break;

                    case 'deleteActivity':
                        const confirmation = await vscode.window.showWarningMessage(
                            'Tem certeza que deseja excluir esta atividade? Esta ação não pode ser desfeita.',
                            'Excluir', 'Cancelar'
                        );

                        if (confirmation === 'Excluir') {
                            const deleteResult = await this.educationalService.deleteActivity(message.activityId);
                            if (deleteResult.success) {
                                vscode.window.showInformationMessage('Atividade excluída com sucesso');
                                this.refreshActivitiesList(panel);
                            } else {
                                vscode.window.showErrorMessage(deleteResult.error);
                            }
                        }
                        break;

                    case 'viewSubmissions':
                        await this.showActivitySubmissions(message.activityId);
                        break;

                    case 'exportActivity':
                        await this.exportActivity(message.activityId);
                        break;

                    case 'filterActivities':
                        const filteredActivities = this.filterTeacherActivities(enrichedActivities, message.filters);
                        panel.webview.postMessage({
                            command: 'updateActivitiesList',
                            activities: filteredActivities
                        });
                        break;

                    case 'bulkAction':
                        await this.processBulkActivityAction(message.action, message.activityIds);
                        this.refreshActivitiesList(panel);
                        break;
                }
            });

        } catch (error) {
            console.error('Erro ao carregar atividades:', error);
            vscode.window.showErrorMessage('Erro ao carregar atividades');
        }
    }

    async showGradeSubmissions() {
        try {
            const [submissions, activities, students] = await Promise.all([
                this.educationalService.getAllSubmissions(),
                this.educationalService.getActivities(),
                this.educationalService.getAllStudents()
            ]);

            // Enriquecer submissões com dados relacionados
            const enrichedSubmissions = submissions.map(submission => {
                const activity = activities.find(a => a.id === submission.activity_id);
                const student = students.find(s => s.id === submission.student_id);

                return {
                    ...submission,
                    activity,
                    student,
                    needsReview: submission.status === 'pending' || submission.score === null,
                    timeToGrade: this.calculateTimeToGrade(submission),
                    complexity: activity ? this.calculateDifficulty(activity) : null,
                    submissionTime: new Date(submission.submitted_at)
                };
            }).sort((a, b) => {
                // Priorizar submissões pendentes e mais antigas
                if (a.needsReview && !b.needsReview) return -1;
                if (!a.needsReview && b.needsReview) return 1;
                return new Date(a.submitted_at) - new Date(b.submitted_at);
            });

            const panel = vscode.window.createWebviewPanel(
                'gradeSubmissions',
                '✏️ Corrigir Submissões',
                vscode.ViewColumn.One,
                { enableScripts: true }
            );

            panel.webview.html = this.getGradeSubmissionsHTML(enrichedSubmissions);

            panel.webview.onDidReceiveMessage(async (message) => {
                switch (message.command) {
                    case 'gradeSubmission':
                        const gradeResult = await this.gradeSubmission(
                            message.submissionId,
                            message.score,
                            message.feedback,
                            message.rubric
                        );

                        if (gradeResult.success) {
                            vscode.window.showInformationMessage('Submissão corrigida com sucesso');

                            // Atualizar pontos do aluno
                            await this.updateStudentPoints(message.studentId, message.score);

                            // Notificar aluno sobre correção
                            await this.notifyStudentGrade(message.studentId, gradeResult.submission);

                            panel.webview.postMessage({
                                command: 'submissionGraded',
                                submissionId: message.submissionId,
                                newScore: message.score
                            });
                        } else {
                            vscode.window.showErrorMessage(gradeResult.error);
                        }
                        break;

                    case 'requestResubmission':
                        const resubmissionResult = await this.requestResubmission(
                            message.submissionId,
                            message.feedback
                        );

                        if (resubmissionResult.success) {
                            vscode.window.showInformationMessage('Solicitação de resubmissão enviada');
                            await this.notifyStudentResubmission(message.studentId, message.feedback);
                        }
                        break;

                    case 'bulkGrade':
                        await this.processBulkGrading(message.submissions, message.criteria);
                        break;

                    case 'exportGrades':
                        await this.exportGrades(message.activityId);
                        break;

                    case 'generateFeedback':
                        const autoFeedback = await this.generateAutomaticFeedback(
                            message.submissionId,
                            message.code
                        );
                        panel.webview.postMessage({
                            command: 'feedbackGenerated',
                            submissionId: message.submissionId,
                            feedback: autoFeedback
                        });
                        break;

                    case 'filterSubmissions':
                        const filteredSubmissions = this.filterSubmissions(enrichedSubmissions, message.filters);
                        panel.webview.postMessage({
                            command: 'updateSubmissionsList',
                            submissions: filteredSubmissions
                        });
                        break;

                    case 'viewSubmissionDetails':
                        await this.showSubmissionDetails(message.submissionId);
                        break;
                }
            });

        } catch (error) {
            console.error('Erro ao carregar submissões:', error);
            vscode.window.showErrorMessage('Erro ao carregar submissões');
        }
    }

    async showManageStudents() {
        try {
            const students = await this.educationalService.getAllStudents();

            // Enriquecer dados dos estudantes
            const enrichedStudents = await Promise.all(students.map(async student => {
                const stats = await this.educationalService.getStudentStats(student.id);
                const submissions = await this.educationalService.getStudentSubmissions(student.id);

                return {
                    ...student,
                    stats,
                    totalSubmissions: submissions.length,
                    lastActivity: submissions.length > 0 ?
                        Math.max(...submissions.map(s => new Date(s.submitted_at))) : null,
                    status: this.getStudentStatus(stats, submissions),
                    performance: this.calculateStudentPerformance(stats)
                };
            }));

            const panel = vscode.window.createWebviewPanel(
                'manageStudents',
                '👥 Gerenciar Alunos',
                vscode.ViewColumn.One,
                { enableScripts: true }
            );

            panel.webview.html = this.getManageStudentsHTML(enrichedStudents);

            panel.webview.onDidReceiveMessage(async (message) => {
                switch (message.command) {
                    case 'viewStudentProfile':
                        await this.showStudentProfile(message.studentId);
                        break;

                    case 'editStudent':
                        await this.showEditStudentForm(message.studentId);
                        break;

                    case 'deleteStudent':
                        const result = await this.educationalService.deleteStudent(message.studentId);
                        if (result.success) {
                            vscode.window.showInformationMessage('Aluno removido com sucesso');
                            // Refresh lista
                            const updatedStudents = await this.educationalService.getAllStudents();
                            panel.webview.postMessage({
                                command: 'updateStudentsList',
                                students: updatedStudents
                            });
                        } else {
                            vscode.window.showErrorMessage(result.error);
                        }
                        break;

                    case 'sendNotification':
                        await this.sendNotificationToStudent(message.studentId, message.notification);
                        break;

                    case 'exportStudentData':
                        await this.exportStudentData(message.studentId);
                        break;

                    case 'bulkAction':
                        await this.processBulkStudentAction(message.action, message.studentIds);
                        break;

                    case 'filterStudents':
                        const filteredStudents = this.filterStudents(enrichedStudents, message.filters);
                        panel.webview.postMessage({
                            command: 'updateStudentsList',
                            students: filteredStudents
                        });
                        break;
                }
            });

        } catch (error) {
            console.error('Erro ao carregar gerenciamento de alunos:', error);
            vscode.window.showErrorMessage('Erro ao carregar dados dos alunos');
        }
    }

    /**
     * 🏆 Rankings Dinâmicos
     */
    async showStudentRanking() {
        const students = await this.educationalService.getAllStudents();
        const currentUserStats = await this.educationalService.getStudentStats(this.currentUser.id);

        // Enriquecer dados dos estudantes com estatísticas detalhadas
        const enrichedStudents = await Promise.all(students.map(async student => {
            const stats = await this.educationalService.getStudentStats(student.id);
            return {
                ...student,
                stats,
                rank: 0, // Será calculado após ordenação
                badge: this.calculateStudentBadge(stats),
                trendDirection: this.calculateTrend(stats),
                isCurrentUser: student.id === this.currentUser.id
            };
        }));

        // Ordenar por diferentes critérios
        const rankings = {
            points: this.sortByPoints(enrichedStudents),
            activities: this.sortByActivities(enrichedStudents),
            averageScore: this.sortByAverageScore(enrichedStudents),
            streak: this.sortByStreak(enrichedStudents),
            consistency: this.sortByConsistency(enrichedStudents)
        };

        // Adicionar posições nos rankings
        Object.keys(rankings).forEach(key => {
            rankings[key].forEach((student, index) => {
                student.rankings = student.rankings || {};
                student.rankings[key] = index + 1;
            });
        });

        const panel = vscode.window.createWebviewPanel(
            'studentRanking',
            '🏆 Ranking dos Alunos',
            vscode.ViewColumn.One,
            { enableScripts: true }
        );

        panel.webview.html = this.getEnhancedRankingHTML(rankings, this.currentUser, currentUserStats);

        // Configurar atualização em tempo real
        panel.webview.onDidReceiveMessage(async (message) => {
            switch (message.command) {
                case 'switchRanking':
                    panel.webview.postMessage({
                        command: 'updateRanking',
                        ranking: rankings[message.type],
                        type: message.type
                    });
                    break;

                case 'requestUserDetails':
                    const userDetails = await this.educationalService.getUserDetails(message.userId);
                    panel.webview.postMessage({
                        command: 'showUserDetails',
                        user: userDetails
                    });
                    break;

                case 'challengeUser':
                    const challenge = this.createChallenge(this.currentUser, message.targetUserId);
                    panel.webview.postMessage({
                        command: 'challengeCreated',
                        challenge
                    });
                    break;
            }
        });
    }

    async showClassRanking() {
        console.log('🏆 Showing class ranking...');

        try {
            // Buscar todos os estudantes com suas estatísticas
            const students = await this.educationalService.getAllStudents();
            const submissions = await this.getAllSubmissions();
            const activities = await this.educationalService.getActivities();

            // Enriquecer dados dos estudantes com estatísticas detalhadas
            const enrichedStudents = await Promise.all(
                students.map(async student => {
                    const stats = await this.educationalService.getStudentStats(student.id);
                    const studentSubmissions = submissions.filter(sub => sub.student_id === student.id);

                    return {
                        ...student,
                        stats,
                        recentSubmissions: studentSubmissions.slice(0, 5),
                        averageScore: stats.averageScore || 0,
                        completionRate: activities.length > 0 ?
                            ((stats.completedActivities / activities.length) * 100).toFixed(1) : 0,
                        streak: this.calculateStudentStreak(studentSubmissions),
                        badges: this.calculateStudentBadges(student, stats)
                    };
                })
            );

            // Ordenar estudantes por diferentes critérios
            const rankings = this.generateMultipleRankings(enrichedStudents);

            const panel = vscode.window.createWebviewPanel(
                'classRanking',
                '🏆 Ranking da Turma',
                vscode.ViewColumn.One,
                { enableScripts: true }
            );

            panel.webview.html = this.getClassRankingHTML(enrichedStudents, rankings, activities);

            // Configurar comunicação com o webview
            panel.webview.onDidReceiveMessage(async message => {
                switch (message.command) {
                    case 'exportRanking':
                        await this.exportRankingData(enrichedStudents, rankings);
                        break;
                    case 'viewStudentDetails':
                        await this.showStudentDetailedProfile(message.studentId);
                        break;
                    case 'sendMotivationalMessage':
                        await this.sendMotivationalMessage(message.studentId, message.message);
                        break;
                }
            });

        } catch (error) {
            console.error('Erro ao carregar ranking da turma:', error);
            vscode.window.showErrorMessage('Erro ao carregar ranking da turma');
        }
    }

    /**
     * 📊 Relatórios
     */
    async showStudentPerformance() {
        try {
            const [students, activities, submissions] = await Promise.all([
                this.educationalService.getAllStudents(),
                this.educationalService.getActivities(),
                this.educationalService.getAllSubmissions()
            ]);

            // Gerar relatório detalhado para cada aluno
            const performanceData = await Promise.all(students.map(async student => {
                const studentSubmissions = submissions.filter(s => s.student_id === student.id);
                const studentStats = await this.educationalService.getStudentStats(student.id);

                // Calcular métricas avançadas
                const scores = studentSubmissions.map(s => s.score).filter(s => s !== null);
                const submissionsByActivity = activities.map(activity => {
                    const activitySubmissions = studentSubmissions.filter(s => s.activity_id === activity.id);
                    return {
                        activity,
                        submissions: activitySubmissions,
                        bestScore: activitySubmissions.length > 0 ?
                            Math.max(...activitySubmissions.map(s => s.score || 0)) : 0,
                        attempts: activitySubmissions.length,
                        timeSpent: this.calculateTimeSpent(activitySubmissions)
                    };
                });

                const learningProgress = this.calculateLearningProgress(studentSubmissions, activities);
                const strengths = this.identifyStudentStrengths(submissionsByActivity);
                const weaknesses = this.identifyStudentWeaknesses(submissionsByActivity);

                return {
                    ...student,
                    stats: studentStats,
                    scores,
                    averageScore: scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : 0,
                    totalSubmissions: studentSubmissions.length,
                    submissionsByActivity,
                    learningProgress,
                    strengths,
                    weaknesses,
                    trend: this.calculateTrend(studentStats),
                    engagement: this.calculateEngagement(studentSubmissions),
                    timeToCompletion: this.calculateAverageTimeToCompletion(studentSubmissions),
                    consistency: this.calculateConsistency(studentStats)
                };
            }));

            // Calcular estatísticas da turma
            const classStats = {
                totalStudents: students.length,
                averageScore: performanceData.reduce((acc, s) => acc + s.averageScore, 0) / performanceData.length || 0,
                topPerformers: performanceData.sort((a, b) => b.averageScore - a.averageScore).slice(0, 5),
                strugglingStudents: performanceData.filter(s => s.averageScore < 6).slice(0, 5),
                mostActiveStudents: performanceData.sort((a, b) => b.totalSubmissions - a.totalSubmissions).slice(0, 5),
                subjectPerformance: this.calculateSubjectPerformance(performanceData, activities),
                timeDistribution: this.calculateTimeDistribution(performanceData)
            };

            const reportData = {
                students: performanceData,
                classStats,
                generatedAt: new Date().toISOString(),
                activities: activities.length,
                totalSubmissions: submissions.length
            };

            const panel = vscode.window.createWebviewPanel(
                'studentPerformance',
                '📊 Desempenho dos Alunos',
                vscode.ViewColumn.One,
                { enableScripts: true }
            );

            panel.webview.html = this.getStudentPerformanceHTML(reportData);

            panel.webview.onDidReceiveMessage(async (message) => {
                switch (message.command) {
                    case 'exportReport':
                        await this.exportPerformanceReport(reportData, message.format);
                        break;

                    case 'viewStudentDetail':
                        await this.showDetailedStudentReport(message.studentId);
                        break;

                    case 'sendRecommendations':
                        await this.sendStudentRecommendations(message.studentId, message.recommendations);
                        break;

                    case 'filterStudents':
                        const filteredStudents = this.filterStudentPerformance(performanceData, message.filters);
                        panel.webview.postMessage({
                            command: 'updateStudentsList',
                            students: filteredStudents
                        });
                        break;

                    case 'generateInsights':
                        const insights = this.generatePerformanceInsights(reportData);
                        panel.webview.postMessage({
                            command: 'showInsights',
                            insights
                        });
                        break;
                }
            });

        } catch (error) {
            console.error('Erro ao gerar relatório de desempenho:', error);
            vscode.window.showErrorMessage('Erro ao gerar relatório de desempenho');
        }
    }

    async showGeneralStats() {
        console.log('📊 Showing general stats...');

        try {
            // Buscar dados dos estudantes e atividades
            const students = await this.educationalService.getAllStudents();
            const activities = await this.educationalService.getActivities();
            const submissions = await this.getAllSubmissions();

            // Calcular estatísticas gerais
            const stats = this.calculateGeneralStatistics(students, activities, submissions);

            const panel = vscode.window.createWebviewPanel(
                'generalStats',
                '📈 Estatísticas Gerais',
                vscode.ViewColumn.One,
                { enableScripts: true }
            );

            panel.webview.html = this.getGeneralStatsHTML(students, activities, submissions, stats);

        } catch (error) {
            console.error('Erro ao carregar estatísticas gerais:', error);
            vscode.window.showErrorMessage('Erro ao carregar estatísticas gerais');
        }
    }

    /**
     * 🚪 Logout
     */
    async logout() {
        this.educationalService.logout();
        vscode.window.showInformationMessage('Logout realizado com sucesso!');
        this.refresh();
    }

    /**
     * 🔔 Sistema de Notificações Inteligentes
     */
    generateSmartNotifications(user, stats) {
        const notifications = [];
        const now = new Date();

        // Notificação de boas-vindas para novos usuários
        if (stats.completedActivities === 0) {
            notifications.push({
                id: 'welcome',
                type: 'info',
                icon: '👋',
                title: 'Bem-vindo!',
                message: 'Comece sua jornada completando sua primeira atividade.',
                priority: 'high',
                action: 'view-activities'
            });
        }

        // Notificação de conquista próxima
        if (stats.completedActivities > 0 && stats.completedActivities < 5) {
            const remaining = 5 - stats.completedActivities;
            notifications.push({
                id: 'next-achievement',
                type: 'motivation',
                icon: '🚀',
                title: 'Conquista próxima!',
                message: `Faltam apenas ${remaining} atividade(s) para desbloquear "Em Crescimento"`,
                priority: 'medium'
            });
        }

        // Notificação de sequência perdida
        if ((stats.currentStreak || 0) === 0 && stats.completedActivities > 3) {
            notifications.push({
                id: 'streak-lost',
                type: 'warning',
                icon: '🔥',
                title: 'Retome seus estudos!',
                message: 'Mantenha a consistência para construir uma sequência de estudo.',
                priority: 'medium'
            });
        }

        // Notificação de desempenho baixo
        if (stats.averageScore < 6 && stats.completedActivities >= 3) {
            notifications.push({
                id: 'low-performance',
                type: 'warning',
                icon: '📚',
                title: 'Revisar conceitos',
                message: 'Sua média está baixa. Que tal revisar o material de Big O?',
                priority: 'high',
                action: 'study-bigo'
            });
        }

        // Notificação de alta performance
        if (stats.averageScore >= 8.5 && stats.completedActivities >= 5) {
            notifications.push({
                id: 'high-performance',
                type: 'success',
                icon: '🎯',
                title: 'Excelente desempenho!',
                message: 'Você está indo muito bem! Continue assim.',
                priority: 'low'
            });
        }

        // Notificação semanal de progresso
        const dayOfWeek = now.getDay();
        if (dayOfWeek === 1) { // Segunda-feira
            notifications.push({
                id: 'weekly-progress',
                type: 'info',
                icon: '📊',
                title: 'Relatório semanal',
                message: 'Veja seu progresso da semana passada e defina metas.',
                priority: 'medium'
            });
        }

        // Notificação de novo conteúdo
        notifications.push({
            id: 'new-content',
            type: 'info',
            icon: '✨',
            title: 'Novidade!',
            message: 'Chat com Gemini agora disponível para tirar dúvidas.',
            priority: 'low',
            action: 'gemini-chat'
        });

        return notifications.slice(0, 3); // Limitar a 3 notificações por vez
    }

    /**
     * 💬 Mensagens Motivacionais
     */
    getMotivationalMessage(user, stats) {
        const messages = [
            "🌟 Cada algoritmo dominado é um passo em direção à excelência!",
            "💪 A complexidade não é um obstáculo, é uma oportunidade de crescer!",
            "🚀 Você está construindo as bases para ser um desenvolvedor excepcional!",
            "🎯 Persistência + Prática = Progresso. Continue assim!",
            "⭐ Grandes programadores começaram exatamente onde você está agora!",
            "🧠 Sua mente está se expandindo com cada conceito aprendido!",
            "🏆 O sucesso é a soma de pequenos esforços repetidos diariamente!"
        ];

        // Mensagens personalizadas baseadas no progresso
        if (stats.averageScore >= 9) {
            return "🎉 Seu desempenho é excepcional! Você é um exemplo para outros alunos!";
        } else if (stats.completedActivities >= 15) {
            return "👑 Você está no caminho para se tornar um expert em algoritmos!";
        } else if ((stats.currentStreak || 0) >= 7) {
            return "🔥 Sua consistência é inspiradora! Continue essa sequência incrível!";
        }

        return messages[Math.floor(Math.random() * messages.length)];
    }

    /**
     * ✅ Marcar notificação como lida
     */
    async markNotificationAsRead(notificationId) {
        // Aqui você pode implementar a lógica para salvar no banco de dados
        // Por enquanto, apenas log
        console.log(`Notificação ${notificationId} marcada como lida`);
    }

    /**
     * 🎯 Métodos auxiliares para atividades
     */
    calculateDifficulty(activity) {
        // Calcular dificuldade baseada em complexidade, conceitos e histórico
        const complexityWeight = {
            'O(1)': 1,
            'O(log n)': 2,
            'O(n)': 3,
            'O(n log n)': 4,
            'O(n²)': 5,
            'O(2^n)': 6
        };

        const baseComplexity = complexityWeight[activity.expected_complexity] || 3;
        const conceptCount = (activity.concepts || []).length;
        const difficultyScore = baseComplexity + Math.floor(conceptCount / 2);

        if (difficultyScore <= 2) return { level: 'Fácil', color: '#4CAF50', stars: 1 };
        if (difficultyScore <= 4) return { level: 'Médio', color: '#FF9800', stars: 2 };
        return { level: 'Difícil', color: '#F44336', stars: 3 };
    }

    estimateCompletionTime(activity) {
        const difficultyMultiplier = {
            'Fácil': 15,
            'Médio': 30,
            'Difícil': 45
        };

        const difficulty = this.calculateDifficulty(activity);
        const baseTime = difficultyMultiplier[difficulty.level];
        const conceptBonus = (activity.concepts || []).length * 5;

        return `${baseTime + conceptBonus} min`;
    }

    getPrerequisites(activity) {
        // Mapear pré-requisitos baseados no tipo de atividade
        const prerequisiteMap = {
            'sorting': ['Big O Básico', 'Arrays'],
            'searching': ['Big O Básico', 'Arrays', 'Algoritmos de Ordenação'],
            'graphs': ['Estruturas de Dados', 'Recursão', 'Big O Intermediário'],
            'trees': ['Recursão', 'Estruturas de Dados'],
            'dynamic-programming': ['Recursão', 'Big O Avançado', 'Otimização']
        };

        return prerequisiteMap[activity.category] || ['Big O Básico'];
    }

    generateActivityTags(activity) {
        const tags = [];

        // Tags baseadas na categoria
        if (activity.category) tags.push(activity.category);

        // Tags baseadas na complexidade
        if (activity.expected_complexity) tags.push(activity.expected_complexity);

        // Tags baseadas nos conceitos
        if (activity.concepts) tags.push(...activity.concepts);

        // Tags especiais
        const difficulty = this.calculateDifficulty(activity);
        tags.push(difficulty.level);

        if (activity.has_visualization) tags.push('Visual');
        if (activity.is_interactive) tags.push('Interativo');

        return [...new Set(tags)]; // Remover duplicatas
    }

    filterActivities(activities, filters) {
        return activities.filter(activity => {
            // Filtro por dificuldade
            if (filters.difficulty && activity.difficulty.level !== filters.difficulty) {
                return false;
            }

            // Filtro por categoria
            if (filters.category && activity.category !== filters.category) {
                return false;
            }

            // Filtro por status de conclusão
            if (filters.status === 'completed' && !activity.isCompleted) {
                return false;
            }
            if (filters.status === 'pending' && activity.isCompleted) {
                return false;
            }

            // Filtro por busca de texto
            if (filters.search) {
                const searchTerm = filters.search.toLowerCase();
                const searchableText = `${activity.title} ${activity.description} ${activity.tags.join(' ')}`.toLowerCase();
                if (!searchableText.includes(searchTerm)) {
                    return false;
                }
            }

            // Filtro por tempo estimado
            if (filters.maxTime) {
                const estimatedMinutes = parseInt(activity.estimatedTime);
                if (estimatedMinutes > filters.maxTime) {
                    return false;
                }
            }

            return true;
        });
    }

    async generateActivityHint(activityId) {
        // Simular geração de dica inteligente
        const hints = [
            "💡 Dica: Comece analisando a complexidade esperada do algoritmo.",
            "🔍 Dica: Considere usar uma estrutura de dados auxiliar para otimizar.",
            "📚 Dica: Revise os conceitos de Big O para esta questão.",
            "⚡ Dica: Pense em como reduzir o número de iterações.",
            "🎯 Dica: A solução mais elegante nem sempre é a mais óbvia."
        ];

        // Em uma implementação real, você poderia usar IA para gerar dicas personalizadas
        return hints[Math.floor(Math.random() * hints.length)];
    }

    /**
     * 🏆 Gerar múltiplos rankings com diferentes critérios
     */
    generateMultipleRankings(students) {
        return {
            byPoints: [...students].sort((a, b) => (b.total_points || 0) - (a.total_points || 0)),
            byCompletedActivities: [...students].sort((a, b) => (b.completed_activities || 0) - (a.completed_activities || 0)),
            byAverageScore: [...students].sort((a, b) => (b.averageScore || 0) - (a.averageScore || 0)),
            byCompletionRate: [...students].sort((a, b) => (parseFloat(b.completionRate) || 0) - (parseFloat(a.completionRate) || 0)),
            byStreak: [...students].sort((a, b) => (b.streak || 0) - (a.streak || 0)),
            byLevel: [...students].sort((a, b) => this.getLevelValue(b.level) - this.getLevelValue(a.level)),
            byRecentActivity: [...students].sort((a, b) => new Date(b.last_activity) - new Date(a.last_activity))
        };
    }

    /**
     * 📊 Calcular streak do estudante
     */
    calculateStudentStreak(submissions) {
        if (!submissions || submissions.length === 0) return 0;

        // Ordenar submissões por data
        const sortedSubmissions = submissions
            .filter(sub => sub.status === 'graded' && sub.score >= 70)
            .sort((a, b) => new Date(b.submitted_at) - new Date(a.submitted_at));

        if (sortedSubmissions.length === 0) return 0;

        let streak = 1;
        let currentDate = new Date(sortedSubmissions[0].submitted_at);

        for (let i = 1; i < sortedSubmissions.length; i++) {
            const submissionDate = new Date(sortedSubmissions[i].submitted_at);
            const daysDiff = Math.floor((currentDate - submissionDate) / (1000 * 60 * 60 * 24));

            if (daysDiff <= 7) { // Considera streak se submeteu na última semana
                streak++;
                currentDate = submissionDate;
            } else {
                break;
            }
        }

        return streak;
    }

    /**
     * 🏅 Calcular badges do estudante
     */
    calculateStudentBadges(student, stats) {
        const badges = [];

        // Badge de pontuação
        if (student.total_points >= 1000) badges.push({ name: 'Expert', icon: '👑', color: '#FFD700' });
        else if (student.total_points >= 500) badges.push({ name: 'Avançado', icon: '🚀', color: '#FF6B6B' });
        else if (student.total_points >= 200) badges.push({ name: 'Intermediário', icon: '⭐', color: '#4ECDC4' });
        else if (student.total_points >= 50) badges.push({ name: 'Iniciante', icon: '🌱', color: '#45B7D1' });

        // Badge de atividades completadas
        if (stats.completedActivities >= 20) badges.push({ name: 'Completador', icon: '🎯', color: '#96CEB4' });
        else if (stats.completedActivities >= 10) badges.push({ name: 'Dedicado', icon: '📚', color: '#FFEAA7' });

        // Badge de consistência
        if (stats.averageScore >= 90) badges.push({ name: 'Perfeicionista', icon: '💎', color: '#A29BFE' });
        else if (stats.averageScore >= 80) badges.push({ name: 'Excelente', icon: '🏅', color: '#FD79A8' });

        // Badge de participação recente
        const lastActivity = new Date(student.last_activity);
        const daysSinceLastActivity = Math.floor((new Date() - lastActivity) / (1000 * 60 * 60 * 24));
        if (daysSinceLastActivity <= 1) badges.push({ name: 'Ativo', icon: '🔥', color: '#E17055' });

        return badges;
    }

    /**
     * 📊 Obter valor numérico do nível
     */
    getLevelValue(level) {
        const levels = {
            'Iniciante': 1,
            'Básico': 2,
            'Intermediário': 3,
            'Avançado': 4,
            'Expert': 5
        };
        return levels[level] || 0;
    }

    /**
     * 📋 Exportar dados do ranking
     */
    async exportRankingData(students, rankings) {
        const exportData = {
            exportDate: new Date().toISOString(),
            totalStudents: students.length,
            rankings: {
                byPoints: rankings.byPoints.slice(0, 10),
                byCompletedActivities: rankings.byCompletedActivities.slice(0, 10),
                byAverageScore: rankings.byAverageScore.slice(0, 10)
            },
            summary: {
                topPerformer: rankings.byPoints[0],
                mostActive: rankings.byCompletedActivities[0],
                highestAverage: rankings.byAverageScore[0]
            }
        };

        // Aqui você pode implementar a exportação para arquivo
        console.log('📋 Dados do ranking exportados:', exportData);
        vscode.window.showInformationMessage('Ranking exportado com sucesso!');
    }

    /**
     * 👤 Mostrar perfil detalhado do estudante
     */
    async showStudentDetailedProfile(studentId) {
        try {
            const student = await this.educationalService.getStudentById(studentId);
            const stats = await this.educationalService.getStudentStats(studentId);

            if (student) {
                const panel = vscode.window.createWebviewPanel(
                    'studentProfile',
                    `👤 Perfil: ${student.name}`,
                    vscode.ViewColumn.One,
                    { enableScripts: true }
                );

                panel.webview.html = this.getStudentProfileHTML(student, stats);
            }
        } catch (error) {
            console.error('Erro ao carregar perfil do estudante:', error);
            vscode.window.showErrorMessage('Erro ao carregar perfil do estudante');
        }
    }

    /**
     * 💌 Enviar mensagem motivacional
     */
    async sendMotivationalMessage(studentId, message) {
        // Implementar sistema de notificações/mensagens
        console.log(`💌 Enviando mensagem para estudante ${studentId}: ${message}`);
        vscode.window.showInformationMessage('Mensagem motivacional enviada!');
    }

    /**
     * 🏅 Métodos auxiliares para ranking
     */
    calculateStudentBadge(stats) {
        if (stats.completedActivities >= 20 && stats.averageScore >= 9) {
            return { name: 'Expert Master', icon: '👑', color: '#FFD700' };
        } else if (stats.completedActivities >= 15 && stats.averageScore >= 8) {
            return { name: 'Algorithm Pro', icon: '🏆', color: '#C0C0C0' };
        } else if (stats.completedActivities >= 10 && stats.averageScore >= 7) {
            return { name: 'Code Warrior', icon: '⚔️', color: '#CD7F32' };
        } else if (stats.completedActivities >= 5) {
            return { name: 'Rising Star', icon: '⭐', color: '#4CAF50' };
        } else {
            return { name: 'Beginner', icon: '🌱', color: '#2196F3' };
        }
    }

    calculateTrend(stats) {
        // Simular tendência baseada em atividade recente
        const recentScore = stats.recentActivities?.slice(-3).reduce((acc, act) => acc + (act.score || 0), 0) / 3 || 0;
        const overallScore = stats.averageScore || 0;

        if (recentScore > overallScore + 1) return 'up';
        if (recentScore < overallScore - 1) return 'down';
        return 'stable';
    }

    sortByPoints(students) {
        return [...students].sort((a, b) => (b.total_points || 0) - (a.total_points || 0));
    }

    sortByActivities(students) {
        return [...students].sort((a, b) => (b.stats.completedActivities || 0) - (a.stats.completedActivities || 0));
    }

    sortByAverageScore(students) {
        return [...students].sort((a, b) => (b.stats.averageScore || 0) - (a.stats.averageScore || 0));
    }

    sortByStreak(students) {
        return [...students].sort((a, b) => (b.stats.currentStreak || 0) - (a.stats.currentStreak || 0));
    }

    sortByConsistency(students) {
        return [...students].sort((a, b) => {
            const consistencyA = this.calculateConsistency(a.stats);
            const consistencyB = this.calculateConsistency(b.stats);
            return consistencyB - consistencyA;
        });
    }

    calculateConsistency(stats) {
        // Fórmula para calcular consistência baseada em sequência e regularidade
        const streakWeight = (stats.currentStreak || 0) * 0.4;
        const activityWeight = (stats.completedActivities || 0) * 0.3;
        const scoreWeight = (stats.averageScore || 0) * 0.3;

        return streakWeight + activityWeight + scoreWeight;
    }

    createChallenge(challenger, targetUserId) {
        return {
            id: Date.now(),
            challenger: challenger,
            targetUserId: targetUserId,
            type: 'algorithm-race',
            description: 'Corrida de algoritmos - quem resolve mais rápido?',
            timeLimit: 300, // 5 minutos
            status: 'pending'
        };
    }

    /**
     * 🤖 Integração com Gemini
     */
    async sendMessageToGemini(message) {
        try {
            const geminiApiKey = chaveGemini();
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiApiKey}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: `Você é um assistente especialista em algoritmos e complexidade computacional. Responda de forma didática e clara para estudantes: ${message}`
                        }]
                    }],
                    generationConfig: {
                        temperature: 0.7,
                        topP: 0.8,
                        topK: 10,
                        maxOutputTokens: 1024
                    }
                })
            });

            const result = await response.json();
            return result.candidates?.[0]?.content?.parts?.[0]?.text || 'Desculpe, não consegui processar sua pergunta. Tente novamente.';

        } catch (error) {
            console.error('Erro no chat com Gemini:', error);
            return 'Erro ao conectar com o assistente. Verifique sua conexão.';
        }
    }

    /**
     * 📄 Templates HTML
     */
    getStudentLoginHTML() {
        const EducationalTemplates = require('../templates/educationalTemplates');
        return EducationalTemplates.getStudentLoginHTML();
    }

    getStudentRegisterHTML() {
        const EducationalTemplates = require('../templates/educationalTemplates');
        return EducationalTemplates.getStudentRegisterHTML();
    }

    getTeacherLoginHTML() {
        const EducationalTemplates = require('../templates/educationalTemplates');
        return EducationalTemplates.getTeacherLoginHTML();
    }
    getBigOStudyHTML() {
        const EducationalTemplates = require('../templates/educationalTemplates');
        return EducationalTemplates.getBigOStudyHTML();
    }

    getBasicAlgorithmsHTML() {
        const EducationalTemplates = require('../templates/educationalTemplates');
        return EducationalTemplates.getBasicAlgorithmsHTML();
    }

    getAdvancedComplexityHTML() {
        const EducationalTemplates = require('../templates/educationalTemplates');
        return EducationalTemplates.getAdvancedComplexityHTML();
    }

    getPracticalExamplesHTML() {
        const EducationalTemplates = require('../templates/educationalTemplates');
        return EducationalTemplates.getPracticalExamplesHTML();
    }

    getStudentActivitiesHTML() {
        const EducationalTemplates = require('../templates/educationalTemplates');
        return EducationalTemplates.getStudentActivitiesHTML();
    }

    getEnhancedStudentActivitiesHTML(activities, currentUser) {
        const EducationalTemplates = require('../templates/educationalTemplates');
        return EducationalTemplates.getEnhancedStudentActivitiesHTML(activities, currentUser);
    }

    getMySubmissionsHTML() {
        const EducationalTemplates = require('../templates/educationalTemplates');
        return EducationalTemplates.getMySubmissionsHTML();
    }

    getGeminiChatHTML() {
        const EducationalTemplates = require('../templates/educationalTemplates');
        return EducationalTemplates.getGeminiChatHTML();
    }

    getStudentDashboardHTML(user, stats, notifications = []) {
        const EducationalTemplates = require('../templates/educationalTemplates');
        return EducationalTemplates.getStudentDashboardHTML(user, stats, notifications);
    }
    getTeacherDashboardHTML(students) {
        const EducationalTemplates = require('../templates/educationalTemplates');
        return EducationalTemplates.getTeacherDashboardHTML(students);
    }

    getStudentActivitiesHTML(activities) {
        const EducationalTemplates = require('../templates/educationalTemplates');
        return EducationalTemplates.getStudentActivitiesHTML(activities);
    }

    getMySubmissionsHTML() {
        const EducationalTemplates = require('../templates/educationalTemplates');
        return EducationalTemplates.getMySubmissionsHTML();
    }

    getCreateActivityHTML() {
        const EducationalTemplates = require('../templates/educationalTemplates');
        return EducationalTemplates.getCreateActivityHTML();
    }

    getTeacherActivitiesHTML(activities) {
        const EducationalTemplates = require('../templates/educationalTemplates');
        return EducationalTemplates.getTeacherActivitiesHTML(activities);
    }

    getGradeSubmissionsHTML() {
        const EducationalTemplates = require('../templates/educationalTemplates');
        return EducationalTemplates.getGradeSubmissionsHTML();
    }

    getManageStudentsHTML(students) {
        const EducationalTemplates = require('../templates/educationalTemplates');
        return EducationalTemplates.getManageStudentsHTML(students);
    }

    getRankingHTML(ranking) {
        const EducationalTemplates = require('../templates/educationalTemplates');
        return EducationalTemplates.getRankingHTML(ranking);
    }

    getEnhancedRankingHTML(rankings, currentUser, currentUserStats) {
        const EducationalTemplates = require('../templates/educationalTemplates');
        return EducationalTemplates.getEnhancedRankingHTML ?
            EducationalTemplates.getEnhancedRankingHTML(rankings, currentUser, currentUserStats) :
            EducationalTemplates.getRankingHTML(rankings.points); // Fallback para o método original
    }

    getStudentPerformanceHTML(students) {
        const EducationalTemplates = require('../templates/educationalTemplates');
        return EducationalTemplates.getStudentPerformanceHTML(students);
    }

    getClassRankingHTML(students, rankings, activities) {
        const EducationalTemplates = require('../templates/educationalTemplates');
        return EducationalTemplates.getClassRankingHTML(students, rankings, activities);
    }

    getStudentProfileHTML(student, stats) {
        const EducationalTemplates = require('../templates/educationalTemplates');
        return EducationalTemplates.getStudentProfileHTML(student, stats);
    }

    getGeneralStatsHTML(students, activities, submissions, stats) {
        const EducationalTemplates = require('../templates/educationalTemplates');
        return EducationalTemplates.getGeneralStatsHTML(students, activities, submissions, stats);
    }

    /**
     * 📊 Calcular estatísticas gerais da plataforma
     */
    calculateGeneralStatistics(students, activities, submissions) {
        const today = new Date();
        const lastWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
        const lastMonth = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

        // Estatísticas básicas
        const totalStudents = students.length;
        const totalActivities = activities.length;
        const totalSubmissions = submissions.length;

        // Estudantes ativos (última semana)
        const activeStudents = students.filter(student =>
            new Date(student.last_activity) >= lastWeek
        ).length;

        // Submissões por período
        const submissionsThisWeek = submissions.filter(sub =>
            new Date(sub.submitted_at) >= lastWeek
        ).length;

        const submissionsThisMonth = submissions.filter(sub =>
            new Date(sub.submitted_at) >= lastMonth
        ).length;

        // Atividades por dificuldade
        const activitiesByDifficulty = {
            'Beginner': activities.filter(a => a.difficulty === 'Beginner').length,
            'Intermediate': activities.filter(a => a.difficulty === 'Intermediate').length,
            'Advanced': activities.filter(a => a.difficulty === 'Advanced').length,
            'Expert': activities.filter(a => a.difficulty === 'Expert').length
        };

        // Taxa de aprovação
        const gradedSubmissions = submissions.filter(sub => sub.status === 'graded');
        const passedSubmissions = gradedSubmissions.filter(sub => sub.score >= 70);
        const passRate = gradedSubmissions.length > 0 ?
            (passedSubmissions.length / gradedSubmissions.length * 100).toFixed(1) : 0;

        // Pontuação média
        const avgScore = gradedSubmissions.length > 0 ?
            (gradedSubmissions.reduce((sum, sub) => sum + (sub.score || 0), 0) / gradedSubmissions.length).toFixed(1) : 0;

        // Top performers
        const topStudents = students
            .sort((a, b) => (b.total_points || 0) - (a.total_points || 0))
            .slice(0, 5);

        // Atividades mais populares
        const activitySubmissionCount = {};
        submissions.forEach(sub => {
            activitySubmissionCount[sub.activity_id] = (activitySubmissionCount[sub.activity_id] || 0) + 1;
        });

        const popularActivities = activities
            .map(activity => ({
                ...activity,
                submissionCount: activitySubmissionCount[activity.id] || 0
            }))
            .sort((a, b) => b.submissionCount - a.submissionCount)
            .slice(0, 5);

        // Progresso por curso
        const courseProgress = {};
        students.forEach(student => {
            if (!courseProgress[student.course]) {
                courseProgress[student.course] = {
                    totalStudents: 0,
                    avgPoints: 0,
                    avgCompletedActivities: 0
                };
            }
            courseProgress[student.course].totalStudents++;
            courseProgress[student.course].avgPoints += (student.total_points || 0);
            courseProgress[student.course].avgCompletedActivities += (student.completed_activities || 0);
        });

        // Calcular médias por curso
        Object.keys(courseProgress).forEach(course => {
            const courseData = courseProgress[course];
            courseData.avgPoints = (courseData.avgPoints / courseData.totalStudents).toFixed(1);
            courseData.avgCompletedActivities = (courseData.avgCompletedActivities / courseData.totalStudents).toFixed(1);
        });

        return {
            overview: {
                totalStudents,
                totalActivities,
                totalSubmissions,
                activeStudents,
                passRate,
                avgScore
            },
            activity: {
                submissionsThisWeek,
                submissionsThisMonth,
                activitiesByDifficulty
            },
            performance: {
                topStudents,
                popularActivities,
                courseProgress
            },
            trends: {
                weeklyGrowth: this.calculateGrowthRate(students, lastWeek),
                monthlyGrowth: this.calculateGrowthRate(students, lastMonth)
            }
        };
    }

    /**
     * 📈 Calcular taxa de crescimento
     */
    calculateGrowthRate(students, periodDate) {
        const studentsInPeriod = students.filter(student =>
            new Date(student.registration_date) >= periodDate
        ).length;

        const totalStudents = students.length;
        const previousTotal = totalStudents - studentsInPeriod;

        if (previousTotal === 0) return studentsInPeriod > 0 ? 100 : 0;

        return ((studentsInPeriod / previousTotal) * 100).toFixed(1);
    }

    /**
     * 📋 Buscar todas as submissões
     */
    async getAllSubmissions() {
        try {
            const response = await this.educationalService.makeRequest('submissions?select=*&order=submitted_at.desc');
            return response.data || [];
        } catch (error) {
            console.error('Erro ao buscar submissões:', error);
            return [];
        }
    }
}

/**
 * 🌳 Item da árvore da plataforma educacional
 */
class EducationalTreeItem extends vscode.TreeItem {
    constructor(label, command, collapsibleState, children) {
        super(label, collapsibleState);
        this.commandId = command;
        this.children = children;

        if (command && collapsibleState === vscode.TreeItemCollapsibleState.None) {
            this.command = {
                command: 'educationalPlatform.itemClicked',
                title: label,
                arguments: [this]
            };
        }

        // Ícones baseados no comando
        this.iconPath = this.getIconForCommand(command);
        this.contextValue = command;
    }

    getIconForCommand(command) {
        const iconMap = {
            'student-login': new vscode.ThemeIcon('person'),
            'student-register': new vscode.ThemeIcon('add'),
            'teacher-login': new vscode.ThemeIcon('mortar-board'),
            'study-bigo': new vscode.ThemeIcon('graph'),
            'study-basic': new vscode.ThemeIcon('book'),
            'study-advanced': new vscode.ThemeIcon('rocket'),
            'study-examples': new vscode.ThemeIcon('code'),
            'gemini-chat': new vscode.ThemeIcon('comment'),
            'view-activities': new vscode.ThemeIcon('checklist'),
            'my-submissions': new vscode.ThemeIcon('file-text'),
            'student-dashboard': new vscode.ThemeIcon('dashboard'),
            'teacher-dashboard': new vscode.ThemeIcon('organization'),
            'create-activity': new vscode.ThemeIcon('plus'),
            'manage-students': new vscode.ThemeIcon('people'),
            'ranking': new vscode.ThemeIcon('trophy'),
            'logout': new vscode.ThemeIcon('sign-out')
        };

        return iconMap[command] || new vscode.ThemeIcon('circle-outline');
    }
}

module.exports = { EducationalPlatformProvider, EducationalTreeItem };