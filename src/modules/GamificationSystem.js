const vscode = require('vscode');
const SupabaseConnection = require('../database/SupabaseConnection');

class GamificationSystem {
    constructor() {
        this.db = new SupabaseConnection();
        this.achievements = this.initializeAchievements();
        this.pointsRules = this.initializePointsRules();
    }

    initializeAchievements() {
        return {
            // Exercícios
            'first_submission': {
                id: 'first_submission',
                name: '🚀 Primeira Submissão',
                description: 'Enviou seu primeiro exercício',
                icon: '🚀',
                type: 'milestone',
                condition: (data) => data.totalSubmissions >= 1,
                points: 50,
                rarity: 'common'
            },
            'exercise_streak_3': {
                id: 'exercise_streak_3',
                name: '🔥 Sequência de 3',
                description: 'Resolveu 3 exercícios consecutivos',
                icon: '🔥',
                type: 'streak',
                condition: (data) => data.consecutiveExercises >= 3,
                points: 100,
                rarity: 'uncommon'
            },
            'exercise_streak_7': {
                id: 'exercise_streak_7',
                name: '⚡ Semana Completa',
                description: 'Resolveu exercícios por 7 dias consecutivos',
                icon: '⚡',
                type: 'streak',
                condition: (data) => data.consecutiveDays >= 7,
                points: 250,
                rarity: 'rare'
            },
            'perfect_score': {
                id: 'perfect_score',
                name: '💯 Pontuação Perfeita',
                description: 'Obteve 100% em um exercício',
                icon: '💯',
                type: 'performance',
                condition: (data) => data.bestScore >= 1.0,
                points: 200,
                rarity: 'uncommon'
            },
            'speed_demon': {
                id: 'speed_demon',
                name: '💨 Demônio da Velocidade',
                description: 'Resolveu um exercício em menos de 5 minutos',
                icon: '💨',
                type: 'performance',
                condition: (data) => data.fastestTime <= 300, // 5 minutos
                points: 150,
                rarity: 'rare'
            },

            // Complexidade
            'efficiency_master': {
                id: 'efficiency_master',
                name: '⚙️ Mestre da Eficiência',
                description: 'Implementou 5 algoritmos com complexidade O(1) ou O(log n)',
                icon: '⚙️',
                type: 'complexity',
                condition: (data) => data.efficientAlgorithms >= 5,
                points: 300,
                rarity: 'rare'
            },
            'complexity_explorer': {
                id: 'complexity_explorer',
                name: '🔍 Explorador de Complexidade',
                description: 'Implementou algoritmos de todas as complexidades básicas',
                icon: '🔍',
                type: 'complexity',
                condition: (data) => data.uniqueComplexities >= 5,
                points: 400,
                rarity: 'epic'
            },

            // Ranking
            'top_student': {
                id: 'top_student',
                name: '🏆 Aluno Destaque',
                description: 'Alcançou o 1º lugar no ranking da turma',
                icon: '🏆',
                type: 'ranking',
                condition: (data) => data.classRank === 1,
                points: 500,
                rarity: 'legendary'
            },
            'top_three': {
                id: 'top_three',
                name: '🥉 Top 3',
                description: 'Entrou no top 3 do ranking da turma',
                icon: '🥉',
                type: 'ranking',
                condition: (data) => data.classRank <= 3,
                points: 200,
                rarity: 'rare'
            },

            // Específicos por curso
            'logic_master': {
                id: 'logic_master',
                name: '🧠 Mestre da Lógica',
                description: 'Completou todos os exercícios de Lógica de Algoritmos',
                icon: '🧠',
                type: 'course',
                condition: (data) => data.courseCompletion['Logica de algoritmos'] >= 100,
                points: 300,
                rarity: 'rare'
            },
            'data_structures_guru': {
                id: 'data_structures_guru',
                name: '🏗️ Guru das Estruturas',
                description: 'Dominou todas as estruturas de dados básicas',
                icon: '🏗️',
                type: 'course',
                condition: (data) => data.courseCompletion['Estruturas de dados 1'] >= 100,
                points: 400,
                rarity: 'epic'
            },
            'algorithm_architect': {
                id: 'algorithm_architect',
                name: '🏛️ Arquiteto de Algoritmos',
                description: 'Mestrou algoritmos e complexidade avançada',
                icon: '🏛️',
                type: 'course',
                condition: (data) => data.courseCompletion['Algoritmos e complexidade 2'] >= 100,
                points: 600,
                rarity: 'legendary'
            },

            // Especiais
            'night_owl': {
                id: 'night_owl',
                name: '🦉 Coruja Noturna',
                description: 'Resolveu exercícios após 22h',
                icon: '🦉',
                type: 'special',
                condition: (data) => data.nightSubmissions >= 5,
                points: 100,
                rarity: 'uncommon'
            },
            'early_bird': {
                id: 'early_bird',
                name: '🐦 Madrugador',
                description: 'Resolveu exercícios antes das 7h',
                icon: '🐦',
                type: 'special',
                condition: (data) => data.earlySubmissions >= 5,
                points: 100,
                rarity: 'uncommon'
            },
            'helping_hand': {
                id: 'helping_hand',
                name: '🤝 Mão Amiga',
                description: 'Ajudou outros alunos (compartilhou soluções após deadline)',
                icon: '🤝',
                type: 'social',
                condition: (data) => data.helpCount >= 3,
                points: 200,
                rarity: 'rare'
            }
        };
    }

