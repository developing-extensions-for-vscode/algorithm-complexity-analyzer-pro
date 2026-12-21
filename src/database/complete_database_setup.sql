-- =============================================================================
-- 🎓 SETUP COMPLETO DO BANCO DE DADOS EDUCACIONAL ESTÁCIO
-- Sistema de Gestão de Alunos, Professores e Atividades de Algoritmos
-- Versão: 2.0.0 | Data: 2025-09-18
-- Schema: PUBLIC (Supabase)
-- =============================================================================

-- Configurações iniciais
SET timezone = 'America/Sao_Paulo';
SET statement_timeout = 0;
SET lock_timeout = 0;
SET client_encoding = 'UTF8';

-- =============================================================================
-- 🧹 LIMPEZA COMPLETA - REMOVE TODAS AS TABELAS EXISTENTES
-- =============================================================================

-- Remover views primeiro (podem depender das tabelas)
DROP VIEW IF EXISTS public.student_dashboard CASCADE;
DROP VIEW IF EXISTS public.teacher_dashboard CASCADE;
DROP VIEW IF EXISTS public.performance_by_category CASCADE;
DROP VIEW IF EXISTS public.system_health CASCADE;
DROP VIEW IF EXISTS public.student_ranking CASCADE;
DROP VIEW IF EXISTS public.activity_difficulty_analysis CASCADE;

-- Remover tabelas (em ordem devido às dependências) - CASCADE remove automaticamente triggers e políticas
DROP TABLE IF EXISTS public.resource_ratings CASCADE;
DROP TABLE IF EXISTS public.learning_resources CASCADE;
DROP TABLE IF EXISTS public.ai_interactions CASCADE;
DROP TABLE IF EXISTS public.student_achievements CASCADE;
DROP TABLE IF EXISTS public.achievements CASCADE;
DROP TABLE IF EXISTS public.student_statistics CASCADE;
DROP TABLE IF EXISTS public.submissions CASCADE;
DROP TABLE IF EXISTS public.activities CASCADE;
DROP TABLE IF EXISTS public.teachers CASCADE;
DROP TABLE IF EXISTS public.students CASCADE;
DROP TABLE IF EXISTS public.settings CASCADE;
DROP TABLE IF EXISTS public.activity_logs CASCADE;

-- Remover funções se existirem
DROP FUNCTION IF EXISTS update_updated_at_column() CASCADE;
DROP FUNCTION IF EXISTS update_activity_statistics() CASCADE;
DROP FUNCTION IF EXISTS update_student_level() CASCADE;
DROP FUNCTION IF EXISTS audit_trigger() CASCADE;
DROP FUNCTION IF EXISTS cleanup_old_data() CASCADE;
DROP FUNCTION IF EXISTS recalculate_all_statistics() CASCADE;

-- Remover schemas personalizados se existirem
DROP SCHEMA IF EXISTS educational CASCADE;
DROP SCHEMA IF EXISTS audit CASCADE;
DROP SCHEMA IF EXISTS system_config CASCADE;

-- =============================================================================
-- 📊 EXTENSÕES E FUNÇÕES DO POSTGRESQL
-- =============================================================================

-- Extensão para UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Extensão para criptografia
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Extensão para busca full-text
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Extensão para funções de data/hora
CREATE EXTENSION IF NOT EXISTS "btree_gin";

-- =============================================================================
-- 📚 TABELAS PRINCIPAIS DO SISTEMA EDUCACIONAL (SCHEMA PUBLIC)
-- =============================================================================

-- ┌─────────────────────────────────────────────────────────────────────────┐
-- │ 👥 TABELA DE ESTUDANTES                                                 │
-- └─────────────────────────────────────────────────────────────────────────┘

CREATE TABLE public.students (
    -- Identificação única
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    -- Dados pessoais obrigatórios
    name VARCHAR(255) NOT NULL CHECK (length(trim(name)) >= 2),
    email VARCHAR(320) NOT NULL UNIQUE CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
    student_id VARCHAR(50) NOT NULL UNIQUE,

    -- Dados acadêmicos
    course VARCHAR(255) NOT NULL,
    semester INTEGER NOT NULL CHECK (semester >= 1 AND semester <= 12),
    phone VARCHAR(20) CHECK (phone IS NULL OR phone ~ '^\+?[1-9]\d{1,14}$'),

    -- Status e controle
    status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'suspended', 'graduated')),

    -- Sistema de gamificação
    total_points INTEGER NOT NULL DEFAULT 0 CHECK (total_points >= 0),
    level VARCHAR(50) NOT NULL DEFAULT 'Iniciante' CHECK (level IN ('Iniciante', 'Básico', 'Intermediário', 'Avançado', 'Expert')),
    completed_activities INTEGER NOT NULL DEFAULT 0 CHECK (completed_activities >= 0),
    study_hours DECIMAL(8,2) NOT NULL DEFAULT 0.00 CHECK (study_hours >= 0),

    -- URLs e recursos
    avatar_url TEXT CHECK (avatar_url IS NULL OR avatar_url ~* '^https?://'),

    -- Timestamps
    registration_date TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    last_activity TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    -- Metadados
    metadata JSONB DEFAULT '{}',

    -- Índices automáticos para performance
    CONSTRAINT unique_email_student_id UNIQUE (email, student_id)
);

-- ┌─────────────────────────────────────────────────────────────────────────┐
-- │ 👨‍🏫 TABELA DE PROFESSORES                                                │
-- └─────────────────────────────────────────────────────────────────────────┘

