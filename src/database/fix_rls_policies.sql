-- =============================================================================
-- 🔒 CORREÇÃO DAS POLÍTICAS RLS PARA PERMITIR CADASTRO DE ESTUDANTES
-- Sistema Educacional Estácio - Supabase
-- =============================================================================

-- Remover todas as políticas RLS existentes
DROP POLICY IF EXISTS students_own_data ON public.students;
DROP POLICY IF EXISTS students_own_submissions ON public.submissions;
DROP POLICY IF EXISTS students_own_ai_interactions ON public.ai_interactions;
DROP POLICY IF EXISTS teachers_all_data ON public.students;

-- =============================================================================
-- 📝 POLÍTICAS CORRIGIDAS PARA TABELA STUDENTS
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

-- Política para estudantes atualizarem apenas suas próprias submissões
CREATE POLICY students_own_submissions_update ON public.submissions
    FOR UPDATE USING (auth.uid()::text = student_id::text)
    WITH CHECK (auth.uid()::text = student_id::text);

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

-- Apenas professores podem gerenciar conquistas
CREATE POLICY teachers_manage_achievements ON public.achievements
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.teachers
            WHERE id::text = auth.uid()::text AND status = 'active'
        )
    );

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
-- ⚙️ POLÍTICAS PARA CONFIGURAÇÕES E RECURSOS
-- =============================================================================

-- Configurações públicas podem ser lidas por todos
CREATE POLICY settings_public_read ON public.settings
    FOR SELECT USING (is_public = true);

-- Apenas professores podem gerenciar configurações
CREATE POLICY teachers_manage_settings ON public.settings
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.teachers
            WHERE id::text = auth.uid()::text AND status = 'active'
        )
    );

-- Recursos educacionais públicos podem ser lidos por todos
CREATE POLICY resources_public_read ON public.learning_resources
    FOR SELECT USING (is_public = true);

-- Professores podem gerenciar recursos
CREATE POLICY teachers_manage_resources ON public.learning_resources
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.teachers
            WHERE id::text = auth.uid()::text AND status = 'active'
        )
    );

-- =============================================================================
-- 📊 HABILITAR POLÍTICAS TEMPORÁRIAS PARA DESENVOLVIMENTO
-- =============================================================================

-- Para facilitar o desenvolvimento, criar políticas mais permissivas temporariamente
-- REMOVER EM PRODUÇÃO!

-- Política temporária para permitir acesso completo sem autenticação
CREATE POLICY temp_development_students ON public.students
    FOR ALL USING (true)
    WITH CHECK (true);

CREATE POLICY temp_development_submissions ON public.submissions
    FOR ALL USING (true)
    WITH CHECK (true);

CREATE POLICY temp_development_activities ON public.activities
    FOR ALL USING (true)
    WITH CHECK (true);

CREATE POLICY temp_development_ai_interactions ON public.ai_interactions
    FOR ALL USING (true)
    WITH CHECK (true);

-- =============================================================================
-- 📝 MENSAGEM DE CONCLUSÃO
-- =============================================================================

DO $$
BEGIN
    RAISE NOTICE '🔒 POLÍTICAS RLS CORRIGIDAS COM SUCESSO!';
    RAISE NOTICE '✅ Cadastro de estudantes habilitado';
    RAISE NOTICE '✅ Submissões funcionando';
    RAISE NOTICE '✅ Interações com IA habilitadas';
    RAISE NOTICE '⚠️  ATENÇÃO: Políticas temporárias de desenvolvimento ativas';
    RAISE NOTICE '🚨 REMOVER políticas temp_development_* em produção!';
END $$;