    initializePointsRules() {
        return {
            // Pontos por exercício baseado na dificuldade
            exerciseCompletion: {
                1: 10, // Iniciante
                2: 20, // Básico
                3: 30, // Intermediário
                4: 50, // Avançado
                5: 80  // Expert
            },

            // Multiplicadores baseados na performance
            performanceMultipliers: {
                perfect: 2.0,    // 100% de acerto
                excellent: 1.5,  // 90-99%
                good: 1.2,       // 80-89%
                average: 1.0,    // 70-79%
                poor: 0.5        // Abaixo de 70%
            },

            // Bônus por velocidade
            speedBonus: {
                veryFast: 50,    // < 5 minutos
                fast: 30,        // 5-10 minutos
                normal: 10,      // 10-30 minutos
                slow: 0          // > 30 minutos
            },

            // Bônus por complexidade atingida
            complexityBonus: {
                'O(1)': 50,
                'O(log n)': 40,
                'O(n)': 30,
                'O(n log n)': 20,
                'O(n²)': 10,
                'O(n³)': 5,
                'O(2^n)': 0
            },

            // Bônus por streak
            streakBonus: {
                3: 20,
                5: 50,
                7: 100,
                10: 200,
                15: 350,
                20: 500
            },

            // Penalidades
            penalties: {
                lateSubmission: -10,  // Por dia de atraso
                plagiarism: -200,     // Plágio detectado
                cheat: -500          // Tentativa de fraude
            }
        };
    }

    async calculateExercisePoints(studentId, exerciseId, submissionData) {
        try {
            const exercise = await this.db.request(`exercises?id=eq.${exerciseId}`);
            if (exercise.length === 0) return 0;

            const basePoints = this.pointsRules.exerciseCompletion[exercise[0].difficulty_level] || 10;

            // Multiplicador baseado na performance
            const score = submissionData.score || 0;
            let multiplier = 1.0;

            if (score >= 1.0) multiplier = this.pointsRules.performanceMultipliers.perfect;
            else if (score >= 0.9) multiplier = this.pointsRules.performanceMultipliers.excellent;
            else if (score >= 0.8) multiplier = this.pointsRules.performanceMultipliers.good;
            else if (score >= 0.7) multiplier = this.pointsRules.performanceMultipliers.average;
            else multiplier = this.pointsRules.performanceMultipliers.poor;

            // Bônus por velocidade
            const timeSpent = submissionData.timeSpent || 0;
            let speedBonus = 0;
            if (timeSpent < 300) speedBonus = this.pointsRules.speedBonus.veryFast;
            else if (timeSpent < 600) speedBonus = this.pointsRules.speedBonus.fast;
            else if (timeSpent < 1800) speedBonus = this.pointsRules.speedBonus.normal;

            // Bônus por complexidade
            const complexityBonus = this.pointsRules.complexityBonus[exercise[0].complexity_target] || 0;

            const totalPoints = Math.floor((basePoints * multiplier) + speedBonus + complexityBonus);

            return Math.max(0, totalPoints);
        } catch (error) {
            console.error('Erro ao calcular pontos do exercício:', error);
            return 0;
        }
    }

    async checkAndAwardAchievements(studentId) {
        try {
            const studentData = await this.gatherStudentData(studentId);
            const newAchievements = [];

            for (const [achievementId, achievement] of Object.entries(this.achievements)) {
                // Verificar se o aluno já possui esta conquista
                const student = await this.db.request(`students?id=eq.${studentId}`);
                if (student.length === 0) continue;

                const existingAchievements = student[0].achievements || [];
                const hasAchievement = existingAchievements.some(a => a.id === achievementId);

                if (!hasAchievement && achievement.condition(studentData)) {
                    // Conceder conquista
                    await this.db.addAchievement(studentId, achievementId, {
                        name: achievement.name,
                        description: achievement.description,
                        icon: achievement.icon,
                        type: achievement.type,
                        rarity: achievement.rarity,
                        points: achievement.points
                    });

                    // Adicionar pontos da conquista
                    await this.db.addPointsToStudent(studentId, achievement.points, `Conquista: ${achievement.name}`);

                    newAchievements.push(achievement);
                }
            }

            return newAchievements;
        } catch (error) {
            console.error('Erro ao verificar conquistas:', error);
            return [];
        }
    }