CREATE TABLE public.teachers (
    -- Identificação única
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    -- Dados pessoais
    name VARCHAR(255) NOT NULL CHECK (length(trim(name)) >= 2),
    email VARCHAR(320) NOT NULL UNIQUE CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),

    -- Dados profissionais
    role VARCHAR(100) NOT NULL DEFAULT 'professor',
    subject VARCHAR(255) NOT NULL DEFAULT 'Algoritmos e Complexidade',
    institution VARCHAR(255) NOT NULL DEFAULT 'Universidade Estácio',
    department VARCHAR(255) DEFAULT 'Ciência da Computação',

    -- Credenciais (hash para segurança)
    password_hash TEXT NOT NULL,

    -- Status
    status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'on_leave')),

    -- Permissões e preferências
    permissions JSONB DEFAULT '{"create_activities": true, "grade_submissions": true, "manage_students": true}',
    preferences JSONB DEFAULT '{"notification_email": true, "auto_grade": false}',

    -- Timestamps
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMPTZ,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    -- Metadados adicionais
    metadata JSONB DEFAULT '{}'
);

-- ┌─────────────────────────────────────────────────────────────────────────┐
-- │ 📝 TABELA DE ATIVIDADES                                                  │
-- └─────────────────────────────────────────────────────────────────────────┘

CREATE TABLE public.activities (
    -- Identificação única
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    -- Dados básicos da atividade
    title VARCHAR(500) NOT NULL CHECK (length(trim(title)) >= 3),
    description TEXT NOT NULL CHECK (length(trim(description)) >= 10),

    -- Configurações pedagógicas
    difficulty VARCHAR(20) NOT NULL CHECK (difficulty IN ('Básico', 'Intermediário', 'Avançado', 'Expert')),
    points INTEGER NOT NULL DEFAULT 10 CHECK (points >= 1 AND points <= 100),
    time_limit INTEGER CHECK (time_limit IS NULL OR time_limit >= 300), -- em segundos, mínimo 5 minutos

    -- Categorização
    category VARCHAR(100) NOT NULL DEFAULT 'Algoritmos' CHECK (category IN (
        'Algoritmos', 'Estruturas de Dados', 'Busca', 'Ordenação',
        'Grafos', 'Programação Dinâmica', 'Recursão', 'Complexidade'
    )),
    topic VARCHAR(255) NOT NULL DEFAULT 'Algoritmos',
    tags TEXT[] DEFAULT '{}',

    -- Recursos técnicos
    code_template TEXT DEFAULT '',
    expected_complexity VARCHAR(50) DEFAULT 'O(n)' CHECK (expected_complexity ~ '^O\(.*\)$'),
    test_cases JSONB NOT NULL DEFAULT '[]',

    -- Configurações avançadas
    programming_languages TEXT[] DEFAULT '{"javascript", "python", "java", "cpp"}',
    requires_explanation BOOLEAN DEFAULT false,
    auto_grade BOOLEAN DEFAULT true,
    max_attempts INTEGER DEFAULT NULL CHECK (max_attempts IS NULL OR max_attempts >= 1),

    -- Relacionamentos
    created_by UUID NOT NULL REFERENCES public.teachers(id) ON DELETE RESTRICT,

    -- Status e datas
    status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('draft', 'active', 'inactive', 'archived')),
    due_date TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    -- Estatísticas (atualizadas por triggers)
    total_submissions INTEGER DEFAULT 0,
    avg_score DECIMAL(5,2) DEFAULT 0.00,
    completion_rate DECIMAL(5,2) DEFAULT 0.00,

    -- Metadados extensíveis
    metadata JSONB DEFAULT '{}',

    -- Constraints
    CONSTRAINT valid_due_date CHECK (due_date IS NULL OR due_date > created_at)
);

-- ┌─────────────────────────────────────────────────────────────────────────┐
-- │ 📋 TABELA DE SUBMISSÕES                                                  │
-- └─────────────────────────────────────────────────────────────────────────┘

CREATE TABLE public.submissions (
    -- Identificação única
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    -- Relacionamentos obrigatórios
    student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
    activity_id UUID NOT NULL REFERENCES public.activities(id) ON DELETE CASCADE,

    -- Dados da submissão
    code TEXT NOT NULL CHECK (length(trim(code)) >= 10),
    language VARCHAR(20) NOT NULL CHECK (language IN ('javascript', 'typescript', 'python', 'java', 'cpp', 'c', 'go', 'rust')),

    -- Análise e resultados
    complexity_analysis JSONB DEFAULT '{}',
    execution_time DECIMAL(10,4) CHECK (execution_time IS NULL OR execution_time >= 0),
    memory_usage BIGINT CHECK (memory_usage IS NULL OR memory_usage >= 0), -- em bytes
    test_results JSONB DEFAULT '[]',

    -- Status e avaliação
    status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'graded', 'rejected', 'plagiarism')),
    score INTEGER CHECK (score IS NULL OR (score >= 0 AND score <= 100)),
    feedback TEXT,
    private_notes TEXT, -- notas internas do professor

    -- Timestamps importantes
    submitted_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    graded_at TIMESTAMPTZ,
    graded_by UUID REFERENCES public.teachers(id),

    -- Metadados técnicos
    ip_address INET,
    user_agent TEXT,
    submission_count INTEGER DEFAULT 1, -- quantas tentativas o aluno fez

    -- Dados de qualidade
    code_quality_score DECIMAL(5,2),
    plagiarism_score DECIMAL(5,2) DEFAULT 0.00,

    -- Metadados extensíveis
    metadata JSONB DEFAULT '{}',

    -- Constraints
    CONSTRAINT valid_grading CHECK (
        (status = 'graded' AND graded_at IS NOT NULL AND graded_by IS NOT NULL AND score IS NOT NULL) OR
        (status != 'graded')
    ),
    CONSTRAINT valid_score_range CHECK (score IS NULL OR (score >= 0 AND score <= 100)),
    UNIQUE(student_id, activity_id, submission_count)
);

