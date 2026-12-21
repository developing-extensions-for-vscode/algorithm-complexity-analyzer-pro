# 🗄️ Estrutura do Banco de Dados - Plataforma Educacional Estácio

## 📋 Visão Geral

Esta pasta contém a estrutura completa do banco de dados PostgreSQL/Supabase para a **Plataforma Educacional Estácio** integrada à extensão VS Code Algorithm Complexity Analyzer.

## 📁 Arquivos Incluídos

### 🏗️ `supabase_educational_schema.sql`
**Arquivo principal** contendo toda a estrutura do banco de dados:

- **12 Tabelas principais** com relacionamentos complexos
- **25+ Índices otimizados** para performance
- **8 Triggers automáticos** para manutenção de dados
- **3 Views especializadas** para relatórios
- **Row Level Security (RLS)** configurado
- **Sistema de auditoria completo**
- **Funções de manutenção automatizada**

### 📊 `migration_and_sample_data.sql`
**Scripts de migração e dados de exemplo**:

- **Dados de teste** para desenvolvimento
- **Scripts de migração** para atualizações
- **Funções de limpeza** e manutenção
- **Queries úteis** para análise
- **Views de monitoramento** do sistema

### 📖 `README.md`
Este arquivo com documentação completa.

## 🏛️ Arquitetura do Banco de Dados

### 📊 Schemas Organizacionais

```sql
🔹 educational     -- Dados principais da plataforma
🔹 audit          -- Logs e auditoria do sistema
🔹 system_config  -- Configurações e parâmetros
```

### 🗂️ Estrutura de Tabelas

#### 👥 **Gestão de Usuários**
```
students          -- Estudantes com gamificação
teachers          -- Professores e administradores
student_achievements -- Conquistas dos alunos
achievements      -- Definições de badges/conquistas
```

#### 📚 **Sistema Educacional**
```
activities        -- Exercícios e atividades
submissions       -- Soluções enviadas pelos alunos
learning_resources -- Materiais educacionais
resource_ratings  -- Avaliações dos recursos
```

#### 🤖 **Inteligência Artificial**
```
ai_interactions   -- Conversas com Gemini AI
```

#### 📈 **Análise e Relatórios**
```
student_statistics -- Estatísticas de performance
activity_logs     -- Auditoria completa do sistema
```

#### ⚙️ **Configuração**
```
settings          -- Configurações do sistema
```

## 🔗 Relacionamentos Principais

```mermaid
graph TD
    A[Students] --> B[Submissions]
    C[Activities] --> B
    D[Teachers] --> C
    A --> E[Student_Achievements]
    F[Achievements] --> E
    A --> G[AI_Interactions]
    C --> G
    A --> H[Student_Statistics]
    I[Learning_Resources] --> J[Resource_Ratings]
    A --> J
```

## 🚀 Como Usar

### 1. **Configuração Inicial**

```bash
# 1. Acesse seu projeto Supabase
# 2. Vá para SQL Editor
# 3. Execute o arquivo principal:
```

```sql
-- Executar primeiro: estrutura completa
\i supabase_educational_schema.sql
```

### 2. **Dados de Exemplo (Desenvolvimento)**

```sql
-- Executar segundo: dados de teste
\i migration_and_sample_data.sql
```

### 3. **Verificação da Instalação**

```sql
-- Verificar saúde do sistema
SELECT * FROM educational.system_health;

-- Ver estudantes de exemplo
SELECT * FROM educational.student_dashboard LIMIT 5;

-- Verificar atividades
SELECT title, difficulty, category FROM educational.activities;
```

## 🔧 Funcionalidades Avançadas

### 📊 **Sistema de Gamificação**

```sql
-- Níveis automáticos baseados em pontos
Iniciante    (0-49 pontos)
Básico       (50-199 pontos)
Intermediário (200-499 pontos)
Avançado     (500-999 pontos)
Expert       (1000+ pontos)
```

### 🏆 **Conquistas Configuradas**

- 🎯 **Primeiro Passo** - Complete sua primeira atividade
- ⚡ **Algoritmo Eficiente** - Obtenha 100 pontos
- 🏃‍♂️ **Maratonista** - Complete 10 atividades
- 🧠 **Expert em Complexidade** - 5 análises corretas consecutivas
- 📚 **Estudante Dedicado** - 10+ horas de estudo
- 🚀 **Velocista** - Complete atividade em < 5 minutos

### 🤖 **Integração com IA**

```sql
-- Tipos de interação suportados
- general_help           -- Ajuda geral
- complexity_explanation -- Explicações de complexidade
- algorithm_guidance     -- Orientação sobre algoritmos
- debugging_help         -- Ajuda para debug
- optimization_tips      -- Dicas de otimização
```

### 🔒 **Segurança e Auditoria**

- **Row Level Security (RLS)** habilitado
- **Auditoria completa** de todas as operações
- **Triggers automáticos** para consistência
- **Validações rigorosas** em todas as tabelas
- **Índices otimizados** para performance

