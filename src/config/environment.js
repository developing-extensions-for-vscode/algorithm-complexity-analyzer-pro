const { chaveGemini, opcao } = require('./chave');
// =============================================================================
// ENVIRONMENT CONFIGURATION
// =============================================================================
// This file loads and validates environment variables for the extension
// =============================================================================

const path = require('path');

// Load environment variables from .env file
try {
    require('dotenv').config({ path: path.join(__dirname, '../../.env') });
} catch (error) {
    console.warn('dotenv not available, using fallback environment loading');
}

class EnvironmentConfig {
    constructor() {
        this.loadConfig();
        this.validateConfig();
    }

    loadConfig() {
        // -----------------------------------------------------------------------------
        // GEMINI AI CONFIGURATION
        // -----------------------------------------------------------------------------
        this.GEMINI_API_KEY = process.env.GEMINI_API_KEY || chaveGemini();
        this.GEMINI_API_URL = process.env.GEMINI_API_URL || 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';
        this.GEMINI_PRO_API_URL = process.env.GEMINI_PRO_API_URL || 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';
        this.GEMINI_VISION_API_URL = process.env.GEMINI_VISION_API_URL || 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro-vision:generateContent';

        // -----------------------------------------------------------------------------
        // SUPABASE CONFIGURATION
        // -----------------------------------------------------------------------------
        this.SUPABASE_URL = opcao('supabaseUrl', 'SUPABASE_URL');
        this.SUPABASE_ANON_KEY = opcao('supabaseAnonKey', 'SUPABASE_ANON_KEY');

        // Table names
        this.SUPABASE_STUDENTS_TABLE = process.env.SUPABASE_STUDENTS_TABLE || 'students';
        this.SUPABASE_ANALYSIS_TABLE = process.env.SUPABASE_ANALYSIS_TABLE || 'analysis_history';
        this.SUPABASE_EXERCISES_TABLE = process.env.SUPABASE_EXERCISES_TABLE || 'exercises';
        this.SUPABASE_PROGRESS_TABLE = process.env.SUPABASE_PROGRESS_TABLE || 'student_progress';

        // -----------------------------------------------------------------------------
        // ESTACIO UNIVERSITY CONFIGURATION
        // -----------------------------------------------------------------------------
        this.ESTACIO_API_KEY = process.env.ESTACIO_API_KEY || '';
        this.ESTACIO_API_URL = process.env.ESTACIO_API_URL || 'https://api.estacio.br/v1/students';
        this.ESTACIO_AUTH_URL = process.env.ESTACIO_AUTH_URL || 'https://auth.estacio.br/oauth/token';
        this.ESTACIO_CLIENT_ID = process.env.ESTACIO_CLIENT_ID || '';
        this.ESTACIO_CLIENT_SECRET = process.env.ESTACIO_CLIENT_SECRET || '';

        // Endpoints
        this.ESTACIO_CREATE_STUDENT_ENDPOINT = process.env.ESTACIO_CREATE_STUDENT_ENDPOINT || '/students/create';
        this.ESTACIO_VERIFY_STUDENT_ENDPOINT = process.env.ESTACIO_VERIFY_STUDENT_ENDPOINT || '/students/verify';
        this.ESTACIO_UPDATE_PROFILE_ENDPOINT = process.env.ESTACIO_UPDATE_PROFILE_ENDPOINT || '/students/profile/update';

        // -----------------------------------------------------------------------------
        // EDUCATIONAL PLATFORM CONFIGURATION
        // -----------------------------------------------------------------------------
        this.EDUCATION_API_KEY = process.env.EDUCATION_API_KEY || '';
        this.EDUCATION_API_URL = process.env.EDUCATION_API_URL || 'https://education-api.example.com/v1';
        this.DEFAULT_COURSE_ID = process.env.DEFAULT_COURSE_ID || 'algorithm-complexity-101';
        this.DEFAULT_CURRICULUM_VERSION = process.env.DEFAULT_CURRICULUM_VERSION || '2024.1';

        // -----------------------------------------------------------------------------
        // EXTERNAL SERVICES CONFIGURATION
        // -----------------------------------------------------------------------------
        this.GITHUB_API_KEY = process.env.GITHUB_API_KEY || '';
        this.GITHUB_API_URL = process.env.GITHUB_API_URL || 'https://api.github.com';
        this.CODE_EXECUTION_API_KEY = process.env.CODE_EXECUTION_API_KEY || '';
        this.CODE_EXECUTION_API_URL = process.env.CODE_EXECUTION_API_URL || 'https://api.codeexecution.service.com';

        // -----------------------------------------------------------------------------
        // ANALYTICS AND MONITORING
        // -----------------------------------------------------------------------------
        this.ANALYTICS_API_KEY = process.env.ANALYTICS_API_KEY || '';
        this.ANALYTICS_ENDPOINT = process.env.ANALYTICS_ENDPOINT || 'https://analytics.service.com/track';
        this.ERROR_TRACKING_DSN = process.env.ERROR_TRACKING_DSN || '';
        this.MONITORING_API_KEY = process.env.MONITORING_API_KEY || '';

        // -----------------------------------------------------------------------------
        // DEVELOPMENT CONFIGURATION
        // -----------------------------------------------------------------------------
        this.NODE_ENV = process.env.NODE_ENV || 'development';
        this.DEBUG_MODE = process.env.DEBUG_MODE === 'true';
        this.LOG_LEVEL = process.env.LOG_LEVEL || 'debug';

        // Cache configuration
        this.CACHE_TTL = parseInt(process.env.CACHE_TTL) || 300000; // 5 minutes
        this.MAX_CACHE_SIZE = parseInt(process.env.MAX_CACHE_SIZE) || 100;

        // Rate limiting
        this.RATE_LIMIT_REQUESTS = parseInt(process.env.RATE_LIMIT_REQUESTS) || 200;
        this.RATE_LIMIT_WINDOW = parseInt(process.env.RATE_LIMIT_WINDOW) || 3600000; // 1 hour

        // -----------------------------------------------------------------------------
        // SECURITY CONFIGURATION
        // -----------------------------------------------------------------------------
        this.JWT_SECRET = process.env.JWT_SECRET || 'default-jwt-secret-change-in-production';
        this.JWT_EXPIRATION = process.env.JWT_EXPIRATION || '24h';
        this.REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET || 'default-refresh-secret-change-in-production';
        this.ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || 'default-32-char-encryption-key-12';
        this.SALT_ROUNDS = parseInt(process.env.SALT_ROUNDS) || 12;

        // -----------------------------------------------------------------------------
        // EMAIL CONFIGURATION
        // -----------------------------------------------------------------------------
        this.SMTP_HOST = process.env.SMTP_HOST || 'smtp.gmail.com';
        this.SMTP_PORT = parseInt(process.env.SMTP_PORT) || 587;
        this.SMTP_USER = process.env.SMTP_USER || '';
        this.SMTP_PASSWORD = process.env.SMTP_PASSWORD || '';
        this.EMAIL_FROM = process.env.EMAIL_FROM || 'noreply@algorithmanalyzer.com';

        // -----------------------------------------------------------------------------
        // FEATURE FLAGS
        // -----------------------------------------------------------------------------
        this.ENABLE_AI_ANALYSIS = process.env.ENABLE_AI_ANALYSIS !== 'false';
        this.ENABLE_STUDENT_PROFILES = process.env.ENABLE_STUDENT_PROFILES !== 'false';
        this.ENABLE_REAL_TIME_ANALYSIS = process.env.ENABLE_REAL_TIME_ANALYSIS !== 'false';
        this.ENABLE_PERFORMANCE_TESTING = process.env.ENABLE_PERFORMANCE_TESTING !== 'false';
        this.ENABLE_COLLABORATION_FEATURES = process.env.ENABLE_COLLABORATION_FEATURES === 'true';

        // -----------------------------------------------------------------------------
        // API LIMITS AND QUOTAS
        // -----------------------------------------------------------------------------
        this.GEMINI_DAILY_QUOTA = parseInt(process.env.GEMINI_DAILY_QUOTA) || 1000;
        this.GEMINI_REQUESTS_PER_MINUTE = parseInt(process.env.GEMINI_REQUESTS_PER_MINUTE) || 60;
        this.SUPABASE_MAX_CONNECTIONS = parseInt(process.env.SUPABASE_MAX_CONNECTIONS) || 100;
        this.SUPABASE_QUERY_TIMEOUT = parseInt(process.env.SUPABASE_QUERY_TIMEOUT) || 30000;

        // -----------------------------------------------------------------------------
        // LOCALIZATION
        // -----------------------------------------------------------------------------
        this.DEFAULT_LANGUAGE = process.env.DEFAULT_LANGUAGE || 'pt-BR';
        this.DEFAULT_TIMEZONE = process.env.DEFAULT_TIMEZONE || 'America/Sao_Paulo';
        this.SUPPORTED_LANGUAGES = (process.env.SUPPORTED_LANGUAGES || 'pt-BR,en-US,es-ES').split(',');

        // -----------------------------------------------------------------------------
        // BACKUP AND RECOVERY
        // -----------------------------------------------------------------------------
        this.BACKUP_SERVICE_URL = process.env.BACKUP_SERVICE_URL || '';
        this.BACKUP_API_KEY = process.env.BACKUP_API_KEY || '';
        this.BACKUP_FREQUENCY = process.env.BACKUP_FREQUENCY || 'daily';
    }