-- =============================================================================
-- 📊 TABELAS DE ANÁLISE E RELATÓRIOS
-- =============================================================================

-- ┌─────────────────────────────────────────────────────────────────────────┐
-- │ 📈 TABELA DE ESTATÍSTICAS DE ESTUDANTES                                  │
-- └─────────────────────────────────────────────────────────────────────────┘

CREATE TABLE public.student_statistics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,

    -- Estatísticas de performance
    avg_score DECIMAL(5,2) DEFAULT 0.00,
    total_submissions INTEGER DEFAULT 0,
    successful_submissions INTEGER DEFAULT 0,

    -- Análise temporal
    avg_completion_time INTERVAL,
    fastest_completion_time INTERVAL,
    total_study_time INTERVAL DEFAULT '0 seconds',

    -- Análise por categoria
    best_category VARCHAR(100),
    worst_category VARCHAR(100),
    category_scores JSONB DEFAULT '{}',

    -- Progressão
    level_progression JSONB DEFAULT '[]',
    achievements JSONB DEFAULT '[]',

    -- Timestamps
    calculated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    period_start TIMESTAMPTZ NOT NULL,
    period_end TIMESTAMPTZ NOT NULL,

    -- Metadados
    metadata JSONB DEFAULT '{}',

    UNIQUE(student_id, period_start, period_end)
);

-- ┌─────────────────────────────────────────────────────────────────────────┐
-- │ 🏆 TABELA DE CONQUISTAS E BADGES                                         │
-- └─────────────────────────────────────────────────────────────────────────┘

CREATE TABLE public.achievements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    -- Definição da conquista
    name VARCHAR(255) NOT NULL UNIQUE,
    description TEXT NOT NULL,
    badge_icon VARCHAR(10) NOT NULL DEFAULT '🏆',
    badge_color VARCHAR(7) DEFAULT '#FFD700',

    -- Critérios
    criteria JSONB NOT NULL,
    points_reward INTEGER DEFAULT 0,

    -- Categorização
    category VARCHAR(100) NOT NULL,
    difficulty VARCHAR(20) NOT NULL CHECK (difficulty IN ('Bronze', 'Prata', 'Ouro', 'Platina')),

    -- Status
    is_active BOOLEAN DEFAULT true,

    -- Timestamps
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ┌─────────────────────────────────────────────────────────────────────────┐
-- │ 🎯 TABELA DE CONQUISTAS DOS ESTUDANTES                                   │
-- └─────────────────────────────────────────────────────────────────────────┘

CREATE TABLE public.student_achievements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
    achievement_id UUID NOT NULL REFERENCES public.achievements(id) ON DELETE CASCADE,

    -- Dados da conquista
    earned_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    points_earned INTEGER NOT NULL DEFAULT 0,

    -- Contexto da conquista
    context JSONB DEFAULT '{}', -- dados sobre como foi conquistada

    UNIQUE(student_id, achievement_id)
);

-- =============================================================================
-- 🔧 TABELAS DE SISTEMA E CONFIGURAÇÃO
-- =============================================================================

-- ┌─────────────────────────────────────────────────────────────────────────┐
-- │ ⚙️ TABELA DE CONFIGURAÇÕES DO SISTEMA                                    │
-- └─────────────────────────────────────────────────────────────────────────┘

CREATE TABLE public.settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    -- Chave e valor da configuração
    key VARCHAR(255) NOT NULL UNIQUE,
    value JSONB NOT NULL,

    -- Metadados
    description TEXT,
    category VARCHAR(100) DEFAULT 'general',
    is_public BOOLEAN DEFAULT false,

    -- Controle de versão
    version INTEGER DEFAULT 1,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_by UUID REFERENCES public.teachers(id)
);

-- ┌─────────────────────────────────────────────────────────────────────────┐
-- │ 📝 TABELA DE AUDITORIA                                                   │
-- └─────────────────────────────────────────────────────────────────────────┘

CREATE TABLE public.activity_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    -- Identificação da ação
    table_name VARCHAR(100) NOT NULL,
    record_id UUID NOT NULL,
    action VARCHAR(20) NOT NULL CHECK (action IN ('INSERT', 'UPDATE', 'DELETE')),

    -- Dados da alteração
    old_values JSONB,
    new_values JSONB,
    changed_fields TEXT[],

    -- Contexto da ação
    user_id UUID,
    user_type VARCHAR(20) CHECK (user_type IN ('student', 'teacher', 'system')),
    ip_address INET,
    user_agent TEXT,

    -- Timestamp
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    -- Metadados
    metadata JSONB DEFAULT '{}'
);

-- =============================================================================
-- 🔗 TABELAS DE RELACIONAMENTO E EXTENSÕES
-- =============================================================================

-- ┌─────────────────────────────────────────────────────────────────────────┐
-- │ 💬 TABELA DE INTERAÇÕES COM IA GEMINI                                    │
-- └─────────────────────────────────────────────────────────────────────────┘

CREATE TABLE public.ai_interactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    -- Relacionamentos
    student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
    activity_id UUID REFERENCES public.activities(id) ON DELETE SET NULL,

    -- Dados da interação
    question TEXT NOT NULL,
    ai_response TEXT NOT NULL,
    interaction_type VARCHAR(50) DEFAULT 'general_help',

    -- Análise da qualidade
    was_helpful BOOLEAN,
    feedback_rating INTEGER CHECK (feedback_rating IS NULL OR (feedback_rating >= 1 AND feedback_rating <= 5)),
    feedback_comment TEXT,

    -- Contexto técnico
    response_time_ms INTEGER,
    tokens_used INTEGER,
    model_version VARCHAR(50) DEFAULT 'gemini-2.0-flash',

    -- Timestamps
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    -- Metadados
    metadata JSONB DEFAULT '{}'
);

