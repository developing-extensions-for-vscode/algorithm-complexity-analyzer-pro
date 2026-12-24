const { opcao } = require('../config/chave');
const environmentConfig = require('../config/environment');
/**
 * 🎓 Serviço Educacional com Supabase
 * Sistema completo para gestão de alunos, professores e atividades
 */

class SupabaseEducationalService {
    constructor() {
        this.supabaseUrl = environmentConfig.SUPABASE_URL;
        this.supabaseKey = environmentConfig.SUPABASE_ANON_KEY;
        this.apiUrl = `${this.supabaseUrl}/rest/v1`;
        this.studentAccessKey = opcao('studentAccessKey', 'STUDENT_ACCESS_KEY');
        this.teacherCredentials = {
            email: process.env.TEACHER_EMAIL || '',
            password: process.env.TEACHER_PASSWORD || ''
        };

        // Cache local
        this.currentUser = null;
        this.userType = null; // 'student' | 'teacher'
    }

    /**
     * 🔑 Verificar chave de acesso do aluno Estácio
     */
    validateStudentKey(key) {
        return !!this.studentAccessKey && key === this.studentAccessKey;
    }

    /**
     * 👨‍🎓 Cadastro de novo aluno
     */
    async registerStudent(studentData) {
        try {
            // Validar chave de acesso
            if (!this.validateStudentKey(studentData.accessKey)) {
                throw new Error('Chave de acesso inválida. Esta chave é exclusiva para alunos da Estácio.');
            }

            // Verificar se email já existe
            const existingStudent = await this.getStudentByEmail(studentData.email);
            if (existingStudent) {
                throw new Error('Email já cadastrado no sistema.');
            }

            const student = {
                // Removendo id para que o banco gere automaticamente com uuid_generate_v4()
                name: studentData.name,
                email: studentData.email,
                student_id: studentData.studentId,
                course: studentData.course,
                semester: studentData.semester,
                phone: studentData.phone || null,
                registration_date: new Date().toISOString(),
                status: 'active',
                total_points: 0,
                level: 'Iniciante',
                avatar_url: null,
                last_activity: new Date().toISOString(),
                completed_activities: 0,
                study_hours: 0
            };

            const response = await this.makeRequest('students', 'POST', student);

            if (response.error) {
                throw new Error(response.error.message);
            }

            return {
                success: true,
                student: response.data[0],
                message: 'Cadastro realizado com sucesso!'
            };

        } catch (error) {
            console.error('Erro no cadastro do aluno:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    /**
     * 🔐 Login do aluno
     */
    async loginStudent(email, studentId) {
        try {
            const student = await this.getStudentByEmailAndId(email, studentId);

            if (!student) {
                throw new Error('Credenciais inválidas. Verifique seu email e matrícula.');
            }

            if (student.status !== 'active') {
                throw new Error('Conta desativada. Entre em contato com o professor.');
            }

            // Atualizar última atividade
            await this.updateStudent(student.id, {
                last_activity: new Date().toISOString()
            });

            this.currentUser = student;
            this.userType = 'student';

            return {
                success: true,
                user: student,
                userType: 'student',
                message: `Bem-vindo(a), ${student.name}!`
            };

        } catch (error) {
            console.error('Erro no login do aluno:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    /**
     * 👨‍🏫 Login do professor
     */
    async loginTeacher(email, password) {
        try {
            if (!this.teacherCredentials.password || email !== this.teacherCredentials.email || password !== this.teacherCredentials.password) {
                throw new Error('Credenciais de professor inválidas.');
            }

            const teacher = {
                id: 'teacher_main',
                name: 'Prof. Vagner Cordeiro',
                email: email,
                role: 'professor',
                subject: 'Algoritmos e Complexidade',
                institution: 'Universidade Estácio',
                last_login: new Date().toISOString()
            };

            this.currentUser = teacher;
            this.userType = 'teacher';

            return {
                success: true,
                user: teacher,
                userType: 'teacher',
                message: `Bem-vindo, Prof. Vagner Cordeiro!`
            };

        } catch (error) {
            console.error('Erro no login do professor:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    /**
     * 📚 Buscar aluno por email
     */
    async getStudentByEmail(email) {
        try {
            const response = await this.makeRequest(`students?email=eq.${email}&select=*`);
            return response.data?.[0] || null;
        } catch (error) {
            console.error('Erro ao buscar aluno por email:', error);
            return null;
        }
    }

    /**
     * 🔍 Buscar aluno por email e matrícula
     */
    async getStudentByEmailAndId(email, studentId) {
        try {
            const response = await this.makeRequest(`students?email=eq.${email}&student_id=eq.${studentId}&select=*`);
            return response.data?.[0] || null;
        } catch (error) {
            console.error('Erro ao buscar aluno:', error);
            return null;
        }
    }

    /**
     * 📝 Criar nova atividade
     */
    async createActivity(activityData) {
        try {
            const activity = {
                id: this.generateId(),
                title: activityData.title,
                description: activityData.description,
                difficulty: activityData.difficulty,
                points: activityData.points,
                time_limit: activityData.timeLimit,
                category: activityData.category,
                code_template: activityData.codeTemplate || '',
                expected_complexity: activityData.expectedComplexity || 'O(n)',
                test_cases: JSON.stringify(activityData.testCases || []),
                created_by: 'teacher_main',
                created_at: new Date().toISOString(),
                due_date: activityData.dueDate,
                status: 'active',
                topic: activityData.topic || 'Algoritmos'
            };

            const response = await this.makeRequest('activities', 'POST', activity);

            if (response.error) {
                throw new Error(response.error.message);
            }

            return {
                success: true,
                activity: response.data[0],
                message: 'Atividade criada com sucesso!'
            };

        } catch (error) {
            console.error('Erro ao criar atividade:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    /**
     * 📋 Listar atividades
     */
    async getActivities(filters = {}) {
        try {
            let query = 'activities?select=*';

            if (filters.status) {
                query += `&status=eq.${filters.status}`;
            }

            if (filters.category) {
                query += `&category=eq.${filters.category}`;
            }

            query += '&order=created_at.desc';

            const response = await this.makeRequest(query);
            return response.data || [];

        } catch (error) {
            console.error('Erro ao buscar atividades:', error);
            return [];
        }
    }

    /**
     * 📝 Submeter solução de atividade
     */
    async submitSolution(submissionData) {
        try {
            const submission = {
                id: this.generateId(),
                student_id: submissionData.studentId,
                activity_id: submissionData.activityId,
                code: submissionData.code,
                language: submissionData.language,
                submitted_at: new Date().toISOString(),
                status: 'pending',
                complexity_analysis: JSON.stringify(submissionData.complexityAnalysis || {}),
                execution_time: submissionData.executionTime || null,
                test_results: JSON.stringify(submissionData.testResults || []),
                score: null,
                feedback: null,
                graded_at: null,
                graded_by: null
            };

            const response = await this.makeRequest('submissions', 'POST', submission);

            if (response.error) {
                throw new Error(response.error.message);
            }

            return {
                success: true,
                submission: response.data[0],
                message: 'Solução enviada com sucesso!'
            };

        } catch (error) {
            console.error('Erro ao enviar solução:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    /**
     * 📊 Corrigir atividade (professor)
     */
    async gradeSubmission(submissionId, gradeData) {
        try {
            const updateData = {
                status: 'graded',
                score: gradeData.score,
                feedback: gradeData.feedback,
                graded_at: new Date().toISOString(),
                graded_by: 'teacher_main'
            };

            const response = await this.makeRequest(`submissions?id=eq.${submissionId}`, 'PATCH', updateData);

            if (response.error) {
                throw new Error(response.error.message);
            }

            // Atualizar pontos do aluno
            const submission = await this.getSubmissionById(submissionId);
            if (submission && gradeData.score > 0) {
                await this.updateStudentPoints(submission.student_id, gradeData.score);
            }

            return {
                success: true,
                message: 'Atividade corrigida com sucesso!'
            };

        } catch (error) {
            console.error('Erro ao corrigir atividade:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    /**
     * 👥 Listar todos os alunos (professor)
     */
    async getAllStudents() {
        try {
            const response = await this.makeRequest('students?select=*&order=name.asc');
            return response.data || [];
        } catch (error) {
            console.error('Erro ao buscar alunos:', error);
            return [];
        }
    }

    /**
     * 📈 Buscar estatísticas do aluno
     */
    async getStudentStats(studentId) {
        try {
            // Buscar submissões do aluno
            const submissions = await this.makeRequest(`submissions?student_id=eq.${studentId}&select=*`);
            const submissionsData = submissions.data || [];

            const stats = {
                totalSubmissions: submissionsData.length,
                gradedSubmissions: submissionsData.filter(s => s.status === 'graded').length,
                pendingSubmissions: submissionsData.filter(s => s.status === 'pending').length,
                averageScore: 0,
                totalPoints: 0,
                completedActivities: submissionsData.filter(s => s.score > 0).length,
                recentActivity: submissionsData.slice(0, 5).sort((a, b) => new Date(b.submitted_at) - new Date(a.submitted_at))
            };

            const gradedSubmissions = submissionsData.filter(s => s.status === 'graded' && s.score !== null);
            if (gradedSubmissions.length > 0) {
                stats.averageScore = gradedSubmissions.reduce((sum, s) => sum + s.score, 0) / gradedSubmissions.length;
                stats.totalPoints = gradedSubmissions.reduce((sum, s) => sum + s.score, 0);
            }

            return stats;

        } catch (error) {
            console.error('Erro ao buscar estatísticas do aluno:', error);
            return {
                totalSubmissions: 0,
                gradedSubmissions: 0,
                pendingSubmissions: 0,
                averageScore: 0,
                totalPoints: 0,
                completedActivities: 0,
                recentActivity: []
            };
        }
    }

    /**
     * 🔧 Métodos auxiliares
     */

    async makeRequest(endpoint, method = 'GET', data = null) {
        const url = `${this.apiUrl}/${endpoint}`;
        const options = {
            method,
            headers: {
                'apikey': this.supabaseKey,
                'Authorization': `Bearer ${this.supabaseKey}`,
                'Content-Type': 'application/json',
                'Prefer': 'return=representation'
            }
        };

        if (data && (method === 'POST' || method === 'PATCH')) {
            options.body = JSON.stringify(data);
        }

        const response = await fetch(url, options);
        const responseData = await response.json();

        if (!response.ok) {
            return { error: responseData };
        }

        return { data: responseData };
    }

    generateId() {
        // Gera um UUID v4 válido para o PostgreSQL/Supabase
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
            const r = Math.random() * 16 | 0;
            const v = c == 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }

    async updateStudent(studentId, data) {
        return await this.makeRequest(`students?id=eq.${studentId}`, 'PATCH', data);
    }

    async updateStudentPoints(studentId, points) {
        const student = await this.getStudentById(studentId);
        if (student) {
            const newTotal = (student.total_points || 0) + points;
            const newLevel = this.calculateLevel(newTotal);

            await this.updateStudent(studentId, {
                total_points: newTotal,
                level: newLevel,
                completed_activities: (student.completed_activities || 0) + 1
            });
        }
    }

    async getStudentById(studentId) {
        try {
            const response = await this.makeRequest(`students?id=eq.${studentId}&select=*`);
            return response.data?.[0] || null;
        } catch (error) {
            console.error('Erro ao buscar aluno por ID:', error);
            return null;
        }
    }

    async getSubmissionById(submissionId) {
        try {
            const response = await this.makeRequest(`submissions?id=eq.${submissionId}&select=*`);
            return response.data?.[0] || null;
        } catch (error) {
            console.error('Erro ao buscar submissão por ID:', error);
            return null;
        }
    }

    calculateLevel(points) {
        if (points >= 1000) return 'Expert';
        if (points >= 500) return 'Avançado';
        if (points >= 200) return 'Intermediário';
        if (points >= 50) return 'Básico';
        return 'Iniciante';
    }

    /**
     * 🚪 Logout
     */
    logout() {
        this.currentUser = null;
        this.userType = null;
    }

    /**
     * 👤 Verificar usuário atual
     */
    getCurrentUser() {
        return {
            user: this.currentUser,
            userType: this.userType,
            isLoggedIn: !!this.currentUser
        };
    }
}

module.exports = SupabaseEducationalService;