    validateConfig() {
        const requiredVars = [];

        // Check critical configuration
        if (!this.GEMINI_API_KEY || this.GEMINI_API_KEY === 'your-gemini-api-key-here') {
            console.warn('⚠️ GEMINI_API_KEY not properly configured');
        }

        if (!this.SUPABASE_URL || this.SUPABASE_URL === 'https://your-project-url.supabase.co') {
            console.warn('⚠️ SUPABASE_URL not properly configured');
        }

        if (!this.SUPABASE_ANON_KEY || this.SUPABASE_ANON_KEY === 'your-supabase-anon-key-here') {
            console.warn('⚠️ SUPABASE_ANON_KEY not properly configured');
        }

        // Check Estacio configuration if student creation is enabled
        if (this.ENABLE_STUDENT_PROFILES) {
            if (!this.ESTACIO_API_KEY) {
                console.warn('⚠️ ESTACIO_API_KEY not configured - student profile creation may not work');
            }
        }

        // Log configuration status
        if (this.DEBUG_MODE) {
            console.log('🔧 Environment Configuration Loaded:');
            console.log(`   - Node Environment: ${this.NODE_ENV}`);
            console.log(`   - Debug Mode: ${this.DEBUG_MODE}`);
            console.log(`   - AI Analysis: ${this.ENABLE_AI_ANALYSIS ? 'Enabled' : 'Disabled'}`);
            console.log(`   - Student Profiles: ${this.ENABLE_STUDENT_PROFILES ? 'Enabled' : 'Disabled'}`);
            console.log(`   - Gemini API: ${this.GEMINI_API_KEY ? 'Configured' : 'Not configured'}`);
            console.log(`   - Supabase: ${this.SUPABASE_URL ? 'Configured' : 'Not configured'}`);
            console.log(`   - Estacio API: ${this.ESTACIO_API_KEY ? 'Configured' : 'Not configured'}`);
        }
    }