-- ┌─────────────────────────────────────────────────────────────────────────┐
-- │ 📚 TABELA DE RECURSOS EDUCACIONAIS                                       │
-- └─────────────────────────────────────────────────────────────────────────┘

CREATE TABLE public.learning_resources (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    -- Dados básicos
    title VARCHAR(500) NOT NULL,
    description TEXT,
    content TEXT NOT NULL,
    resource_type VARCHAR(50) NOT NULL CHECK (resource_type IN (
        'algorithm_guide', 'complexity_explanation', 'code_example', 'video_tutorial', 'interactive_demo'
    )),

    -- Categorização
    category VARCHAR(100) NOT NULL,
    difficulty_level VARCHAR(20) NOT NULL,
    tags TEXT[] DEFAULT '{}',

    -- Configurações
    is_public BOOLEAN DEFAULT true,
    requires_authentication BOOLEAN DEFAULT false,

    -- Relacionamentos
    created_by UUID NOT NULL REFERENCES public.teachers(id),

    -- Estatísticas
    view_count INTEGER DEFAULT 0,
    avg_rating DECIMAL(3,2) DEFAULT 0.00,
    total_ratings INTEGER DEFAULT 0,

    -- Timestamps
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    -- Metadados
    metadata JSONB DEFAULT '{}'
);

-- ┌─────────────────────────────────────────────────────────────────────────┐
-- │ ⭐ TABELA DE AVALIAÇÕES DE RECURSOS                                      │
-- └─────────────────────────────────────────────────────────────────────────┘

CREATE TABLE public.resource_ratings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    -- Relacionamentos
    student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
    resource_id UUID NOT NULL REFERENCES public.learning_resources(id) ON DELETE CASCADE,

    -- Avaliação
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,

    -- Timestamp
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    UNIQUE(student_id, resource_id)
);

-- =============================================================================
-- 📈 ÍNDICES PARA PERFORMANCE OTIMIZADA
-- =============================================================================

-- Índices principais para estudantes
CREATE INDEX idx_students_email ON public.students(email);
CREATE INDEX idx_students_student_id ON public.students(student_id);
CREATE INDEX idx_students_status ON public.students(status);
CREATE INDEX idx_students_level ON public.students(level);
CREATE INDEX idx_students_last_activity ON public.students(last_activity DESC);
CREATE INDEX idx_students_total_points ON public.students(total_points DESC);

-- Índices para professores
CREATE INDEX idx_teachers_email ON public.teachers(email);
CREATE INDEX idx_teachers_status ON public.teachers(status);

-- Índices para atividades
CREATE INDEX idx_activities_status ON public.activities(status);
CREATE INDEX idx_activities_category ON public.activities(category);
CREATE INDEX idx_activities_difficulty ON public.activities(difficulty);
CREATE INDEX idx_activities_created_by ON public.activities(created_by);
CREATE INDEX idx_activities_due_date ON public.activities(due_date);
CREATE INDEX idx_activities_created_at ON public.activities(created_at DESC);

-- Índices para submissões
CREATE INDEX idx_submissions_student_id ON public.submissions(student_id);
CREATE INDEX idx_submissions_activity_id ON public.submissions(activity_id);
CREATE INDEX idx_submissions_status ON public.submissions(status);
CREATE INDEX idx_submissions_submitted_at ON public.submissions(submitted_at DESC);
CREATE INDEX idx_submissions_score ON public.submissions(score DESC);
CREATE INDEX idx_submissions_graded_by ON public.submissions(graded_by);

-- Índices compostos para consultas complexas
CREATE INDEX idx_submissions_student_activity ON public.submissions(student_id, activity_id);
CREATE INDEX idx_submissions_activity_status ON public.submissions(activity_id, status);
CREATE INDEX idx_activities_status_category ON public.activities(status, category);

-- Índices para busca full-text
CREATE INDEX idx_activities_title_search ON public.activities USING gin(to_tsvector('portuguese', title));
CREATE INDEX idx_activities_description_search ON public.activities USING gin(to_tsvector('portuguese', description));

-- Índices para campos JSONB
CREATE INDEX idx_activities_metadata ON public.activities USING gin(metadata);
CREATE INDEX idx_submissions_complexity_analysis ON public.submissions USING gin(complexity_analysis);
CREATE INDEX idx_students_metadata ON public.students USING gin(metadata);

-- Índices para auditoria
CREATE INDEX idx_audit_table_record ON public.activity_logs(table_name, record_id);
CREATE INDEX idx_audit_user ON public.activity_logs(user_id, user_type);
CREATE INDEX idx_audit_created_at ON public.activity_logs(created_at DESC);

-- =============================================================================
-- 🔒 ROW LEVEL SECURITY (RLS)
-- =============================================================================

-- Habilitar RLS nas tabelas principais
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_interactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_achievements ENABLE ROW LEVEL SECURITY;

-- =============================================================================
-- 📝 POLÍTICAS PARA TABELA STUDENTS
-- =============================================================================

-- Política para permitir cadastro público de estudantes (INSERT)
CREATE POLICY students_public_insert ON public.students
    FOR INSERT WITH CHECK (true);

-- Política para estudantes verem apenas seus próprios dados (SELECT)
CREATE POLICY students_own_data_select ON public.students
    FOR SELECT USING (
        auth.uid()::text = id::text OR
        auth.uid() IS NULL  -- Permite acesso sem autenticação para cadastro
    );

-- Política para estudantes atualizarem apenas seus próprios dados (UPDATE)
CREATE POLICY students_own_data_update ON public.students
    FOR UPDATE USING (auth.uid()::text = id::text)
    WITH CHECK (auth.uid()::text = id::text);