    async gatherStudentData(studentId) {
        try {
            const [student, submissions, progress, pointsHistory] = await Promise.all([
                this.db.request(`students?id=eq.${studentId}`),
                this.db.getSubmissionsByStudent(studentId),
                this.db.getStudentProgress(studentId),
                this.db.request(`points_history?student_id=eq.${studentId}&order=timestamp.desc`)
            ]);

            if (student.length === 0) return {};

            const studentInfo = student[0];

            // Calcular estatísticas
            const totalSubmissions = submissions.length;
            const completedExercises = progress.filter(p => p.completed).length;
            const bestScore = Math.max(...submissions.map(s => s.score || 0), 0);

            // Calcular streak atual
            const consecutiveExercises = this.calculateConsecutiveExercises(submissions);
            const consecutiveDays = this.calculateConsecutiveDays(submissions);

            // Analisar complexidades implementadas
            const complexities = new Set(submissions.map(s => s.complexity_analysis?.overallComplexity).filter(Boolean));
            const efficientAlgorithms = submissions.filter(s => {
                const complexity = s.complexity_analysis?.overallComplexity;
                return complexity && (complexity.includes('O(1)') || complexity.includes('O(log n)'));
            }).length;

            // Ranking na turma
            const leaderboard = await this.db.getLeaderboard(studentInfo.course);
            const classRank = leaderboard.findIndex(s => s.id === studentId) + 1;

            // Horários de submissão
            const nightSubmissions = submissions.filter(s => {
                const hour = new Date(s.submitted_at).getHours();
                return hour >= 22 || hour <= 6;
            }).length;

            const earlySubmissions = submissions.filter(s => {
                const hour = new Date(s.submitted_at).getHours();
                return hour >= 5 && hour <= 7;
            }).length;

            // Progresso por curso
            const courseCompletion = await this.calculateCourseCompletion(studentId, studentInfo.course);

            // Tempo mais rápido
            const fastestTime = Math.min(...submissions.map(s => s.time_spent || Infinity).filter(t => t < Infinity), Infinity);

            return {
                totalSubmissions,
                completedExercises,
                bestScore,
                consecutiveExercises,
                consecutiveDays,
                uniqueComplexities: complexities.size,
                efficientAlgorithms,
                classRank,
                nightSubmissions,
                earlySubmissions,
                courseCompletion,
                fastestTime: fastestTime === Infinity ? 0 : fastestTime,
                helpCount: 0 // TODO: Implementar sistema de ajuda
            };
        } catch (error) {
            console.error('Erro ao coletar dados do aluno:', error);
            return {};
        }
    }

    calculateConsecutiveExercises(submissions) {
        if (submissions.length === 0) return 0;

        // Ordenar por data
        const sortedSubmissions = submissions.sort((a, b) => new Date(a.submitted_at) - new Date(b.submitted_at));

        let maxStreak = 1;
        let currentStreak = 1;

        for (let i = 1; i < sortedSubmissions.length; i++) {
            const currentDate = new Date(sortedSubmissions[i].submitted_at).toDateString();
            const previousDate = new Date(sortedSubmissions[i-1].submitted_at).toDateString();

            if (currentDate === previousDate) {
                // Mesmo dia, não conta para streak
                continue;
            } else {
                const timeDiff = new Date(sortedSubmissions[i].submitted_at) - new Date(sortedSubmissions[i-1].submitted_at);
                const daysDiff = timeDiff / (1000 * 60 * 60 * 24);

                if (daysDiff <= 1) {
                    currentStreak++;
                } else {
                    maxStreak = Math.max(maxStreak, currentStreak);
                    currentStreak = 1;
                }
            }
        }

        return Math.max(maxStreak, currentStreak);
    }

    calculateConsecutiveDays(submissions) {
        if (submissions.length === 0) return 0;

        const uniqueDays = [...new Set(submissions.map(s => new Date(s.submitted_at).toDateString()))];
        uniqueDays.sort((a, b) => new Date(a) - new Date(b));

        let maxStreak = 1;
        let currentStreak = 1;

        for (let i = 1; i < uniqueDays.length; i++) {
            const currentDate = new Date(uniqueDays[i]);
            const previousDate = new Date(uniqueDays[i-1]);
            const daysDiff = (currentDate - previousDate) / (1000 * 60 * 60 * 24);

            if (daysDiff === 1) {
                currentStreak++;
            } else {
                maxStreak = Math.max(maxStreak, currentStreak);
                currentStreak = 1;
            }
        }

        return Math.max(maxStreak, currentStreak);
    }