    // Getters for commonly used configurations
    get geminiConfig() {
        return {
            apiKey: this.GEMINI_API_KEY,
            apiUrl: this.GEMINI_API_URL,
            proUrl: this.GEMINI_PRO_API_URL,
            visionUrl: this.GEMINI_VISION_API_URL,
            dailyQuota: this.GEMINI_DAILY_QUOTA,
            requestsPerMinute: this.GEMINI_REQUESTS_PER_MINUTE
        };
    }

    get supabaseConfig() {
        return {
            url: this.SUPABASE_URL,
            anonKey: this.SUPABASE_ANON_KEY,
            serviceRoleKey: this.SUPABASE_SERVICE_ROLE_KEY,
            tables: {
                students: this.SUPABASE_STUDENTS_TABLE,
                analysis: this.SUPABASE_ANALYSIS_TABLE,
                exercises: this.SUPABASE_EXERCISES_TABLE,
                progress: this.SUPABASE_PROGRESS_TABLE
            },
            maxConnections: this.SUPABASE_MAX_CONNECTIONS,
            queryTimeout: this.SUPABASE_QUERY_TIMEOUT
        };
    }

    get estacioConfig() {
        return {
            apiKey: this.ESTACIO_API_KEY,
            apiUrl: this.ESTACIO_API_URL,
            authUrl: this.ESTACIO_AUTH_URL,
            clientId: this.ESTACIO_CLIENT_ID,
            clientSecret: this.ESTACIO_CLIENT_SECRET,
            endpoints: {
                createStudent: this.ESTACIO_CREATE_STUDENT_ENDPOINT,
                verifyStudent: this.ESTACIO_VERIFY_STUDENT_ENDPOINT,
                updateProfile: this.ESTACIO_UPDATE_PROFILE_ENDPOINT
            }
        };
    }