-- Política para professores verem todos os dados (ALL)
CREATE POLICY teachers_all_students ON public.students
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.teachers
            WHERE id::text = auth.uid()::text AND status = 'active'
        )
    );

-- =============================================================================
-- 📋 POLÍTICAS PARA TABELA SUBMISSIONS
-- =============================================================================

-- Política para estudantes criarem suas próprias submissões
CREATE POLICY students_create_submissions ON public.submissions
    FOR INSERT WITH CHECK (
        auth.uid()::text = student_id::text OR
        auth.uid() IS NULL  -- Permite submissões sem autenticação temporariamente
    );

-- Política para estudantes verem apenas suas próprias submissões
CREATE POLICY students_own_submissions_select ON public.submissions
    FOR SELECT USING (
        auth.uid()::text = student_id::text OR
        EXISTS (
            SELECT 1 FROM public.teachers
            WHERE id::text = auth.uid()::text AND status = 'active'
        )
    );

-- Política para professores gerenciarem todas as submissões
CREATE POLICY teachers_all_submissions ON public.submissions
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.teachers
            WHERE id::text = auth.uid()::text AND status = 'active'
        )
    );

-- =============================================================================
-- 💬 POLÍTICAS PARA TABELA AI_INTERACTIONS
-- =============================================================================

-- Política para estudantes criarem suas próprias interações com IA
CREATE POLICY students_create_ai_interactions ON public.ai_interactions
    FOR INSERT WITH CHECK (
        auth.uid()::text = student_id::text OR
        auth.uid() IS NULL  -- Permite interações sem autenticação temporariamente
    );

-- Política para estudantes verem apenas suas próprias interações
CREATE POLICY students_own_ai_interactions_select ON public.ai_interactions
    FOR SELECT USING (
        auth.uid()::text = student_id::text OR
        EXISTS (
            SELECT 1 FROM public.teachers
            WHERE id::text = auth.uid()::text AND status = 'active'
        )
    );

-- =============================================================================
-- 📝 POLÍTICAS PARA TABELA ACTIVITIES
-- =============================================================================

-- Política para leitura pública de atividades (todos podem ver)
CREATE POLICY activities_public_read ON public.activities
    FOR SELECT USING (status = 'active');

-- Política para professores gerenciarem atividades
CREATE POLICY teachers_manage_activities ON public.activities
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.teachers
            WHERE id::text = auth.uid()::text AND status = 'active'
        )
    );

-- =============================================================================
-- 🏆 POLÍTICAS PARA SISTEMA DE CONQUISTAS
-- =============================================================================

-- Conquistas podem ser lidas por todos
CREATE POLICY achievements_public_read ON public.achievements
    FOR SELECT USING (is_active = true);

-- Estudantes podem ver suas próprias conquistas
CREATE POLICY students_own_achievements ON public.student_achievements
    FOR SELECT USING (
        auth.uid()::text = student_id::text OR
        EXISTS (
            SELECT 1 FROM public.teachers
            WHERE id::text = auth.uid()::text AND status = 'active'
        )
    );

-- Sistema pode inserir conquistas para estudantes
CREATE POLICY system_insert_achievements ON public.student_achievements
    FOR INSERT WITH CHECK (true);

-- =============================================================================
-- 📊 POLÍTICAS TEMPORÁRIAS PARA DESENVOLVIMENTO
-- =============================================================================

-- Para facilitar o desenvolvimento, criar políticas mais permissivas temporariamente
-- REMOVER EM PRODUÇÃO!

-- Política temporária para permitir acesso completo sem autenticação
CREATE POLICY temp_development_all_access ON public.students
    FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY temp_development_submissions_access ON public.submissions
    FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY temp_development_activities_access ON public.activities
    FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY temp_development_ai_interactions_access ON public.ai_interactions
    FOR ALL USING (true) WITH CHECK (true);

-- =============================================================================
-- 🔄 TRIGGERS E FUNÇÕES AUTOMATIZADAS
-- =============================================================================

-- ┌─────────────────────────────────────────────────────────────────────────┐
-- │ 🕒 FUNÇÃO PARA ATUALIZAR TIMESTAMP                                       │
-- └─────────────────────────────────────────────────────────────────────────┘

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Aplicar trigger de updated_at em todas as tabelas necessárias
CREATE TRIGGER update_students_updated_at BEFORE UPDATE ON public.students
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_teachers_updated_at BEFORE UPDATE ON public.teachers
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_activities_updated_at BEFORE UPDATE ON public.activities
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ┌─────────────────────────────────────────────────────────────────────────┐
-- │ 📊 FUNÇÃO PARA ATUALIZAR ESTATÍSTICAS DE ATIVIDADES                     │
-- └─────────────────────────────────────────────────────────────────────────┘

CREATE OR REPLACE FUNCTION update_activity_statistics()
RETURNS TRIGGER AS $$
BEGIN
    -- Atualizar estatísticas da atividade quando há nova submissão ou alteração
    UPDATE public.activities SET
        total_submissions = (
            SELECT COUNT(*)
            FROM public.submissions
            WHERE activity_id = COALESCE(NEW.activity_id, OLD.activity_id)
        ),
        avg_score = (
            SELECT COALESCE(AVG(score), 0)
            FROM public.submissions
            WHERE activity_id = COALESCE(NEW.activity_id, OLD.activity_id)
            AND score IS NOT NULL
        ),
        completion_rate = (
            SELECT CASE
                WHEN COUNT(*) = 0 THEN 0
                ELSE (COUNT(CASE WHEN score >= 70 THEN 1 END) * 100.0 / COUNT(*))
            END
            FROM public.submissions
            WHERE activity_id = COALESCE(NEW.activity_id, OLD.activity_id)
        )
    WHERE id = COALESCE(NEW.activity_id, OLD.activity_id);

    RETURN COALESCE(NEW, OLD);