    async calculateCourseCompletion(studentId, course) {
        try {
            const totalExercises = await this.db.getExercisesByCourse(course);
            const completedExercises = await this.db.request(
                `student_progress?student_id=eq.${studentId}&completed=eq.true`
            );

            const completion = {};
            completion[course] = totalExercises.length > 0
                ? (completedExercises.length / totalExercises.length) * 100
                : 0;

            return completion;
        } catch (error) {
            console.error('Erro ao calcular progresso do curso:', error);
            return {};
        }
    }

    async generateProgressReport(studentId, startDate, endDate) {
        try {
            const studentData = await this.gatherStudentData(studentId);
            const student = await this.db.request(`students?id=eq.${studentId}`);

            if (student.length === 0) return null;

            const submissions = await this.db.request(
                `submissions?student_id=eq.${studentId}&submitted_at=gte.${startDate}&submitted_at=lte.${endDate}&order=submitted_at.desc`
            );

            const pointsHistory = await this.db.request(
                `points_history?student_id=eq.${studentId}&timestamp=gte.${startDate}&timestamp=lte.${endDate}&order=timestamp.desc`
            );

            // Análise de performance
            const avgScore = submissions.length > 0
                ? submissions.reduce((sum, s) => sum + (s.score || 0), 0) / submissions.length
                : 0;

            const totalPointsGained = pointsHistory.reduce((sum, p) => sum + (p.points > 0 ? p.points : 0), 0);

            // Análise de atividade por dia da semana
            const activityByDay = this.analyzeActivityByDay(submissions);

            // Análise de complexidade
            const complexityAnalysis = this.analyzeComplexityTrends(submissions);

            // Identificar áreas de melhoria
            const improvementAreas = this.identifyImprovementAreas(studentData, submissions);

            // Conquistas recentes
            const recentAchievements = student[0].achievements
                ?.filter(a => new Date(a.earned_at) >= new Date(startDate))
                ?.sort((a, b) => new Date(b.earned_at) - new Date(a.earned_at)) || [];

            return {
                studentInfo: student[0],
                period: { startDate, endDate },
                summary: {
                    totalSubmissions: submissions.length,
                    averageScore: avgScore,
                    totalPointsGained: totalPointsGained,
                    currentLevel: student[0].level,
                    currentRank: studentData.classRank
                },
                performance: {
                    scoreDistribution: this.calculateScoreDistribution(submissions),
                    timeAnalysis: this.analyzeTimeSpent(submissions),
                    streakData: {
                        consecutiveExercises: studentData.consecutiveExercises,
                        consecutiveDays: studentData.consecutiveDays
                    }
                },
                activity: {
                    byDay: activityByDay,
                    byHour: this.analyzeActivityByHour(submissions),
                    consistency: this.calculateConsistencyScore(submissions)
                },
                complexity: complexityAnalysis,
                achievements: {
                    recent: recentAchievements,
                    total: student[0].achievements?.length || 0,
                    rarityBreakdown: this.analyzeAchievementRarity(student[0].achievements || [])
                },
                recommendations: improvementAreas,
                generatedAt: new Date().toISOString()
            };
        } catch (error) {
            console.error('Erro ao gerar relatório de progresso:', error);
            return null;
        }
    }

    analyzeActivityByDay(submissions) {
        const days = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
        const activity = Array(7).fill(0);

        submissions.forEach(s => {
            const dayOfWeek = new Date(s.submitted_at).getDay();
            activity[dayOfWeek]++;
        });

        return days.map((day, index) => ({ day, count: activity[index] }));
    }

    analyzeActivityByHour(submissions) {
        const activity = Array(24).fill(0);

        submissions.forEach(s => {
            const hour = new Date(s.submitted_at).getHours();
            activity[hour]++;
        });

        return activity.map((count, hour) => ({ hour, count }));
    }

    analyzeComplexityTrends(submissions) {
        const complexityCount = {};
        const complexityScores = {};

        submissions.forEach(s => {
            const complexity = s.complexity_analysis?.overallComplexity;
            if (complexity) {
                complexityCount[complexity] = (complexityCount[complexity] || 0) + 1;
                if (!complexityScores[complexity]) complexityScores[complexity] = [];
                complexityScores[complexity].push(s.score || 0);
            }
        });

        const trends = {};
        for (const [complexity, scores] of Object.entries(complexityScores)) {
            trends[complexity] = {
                count: complexityCount[complexity],
                averageScore: scores.reduce((sum, score) => sum + score, 0) / scores.length,
                bestScore: Math.max(...scores)
            };
        }

        return trends;
    }