## 📈 Views e Relatórios

### 🎯 **Dashboards Disponíveis**

```sql
-- Dashboard do estudante
SELECT * FROM educational.student_dashboard WHERE id = 'student_id';

-- Dashboard do professor
SELECT * FROM educational.teacher_dashboard;

-- Análise de performance por categoria
SELECT * FROM educational.performance_by_category;

-- Ranking da turma
SELECT * FROM educational.student_ranking LIMIT 10;

-- Análise de dificuldade das atividades
SELECT * FROM educational.activity_difficulty_analysis;
```

### 📊 **Queries Úteis**

```sql
-- Estudantes mais ativos
SELECT name, total_points, completed_activities
FROM educational.students
ORDER BY last_activity DESC;

-- Atividades com maior taxa de erro
SELECT title, (100 - completion_rate) as error_rate
FROM educational.activities
ORDER BY completion_rate ASC;

-- Performance por linguagem de programação
SELECT language, AVG(score) as avg_score, COUNT(*) as submissions
FROM educational.submissions
WHERE status = 'graded'
GROUP BY language;
```

## 🔧 Manutenção e Administração

### 🧹 **Scripts de Limpeza**

```sql
-- Limpar dados antigos (executar mensalmente)
SELECT cleanup_old_data();

-- Recalcular todas as estatísticas
SELECT recalculate_all_statistics();

-- Limpar dados de desenvolvimento
SELECT clean_development_data();
```

### 📊 **Monitoramento**

```sql
-- Verificar saúde do sistema
SELECT * FROM educational.system_health;

-- Ver logs de auditoria recentes
SELECT * FROM audit.activity_logs
ORDER BY created_at DESC LIMIT 20;

-- Estatísticas de uso da IA
SELECT
    interaction_type,
    COUNT(*) as total,
    AVG(response_time_ms) as avg_response_time
FROM educational.ai_interactions
GROUP BY interaction_type;
```

## 🚀 Migração e Atualizações

### 📦 **Sistema de Versioning**

```sql
-- Verificar versão atual
SELECT value FROM system_config.settings
WHERE key = 'system.migration_version';

-- Executar migração para nova versão
SELECT migrate_to_v131();
```

### 🔄 **Backup e Restore**

```sql
-- Backup das configurações
SELECT key, value FROM system_config.settings;

-- Backup dos dados essenciais
SELECT * FROM educational.students;
SELECT * FROM educational.activities;
SELECT * FROM educational.submissions;
```

## 🎯 Configurações Importantes

### 🔑 **Credenciais Padrão**

```javascript
// Chave de acesso dos estudantes Estácio
const STUDENT_ACCESS_KEY = "<chave-de-acesso>";

// Credenciais do professor
const TEACHER_EMAIL = "professor@exemplo.com";
const TEACHER_PASSWORD = "<senha>";
```

### ⚙️ **Configurações do Sistema**

```sql
-- Ver todas as configurações
SELECT * FROM system_config.settings;

-- Atualizar configuração
UPDATE system_config.settings
SET value = '"new_value"'
WHERE key = 'config_key';
```

## 🆘 Solução de Problemas

### ❗ **Problemas Comuns**

1. **Erro de permissão RLS**
   ```sql
   -- Verificar políticas de segurança
   SELECT * FROM pg_policies WHERE tablename = 'students';
   ```

2. **Performance lenta**
   ```sql
   -- Verificar índices
   SELECT * FROM pg_indexes WHERE tablename = 'submissions';

   -- Recriar estatísticas
   ANALYZE educational.submissions;
   ```

3. **Dados inconsistentes**
   ```sql
   -- Recalcular estatísticas
   SELECT recalculate_all_statistics();
   ```

### 🔍 **Debug e Diagnóstico**

```sql
-- Ver últimas operações
SELECT * FROM audit.activity_logs
WHERE table_name = 'students'
ORDER BY created_at DESC LIMIT 10;

-- Verificar integridade referencial
SELECT
    conname as constraint_name,
    conrelid::regclass as table_name,
    confrelid::regclass as referenced_table
FROM pg_constraint
WHERE contype = 'f';
```

## 📞 Suporte

Para dúvidas sobre a estrutura do banco de dados:

1. **Consulte os comentários** nos arquivos SQL
2. **Execute as views de monitoramento** para diagnóstico
3. **Verifique os logs de auditoria** para rastrear problemas
4. **Use as funções de manutenção** para limpeza automática

---

## 🏆 Características Técnicas

- ✅ **PostgreSQL 13+** compatível
- ✅ **Supabase** totalmente integrado
- ✅ **Row Level Security** habilitado
- ✅ **Triggers automáticos** para consistência
- ✅ **Índices otimizados** para performance
- ✅ **Sistema de auditoria** completo
- ✅ **Gamificação** avançada
- ✅ **Integração IA** nativa
- ✅ **Relatórios** automatizados
- ✅ **Backup/Recovery** simplificado

**Estrutura criada para suportar milhares de estudantes e atividades com performance otimizada! 🚀**