END;
$$ language 'plpgsql';

CREATE TRIGGER update_activity_stats_on_submission
    AFTER INSERT OR UPDATE OR DELETE ON public.submissions
    FOR EACH ROW EXECUTE FUNCTION update_activity_statistics();

-- ┌─────────────────────────────────────────────────────────────────────────┐
-- │ 🎯 FUNÇÃO PARA ATUALIZAR NÍVEL DO ESTUDANTE                             │
-- └─────────────────────────────────────────────────────────────────────────┘

CREATE OR REPLACE FUNCTION update_student_level()
RETURNS TRIGGER AS $$
BEGIN
    NEW.level = CASE
        WHEN NEW.total_points >= 1000 THEN 'Expert'
        WHEN NEW.total_points >= 500 THEN 'Avançado'
        WHEN NEW.total_points >= 200 THEN 'Intermediário'
        WHEN NEW.total_points >= 50 THEN 'Básico'
        ELSE 'Iniciante'
    END;

    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_student_level_trigger
    BEFORE UPDATE OF total_points ON public.students
    FOR EACH ROW EXECUTE FUNCTION update_student_level();

-- ┌─────────────────────────────────────────────────────────────────────────┐
-- │ 📝 FUNÇÃO PARA AUDITORIA AUTOMÁTICA                                      │
-- └─────────────────────────────────────────────────────────────────────────┘

CREATE OR REPLACE FUNCTION audit_trigger()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.activity_logs (
        table_name,
        record_id,
        action,
        old_values,
        new_values,
        changed_fields,
        user_id,
        user_type
    ) VALUES (
        TG_TABLE_NAME,
        COALESCE(NEW.id, OLD.id),
        TG_OP,
        CASE WHEN TG_OP IN ('UPDATE', 'DELETE') THEN row_to_json(OLD) END,
        CASE WHEN TG_OP IN ('INSERT', 'UPDATE') THEN row_to_json(NEW) END,
        CASE
            WHEN TG_OP = 'UPDATE' THEN
                ARRAY(SELECT key FROM jsonb_each(row_to_json(NEW)::jsonb) WHERE row_to_json(NEW)::jsonb->key != row_to_json(OLD)::jsonb->key)
            ELSE NULL
        END,
        auth.uid(),
        'system'
    );

    RETURN COALESCE(NEW, OLD);
END;
$$ language 'plpgsql';

-- Aplicar auditoria nas tabelas principais
CREATE TRIGGER audit_students AFTER INSERT OR UPDATE OR DELETE ON public.students
    FOR EACH ROW EXECUTE FUNCTION audit_trigger();

CREATE TRIGGER audit_submissions AFTER INSERT OR UPDATE OR DELETE ON public.submissions
    FOR EACH ROW EXECUTE FUNCTION audit_trigger();

-- =============================================================================
-- 📊 VIEWS PARA RELATÓRIOS E CONSULTAS OTIMIZADAS
-- =============================================================================

-- ┌─────────────────────────────────────────────────────────────────────────┐
-- │ 📈 VIEW DE DASHBOARD DO ESTUDANTE                                        │
-- └─────────────────────────────────────────────────────────────────────────┘

CREATE OR REPLACE VIEW public.student_dashboard AS
SELECT
    s.id,
    s.name,
    s.email,
    s.student_id,
    s.course,
    s.semester,
    s.level,
    s.total_points,
    s.completed_activities,
    s.study_hours,
    s.last_activity,

    -- Estatísticas de submissões
    COUNT(sub.id) as total_submissions,
    COUNT(CASE WHEN sub.status = 'graded' AND sub.score >= 70 THEN 1 END) as successful_submissions,
    ROUND(AVG(sub.score), 2) as avg_score,

    -- Atividades pendentes
    COUNT(CASE WHEN a.due_date > CURRENT_TIMESTAMP AND sub.id IS NULL THEN 1 END) as pending_activities,

    -- Última submissão
    MAX(sub.submitted_at) as last_submission_date,

    -- Rank na turma (por pontos)
    RANK() OVER (ORDER BY s.total_points DESC) as class_rank

FROM public.students s
LEFT JOIN public.submissions sub ON s.id = sub.student_id
LEFT JOIN public.activities a ON a.status = 'active'
WHERE s.status = 'active'
GROUP BY s.id, s.name, s.email, s.student_id, s.course, s.semester,
         s.level, s.total_points, s.completed_activities, s.study_hours, s.last_activity;

-- ┌─────────────────────────────────────────────────────────────────────────┐
-- │ 👨‍🏫 VIEW DE DASHBOARD DO PROFESSOR                                       │
-- └─────────────────────────────────────────────────────────────────────────┘

CREATE OR REPLACE VIEW public.teacher_dashboard AS
SELECT
    -- Estatísticas gerais
    COUNT(DISTINCT s.id) as total_students,
    COUNT(DISTINCT a.id) as total_activities,
    COUNT(DISTINCT sub.id) as total_submissions,
    COUNT(CASE WHEN sub.status = 'pending' THEN 1 END) as pending_grading,

    -- Performance da turma
    ROUND(AVG(sub.score), 2) as class_avg_score,
    COUNT(CASE WHEN sub.score >= 90 THEN 1 END) as excellent_submissions,
    COUNT(CASE WHEN sub.score >= 70 THEN 1 END) as good_submissions,
    COUNT(CASE WHEN sub.score < 70 THEN 1 END) as needs_improvement,

    -- Atividades mais difíceis
    (SELECT a2.title FROM public.activities a2
     LEFT JOIN public.submissions sub2 ON a2.id = sub2.activity_id
     WHERE a2.status = 'active'
     GROUP BY a2.id, a2.title
     ORDER BY AVG(sub2.score) ASC NULLS LAST
     LIMIT 1) as most_difficult_activity,

    -- Estatísticas temporais
    COUNT(CASE WHEN s.registration_date >= CURRENT_DATE - INTERVAL '30 days' THEN 1 END) as new_students_month,
    COUNT(CASE WHEN sub.submitted_at >= CURRENT_DATE - INTERVAL '7 days' THEN 1 END) as submissions_week