    get securityConfig() {
        return {
            jwtSecret: this.JWT_SECRET,
            jwtExpiration: this.JWT_EXPIRATION,
            refreshTokenSecret: this.REFRESH_TOKEN_SECRET,
            encryptionKey: this.ENCRYPTION_KEY,
            saltRounds: this.SALT_ROUNDS
        };
    }

    get emailConfig() {
        return {
            host: this.SMTP_HOST,
            port: this.SMTP_PORT,
            user: this.SMTP_USER,
            password: this.SMTP_PASSWORD,
            from: this.EMAIL_FROM
        };
    }

    get featureFlags() {
        return {
            aiAnalysis: this.ENABLE_AI_ANALYSIS,
            studentProfiles: this.ENABLE_STUDENT_PROFILES,
            realTimeAnalysis: this.ENABLE_REAL_TIME_ANALYSIS,
            performanceTesting: this.ENABLE_PERFORMANCE_TESTING,
            collaborationFeatures: this.ENABLE_COLLABORATION_FEATURES
        };
    }

    get cacheConfig() {
        return {
            ttl: this.CACHE_TTL,
            maxSize: this.MAX_CACHE_SIZE
        };
    }

    get rateLimitConfig() {
        return {
            requests: this.RATE_LIMIT_REQUESTS,
            window: this.RATE_LIMIT_WINDOW
        };
    }

    // Helper method to check if a service is properly configured
    isServiceConfigured(serviceName) {
        switch (serviceName.toLowerCase()) {
            case 'gemini':
                return this.GEMINI_API_KEY && this.GEMINI_API_KEY !== 'your-gemini-api-key-here';
            case 'supabase':
                return this.SUPABASE_URL && this.SUPABASE_ANON_KEY &&
                       this.SUPABASE_URL !== 'https://your-project-url.supabase.co' &&
                       this.SUPABASE_ANON_KEY !== 'your-supabase-anon-key-here';
            case 'estacio':
                return this.ESTACIO_API_KEY && this.ESTACIO_API_KEY !== 'your-estacio-master-api-key-for-student-account-creation';
            case 'email':
                return this.SMTP_USER && this.SMTP_PASSWORD;
            default:
                return false;
        }
    }

    // Method to get safe configuration for logging (without sensitive data)
    getSafeConfig() {
        return {
            nodeEnv: this.NODE_ENV,
            debugMode: this.DEBUG_MODE,
            logLevel: this.LOG_LEVEL,
            defaultLanguage: this.DEFAULT_LANGUAGE,
            featureFlags: this.featureFlags,
            services: {
                gemini: this.isServiceConfigured('gemini'),
                supabase: this.isServiceConfigured('supabase'),
                estacio: this.isServiceConfigured('estacio'),
                email: this.isServiceConfigured('email')
            }
        };
    }
}

// Create and export singleton instance
const environmentConfig = new EnvironmentConfig();

module.exports = environmentConfig;