    calculateScoreDistribution(submissions) {
        const distribution = { excellent: 0, good: 0, average: 0, poor: 0 };

        submissions.forEach(s => {
            const score = s.score || 0;
            if (score >= 0.9) distribution.excellent++;
            else if (score >= 0.8) distribution.good++;
            else if (score >= 0.7) distribution.average++;
            else distribution.poor++;
        });

        return distribution;
    }

    analyzeTimeSpent(submissions) {
        const times = submissions.map(s => s.time_spent || 0).filter(t => t > 0);

        if (times.length === 0) {
            return { average: 0, fastest: 0, slowest: 0 };
        }

        return {
            average: times.reduce((sum, time) => sum + time, 0) / times.length,
            fastest: Math.min(...times),
            slowest: Math.max(...times)
        };
    }

    calculateConsistencyScore(submissions) {
        if (submissions.length < 2) return 0;

        // Analisar distribuição ao longo do tempo
        const dates = submissions.map(s => new Date(s.submitted_at).toDateString());
        const uniqueDates = [...new Set(dates)];

        // Consistência baseada na regularidade de submissões
        const totalDays = (new Date(Math.max(...submissions.map(s => new Date(s.submitted_at)))) -
                          new Date(Math.min(...submissions.map(s => new Date(s.submitted_at))))) / (1000 * 60 * 60 * 24);

        const consistencyScore = uniqueDates.length / Math.max(totalDays, 1);
        return Math.min(100, consistencyScore * 100);
    }

    analyzeAchievementRarity(achievements) {
        const rarity = { common: 0, uncommon: 0, rare: 0, epic: 0, legendary: 0 };

        achievements.forEach(a => {
            const achievement = this.achievements[a.id];
            if (achievement) {
                rarity[achievement.rarity]++;
            }
        });

        return rarity;
    }

    identifyImprovementAreas(studentData, submissions) {
        const recommendations = [];

        // Análise de performance
        const avgScore = submissions.length > 0
            ? submissions.reduce((sum, s) => sum + (s.score || 0), 0) / submissions.length
            : 0;

        if (avgScore < 0.7) {
            recommendations.push({
                area: 'Performance',
                priority: 'high',
                message: 'Foque em revisar conceitos fundamentais e praticar mais exercícios básicos.',
                actionItems: [
                    'Revisar materiais de estudo',
                    'Resolver exercícios de nível mais baixo',
                    'Pedir ajuda ao professor'
                ]
            });
        }

        // Análise de consistência
        if (studentData.consecutiveDays < 3) {
            recommendations.push({
                area: 'Consistência',
                priority: 'medium',
                message: 'Tente manter uma rotina regular de estudos.',
                actionItems: [
                    'Estabelecer horários fixos de estudo',
                    'Resolver pelo menos um exercício por dia',
                    'Configurar lembretes'
                ]
            });
        }

        // Análise de complexidade
        if (studentData.uniqueComplexities < 3) {
            recommendations.push({
                area: 'Diversidade de Algoritmos',
                priority: 'medium',
                message: 'Explore algoritmos com diferentes complexidades.',
                actionItems: [
                    'Estudar algoritmos de busca e ordenação',
                    'Praticar estruturas de dados variadas',
                    'Analisar complexidade de tempo e espaço'
                ]
            });
        }

        return recommendations;
    }

    getLevelInfo(points) {
        const level = Math.floor(points / 100) + 1;
        const currentLevelPoints = (level - 1) * 100;
        const nextLevelPoints = level * 100;
        const progressInLevel = points - currentLevelPoints;
        const pointsToNextLevel = nextLevelPoints - points;

        return {
            currentLevel: level,
            progressInLevel,
            pointsToNextLevel,
            progressPercentage: (progressInLevel / 100) * 100
        };
    }

    getRarityInfo() {
        return {
            common: { name: 'Comum', color: '#6c757d', emoji: '⚪' },
            uncommon: { name: 'Incomum', color: '#28a745', emoji: '🟢' },
            rare: { name: 'Raro', color: '#007bff', emoji: '🔵' },
            epic: { name: 'Épico', color: '#6f42c1', emoji: '🟣' },
            legendary: { name: 'Lendário', color: '#fd7e14', emoji: '🟠' }
        };
    }
}

module.exports = GamificationSystem;