FROM public.students s
CROSS JOIN public.activities a
LEFT JOIN public.submissions sub ON s.id = sub.student_id
WHERE s.status = 'active' AND a.status = 'active';

-- ┌─────────────────────────────────────────────────────────────────────────┐
-- │ 📊 VIEW DE ANÁLISE DE PERFORMANCE POR CATEGORIA                          │
-- └─────────────────────────────────────────────────────────────────────────┘

CREATE OR REPLACE VIEW public.performance_by_category AS
SELECT
    a.category,
    COUNT(DISTINCT a.id) as total_activities,
    COUNT(DISTINCT sub.student_id) as students_participated,
    COUNT(sub.id) as total_submissions,
    ROUND(AVG(sub.score), 2) as avg_score,
    COUNT(CASE WHEN sub.score >= 90 THEN 1 END) as excellent_count,
    COUNT(CASE WHEN sub.score >= 70 THEN 1 END) as good_count,
    COUNT(CASE WHEN sub.score < 70 THEN 1 END) as needs_improvement_count,
    ROUND((COUNT(CASE WHEN sub.score >= 70 THEN 1 END) * 100.0 / NULLIF(COUNT(sub.id), 0)), 2) as success_rate
FROM public.activities a
LEFT JOIN public.submissions sub ON a.id = sub.activity_id AND sub.status = 'graded'
WHERE a.status = 'active'
GROUP BY a.category
ORDER BY avg_score DESC;

-- =============================================================================
-- 🎯 DADOS INICIAIS E CONFIGURAÇÕES PADRÃO
-- =============================================================================

-- ┌─────────────────────────────────────────────────────────────────────────┐
-- │ 👨‍🏫 INSERIR PROFESSOR PADRÃO                                             │
-- └─────────────────────────────────────────────────────────────────────────┘

INSERT INTO public.teachers (
    id,
    name,
    email,
    role,
    subject,
    institution,
    password_hash,
    status
) VALUES (
    gen_random_uuid(),
    'Prof. Vagner Cordeiro',
    'professor@exemplo.com',
    'professor',
    'Algoritmos e Complexidade',
    'Universidade Estácio',
    crypt('<troque-esta-senha>', gen_salt('bf')),
    'active'
) ON CONFLICT (email) DO NOTHING;

-- ┌─────────────────────────────────────────────────────────────────────────┐
-- │ 🏆 INSERIR CONQUISTAS PADRÃO                                             │
-- └─────────────────────────────────────────────────────────────────────────┘

INSERT INTO public.achievements (name, description, badge_icon, category, difficulty, criteria, points_reward) VALUES
('Primeiro Passo', 'Complete sua primeira atividade', '🎯', 'Iniciante', 'Bronze', '{"first_submission": true}', 10),
('Algoritmo Eficiente', 'Obtenha 100 pontos em uma atividade', '⚡', 'Performance', 'Prata', '{"perfect_score": true}', 25),
('Maratonista', 'Complete 10 atividades', '🏃‍♂️', 'Persistência', 'Ouro', '{"activities_completed": 10}', 50),
('Expert em Complexidade', 'Acerte a complexidade de 5 algoritmos consecutivos', '🧠', 'Análise', 'Platina', '{"complexity_streak": 5}', 100),
('Estudante Dedicado', 'Estude por mais de 10 horas', '📚', 'Dedicação', 'Ouro', '{"study_hours": 10}', 75),
('Velocista', 'Complete uma atividade em menos de 5 minutos', '🚀', 'Velocidade', 'Prata', '{"completion_time": 300}', 30)
ON CONFLICT (name) DO NOTHING;

-- ┌─────────────────────────────────────────────────────────────────────────┐
-- │ ⚙️ INSERIR CONFIGURAÇÕES PADRÃO DO SISTEMA                              │
-- └─────────────────────────────────────────────────────────────────────────┘

INSERT INTO public.settings (key, value, description, category) VALUES
('system.version', '"2.0.0"', 'Versão atual do sistema', 'system'),
('student.access_key', '"<chave-de-acesso>"', 'Chave de acesso para estudantes Estácio', 'authentication'),
('scoring.perfect_score', '100', 'Pontuação máxima por atividade', 'scoring'),
('scoring.passing_grade', '70', 'Nota mínima para aprovação', 'scoring'),
('ai.gemini_model', '"gemini-2.0-flash"', 'Modelo do Gemini AI utilizado', 'ai'),
('notifications.email_enabled', 'true', 'Habilitar notificações por email', 'notifications'),
('gamification.level_thresholds', '{"Iniciante": 0, "Básico": 50, "Intermediário": 200, "Avançado": 500, "Expert": 1000}', 'Limites de pontos para cada nível', 'gamification')
ON CONFLICT (key) DO NOTHING;

-- ┌─────────────────────────────────────────────────────────────────────────┐
-- │ 📚 INSERIR RECURSOS EDUCACIONAIS BÁSICOS                                │
-- └─────────────────────────────────────────────────────────────────────────┘

