const vscode = require('vscode');
const SupabaseConnection = require('../database/SupabaseConnection');

class ClassroomMode {
    constructor() {
        this.db = new SupabaseConnection();
        this.currentUser = null;
        this.userRole = null; // 'teacher' or 'student'
        this.currentCourse = null;
    }

    async openClassroomMode() {
        const panel = vscode.window.createWebviewPanel(
            'classroomMode',
            '🎯 Classroom Mode',
            vscode.ViewColumn.One,
            {
                enableScripts: true,
                retainContextWhenHidden: true,
                localResourceRoots: []
            }
        );

        panel.webview.html = this.getClassroomHTML();

        panel.webview.onDidReceiveMessage(async (message) => {
            try {
                switch (message.command) {
                    case 'teacherLogin':
                        await this.handleTeacherLogin(message, panel);
                        break;
                    case 'studentRegister':
                        await this.handleStudentRegister(message, panel);
                        break;
                    case 'studentLogin':
                        await this.handleStudentLogin(message, panel);
                        break;
                    case 'getStudentProgress':
                        await this.getStudentProgress(message.studentId, panel);
                        break;
                    case 'getCourseOverview':
                        await this.getCourseOverview(panel);
                        break;
                    case 'assignExercise':
                        await this.assignExercise(message, panel);
                        break;
                    case 'submitExercise':
                        await this.submitExercise(message, panel);
                        break;
                    case 'generateReport':
                        await this.generateReport(message, panel);
                        break;
                    case 'getLeaderboard':
                        await this.getLeaderboard(panel);
                        break;
                    case 'logout':
                        await this.logout(panel);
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

    async handleTeacherLogin(message, panel) {
        try {
            const { username, password } = message.credentials;

            const teacher = await this.db.authenticateTeacher(username, password);

            if (teacher) {
                this.currentUser = teacher;
                this.userRole = 'teacher';

                panel.webview.postMessage({
                    command: 'loginSuccess',
                    userType: 'teacher',
                    user: teacher,
                    message: `Bem-vindo, Professor ${teacher.name}!`
                });

                // Load teacher dashboard
                await this.loadTeacherDashboard(panel);
            } else {
                panel.webview.postMessage({
                    command: 'loginError',
                    message: 'Credenciais inválidas. Verifique usuário e senha.'
                });
            }
        } catch (error) {
            panel.webview.postMessage({
                command: 'loginError',
                message: 'Erro no login: ' + error.message
            });
        }
    }

    async handleStudentRegister(message, panel) {
        try {
            const { name, email, course, courseKey } = message.studentData;

            // Validate course key
            const isValidKey = await this.db.validateCourseKey(courseKey, course);
            if (!isValidKey) {
                panel.webview.postMessage({
                    command: 'registrationError',
                    message: 'Chave de acesso inválida para este curso.'
                });
                return;
            }

            // Register student
            const studentData = {
                name,
                email,
                course,
                course_key: courseKey
            };

            const student = await this.db.registerStudent(studentData);

            this.currentUser = student;
            this.userRole = 'student';
            this.currentCourse = course;

            panel.webview.postMessage({
                command: 'registrationSuccess',
                user: student,
                message: `Cadastro realizado com sucesso! Bem-vindo, ${student.name}!`
            });

            // Load student dashboard
            await this.loadStudentDashboard(panel);

        } catch (error) {
            panel.webview.postMessage({
                command: 'registrationError',
                message: error.message
            });
        }
    }

    async handleStudentLogin(message, panel) {
        try {
            const { email } = message.credentials;

            const student = await this.db.getStudentByEmail(email);

            if (student) {
                this.currentUser = student;
                this.userRole = 'student';
                this.currentCourse = student.course;

                // Update last login
                await this.db.updateStudentLastLogin(student.id);

                panel.webview.postMessage({
                    command: 'loginSuccess',
                    userType: 'student',
                    user: student,
                    message: `Bem-vindo de volta, ${student.name}!`
                });

                // Load student dashboard
                await this.loadStudentDashboard(panel);
            } else {
                panel.webview.postMessage({
                    command: 'loginError',
                    message: 'Email não encontrado. Verifique se você já está cadastrado.'
                });
            }
        } catch (error) {
            panel.webview.postMessage({
                command: 'loginError',
                message: 'Erro no login: ' + error.message
            });
        }
    }

    async loadTeacherDashboard(panel) {
        try {
            // Get all courses and students
            const courses = ['Logica de algoritmos', 'Estruturas de dados 1', 'Estruturas de dados 2', 'Algoritmos e complexidade 1', 'Algoritmos e complexidade 2'];
            const dashboardData = {};

            for (const course of courses) {
                const students = await this.db.getStudentsByCourse(course);
                const exercises = await this.db.getExercisesByCourse(course);
                dashboardData[course] = {
                    students: students.length,
                    exercises: exercises.length,
                    studentList: students
                };
            }

            panel.webview.postMessage({
                command: 'loadTeacherDashboard',
                data: dashboardData,
                teacher: this.currentUser
            });
        } catch (error) {
            console.error('Failed to load teacher dashboard:', error);
        }
    }

    async loadStudentDashboard(panel) {
        try {
            const studentId = this.currentUser.id;
            const course = this.currentCourse;

            // Get student progress, assignments, and leaderboard position
            const [progress, assignments, exercises, leaderboard] = await Promise.all([
                this.db.getStudentProgress(studentId),
                this.db.getStudentAssignments(studentId),
                this.db.getExercisesByCourse(course),
                this.db.getLeaderboard(course, 10)
            ]);

            const studentRank = leaderboard.findIndex(student => student.id === studentId) + 1;

            panel.webview.postMessage({
                command: 'loadStudentDashboard',
                data: {
                    student: this.currentUser,
                    progress: progress,
                    assignments: assignments,
                    exercises: exercises,
                    leaderboard: leaderboard,
                    rank: studentRank || 'N/A'
                }
            });
        } catch (error) {
            console.error('Failed to load student dashboard:', error);
        }
    }

    async getCourseOverview(panel) {
        if (this.userRole !== 'teacher') return;

        try {
            const courses = ['Logica de algoritmos', 'Estruturas de dados 1', 'Estruturas de dados 2', 'Algoritmos e complexidade 1', 'Algoritmos e complexidade 2'];
            const overview = {};

            for (const course of courses) {
                const progressData = await this.db.getCourseProgress(course);
                overview[course] = progressData;
            }

            panel.webview.postMessage({
                command: 'courseOverview',
                data: overview
            });
        } catch (error) {
            console.error('Failed to get course overview:', error);
        }
    }

    async assignExercise(message, panel) {
        if (this.userRole !== 'teacher') return;

        try {
            const { exerciseId, studentIds, dueDate } = message.assignmentData;

            await this.db.assignExerciseToStudents(
                exerciseId,
                studentIds,
                this.currentUser.id,
                dueDate
            );

            panel.webview.postMessage({
                command: 'assignmentSuccess',
                message: `Exercício atribuído a ${studentIds.length} aluno(s) com sucesso!`
            });

            // Refresh teacher dashboard
            await this.loadTeacherDashboard(panel);
        } catch (error) {
            panel.webview.postMessage({
                command: 'assignmentError',
                message: 'Erro ao atribuir exercício: ' + error.message
            });
        }
    }

    async submitExercise(message, panel) {
        if (this.userRole !== 'student') return;

        try {
            const { assignmentId, exerciseId, code, language } = message.submissionData;

            // Analyze code complexity (integrate with existing analyzer)
            const AdvancedComplexityAnalyzer = require('../analyzers/AdvancedComplexityAnalyzer');
            const analyzer = new AdvancedComplexityAnalyzer();
            const complexityAnalysis = analyzer.analyze(code, language);

            // Calculate score based on complexity and correctness
            const score = this.calculateSubmissionScore(complexityAnalysis);

            const submissionData = {
                assignment_id: assignmentId,
                student_id: this.currentUser.id,
                exercise_id: exerciseId,
                code: code,
                language: language,
                complexity_analysis: complexityAnalysis,
                score: score
            };

            await this.db.submitExercise(submissionData);

            // Update student progress
            await this.db.updateStudentProgress(this.currentUser.id, exerciseId, {
                attempts: 1, // This should be incremented
                best_score: score,
                completed: score >= 0.7 // 70% threshold
            });

            // Add points for submission
            const points = Math.floor(score * 100);
            await this.db.addPointsToStudent(this.currentUser.id, points, 'Exercise submission');

            panel.webview.postMessage({
                command: 'submissionSuccess',
                score: score,
                points: points,
                complexityAnalysis: complexityAnalysis,
                message: `Exercício enviado com sucesso! Pontuação: ${(score * 100).toFixed(1)}%`
            });

            // Refresh student dashboard
            await this.loadStudentDashboard(panel);
        } catch (error) {
            panel.webview.postMessage({
                command: 'submissionError',
                message: 'Erro ao enviar exercício: ' + error.message
            });
        }
    }

    calculateSubmissionScore(complexityAnalysis) {
        // Simple scoring algorithm - can be made more sophisticated
        let score = 0.5; // Base score

        // Bonus for good complexity
        if (complexityAnalysis.overallComplexity) {
            const complexity = complexityAnalysis.overallComplexity;
            if (complexity.includes('O(1)') || complexity.includes('O(log n)')) {
                score += 0.3;
            } else if (complexity.includes('O(n)') || complexity.includes('O(n log n)')) {
                score += 0.2;
            } else if (complexity.includes('O(n²)')) {
                score += 0.1;
            }
        }

        // Bonus for good practices (no syntax errors, proper structure, etc.)
        if (complexityAnalysis.suggestions && complexityAnalysis.suggestions.length < 3) {
            score += 0.2;
        }

        return Math.min(1.0, Math.max(0.0, score));
    }

    async generateReport(message, panel) {
        if (this.userRole !== 'teacher') return;

        try {
            const { reportType, course, studentId, startDate, endDate } = message.reportData;

            let report;
            if (reportType === 'student' && studentId) {
                report = await this.db.generateStudentReport(studentId, startDate, endDate);
            } else if (reportType === 'course' && course) {
                report = await this.db.generateCourseReport(course, startDate, endDate);
            }

            panel.webview.postMessage({
                command: 'reportGenerated',
                report: report,
                reportType: reportType
            });
        } catch (error) {
            panel.webview.postMessage({
                command: 'reportError',
                message: 'Erro ao gerar relatório: ' + error.message
            });
        }
    }

    async getLeaderboard(panel) {
        try {
            if (this.userRole === 'student') {
                const leaderboard = await this.db.getLeaderboard(this.currentCourse);
                panel.webview.postMessage({
                    command: 'leaderboardData',
                    data: leaderboard
                });
            }
        } catch (error) {
            console.error('Failed to get leaderboard:', error);
        }
    }

    async logout(panel) {
        this.currentUser = null;
        this.userRole = null;
        this.currentCourse = null;

        panel.webview.postMessage({
            command: 'logoutSuccess',
            message: 'Logout realizado com sucesso!'
        });
    }

    getClassroomHTML() {
        return `
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Classroom Mode</title>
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
                    min-height: 95vh;
                }

                .header {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    padding: 40px;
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
                    font-size: 3em;
                    font-weight: 700;
                    margin-bottom: 15px;
                    text-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
                    position: relative;
                }

                .header p {
                    font-size: 1.2em;
                    opacity: 0.9;
                    position: relative;
                }

                .main-content {
                    padding: 40px;
                }

                /* Login/Registration Screen */
                .auth-container {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 40px;
                    margin-top: 40px;
                }

                .auth-card {
                    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
                    border-radius: 20px;
                    padding: 40px;
                    text-align: center;
                    transition: transform 0.3s ease, box-shadow 0.3s ease;
                }

                .auth-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.1);
                }

                .auth-card h2 {
                    font-size: 2em;
                    margin-bottom: 20px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .form-group {
                    margin-bottom: 20px;
                    text-align: left;
                }

                .form-label {
                    display: block;
                    margin-bottom: 8px;
                    font-weight: 600;
                    color: #333;
                }

                .form-control {
                    width: 100%;
                    padding: 15px;
                    border: 2px solid #e9ecef;
                    border-radius: 10px;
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

                .btn {
                    padding: 15px 30px;
                    border: none;
                    border-radius: 25px;
                    font-size: 1.1em;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    text-decoration: none;
                    display: inline-block;
                    margin: 10px;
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

                /* Dashboard Styles */
                .dashboard {
                    display: none;
                }

                .dashboard.active {
                    display: block;
                }

                .dashboard-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 30px;
                    padding: 20px;
                    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
                    border-radius: 15px;
                }

                .user-info h2 {
                    color: #667eea;
                    margin-bottom: 5px;
                }

                .user-stats {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 20px;
                    margin-bottom: 30px;
                }

                .stat-card {
                    background: white;
                    padding: 25px;
                    border-radius: 15px;
                    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
                    text-align: center;
                    transition: transform 0.3s ease;
                }

                .stat-card:hover {
                    transform: translateY(-5px);
                }

                .stat-value {
                    font-size: 2.5em;
                    font-weight: 700;
                    color: #667eea;
                    margin-bottom: 10px;
                }

                .stat-label {
                    color: #666;
                    font-weight: 500;
                }

                .course-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 25px;
                    margin-bottom: 30px;
                }

                .course-card {
                    background: white;
                    border-radius: 15px;
                    padding: 25px;
                    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
                    transition: transform 0.3s ease;
                }

                .course-card:hover {
                    transform: translateY(-5px);
                }

                .course-title {
                    font-size: 1.3em;
                    font-weight: 600;
                    color: #333;
                    margin-bottom: 15px;
                }

                .course-stats {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 20px;
                }

                .assignments-list {
                    background: white;
                    border-radius: 15px;
                    padding: 25px;
                    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
                    margin-bottom: 30px;
                }

                .assignment-item {
                    padding: 15px;
                    border-left: 4px solid #667eea;
                    margin-bottom: 15px;
                    background: #f8f9fa;
                    border-radius: 0 10px 10px 0;
                }

                .leaderboard {
                    background: white;
                    border-radius: 15px;
                    padding: 25px;
                    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
                }

                .leaderboard-item {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 15px;
                    margin-bottom: 10px;
                    background: #f8f9fa;
                    border-radius: 10px;
                    transition: background 0.3s ease;
                }

                .leaderboard-item:hover {
                    background: #e9ecef;
                }

                .rank {
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    background: #667eea;
                    color: white;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: 700;
                }

                .rank.gold { background: #ffd700; color: #333; }
                .rank.silver { background: #c0c0c0; color: #333; }
                .rank.bronze { background: #cd7f32; color: white; }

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
                    .auth-container {
                        grid-template-columns: 1fr;
                    }

                    .main-content {
                        padding: 20px;
                    }

                    .header {
                        padding: 30px 20px;
                    }

                    .header h1 {
                        font-size: 2em;
                    }
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🎯 Classroom Mode</h1>
                    <p>Sistema de ensino de algoritmos com gamificação e acompanhamento de progresso</p>
                </div>

                <div class="main-content">
                    <!-- Authentication Screen -->
                    <div id="authScreen">
                        <div class="auth-container">
                            <!-- Teacher Login -->
                            <div class="auth-card">
                                <h2>👨‍🏫 Professor</h2>
                                <p style="margin-bottom: 30px;">Acesse o dashboard para acompanhar o progresso dos alunos</p>

                                <form id="teacherLoginForm">
                                    <div class="form-group">
                                        <label class="form-label">Usuário</label>
                                        <input type="text" class="form-control" id="teacherUsername" required>
                                    </div>
                                    <div class="form-group">
                                        <label class="form-label">Senha</label>
                                        <input type="password" class="form-control" id="teacherPassword" required>
                                    </div>
                                    <button type="submit" class="btn btn-primary">
                                        🔓 Entrar como Professor
                                    </button>
                                </form>
                            </div>

                            <!-- Student Registration/Login -->
                            <div class="auth-card">
                                <h2>👨‍🎓 Aluno</h2>
                                <p style="margin-bottom: 30px;">Cadastre-se ou faça login para acessar os exercícios</p>

                                <div class="btn-group" style="margin-bottom: 20px;">
                                    <button class="btn btn-primary" onclick="showStudentRegister()">
                                        📝 Cadastrar
                                    </button>
                                    <button class="btn btn-secondary" onclick="showStudentLogin()">
                                        🔑 Login
                                    </button>
                                </div>

                                <!-- Student Registration Form -->
                                <form id="studentRegisterForm" style="display: none;">
                                    <div class="form-group">
                                        <label class="form-label">Nome Completo</label>
                                        <input type="text" class="form-control" id="studentName" required>
                                    </div>
                                    <div class="form-group">
                                        <label class="form-label">Email</label>
                                        <input type="email" class="form-control" id="studentEmail" required>
                                    </div>
                                    <div class="form-group">
                                        <label class="form-label">Matéria</label>
                                        <select class="form-control" id="studentCourse" required>
                                            <option value="">Selecione a matéria...</option>
                                            <option value="Logica de algoritmos">Lógica de Algoritmos</option>
                                            <option value="Estruturas de dados 1">Estruturas de Dados 1</option>
                                            <option value="Estruturas de dados 2">Estruturas de Dados 2</option>
                                            <option value="Algoritmos e complexidade 1">Algoritmos e Complexidade 1</option>
                                            <option value="Algoritmos e complexidade 2">Algoritmos e Complexidade 2</option>
                                        </select>
                                    </div>
                                    <div class="form-group">
                                        <label class="form-label">Chave de Acesso</label>
                                        <input type="text" class="form-control" id="courseKey" placeholder="Chave fornecida pelo professor" required>
                                    </div>
                                    <button type="submit" class="btn btn-primary">
                                        ✅ Cadastrar
                                    </button>
                                </form>

                                <!-- Student Login Form -->
                                <form id="studentLoginForm" style="display: none;">
                                    <div class="form-group">
                                        <label class="form-label">Email</label>
                                        <input type="email" class="form-control" id="loginEmail" required>
                                    </div>
                                    <button type="submit" class="btn btn-primary">
                                        🔓 Entrar
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>

                    <!-- Teacher Dashboard -->
                    <div id="teacherDashboard" class="dashboard">
                        <div class="dashboard-header">
                            <div class="user-info">
                                <h2 id="teacherName">Professor</h2>
                                <p>Dashboard de Controle</p>
                            </div>
                            <button class="btn btn-secondary" onclick="logout()">
                                🚪 Sair
                            </button>
                        </div>

                        <div class="user-stats" id="teacherStats">
                            <!-- Teacher stats will be populated here -->
                        </div>

                        <div class="course-grid" id="courseGrid">
                            <!-- Course cards will be populated here -->
                        </div>
                    </div>

                    <!-- Student Dashboard -->
                    <div id="studentDashboard" class="dashboard">
                        <div class="dashboard-header">
                            <div class="user-info">
                                <h2 id="studentName">Aluno</h2>
                                <p id="studentCourse">Curso</p>
                            </div>
                            <button class="btn btn-secondary" onclick="logout()">
                                🚪 Sair
                            </button>
                        </div>

                        <div class="user-stats" id="studentStats">
                            <!-- Student stats will be populated here -->
                        </div>

                        <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 30px;">
                            <div>
                                <div class="assignments-list">
                                    <h3>📝 Exercícios Atribuídos</h3>
                                    <div id="assignmentsList">
                                        <!-- Assignments will be populated here -->
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div class="leaderboard">
                                    <h3>🏆 Ranking da Turma</h3>
                                    <div id="leaderboardList">
                                        <!-- Leaderboard will be populated here -->
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Status Messages -->
                    <div id="statusMessages"></div>
                </div>
            </div>

            <script>
                const vscode = acquireVsCodeApi();

                // Form handlers
                document.getElementById('teacherLoginForm').addEventListener('submit', (e) => {
                    e.preventDefault();
                    const username = document.getElementById('teacherUsername').value;
                    const password = document.getElementById('teacherPassword').value;

                    vscode.postMessage({
                        command: 'teacherLogin',
                        credentials: { username, password }
                    });

                    showLoading('Autenticando...');
                });

                document.getElementById('studentRegisterForm').addEventListener('submit', (e) => {
                    e.preventDefault();
                    const name = document.getElementById('studentName').value;
                    const email = document.getElementById('studentEmail').value;
                    const course = document.getElementById('studentCourse').value;
                    const courseKey = document.getElementById('courseKey').value;

                    vscode.postMessage({
                        command: 'studentRegister',
                        studentData: { name, email, course, courseKey }
                    });

                    showLoading('Registrando...');
                });

                document.getElementById('studentLoginForm').addEventListener('submit', (e) => {
                    e.preventDefault();
                    const email = document.getElementById('loginEmail').value;

                    vscode.postMessage({
                        command: 'studentLogin',
                        credentials: { email }
                    });

                    showLoading('Autenticando...');
                });

                function showStudentRegister() {
                    document.getElementById('studentRegisterForm').style.display = 'block';
                    document.getElementById('studentLoginForm').style.display = 'none';
                }

                function showStudentLogin() {
                    document.getElementById('studentRegisterForm').style.display = 'none';
                    document.getElementById('studentLoginForm').style.display = 'block';
                }

                function logout() {
                    vscode.postMessage({ command: 'logout' });

                    // Reset UI
                    document.getElementById('authScreen').style.display = 'block';
                    document.getElementById('teacherDashboard').style.display = 'none';
                    document.getElementById('studentDashboard').style.display = 'none';

                    // Clear forms
                    document.querySelectorAll('form').forEach(form => form.reset());
                    clearMessages();
                }

                function showLoading(message) {
                    const statusDiv = document.getElementById('statusMessages');
                    statusDiv.innerHTML = \`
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

                function clearMessages() {
                    document.getElementById('statusMessages').innerHTML = '';
                }

                // Message handling
                window.addEventListener('message', event => {
                    const message = event.data;
                    clearMessages();

                    switch (message.command) {
                        case 'loginSuccess':
                            showMessage(message.message, 'success');
                            document.getElementById('authScreen').style.display = 'none';

                            if (message.userType === 'teacher') {
                                document.getElementById('teacherDashboard').style.display = 'block';
                                document.getElementById('teacherName').textContent = message.user.name;
                            } else if (message.userType === 'student') {
                                document.getElementById('studentDashboard').style.display = 'block';
                                document.getElementById('studentName').textContent = message.user.name;
                                document.getElementById('studentCourse').textContent = message.user.course;
                            }
                            break;

                        case 'loginError':
                            showMessage(message.message, 'error');
                            break;

                        case 'registrationSuccess':
                            showMessage(message.message, 'success');
                            document.getElementById('authScreen').style.display = 'none';
                            document.getElementById('studentDashboard').style.display = 'block';
                            document.getElementById('studentName').textContent = message.user.name;
                            document.getElementById('studentCourse').textContent = message.user.course;
                            break;

                        case 'registrationError':
                            showMessage(message.message, 'error');
                            break;

                        case 'loadTeacherDashboard':
                            loadTeacherDashboardData(message.data);
                            break;

                        case 'loadStudentDashboard':
                            loadStudentDashboardData(message.data);
                            break;

                        case 'logoutSuccess':
                            showMessage(message.message, 'success');
                            break;

                        case 'error':
                            showMessage(message.message, 'error');
                            break;
                    }
                });

                function loadTeacherDashboardData(data) {
                    const statsContainer = document.getElementById('teacherStats');
                    const courseContainer = document.getElementById('courseGrid');

                    // Calculate total stats
                    let totalStudents = 0;
                    let totalExercises = 0;
                    Object.values(data).forEach(course => {
                        totalStudents += course.students;
                        totalExercises += course.exercises;
                    });

                    // Populate stats
                    statsContainer.innerHTML = \`
                        <div class="stat-card">
                            <div class="stat-value">\${Object.keys(data).length}</div>
                            <div class="stat-label">Cursos</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-value">\${totalStudents}</div>
                            <div class="stat-label">Alunos</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-value">\${totalExercises}</div>
                            <div class="stat-label">Exercícios</div>
                        </div>
                    \`;

                    // Populate courses
                    courseContainer.innerHTML = Object.entries(data).map(([courseName, courseData]) => \`
                        <div class="course-card">
                            <div class="course-title">\${courseName}</div>
                            <div class="course-stats">
                                <span>👥 \${courseData.students} alunos</span>
                                <span>📝 \${courseData.exercises} exercícios</span>
                            </div>
                            <button class="btn btn-primary" onclick="viewCourseDetails('\${courseName}')">
                                Ver Detalhes
                            </button>
                        </div>
                    \`).join('');
                }

                function loadStudentDashboardData(data) {
                    const statsContainer = document.getElementById('studentStats');
                    const assignmentsContainer = document.getElementById('assignmentsList');
                    const leaderboardContainer = document.getElementById('leaderboardList');

                    // Populate student stats
                    statsContainer.innerHTML = \`
                        <div class="stat-card">
                            <div class="stat-value">\${data.student.total_points || 0}</div>
                            <div class="stat-label">Pontos</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-value">\${data.student.level || 1}</div>
                            <div class="stat-label">Nível</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-value">\${data.rank}</div>
                            <div class="stat-label">Posição</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-value">\${data.progress.length}</div>
                            <div class="stat-label">Exercícios</div>
                        </div>
                    \`;

                    // Populate assignments
                    if (data.assignments.length > 0) {
                        assignmentsContainer.innerHTML = data.assignments.map(assignment => \`
                            <div class="assignment-item">
                                <h4>Exercício #\${assignment.exercise_id}</h4>
                                <p>Status: \${assignment.status}</p>
                                <p>Atribuído em: \${new Date(assignment.assigned_at).toLocaleDateString('pt-BR')}</p>
                            </div>
                        \`).join('');
                    } else {
                        assignmentsContainer.innerHTML = '<p>Nenhum exercício atribuído ainda.</p>';
                    }

                    // Populate leaderboard
                    if (data.leaderboard.length > 0) {
                        leaderboardContainer.innerHTML = data.leaderboard.map((student, index) => {
                            let rankClass = '';
                            if (index === 0) rankClass = 'gold';
                            else if (index === 1) rankClass = 'silver';
                            else if (index === 2) rankClass = 'bronze';

                            return \`
                                <div class="leaderboard-item">
                                    <div style="display: flex; align-items: center; gap: 15px;">
                                        <div class="rank \${rankClass}">\${index + 1}</div>
                                        <div>
                                            <strong>\${student.name}</strong>
                                            <div style="font-size: 0.9em; color: #666;">Nível \${student.level || 1}</div>
                                        </div>
                                    </div>
                                    <div style="font-weight: 600; color: #667eea;">
                                        \${student.total_points || 0} pts
                                    </div>
                                </div>
                            \`;
                        }).join('');
                    } else {
                        leaderboardContainer.innerHTML = '<p>Ranking ainda não disponível.</p>';
                    }
                }

                function viewCourseDetails(courseName) {
                    vscode.postMessage({
                        command: 'getCourseOverview',
                        course: courseName
                    });
                }
            </script>
        </body>
        </html>
        `;
    }
}

module.exports = ClassroomMode;