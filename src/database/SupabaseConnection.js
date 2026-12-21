const vscode = require('vscode');
const environmentConfig = require('../config/environment');

class SupabaseConnection {
    constructor() {
        this.supabaseUrl = environmentConfig.SUPABASE_URL;
        this.supabaseAnonKey = environmentConfig.SUPABASE_ANON_KEY;
        this.headers = {
            'Content-Type': 'application/json',
            'apikey': this.supabaseAnonKey,
            'Authorization': `Bearer ${this.supabaseAnonKey}`
        };
    }

    async request(endpoint, method = 'GET', data = null) {
        const url = `${this.supabaseUrl}/rest/v1/${endpoint}`;

        const options = {
            method: method,
            headers: this.headers
        };

        if (data && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
            options.body = JSON.stringify(data);
        }

        try {
            const response = await fetch(url, options);

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`Supabase error: ${response.status} - ${errorText}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Supabase request failed:', error);
            throw error;
        }
    }

    // Teacher Operations
    async authenticateTeacher(username, password) {
        try {
            const teachers = await this.request(`teachers?username=eq.${username}&password=eq.${password}`);
            return teachers.length > 0 ? teachers[0] : null;
        } catch (error) {
            console.error('Teacher authentication failed:', error);
            return null;
        }
    }

    async getTeacherById(teacherId) {
        try {
            const teachers = await this.request(`teachers?id=eq.${teacherId}`);
            return teachers.length > 0 ? teachers[0] : null;
        } catch (error) {
            console.error('Failed to get teacher:', error);
            return null;
        }
    }

    // Course Keys Operations
    async validateCourseKey(key, course) {
        try {
            const keys = await this.request(`course_keys?key=eq.${key}&course=eq.${course}&active=eq.true`);
            return keys.length > 0;
        } catch (error) {
            console.error('Course key validation failed:', error);
            return false;
        }
    }

    async getCourseKeyDetails(key) {
        try {
            const keys = await this.request(`course_keys?key=eq.${key}&active=eq.true`);
            return keys.length > 0 ? keys[0] : null;
        } catch (error) {
            console.error('Failed to get course key details:', error);
            return null;
        }
    }

    // Student Operations
    async registerStudent(studentData) {
        try {
            const existingStudent = await this.request(`students?email=eq.${studentData.email}`);
            if (existingStudent.length > 0) {
                throw new Error('Email já cadastrado');
            }

            const studentWithTimestamp = {
                ...studentData,
                created_at: new Date().toISOString(),
                last_login: new Date().toISOString(),
                total_points: 0,
                level: 1,
                achievements: []
            };

            const result = await this.request('students', 'POST', studentWithTimestamp);
            return result[0];
        } catch (error) {
            console.error('Student registration failed:', error);
            throw error;
        }
    }

    async getStudentByEmail(email) {
        try {
            const students = await this.request(`students?email=eq.${email}`);
            return students.length > 0 ? students[0] : null;
        } catch (error) {
            console.error('Failed to get student:', error);
            return null;
        }
    }

    async updateStudentLastLogin(studentId) {
        try {
            await this.request(`students?id=eq.${studentId}`, 'PATCH', {
                last_login: new Date().toISOString()
            });
        } catch (error) {
            console.error('Failed to update student last login:', error);
        }
    }

    async getStudentsByCourse(course) {
        try {
            return await this.request(`students?course=eq.${course}&order=name.asc`);
        } catch (error) {
            console.error('Failed to get students by course:', error);
            return [];
        }
    }

    // Exercise Operations
    async getExercisesByLevel(level) {
        try {
            return await this.request(`exercises?difficulty_level=eq.${level}&order=title.asc`);
        } catch (error) {
            console.error('Failed to get exercises by level:', error);
            return [];
        }
    }

    async getExercisesByCourse(course) {
        try {
            return await this.request(`exercises?course=eq.${course}&order=difficulty_level.asc,title.asc`);
        } catch (error) {
            console.error('Failed to get exercises by course:', error);
            return [];
        }
    }

    async createExercise(exerciseData) {
        try {
            const exerciseWithTimestamp = {
                ...exerciseData,
                created_at: new Date().toISOString()
            };
            const result = await this.request('exercises', 'POST', exerciseWithTimestamp);
            return result[0];
        } catch (error) {
            console.error('Failed to create exercise:', error);
            throw error;
        }
    }

    // Assignment Operations
    async assignExerciseToStudents(exerciseId, studentIds, teacherId, dueDate = null) {
        try {
            const assignments = studentIds.map(studentId => ({
                exercise_id: exerciseId,
                student_id: studentId,
                teacher_id: teacherId,
                assigned_at: new Date().toISOString(),
                due_date: dueDate,
                status: 'assigned'
            }));

            return await this.request('assignments', 'POST', assignments);
        } catch (error) {
            console.error('Failed to assign exercise:', error);
            throw error;
        }
    }

    async getStudentAssignments(studentId) {
        try {
            return await this.request(`assignments?student_id=eq.${studentId}&order=assigned_at.desc`);
        } catch (error) {
            console.error('Failed to get student assignments:', error);
            return [];
        }
    }

    async getTeacherAssignments(teacherId) {
        try {
            return await this.request(`assignments?teacher_id=eq.${teacherId}&order=assigned_at.desc`);
        } catch (error) {
            console.error('Failed to get teacher assignments:', error);
            return [];
        }
    }

    // Submission Operations
    async submitExercise(submissionData) {
        try {
            const submissionWithTimestamp = {
                ...submissionData,
                submitted_at: new Date().toISOString()
            };
            const result = await this.request('submissions', 'POST', submissionWithTimestamp);

            // Update assignment status
            await this.request(`assignments?id=eq.${submissionData.assignment_id}`, 'PATCH', {
                status: 'submitted'
            });

            return result[0];
        } catch (error) {
            console.error('Failed to submit exercise:', error);
            throw error;
        }
    }

    async getSubmissionsByStudent(studentId) {
        try {
            return await this.request(`submissions?student_id=eq.${studentId}&order=submitted_at.desc`);
        } catch (error) {
            console.error('Failed to get student submissions:', error);
            return [];
        }
    }

    async getSubmissionsByAssignment(assignmentId) {
        try {
            return await this.request(`submissions?assignment_id=eq.${assignmentId}&order=submitted_at.desc`);
        } catch (error) {
            console.error('Failed to get assignment submissions:', error);
            return [];
        }
    }

    // Progress Tracking
    async updateStudentProgress(studentId, exerciseId, progressData) {
        try {
            const progressWithTimestamp = {
                student_id: studentId,
                exercise_id: exerciseId,
                ...progressData,
                updated_at: new Date().toISOString()
            };

            // Check if progress record exists
            const existing = await this.request(`student_progress?student_id=eq.${studentId}&exercise_id=eq.${exerciseId}`);

            if (existing.length > 0) {
                return await this.request(`student_progress?student_id=eq.${studentId}&exercise_id=eq.${exerciseId}`, 'PATCH', progressWithTimestamp);
            } else {
                progressWithTimestamp.created_at = new Date().toISOString();
                return await this.request('student_progress', 'POST', progressWithTimestamp);
            }
        } catch (error) {
            console.error('Failed to update student progress:', error);
            throw error;
        }
    }

    async getStudentProgress(studentId) {
        try {
            return await this.request(`student_progress?student_id=eq.${studentId}&order=updated_at.desc`);
        } catch (error) {
            console.error('Failed to get student progress:', error);
            return [];
        }
    }

    async getCourseProgress(course) {
        try {
            // Get all students in course with their progress
            const students = await this.getStudentsByCourse(course);
            const progressData = [];

            for (const student of students) {
                const progress = await this.getStudentProgress(student.id);
                progressData.push({
                    student: student,
                    progress: progress
                });
            }

            return progressData;
        } catch (error) {
            console.error('Failed to get course progress:', error);
            return [];
        }
    }

    // Gamification
    async addPointsToStudent(studentId, points, reason) {
        try {
            const student = await this.request(`students?id=eq.${studentId}`);
            if (student.length === 0) return false;

            const currentPoints = student[0].total_points || 0;
            const newPoints = currentPoints + points;
            const newLevel = Math.floor(newPoints / 100) + 1; // 100 points per level

            await this.request(`students?id=eq.${studentId}`, 'PATCH', {
                total_points: newPoints,
                level: newLevel
            });

            // Log points transaction
            await this.request('points_history', 'POST', {
                student_id: studentId,
                points: points,
                reason: reason,
                timestamp: new Date().toISOString()
            });

            return { newPoints, newLevel };
        } catch (error) {
            console.error('Failed to add points:', error);
            return false;
        }
    }

    async addAchievement(studentId, achievementType, achievementData) {
        try {
            const student = await this.request(`students?id=eq.${studentId}`);
            if (student.length === 0) return false;

            const achievements = student[0].achievements || [];
            const newAchievement = {
                type: achievementType,
                ...achievementData,
                earned_at: new Date().toISOString()
            };

            achievements.push(newAchievement);

            await this.request(`students?id=eq.${studentId}`, 'PATCH', {
                achievements: achievements
            });

            return true;
        } catch (error) {
            console.error('Failed to add achievement:', error);
            return false;
        }
    }

    async getLeaderboard(course, limit = 10) {
        try {
            return await this.request(`students?course=eq.${course}&order=total_points.desc&limit=${limit}`);
        } catch (error) {
            console.error('Failed to get leaderboard:', error);
            return [];
        }
    }

    // Reports
    async generateStudentReport(studentId, startDate, endDate) {
        try {
            const student = await this.request(`students?id=eq.${studentId}`);
            if (student.length === 0) return null;

            const submissions = await this.request(`submissions?student_id=eq.${studentId}&submitted_at=gte.${startDate}&submitted_at=lte.${endDate}`);
            const progress = await this.request(`student_progress?student_id=eq.${studentId}&updated_at=gte.${startDate}&updated_at=lte.${endDate}`);
            const pointsHistory = await this.request(`points_history?student_id=eq.${studentId}&timestamp=gte.${startDate}&timestamp=lte.${endDate}`);

            return {
                student: student[0],
                submissions: submissions,
                progress: progress,
                pointsHistory: pointsHistory,
                generatedAt: new Date().toISOString()
            };
        } catch (error) {
            console.error('Failed to generate student report:', error);
            return null;
        }
    }

    async generateCourseReport(course, startDate, endDate) {
        try {
            const students = await this.getStudentsByCourse(course);
            const courseData = {
                course: course,
                totalStudents: students.length,
                students: [],
                generatedAt: new Date().toISOString()
            };

            for (const student of students) {
                const studentReport = await this.generateStudentReport(student.id, startDate, endDate);
                if (studentReport) {
                    courseData.students.push(studentReport);
                }
            }

            return courseData;
        } catch (error) {
            console.error('Failed to generate course report:', error);
            return null;
        }
    }

    // Code Examples Operations
    async createCodeExample(codeExampleData) {
        try {
            const codeExampleWithTimestamp = {
                ...codeExampleData,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            };

            const result = await this.request('code_examples', 'POST', codeExampleWithTimestamp);
            return result[0];
        } catch (error) {
            console.error('Failed to create code example:', error);
            throw error;
        }
    }

    async getCodeExamplesByCourse(course, status = 'approved') {
        try {
            return await this.request(`code_examples?course=eq.${encodeURIComponent(course)}&status=eq.${status}&order=created_at.desc`);
        } catch (error) {
            console.error('Failed to get code examples by course:', error);
            return [];
        }
    }

    async getCodeExamplesByComplexity(complexityTypeId, status = 'approved') {
        try {
            return await this.request(`code_examples?complexity_type_id=eq.${complexityTypeId}&status=eq.${status}&order=likes_count.desc`);
        } catch (error) {
            console.error('Failed to get code examples by complexity:', error);
            return [];
        }
    }

    async getCodeExamplesByAuthor(authorType, authorId) {
        try {
            return await this.request(`code_examples?created_by_type=eq.${authorType}&created_by_id=eq.${authorId}&order=created_at.desc`);
        } catch (error) {
            console.error('Failed to get code examples by author:', error);
            return [];
        }
    }

    async searchCodeExamples(searchQuery, filters = {}) {
        try {
            let query = 'code_examples?status=eq.approved';

            if (filters.course) {
                query += `&course=eq.${encodeURIComponent(filters.course)}`;
            }

            if (filters.complexity) {
                query += `&complexity_type_id=eq.${filters.complexity}`;
            }

            if (filters.language) {
                query += `&language=eq.${filters.language}`;
            }

            if (filters.difficulty) {
                query += `&difficulty_level=eq.${filters.difficulty}`;
            }

            if (searchQuery) {
                query += `&or=(title.ilike.*${encodeURIComponent(searchQuery)}*,description.ilike.*${encodeURIComponent(searchQuery)}*,tags.cs.["${searchQuery}"])`;
            }

            query += '&order=created_at.desc';

            return await this.request(query);
        } catch (error) {
            console.error('Failed to search code examples:', error);
            return [];
        }
    }

    async moderateCodeExample(codeExampleId, teacherId, action, notes = '') {
        try {
            const moderationData = {
                status: action, // 'approved', 'rejected', 'flagged'
                moderated_by: teacherId,
                moderated_at: new Date().toISOString(),
                moderation_notes: notes
            };

            return await this.request(`code_examples?id=eq.${codeExampleId}`, 'PATCH', moderationData);
        } catch (error) {
            console.error('Failed to moderate code example:', error);
            throw error;
        }
    }

    async voteCodeExample(codeExampleId, userType, userId, voteType) {
        try {
            // Check if vote already exists
            const existingVote = await this.request(`code_example_votes?code_example_id=eq.${codeExampleId}&user_type=eq.${userType}&user_id=eq.${userId}&vote_type=eq.${voteType}`);

            if (existingVote.length > 0) {
                // Remove vote (toggle)
                await this.request(`code_example_votes?id=eq.${existingVote[0].id}`, 'DELETE');

                // Update counter
                if (voteType === 'like') {
                    await this.request(`code_examples?id=eq.${codeExampleId}`, 'PATCH', {
                        likes_count: Math.max(0, await this.getCodeExampleLikesCount(codeExampleId) - 1)
                    });
                }

                return { action: 'removed', voteType };
            } else {
                // Add new vote
                const voteData = {
                    code_example_id: codeExampleId,
                    user_type: userType,
                    user_id: userId,
                    vote_type: voteType,
                    created_at: new Date().toISOString()
                };

                await this.request('code_example_votes', 'POST', voteData);

                // Update counter
                if (voteType === 'like') {
                    await this.request(`code_examples?id=eq.${codeExampleId}`, 'PATCH', {
                        likes_count: await this.getCodeExampleLikesCount(codeExampleId) + 1
                    });
                }

                return { action: 'added', voteType };
            }
        } catch (error) {
            console.error('Failed to vote on code example:', error);
            throw error;
        }
    }

    async getCodeExampleLikesCount(codeExampleId) {
        try {
            const likes = await this.request(`code_example_votes?code_example_id=eq.${codeExampleId}&vote_type=eq.like`);
            return likes.length;
        } catch (error) {
            console.error('Failed to get likes count:', error);
            return 0;
        }
    }

    async addCodeExampleComment(codeExampleId, userType, userId, userName, comment, parentCommentId = null) {
        try {
            const commentData = {
                code_example_id: codeExampleId,
                user_type: userType,
                user_id: userId,
                user_name: userName,
                comment: comment,
                parent_comment_id: parentCommentId,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            };

            const result = await this.request('code_example_comments', 'POST', commentData);
            return result[0];
        } catch (error) {
            console.error('Failed to add comment:', error);
            throw error;
        }
    }

    async getCodeExampleComments(codeExampleId) {
        try {
            return await this.request(`code_example_comments?code_example_id=eq.${codeExampleId}&order=created_at.asc`);
        } catch (error) {
            console.error('Failed to get comments:', error);
            return [];
        }
    }

    // Complexity Types Operations
    async createComplexityType(complexityData) {
        try {
            const result = await this.request('complexity_types', 'POST', complexityData);
            return result[0];
        } catch (error) {
            console.error('Failed to create complexity type:', error);
            throw error;
        }
    }

    async getAllComplexityTypes() {
        try {
            return await this.request('complexity_types?order=order_index.asc');
        } catch (error) {
            console.error('Failed to get complexity types:', error);
            return [];
        }
    }

    async getComplexityTypeByName(name) {
        try {
            const types = await this.request(`complexity_types?name=eq.${encodeURIComponent(name)}`);
            return types.length > 0 ? types[0] : null;
        } catch (error) {
            console.error('Failed to get complexity type by name:', error);
            return null;
        }
    }

    // Algorithm Categories Operations
    async createAlgorithmCategory(categoryData) {
        try {
            const result = await this.request('algorithm_categories', 'POST', categoryData);
            return result[0];
        } catch (error) {
            console.error('Failed to create algorithm category:', error);
            throw error;
        }
    }

    async getAlgorithmCategoriesByCourse(course) {
        try {
            return await this.request(`algorithm_categories?course=eq.${encodeURIComponent(course)}&order=name.asc`);
        } catch (error) {
            console.error('Failed to get algorithm categories by course:', error);
            return [];
        }
    }

    // Code Example Collections
    async createCodeExampleCollection(collectionData) {
        try {
            const collectionWithTimestamp = {
                ...collectionData,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            };

            const result = await this.request('code_example_collections', 'POST', collectionWithTimestamp);
            return result[0];
        } catch (error) {
            console.error('Failed to create code example collection:', error);
            throw error;
        }
    }

    async addCodeExampleToCollection(collectionId, codeExampleId, orderIndex, notes = '') {
        try {
            const itemData = {
                collection_id: collectionId,
                code_example_id: codeExampleId,
                order_index: orderIndex,
                notes: notes,
                added_at: new Date().toISOString()
            };

            const result = await this.request('code_example_collection_items', 'POST', itemData);
            return result[0];
        } catch (error) {
            console.error('Failed to add code example to collection:', error);
            throw error;
        }
    }

    async getCollectionsByAuthor(authorType, authorId) {
        try {
            return await this.request(`code_example_collections?created_by_type=eq.${authorType}&created_by_id=eq.${authorId}&order=created_at.desc`);
        } catch (error) {
            console.error('Failed to get collections by author:', error);
            return [];
        }
    }

    async getCollectionItems(collectionId) {
        try {
            // Get collection items with code examples
            const items = await this.request(`code_example_collection_items?collection_id=eq.${collectionId}&order=order_index.asc`);

            // Get full code example data for each item
            const itemsWithExamples = [];
            for (const item of items) {
                const examples = await this.request(`code_examples?id=eq.${item.code_example_id}`);
                if (examples.length > 0) {
                    itemsWithExamples.push({
                        ...item,
                        code_example: examples[0]
                    });
                }
            }

            return itemsWithExamples;
        } catch (error) {
            console.error('Failed to get collection items:', error);
            return [];
        }
    }

    // Analytics and Statistics
    async getCodeExampleStats(codeExampleId) {
        try {
            const [likes, comments, views] = await Promise.all([
                this.request(`code_example_votes?code_example_id=eq.${codeExampleId}&vote_type=eq.like`),
                this.request(`code_example_comments?code_example_id=eq.${codeExampleId}`),
                this.request(`code_examples?id=eq.${codeExampleId}&select=views_count`)
            ]);

            return {
                likes: likes.length,
                comments: comments.length,
                views: views.length > 0 ? views[0].views_count : 0
            };
        } catch (error) {
            console.error('Failed to get code example stats:', error);
            return { likes: 0, comments: 0, views: 0 };
        }
    }

    async incrementCodeExampleViews(codeExampleId) {
        try {
            const example = await this.request(`code_examples?id=eq.${codeExampleId}&select=views_count`);
            if (example.length > 0) {
                const newViewsCount = (example[0].views_count || 0) + 1;
                await this.request(`code_examples?id=eq.${codeExampleId}`, 'PATCH', {
                    views_count: newViewsCount
                });
            }
        } catch (error) {
            console.error('Failed to increment views:', error);
        }
    }

    async getPendingCodeExamples() {
        try {
            return await this.request('code_examples?status=eq.pending&order=created_at.asc');
        } catch (error) {
            console.error('Failed to get pending code examples:', error);
            return [];
        }
    }

    async getFeaturedCodeExamples(limit = 10) {
        try {
            return await this.request(`code_examples?is_featured=eq.true&status=eq.approved&order=likes_count.desc&limit=${limit}`);
        } catch (error) {
            console.error('Failed to get featured code examples:', error);
            return [];
        }
    }

    async getPopularCodeExamples(limit = 20) {
        try {
            return await this.request(`code_examples?status=eq.approved&order=likes_count.desc,views_count.desc&limit=${limit}`);
        } catch (error) {
            console.error('Failed to get popular code examples:', error);
            return [];
        }
    }

    // Database Schema Setup (for initial setup)
    async initializeDatabase() {
        try {
            // This would typically be done through Supabase dashboard, but here's the schema reference
            const schema = {
                teachers: {
                    id: 'uuid primary key default gen_random_uuid()',
                    username: 'text unique not null',
                    password: 'text not null',
                    name: 'text not null',
                    email: 'text unique not null',
                    created_at: 'timestamp with time zone default now()'
                },
                course_keys: {
                    id: 'uuid primary key default gen_random_uuid()',
                    key: 'text unique not null',
                    course: 'text not null',
                    teacher_id: 'uuid references teachers(id)',
                    active: 'boolean default true',
                    created_at: 'timestamp with time zone default now()',
                    expires_at: 'timestamp with time zone'
                },
                students: {
                    id: 'uuid primary key default gen_random_uuid()',
                    name: 'text not null',
                    email: 'text unique not null',
                    course: 'text not null',
                    course_key: 'text not null',
                    total_points: 'integer default 0',
                    level: 'integer default 1',
                    achievements: 'jsonb default \'[]\'',
                    created_at: 'timestamp with time zone default now()',
                    last_login: 'timestamp with time zone default now()'
                },
                exercises: {
                    id: 'uuid primary key default gen_random_uuid()',
                    title: 'text not null',
                    description: 'text not null',
                    course: 'text not null',
                    difficulty_level: 'integer not null', // 1-5
                    complexity_target: 'text not null', // O(1), O(n), etc.
                    template_code: 'text',
                    test_cases: 'jsonb not null',
                    solution: 'text',
                    points_value: 'integer default 10',
                    created_by: 'uuid references teachers(id)',
                    created_at: 'timestamp with time zone default now()'
                },
                assignments: {
                    id: 'uuid primary key default gen_random_uuid()',
                    exercise_id: 'uuid references exercises(id)',
                    student_id: 'uuid references students(id)',
                    teacher_id: 'uuid references teachers(id)',
                    assigned_at: 'timestamp with time zone default now()',
                    due_date: 'timestamp with time zone',
                    status: 'text default \'assigned\'' // assigned, submitted, graded
                },
                submissions: {
                    id: 'uuid primary key default gen_random_uuid()',
                    assignment_id: 'uuid references assignments(id)',
                    student_id: 'uuid references students(id)',
                    exercise_id: 'uuid references exercises(id)',
                    code: 'text not null',
                    language: 'text not null',
                    complexity_analysis: 'jsonb',
                    test_results: 'jsonb',
                    score: 'numeric(3,2)', // 0.00 to 1.00
                    submitted_at: 'timestamp with time zone default now()'
                },
                student_progress: {
                    id: 'uuid primary key default gen_random_uuid()',
                    student_id: 'uuid references students(id)',
                    exercise_id: 'uuid references exercises(id)',
                    attempts: 'integer default 0',
                    best_score: 'numeric(3,2) default 0',
                    time_spent: 'integer default 0', // in seconds
                    completed: 'boolean default false',
                    created_at: 'timestamp with time zone default now()',
                    updated_at: 'timestamp with time zone default now()'
                },
                points_history: {
                    id: 'uuid primary key default gen_random_uuid()',
                    student_id: 'uuid references students(id)',
                    points: 'integer not null',
                    reason: 'text not null',
                    timestamp: 'timestamp with time zone default now()'
                },
                complexity_types: {
                    id: 'uuid primary key default gen_random_uuid()',
                    name: 'text unique not null', // O(1), O(log n), etc.
                    display_name: 'text not null', // Constante, Logarítmica, etc.
                    description: 'text not null',
                    color: 'text not null', // Cor hexadecimal
                    order_index: 'integer not null', // Para ordenação
                    examples: 'jsonb default \'[]\'', // Exemplos de algoritmos
                    use_cases: 'jsonb default \'[]\'', // Casos de uso
                    best_practices: 'jsonb default \'[]\'', // Melhores práticas
                    created_at: 'timestamp with time zone default now()'
                },
                algorithm_categories: {
                    id: 'uuid primary key default gen_random_uuid()',
                    name: 'text unique not null', // Sorting, Searching, Graph, etc.
                    display_name: 'text not null',
                    description: 'text not null',
                    icon: 'text not null', // Emoji ou ícone
                    color: 'text not null',
                    course: 'text not null',
                    created_at: 'timestamp with time zone default now()'
                },
                code_examples: {
                    id: 'uuid primary key default gen_random_uuid()',
                    title: 'text not null',
                    description: 'text not null',
                    code: 'text not null',
                    language: 'text not null', // javascript, python, java, etc.
                    complexity_type_id: 'uuid references complexity_types(id)',
                    algorithm_category_id: 'uuid references algorithm_categories(id)',
                    course: 'text not null',
                    difficulty_level: 'integer not null check (difficulty_level >= 1 and difficulty_level <= 5)',

                    // Análise automática de complexidade
                    analyzed_complexity: 'jsonb', // Resultado da análise automática
                    manual_complexity: 'text', // Complexidade definida manualmente
                    complexity_verified: 'boolean default false', // Se foi verificada por professor

                    // Metadados do código
                    lines_of_code: 'integer',
                    execution_time_ms: 'numeric',
                    memory_usage_kb: 'numeric',

                    // Classificação e tags
                    tags: 'jsonb default \'[]\'', // Tags livres
                    is_optimized: 'boolean default false',
                    optimization_notes: 'text',

                    // Casos de teste
                    test_cases: 'jsonb default \'[]\'',
                    test_results: 'jsonb',

                    // Autor e moderação
                    created_by_type: 'text not null check (created_by_type in (\'student\', \'teacher\', \'system\'))',
                    created_by_id: 'uuid', // student_id ou teacher_id
                    created_by_name: 'text not null',

                    // Status de moderação
                    status: 'text default \'pending\' check (status in (\'pending\', \'approved\', \'rejected\', \'flagged\'))',
                    moderated_by: 'uuid references teachers(id)',
                    moderated_at: 'timestamp with time zone',
                    moderation_notes: 'text',

                    // Interação social
                    likes_count: 'integer default 0',
                    views_count: 'integer default 0',
                    downloads_count: 'integer default 0',

                    // Visibilidade
                    is_public: 'boolean default true',
                    is_featured: 'boolean default false',

                    created_at: 'timestamp with time zone default now()',
                    updated_at: 'timestamp with time zone default now()'
                },
                code_example_votes: {
                    id: 'uuid primary key default gen_random_uuid()',
                    code_example_id: 'uuid references code_examples(id) on delete cascade',
                    user_type: 'text not null check (user_type in (\'student\', \'teacher\'))',
                    user_id: 'uuid not null',
                    vote_type: 'text not null check (vote_type in (\'like\', \'dislike\', \'helpful\', \'confusing\'))',
                    created_at: 'timestamp with time zone default now()',
                    unique: '(code_example_id, user_type, user_id, vote_type)'
                },
                code_example_comments: {
                    id: 'uuid primary key default gen_random_uuid()',
                    code_example_id: 'uuid references code_examples(id) on delete cascade',
                    user_type: 'text not null check (user_type in (\'student\', \'teacher\'))',
                    user_id: 'uuid not null',
                    user_name: 'text not null',
                    comment: 'text not null',
                    parent_comment_id: 'uuid references code_example_comments(id)', // Para replies
                    is_solution_hint: 'boolean default false',
                    created_at: 'timestamp with time zone default now()',
                    updated_at: 'timestamp with time zone default now()'
                },
                code_example_collections: {
                    id: 'uuid primary key default gen_random_uuid()',
                    name: 'text not null',
                    description: 'text',
                    created_by_type: 'text not null check (created_by_type in (\'student\', \'teacher\'))',
                    created_by_id: 'uuid not null',
                    created_by_name: 'text not null',
                    is_public: 'boolean default true',
                    course: 'text',
                    complexity_focus: 'text', // Foco em uma complexidade específica
                    created_at: 'timestamp with time zone default now()',
                    updated_at: 'timestamp with time zone default now()'
                },
                code_example_collection_items: {
                    id: 'uuid primary key default gen_random_uuid()',
                    collection_id: 'uuid references code_example_collections(id) on delete cascade',
                    code_example_id: 'uuid references code_examples(id) on delete cascade',
                    order_index: 'integer not null',
                    notes: 'text',
                    added_at: 'timestamp with time zone default now()',
                    unique: '(collection_id, code_example_id)'
                }
            };

            console.log('Database schema for reference:', schema);
            return schema;
        } catch (error) {
            console.error('Database initialization reference failed:', error);
            return null;
        }
    }
}

module.exports = SupabaseConnection;