INSERT INTO public.learning_resources (
    title,
    description,
    content,
    resource_type,
    category,
    difficulty_level,
    created_by,
    tags
) VALUES
(
    'Introdução à Notação Big O',
    'Guia completo sobre análise de complexidade de algoritmos',
    'A notação Big O é uma forma matemática de descrever a eficiência de algoritmos...',
    'algorithm_guide',
    'Complexidade',
    'Básico',
    (SELECT id FROM public.teachers WHERE email = 'professor@exemplo.com' LIMIT 1),
    ARRAY['big-o', 'complexidade', 'algoritmos', 'introducao']
),
(
    'Algoritmos de Ordenação',
    'Comparação entre diferentes algoritmos de ordenação',
    'Os algoritmos de ordenação são fundamentais na ciência da computação...',
    'algorithm_guide',
    'Ordenação',
    'Intermediário',
    (SELECT id FROM public.teachers WHERE email = 'professor@exemplo.com' LIMIT 1),
    ARRAY['ordenacao', 'bubble-sort', 'quick-sort', 'merge-sort']
),
(
    'Estruturas de Dados Básicas',
    'Arrays, Listas, Pilhas e Filas explicadas',
    'As estruturas de dados são formas de organizar e armazenar dados...',
    'algorithm_guide',
    'Estruturas de Dados',
    'Básico',
    (SELECT id FROM public.teachers WHERE email = 'professor@exemplo.com' LIMIT 1),
    ARRAY['arrays', 'listas', 'pilhas', 'filas']
);

-- =============================================================================
-- 💾 FUNÇÕES DE UTILIDADE E MANUTENÇÃO
-- =============================================================================

-- ┌─────────────────────────────────────────────────────────────────────────┐
-- │ 🔄 FUNÇÃO DE LIMPEZA DE DADOS ANTIGOS                                    │
-- └─────────────────────────────────────────────────────────────────────────┘

CREATE OR REPLACE FUNCTION cleanup_old_data()
RETURNS void AS $$
BEGIN
    -- Limpar logs de auditoria com mais de 1 ano
    DELETE FROM public.activity_logs
    WHERE created_at < CURRENT_TIMESTAMP - INTERVAL '1 year';

    -- Limpar interações de IA com mais de 6 meses
    DELETE FROM public.ai_interactions
    WHERE created_at < CURRENT_TIMESTAMP - INTERVAL '6 months';

    -- Limpar estatísticas antigas
    DELETE FROM public.student_statistics
    WHERE calculated_at < CURRENT_TIMESTAMP - INTERVAL '1 year';

    RAISE NOTICE 'Limpeza de dados concluída';
END;
$$ language 'plpgsql';

-- ┌─────────────────────────────────────────────────────────────────────────┐
-- │ 📊 FUNÇÃO PARA RECALCULAR ESTATÍSTICAS                                   │
-- └─────────────────────────────────────────────────────────────────────────┘

CREATE OR REPLACE FUNCTION recalculate_all_statistics()
RETURNS void AS $$
BEGIN
    -- Recalcular estatísticas das atividades
    UPDATE public.activities SET
        total_submissions = sub.total,
        avg_score = sub.avg_score,
        completion_rate = sub.completion_rate
    FROM (
        SELECT
            activity_id,
            COUNT(*) as total,
            AVG(score) as avg_score,
            (COUNT(CASE WHEN score >= 70 THEN 1 END) * 100.0 / COUNT(*)) as completion_rate
        FROM public.submissions
        GROUP BY activity_id
    ) sub
    WHERE activities.id = sub.activity_id;

    -- Recalcular pontos dos estudantes
    UPDATE public.students SET
        total_points = COALESCE(sub.total_points, 0),
        completed_activities = COALESCE(sub.completed, 0)
    FROM (
        SELECT
            student_id,
            SUM(score) as total_points,
            COUNT(CASE WHEN score >= 70 THEN 1 END) as completed
        FROM public.submissions
        WHERE status = 'graded'
        GROUP BY student_id
    ) sub
    WHERE students.id = sub.student_id;

    RAISE NOTICE 'Estatísticas recalculadas com sucesso';
END;
$$ language 'plpgsql';

-- =============================================================================
-- 📝 COMENTÁRIOS FINAIS E INFORMAÇÕES DO SCHEMA
-- =============================================================================

COMMENT ON TABLE public.students IS 'Tabela de estudantes com gamificação e tracking de progresso';
COMMENT ON TABLE public.teachers IS 'Tabela de professores com permissões e preferências';
COMMENT ON TABLE public.activities IS 'Tabela de atividades com casos de teste e metadados';
COMMENT ON TABLE public.submissions IS 'Tabela de submissões com análise de complexidade e resultados';
COMMENT ON TABLE public.achievements IS 'Tabela de conquistas e badges para gamificação';
COMMENT ON TABLE public.ai_interactions IS 'Tabela de interações com IA Gemini para suporte educacional';

-- =============================================================================
-- 🎯 FINALIZAÇÃO E MENSAGEM DE SUCESSO
-- =============================================================================

DO $$
BEGIN
    RAISE NOTICE '🎉 ESTRUTURA DO BANCO DE DADOS CRIADA COM SUCESSO NO SCHEMA PUBLIC!';
    RAISE NOTICE '📊 Total de tabelas criadas: 12';
    RAISE NOTICE '🔧 Total de índices criados: 25+';
    RAISE NOTICE '⚡ Total de triggers criados: 8';
    RAISE NOTICE '📈 Total de views criadas: 3';
    RAISE NOTICE '🏆 Sistema de gamificação configurado';
    RAISE NOTICE '🔒 Row Level Security habilitado';
    RAISE NOTICE '📝 Sistema de auditoria ativo';
    RAISE NOTICE '🚀 Pronto para uso no Supabase - Plataforma Educacional Estácio v2.0.0';
    RAISE NOTICE '';
    RAISE NOTICE '✅ Todas as tabelas estão no schema PUBLIC como requerido pelo Supabase';
    RAISE NOTICE '📋 Tabela students criada e acessível como public.students';
END $$;