/**
 * AdvancedOptimizationPanel - Painel super avançado para exibir análise de otimização
 *
 * Este painel exibe:
 * 1. Análise super completa de performance
 * 2. Múltiplas estratégias de otimização
 * 3. Redução de complexidade polinomial
 * 4. Comparação de trade-offs
 * 5. Benchmark comparativo
 * 6. Recomendação final com código otimizado
 */
class AdvancedOptimizationPanel {
    static getHTML(analysisResult, originalCode, language) {
        // Verificar se os parâmetros são válidos
        if (!analysisResult || !analysisResult.analysis) {
            return this.getErrorHTML('Resultado da análise não disponível');
        }

        // Garantir que originalCode seja uma string válida
        const safeOriginalCode = (originalCode && typeof originalCode === 'string') ? originalCode : '// Código original não disponível';

        const analysis = analysisResult.analysis;
        const metadata = analysisResult.metadata;

        return `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>⚡ Análise Super Completa de Otimização - Google Gemini AI</title>
    ${this.getCSS()}
</head>
<body>
    <div class="container">
        ${this.getHeader(metadata)}
        ${this.getNavigationTabs()}

        <div class="tab-content">
            ${this.getOverviewTab(analysis)}
            ${this.getInitialAnalysisTab(analysis.initial)}
            ${this.getBottlenecksTab(analysis.bottlenecks)}
            ${this.getStrategiesTab(analysis.strategies)}
            ${this.getOptimizationsTab(analysis.optimizations)}
            ${this.getTradeoffsTab(analysis.tradeoffs)}
            ${this.getBenchmarkTab(analysis.benchmarks)}
            ${this.getRecommendationTab(analysis.recommendation, safeOriginalCode, language)}
        </div>
    </div>

    ${this.getJavaScript()}
</body>
</html>`;
    }

    static getCSS() {
        return `
<style>
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    body {
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        min-height: 100vh;
        color: #333;
    }

    .container {
        max-width: 1400px;
        margin: 0 auto;
        padding: 20px;
        background: rgba(255, 255, 255, 0.95);
        border-radius: 20px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        margin-top: 20px;
        margin-bottom: 20px;
    }

    .header {
        text-align: center;
        margin-bottom: 30px;
        padding: 30px;
        background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
        border-radius: 15px;
        color: white;
        position: relative;
        overflow: hidden;
    }

    .header::before {
        content: '';
        position: absolute;
        top: -50%;
        left: -50%;
        width: 200%;
        height: 200%;
        background: linear-gradient(45deg, transparent, rgba(255,255,255,0.1), transparent);
        animation: shine 3s infinite;
    }

    @keyframes shine {
        0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
        50% { transform: translateX(100%) translateY(100%) rotate(45deg); }
        100% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
    }

    .header h1 {
        font-size: 2.5rem;
        margin-bottom: 10px;
        position: relative;
        z-index: 1;
    }

    .header .subtitle {
        font-size: 1.2rem;
        opacity: 0.9;
        position: relative;
        z-index: 1;
    }

    .metadata {
        display: flex;
        justify-content: center;
        gap: 30px;
        margin-top: 20px;
        position: relative;
        z-index: 1;
    }

    .metadata-item {
        text-align: center;
        padding: 10px 20px;
        background: rgba(255, 255, 255, 0.2);
        border-radius: 10px;
        backdrop-filter: blur(10px);
    }

    .metadata-label {
        font-size: 0.9rem;
        opacity: 0.8;
    }

    .metadata-value {
        font-size: 1.1rem;
        font-weight: bold;
        margin-top: 5px;
    }

    .nav-tabs {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
        margin-bottom: 30px;
        background: #f8f9fa;
        padding: 10px;
        border-radius: 15px;
        overflow-x: auto;
    }

    .nav-tab {
        padding: 12px 20px;
        background: white;
        border: none;
        border-radius: 10px;
        cursor: pointer;
        font-weight: 600;
        transition: all 0.3s ease;
        white-space: nowrap;
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 0.9rem;
    }

    .nav-tab:hover {
        background: #e3f2fd;
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .nav-tab.active {
        background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
        color: white;
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(79, 172, 254, 0.4);
    }

    .tab-panel {
        display: none;
        animation: fadeIn 0.4s ease-in-out;
    }

    .tab-panel.active {
        display: block;
    }

    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }

    .section {
        background: white;
        border-radius: 15px;
        padding: 25px;
        margin-bottom: 25px;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
        border-left: 5px solid #4facfe;
    }

    .section-title {
        font-size: 1.4rem;
        margin-bottom: 20px;
        color: #2c3e50;
        display: flex;
        align-items: center;
        gap: 10px;
    }

    .complexity-badge {
        display: inline-block;
        padding: 6px 12px;
        border-radius: 20px;
        font-weight: bold;
        font-size: 0.9rem;
        margin: 0 5px;
    }

    .O1 { background: #e8f5e8; color: #2e7d32; }
    .Ologn { background: #f3e5f5; color: #7b1fa2; }
    .On { background: #fff3e0; color: #f57c00; }
    .Onlogn { background: #ffebee; color: #c62828; }
    .On2 { background: #ffebee; color: #d32f2f; }
    .On3 { background: #fce4ec; color: #880e4f; }
    .O2n { background: #f3e5f5; color: #4a148c; }

    .strategy-card {
        background: #f8f9fa;
        border-radius: 12px;
        padding: 20px;
        margin-bottom: 20px;
        border-left: 4px solid #4facfe;
        transition: all 0.3s ease;
    }

    .strategy-card:hover {
        transform: translateY(-3px);
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
    }

    .strategy-header {
        display: flex;
        justify-content: between;
        align-items: center;
        margin-bottom: 15px;
    }

    .strategy-name {
        font-size: 1.2rem;
        font-weight: bold;
        color: #2c3e50;
    }

    .difficulty-badge {
        padding: 4px 8px;
        border-radius: 12px;
        font-size: 0.8rem;
        font-weight: bold;
    }

    .easy { background: #e8f5e8; color: #2e7d32; }
    .medium { background: #fff3e0; color: #f57c00; }
    .hard { background: #ffebee; color: #c62828; }
    .expert { background: #f3e5f5; color: #7b1fa2; }

    .optimization-comparison {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 20px;
        margin-top: 20px;
    }

    .optimization-card {
        background: white;
        border-radius: 12px;
        padding: 20px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        border-top: 4px solid #4facfe;
    }

    .code-section {
        background: #1e1e1e;
        color: #d4d4d4;
        padding: 20px;
        border-radius: 8px;
        font-family: 'Courier New', monospace;
        font-size: 0.9rem;
        line-height: 1.5;
        overflow-x: auto;
        margin: 15px 0;
        position: relative;
    }

    .code-section::before {
        content: attr(data-language);
        position: absolute;
        top: 10px;
        right: 15px;
        background: #4facfe;
        color: white;
        padding: 4px 8px;
        border-radius: 4px;
        font-size: 0.7rem;
        font-weight: bold;
    }

    .benchmark-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 20px;
        margin-top: 20px;
    }

    .benchmark-card {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 20px;
        border-radius: 12px;
        text-align: center;
    }

    .benchmark-value {
        font-size: 2rem;
        font-weight: bold;
        margin: 10px 0;
    }

    .benchmark-label {
        opacity: 0.9;
        font-size: 0.9rem;
    }

    .improvement-bar {
        background: #e0e0e0;
        height: 8px;
        border-radius: 4px;
        margin: 10px 0;
        overflow: hidden;
    }

    .improvement-fill {
        height: 100%;
        background: linear-gradient(90deg, #4facfe, #00f2fe);
        border-radius: 4px;
        transition: width 1s ease;
    }

    .recommendation-section {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border-radius: 15px;
        padding: 30px;
        margin-top: 20px;
    }

    .recommendation-title {
        font-size: 1.8rem;
        margin-bottom: 20px;
        text-align: center;
    }

    .benefits-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 15px;
        margin: 20px 0;
    }

    .benefit-item {
        background: rgba(255, 255, 255, 0.1);
        padding: 15px;
        border-radius: 10px;
        backdrop-filter: blur(10px);
    }

    .next-steps {
        background: rgba(255, 255, 255, 0.1);
        padding: 20px;
        border-radius: 10px;
        margin-top: 20px;
    }

    .step {
        margin: 10px 0;
        padding-left: 25px;
        position: relative;
    }

    .step::before {
        content: counter(step-counter);
        counter-increment: step-counter;
        position: absolute;
        left: 0;
        background: #4facfe;
        color: white;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.8rem;
        font-weight: bold;
    }

    .next-steps {
        counter-reset: step-counter;
    }

    .bottleneck-item {
        background: #fff3cd;
        border: 1px solid #ffeaa7;
        border-radius: 8px;
        padding: 15px;
        margin: 10px 0;
        border-left: 4px solid #f39c12;
    }

    .critical { border-left-color: #e74c3c; background: #ffebee; }
    .high { border-left-color: #f39c12; background: #fff3cd; }
    .medium { border-left-color: #3498db; background: #e3f2fd; }
    .low { border-left-color: #27ae60; background: #e8f5e8; }

    .priority-badge {
        padding: 4px 8px;
        border-radius: 12px;
        font-size: 0.8rem;
        font-weight: bold;
        margin-left: 10px;
    }

    .priority-critical { background: #ffebee; color: #c62828; }
    .priority-high { background: #fff3e0; color: #f57c00; }
    .priority-medium { background: #e3f2fd; color: #1976d2; }
    .priority-low { background: #e8f5e8; color: #2e7d32; }

    .tradeoff-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 20px;
        margin-top: 20px;
    }

    .tradeoff-card {
        background: white;
        border-radius: 12px;
        padding: 20px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    }

    .pros-cons {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 15px;
        margin-top: 15px;
    }

    .pros, .cons {
        padding: 15px;
        border-radius: 8px;
    }

    .pros {
        background: #e8f5e8;
        border-left: 4px solid #27ae60;
    }

    .cons {
        background: #ffebee;
        border-left: 4px solid #e74c3c;
    }

    .ranking-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 10px 15px;
        margin: 5px 0;
        background: #f8f9fa;
        border-radius: 8px;
        border-left: 4px solid #4facfe;
    }

    .rank-number {
        background: #4facfe;
        color: white;
        width: 25px;
        height: 25px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        font-size: 0.9rem;
    }

    .loading {
        text-align: center;
        padding: 40px;
    }

    .spinner {
        border: 4px solid #f3f3f3;
        border-top: 4px solid #4facfe;
        border-radius: 50%;
        width: 40px;
        height: 40px;
        animation: spin 1s linear infinite;
        margin: 0 auto 20px;
    }

    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }

    .confidence-meter {
        background: #e0e0e0;
        height: 20px;
        border-radius: 10px;
        overflow: hidden;
        margin: 10px 0;
    }

    .confidence-fill {
        height: 100%;
        background: linear-gradient(90deg, #4facfe, #00f2fe);
        border-radius: 10px;
        transition: width 1s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: bold;
        font-size: 0.8rem;
    }

    .overview-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 20px;
        margin-top: 20px;
    }

    .overview-card {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 25px;
        border-radius: 15px;
        text-align: center;
        position: relative;
        overflow: hidden;
    }

    .overview-card::before {
        content: '';
        position: absolute;
        top: -50%;
        left: -50%;
        width: 200%;
        height: 200%;
        background: linear-gradient(45deg, transparent, rgba(255,255,255,0.1), transparent);
        animation: cardShine 4s infinite;
    }

    @keyframes cardShine {
        0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
        50% { transform: translateX(100%) translateY(100%) rotate(45deg); }
        100% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
    }

    .overview-icon {
        font-size: 2.5rem;
        margin-bottom: 15px;
        position: relative;
        z-index: 1;
    }

    .overview-title {
        font-size: 1.2rem;
        margin-bottom: 10px;
        position: relative;
        z-index: 1;
    }

    .overview-value {
        font-size: 1.8rem;
        font-weight: bold;
        position: relative;
        z-index: 1;
    }

    .overview-description {
        font-size: 0.9rem;
        opacity: 0.9;
        margin-top: 10px;
        position: relative;
        z-index: 1;
    }

    @media (max-width: 768px) {
        .container {
            margin: 10px;
            padding: 15px;
        }

        .header h1 {
            font-size: 2rem;
        }

        .metadata {
            flex-direction: column;
            gap: 15px;
        }

        .nav-tabs {
            flex-direction: column;
        }

        .optimization-comparison,
        .benchmark-grid,
        .tradeoff-grid,
        .overview-grid {
            grid-template-columns: 1fr;
        }

        .pros-cons {
            grid-template-columns: 1fr;
        }
    }

    .alert {
        padding: 15px 20px;
        border-radius: 8px;
        margin: 15px 0;
        border-left: 4px solid;
    }

    .alert-info {
        background: #e3f2fd;
        border-color: #2196f3;
        color: #1565c0;
    }

    .alert-warning {
        background: #fff3e0;
        border-color: #ff9800;
        color: #e65100;
    }

    .alert-success {
        background: #e8f5e8;
        border-color: #4caf50;
        color: #2e7d32;
    }

    .tooltip {
        position: relative;
        cursor: help;
    }

    .tooltip::after {
        content: attr(data-tooltip);
        position: absolute;
        bottom: 125%;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 8px 12px;
        border-radius: 6px;
        font-size: 0.8rem;
        white-space: nowrap;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
    }

    .tooltip:hover::after {
        opacity: 1;
        visibility: visible;
    }
</style>`;
    }

    static getHeader(metadata) {
        return `
<div class="header">
    <h1>⚡ Análise Super Completa de Otimização</h1>
    <div class="subtitle">Powered by Google Gemini AI - Redução de Complexidade Polinomial</div>
    <div class="metadata">
        <div class="metadata-item">
            <div class="metadata-label">Profundidade da Análise</div>
            <div class="metadata-value">${metadata.analysisDepth || 'Super Completa'}</div>
        </div>
        <div class="metadata-item">
            <div class="metadata-label">Chamadas API Gemini</div>
            <div class="metadata-value">${metadata.geminiApiCalls || 6}</div>
        </div>
        <div class="metadata-item">
            <div class="metadata-label">Nível de Otimização</div>
            <div class="metadata-value">${metadata.optimizationLevel || 'Polinomial'}</div>
        </div>
        <div class="metadata-item">
            <div class="metadata-label">Timestamp</div>
            <div class="metadata-value">${new Date().toLocaleTimeString('pt-BR')}</div>
        </div>
    </div>
</div>`;
    }

    static getNavigationTabs() {
        return `
<div class="nav-tabs">
    <button class="nav-tab active" onclick="showTab('overview')">
        📊 Visão Geral
    </button>
    <button class="nav-tab" onclick="showTab('initial')">
        🔍 Análise Inicial
    </button>
    <button class="nav-tab" onclick="showTab('bottlenecks')">
        🚨 Gargalos
    </button>
    <button class="nav-tab" onclick="showTab('strategies')">
        🎯 Estratégias
    </button>
    <button class="nav-tab" onclick="showTab('optimizations')">
        ⚡ Otimizações
    </button>
    <button class="nav-tab" onclick="showTab('tradeoffs')">
        ⚖️ Trade-offs
    </button>
    <button class="nav-tab" onclick="showTab('benchmark')">
        📈 Benchmark
    </button>
    <button class="nav-tab" onclick="showTab('recommendation')">
        🏆 Recomendação
    </button>
</div>`;
    }

    static getOverviewTab(analysis) {
        const currentComplexity = analysis.initial?.timeComplexity?.overall || 'O(n)';
        const targetComplexity = analysis.initial?.optimizationPotential?.targetComplexity || 'O(log n)';
        const strategiesCount = analysis.strategies?.strategies?.length || 0;
        const optimizationsCount = analysis.optimizations?.length || 0;

        return `
<div id="overview" class="tab-panel active">
    <div class="section">
        <h2 class="section-title">
            📊 Visão Geral da Análise
        </h2>

        <div class="overview-grid">
            <div class="overview-card">
                <div class="overview-icon">🎯</div>
                <div class="overview-title">Complexidade Atual</div>
                <div class="overview-value">${currentComplexity}</div>
                <div class="overview-description">Complexidade detectada no código original</div>
            </div>

            <div class="overview-card">
                <div class="overview-icon">⚡</div>
                <div class="overview-title">Complexidade Alvo</div>
                <div class="overview-value">${targetComplexity}</div>
                <div class="overview-description">Complexidade após otimização polinomial</div>
            </div>

            <div class="overview-card">
                <div class="overview-icon">🔧</div>
                <div class="overview-title">Estratégias Geradas</div>
                <div class="overview-value">${strategiesCount}</div>
                <div class="overview-description">Estratégias de otimização identificadas</div>
            </div>

            <div class="overview-card">
                <div class="overview-icon">🚀</div>
                <div class="overview-title">Otimizações Implementadas</div>
                <div class="overview-value">${optimizationsCount}</div>
                <div class="overview-description">Versões otimizadas do código criadas</div>
            </div>
        </div>

        <div class="alert alert-info">
            <strong>💡 Sobre esta Análise:</strong> Esta é uma análise super completa utilizando Google Gemini AI
            para identificar e implementar otimizações que reduzem a complexidade polinomial do seu código.
            Cada etapa foi processada com inteligência artificial para garantir as melhores recomendações.
        </div>
    </div>
</div>`;
    }

    static getInitialAnalysisTab(initialAnalysis) {
        if (!initialAnalysis) {
            return `
<div id="initial" class="tab-panel">
    <div class="section">
        <h2 class="section-title">🔍 Análise Inicial</h2>
        <div class="alert alert-warning">
            Análise inicial não disponível. Verifique a conexão com a API Gemini.
        </div>
    </div>
</div>`;
        }

        const timeComplexity = initialAnalysis.timeComplexity || {};
        const spaceComplexity = initialAnalysis.spaceComplexity || {};
        const optimization = initialAnalysis.optimizationPotential || {};

        return `
<div id="initial" class="tab-panel">
    <div class="section">
        <h2 class="section-title">🔍 Análise Inicial de Complexidade</h2>

        <div class="optimization-comparison">
            <div class="optimization-card">
                <h3>⏱️ Complexidade Temporal</h3>
                <div class="complexity-badge ${this.getComplexityClass(timeComplexity.overall)}">
                    ${timeComplexity.overall || 'N/A'}
                </div>
                <p><strong>Melhor Caso:</strong> ${timeComplexity.bestCase || 'N/A'}</p>
                <p><strong>Caso Médio:</strong> ${timeComplexity.averageCase || 'N/A'}</p>
                <p><strong>Pior Caso:</strong> ${timeComplexity.worstCase || 'N/A'}</p>
                <p class="mt-2">${timeComplexity.explanation || ''}</p>
            </div>

            <div class="optimization-card">
                <h3>💾 Complexidade Espacial</h3>
                <div class="complexity-badge ${this.getComplexityClass(spaceComplexity.overall)}">
                    ${spaceComplexity.overall || 'N/A'}
                </div>
                <p><strong>Espaço Auxiliar:</strong> ${spaceComplexity.auxiliary || 'N/A'}</p>
                <p class="mt-2">${spaceComplexity.explanation || ''}</p>
            </div>
        </div>

        <div class="section">
            <h3>🎯 Potencial de Otimização</h3>
            <div class="optimization-comparison">
                <div class="optimization-card">
                    <h4>Nível Atual</h4>
                    <div class="confidence-meter">
                        <div class="confidence-fill" style="width: ${(optimization.currentLevel || 5) * 10}%">
                            ${optimization.currentLevel || 5}/10
                        </div>
                    </div>
                </div>
                <div class="optimization-card">
                    <h4>Potencial Após Otimização</h4>
                    <div class="confidence-meter">
                        <div class="confidence-fill" style="width: ${(optimization.potentialLevel || 8) * 10}%">
                            ${optimization.potentialLevel || 8}/10
                        </div>
                    </div>
                </div>
            </div>

            <div class="alert alert-success">
                <strong>🎯 Complexidade Alvo:</strong> ${optimization.targetComplexity || 'O(n log n)'}
                <br>
                <strong>🔄 Redução Possível:</strong> ${optimization.complexityReductionPossible === 'sim' ? '✅ Sim' : '❌ Não'}
            </div>
        </div>
    </div>
</div>`;
    }

    static getBottlenecksTab(bottlenecks) {
        if (!bottlenecks) {
            return `
<div id="bottlenecks" class="tab-panel">
    <div class="section">
        <h2 class="section-title">🚨 Análise de Gargalos</h2>
        <div class="alert alert-warning">
            Análise de gargalos não disponível. Verifique a conexão com a API Gemini.
        </div>
    </div>
</div>`;
        }

        const criticalBottlenecks = bottlenecks.criticalBottlenecks || [];
        const assessment = bottlenecks.overallAssessment || {};

        return `
<div id="bottlenecks" class="tab-panel">
    <div class="section">
        <h2 class="section-title">🚨 Gargalos de Performance Identificados</h2>

        <div class="overview-grid">
            <div class="overview-card">
                <div class="overview-icon">📊</div>
                <div class="overview-title">Performance Atual</div>
                <div class="overview-value">${assessment.performanceRating || 5}/10</div>
                <div class="overview-description">Avaliação geral da performance</div>
            </div>

            <div class="overview-card">
                <div class="overview-icon">⚠️</div>
                <div class="overview-title">Prioridade de Otimização</div>
                <div class="overview-value">${this.translatePriority(assessment.optimizationPriority)}</div>
                <div class="overview-description">Urgência para otimizar</div>
            </div>
        </div>

        <div class="section">
            <h3>🔍 Gargalos Críticos Identificados</h3>
            ${criticalBottlenecks.map(bottleneck => `
                <div class="bottleneck-item ${bottleneck.priority || 'medium'}">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <strong>${bottleneck.issue || 'Gargalo identificado'}</strong>
                        <span class="priority-badge priority-${bottleneck.priority || 'medium'}">
                            ${this.translatePriority(bottleneck.priority)}
                        </span>
                    </div>
                    <p><strong>Localização:</strong> ${bottleneck.location || bottleneck.codeSection || 'N/A'}</p>
                    <p><strong>Complexidade:</strong>
                        <span class="complexity-badge ${this.getComplexityClass(bottleneck.complexity)}">
                            ${bottleneck.complexity || 'N/A'}
                        </span>
                    </p>
                    <p><strong>Impacto:</strong> ${bottleneck.impact || 'N/A'}</p>
                    ${bottleneck.solutionHint ? `<p><strong>💡 Dica de Solução:</strong> ${bottleneck.solutionHint}</p>` : ''}
                </div>
            `).join('')}
        </div>

        ${bottlenecks.loopAnalysis && bottlenecks.loopAnalysis.length > 0 ? `
        <div class="section">
            <h3>🔄 Análise de Loops</h3>
            ${bottlenecks.loopAnalysis.map(loop => `
                <div class="optimization-card">
                    <h4>${loop.type || 'Loop'} (Nível ${loop.nesting || 1})</h4>
                    <p><strong>Complexidade:</strong>
                        <span class="complexity-badge ${this.getComplexityClass(loop.complexity)}">
                            ${loop.complexity || 'N/A'}
                        </span>
                    </p>
                    <p><strong>Otimizável:</strong> ${loop.isOptimizable === 'sim' ? '✅ Sim' : '❌ Não'}</p>
                    ${loop.optimizationStrategy ? `<p><strong>Estratégia:</strong> ${loop.optimizationStrategy}</p>` : ''}
                </div>
            `).join('')}
        </div>
        ` : ''}
    </div>
</div>`;
    }

    static getStrategiesTab(strategies) {
        if (!strategies || !strategies.strategies) {
            return `
<div id="strategies" class="tab-panel">
    <div class="section">
        <h2 class="section-title">🎯 Estratégias de Otimização</h2>
        <div class="alert alert-warning">
            Estratégias de otimização não disponíveis. Verifique a conexão com a API Gemini.
        </div>
    </div>
</div>`;
        }

        return `
<div id="strategies" class="tab-panel">
    <div class="section">
        <h2 class="section-title">🎯 Estratégias de Otimização Geradas</h2>

        <div class="alert alert-info">
            <strong>🏆 Melhor Estratégia:</strong> ${strategies.bestStrategy || 'N/A'}
            <br>
            <strong>📝 Justificativa:</strong> ${strategies.reasoning || 'N/A'}
        </div>

        ${strategies.strategies.map((strategy, index) => `
            <div class="strategy-card">
                <div class="strategy-header">
                    <div>
                        <div class="strategy-name">${strategy.name || `Estratégia ${index + 1}`}</div>
                        <div style="margin-top: 5px;">
                            <span class="difficulty-badge ${strategy.difficulty || 'medium'}">
                                ${this.translateDifficulty(strategy.difficulty)}
                            </span>
                            <span style="margin-left: 10px;">
                                Aplicabilidade: ${strategy.applicability || 'N/A'}/10
                            </span>
                        </div>
                    </div>
                </div>

                <p><strong>Descrição:</strong> ${strategy.description || 'N/A'}</p>

                <div class="optimization-comparison" style="margin-top: 15px;">
                    <div>
                        <strong>Complexidade:</strong>
                        <span class="complexity-badge ${this.getComplexityClass(strategy.currentComplexity)}">
                            ${strategy.currentComplexity || 'N/A'}
                        </span>
                        →
                        <span class="complexity-badge ${this.getComplexityClass(strategy.targetComplexity)}">
                            ${strategy.targetComplexity || 'N/A'}
                        </span>
                    </div>
                    <div>
                        <strong>Melhoria Estimada:</strong> ${strategy.estimatedImprovement || 'N/A'}
                    </div>
                </div>

                ${strategy.techniques && strategy.techniques.length > 0 ? `
                <div style="margin-top: 15px;">
                    <strong>Técnicas:</strong> ${strategy.techniques.join(', ')}
                </div>
                ` : ''}

                ${strategy.tradeoffs ? `
                <div class="pros-cons" style="margin-top: 15px;">
                    <div class="pros">
                        <strong>✅ Vantagens:</strong>
                        <ul>
                            ${(strategy.tradeoffs.pros || []).map(pro => `<li>${pro}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="cons">
                        <strong>❌ Desvantagens:</strong>
                        <ul>
                            ${(strategy.tradeoffs.cons || []).map(con => `<li>${con}</li>`).join('')}
                        </ul>
                    </div>
                </div>
                ` : ''}
            </div>
        `).join('')}

        ${strategies.polynomialReductions && strategies.polynomialReductions.length > 0 ? `
        <div class="section">
            <h3>📉 Reduções de Complexidade Polinomial Possíveis</h3>
            ${strategies.polynomialReductions.map(reduction => `
                <div class="optimization-card">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <span class="complexity-badge ${this.getComplexityClass(reduction.from)}">
                                ${reduction.from}
                            </span>
                            →
                            <span class="complexity-badge ${this.getComplexityClass(reduction.to)}">
                                ${reduction.to}
                            </span>
                        </div>
                        <div>Viabilidade: ${reduction.feasibility || 'N/A'}/10</div>
                    </div>
                    <p><strong>Método:</strong> ${reduction.method || 'N/A'}</p>
                    <p>${reduction.description || 'N/A'}</p>
                </div>
            `).join('')}
        </div>
        ` : ''}
    </div>
</div>`;
    }

    static getOptimizationsTab(optimizations) {
        if (!optimizations || optimizations.length === 0) {
            return `
<div id="optimizations" class="tab-panel">
    <div class="section">
        <h2 class="section-title">⚡ Implementações de Otimização</h2>
        <div class="alert alert-warning">
            Otimizações implementadas não disponíveis. Verifique a conexão com a API Gemini.
        </div>
    </div>
</div>`;
        }

        return `
<div id="optimizations" class="tab-panel">
    <div class="section">
        <h2 class="section-title">⚡ Código Otimizado Implementado</h2>

        ${optimizations.map((optimization, index) => `
            <div class="optimization-card">
                <h3>🚀 Otimização ${index + 1}: ${optimization.strategyId || `Strategy ${index + 1}`}</h3>

                <div class="optimization-comparison">
                    <div>
                        <strong>Complexidade:</strong>
                        <span class="complexity-badge ${this.getComplexityClass(optimization.complexity?.before)}">
                            ${optimization.complexity?.before || 'N/A'}
                        </span>
                        →
                        <span class="complexity-badge ${this.getComplexityClass(optimization.complexity?.after)}">
                            ${optimization.complexity?.after || 'N/A'}
                        </span>
                    </div>
                    <div>
                        <strong>Speedup:</strong> ${optimization.performance?.estimatedSpeedup || 'N/A'}
                    </div>
                </div>

                ${optimization.optimizedCode ? `
                <div class="code-section" data-language="optimized">
${optimization.optimizedCode}
                </div>
                ` : ''}

                ${optimization.changes && optimization.changes.length > 0 ? `
                <div style="margin-top: 20px;">
                    <h4>🔄 Principais Mudanças Implementadas:</h4>
                    ${optimization.changes.map(change => `
                        <div class="bottleneck-item low">
                            <strong>${change.section || 'Seção modificada'}</strong>
                            <p><strong>Razão:</strong> ${change.reason || 'N/A'}</p>
                            ${change.before && change.after ? `
                            <div class="pros-cons">
                                <div class="cons">
                                    <strong>Antes:</strong>
                                    <code style="background: #f8f9fa; padding: 5px; border-radius: 3px; display: block; margin-top: 5px;">
                                        ${change.before}
                                    </code>
                                </div>
                                <div class="pros">
                                    <strong>Depois:</strong>
                                    <code style="background: #f8f9fa; padding: 5px; border-radius: 3px; display: block; margin-top: 5px;">
                                        ${change.after}
                                    </code>
                                </div>
                            </div>
                            ` : ''}
                        </div>
                    `).join('')}
                </div>
                ` : ''}

                <div class="optimization-comparison" style="margin-top: 20px;">
                    <div class="optimization-card">
                        <h4>📊 Métricas de Qualidade</h4>
                        <div class="confidence-meter">
                            <div class="confidence-fill" style="width: ${(optimization.implementation?.codeQuality || 8) * 10}%">
                                Qualidade: ${optimization.implementation?.codeQuality || 8}/10
                            </div>
                        </div>
                        <div class="confidence-meter">
                            <div class="confidence-fill" style="width: ${(optimization.implementation?.maintainability || 7) * 10}%">
                                Manutenibilidade: ${optimization.implementation?.maintainability || 7}/10
                            </div>
                        </div>
                        <div class="confidence-meter">
                            <div class="confidence-fill" style="width: ${(optimization.implementation?.testability || 8) * 10}%">
                                Testabilidade: ${optimization.implementation?.testability || 8}/10
                            </div>
                        </div>
                    </div>

                    <div class="optimization-card">
                        <h4>✅ Validação</h4>
                        <p><strong>Funcionalmente Equivalente:</strong>
                            ${optimization.validation?.functionallyEquivalent === 'sim' ? '✅ Sim' : '❌ Não'}</p>
                        <p><strong>Preserva Comportamento:</strong>
                            ${optimization.validation?.preservesOriginalBehavior === 'sim' ? '✅ Sim' : '❌ Não'}</p>
                        ${optimization.validation?.potentialIssues && optimization.validation.potentialIssues.length > 0 ? `
                        <p><strong>⚠️ Problemas Potenciais:</strong></p>
                        <ul>
                            ${optimization.validation.potentialIssues.map(issue => `<li>${issue}</li>`).join('')}
                        </ul>
                        ` : ''}
                    </div>
                </div>
            </div>
        `).join('')}
    </div>
</div>`;
    }

    static getTradeoffsTab(tradeoffs) {
        if (!tradeoffs) {
            return `
<div id="tradeoffs" class="tab-panel">
    <div class="section">
        <h2 class="section-title">⚖️ Análise de Trade-offs</h2>
        <div class="alert alert-warning">
            Análise de trade-offs não disponível. Verifique a conexão com a API Gemini.
        </div>
    </div>
</div>`;
        }

        return `
<div id="tradeoffs" class="tab-panel">
    <div class="section">
        <h2 class="section-title">⚖️ Análise Comparativa de Trade-offs</h2>

        ${tradeoffs.overallRecommendation ? `
        <div class="alert alert-success">
            <strong>🏆 Recomendação Geral:</strong> ${tradeoffs.overallRecommendation.best || 'N/A'}
            <br>
            <strong>📝 Justificativa:</strong> ${tradeoffs.overallRecommendation.reasoning || 'N/A'}
            ${tradeoffs.overallRecommendation.caveats && tradeoffs.overallRecommendation.caveats.length > 0 ? `
            <br><strong>⚠️ Ressalvas:</strong> ${tradeoffs.overallRecommendation.caveats.join(', ')}
            ` : ''}
        </div>
        ` : ''}

        ${tradeoffs.dimensions ? `
        <div class="tradeoff-grid">
            <div class="tradeoff-card">
                <h3>🚀 Performance</h3>
                <div class="alert alert-info">
                    <strong>Melhor:</strong> ${tradeoffs.dimensions.performance?.best || 'N/A'}
                </div>
                <div>
                    <strong>Ranking:</strong>
                    ${(tradeoffs.dimensions.performance?.ranking || []).map((strategy, index) => `
                        <div class="ranking-item">
                            <span class="rank-number">${index + 1}</span>
                            <span>${strategy}</span>
                        </div>
                    `).join('')}
                </div>
                <p style="margin-top: 15px;">${tradeoffs.dimensions.performance?.analysis || ''}</p>
            </div>

            <div class="tradeoff-card">
                <h3>🔧 Manutenibilidade</h3>
                <div class="alert alert-info">
                    <strong>Melhor:</strong> ${tradeoffs.dimensions.maintainability?.best || 'N/A'}
                </div>
                <div>
                    <strong>Ranking:</strong>
                    ${(tradeoffs.dimensions.maintainability?.ranking || []).map((strategy, index) => `
                        <div class="ranking-item">
                            <span class="rank-number">${index + 1}</span>
                            <span>${strategy}</span>
                        </div>
                    `).join('')}
                </div>
                <p style="margin-top: 15px;">${tradeoffs.dimensions.maintainability?.analysis || ''}</p>
            </div>

            <div class="tradeoff-card">
                <h3>📖 Legibilidade</h3>
                <div class="alert alert-info">
                    <strong>Melhor:</strong> ${tradeoffs.dimensions.readability?.best || 'N/A'}
                </div>
                <div>
                    <strong>Ranking:</strong>
                    ${(tradeoffs.dimensions.readability?.ranking || []).map((strategy, index) => `
                        <div class="ranking-item">
                            <span class="rank-number">${index + 1}</span>
                            <span>${strategy}</span>
                        </div>
                    `).join('')}
                </div>
                <p style="margin-top: 15px;">${tradeoffs.dimensions.readability?.analysis || ''}</p>
            </div>

            <div class="tradeoff-card">
                <h3>💾 Uso de Memória</h3>
                <div class="alert alert-info">
                    <strong>Melhor:</strong> ${tradeoffs.dimensions.memoryUsage?.best || 'N/A'}
                </div>
                <div>
                    <strong>Ranking:</strong>
                    ${(tradeoffs.dimensions.memoryUsage?.ranking || []).map((strategy, index) => `
                        <div class="ranking-item">
                            <span class="rank-number">${index + 1}</span>
                            <span>${strategy}</span>
                        </div>
                    `).join('')}
                </div>
                <p style="margin-top: 15px;">${tradeoffs.dimensions.memoryUsage?.analysis || ''}</p>
            </div>
        </div>
        ` : ''}

        ${tradeoffs.recommendations ? `
        <div class="section">
            <h3>💡 Recomendações por Cenário</h3>
            <div class="optimization-comparison">
                <div class="optimization-card">
                    <h4>📊 Datasets Pequenos</h4>
                    <p>${tradeoffs.recommendations.forSmallDatasets || 'N/A'}</p>
                </div>
                <div class="optimization-card">
                    <h4>📈 Datasets Grandes</h4>
                    <p>${tradeoffs.recommendations.forLargeDatasets || 'N/A'}</p>
                </div>
                <div class="optimization-card">
                    <h4>🏭 Produção</h4>
                    <p>${tradeoffs.recommendations.forProduction || 'N/A'}</p>
                </div>
                <div class="optimization-card">
                    <h4>🔬 Prototipagem</h4>
                    <p>${tradeoffs.recommendations.forPrototyping || 'N/A'}</p>
                </div>
            </div>
        </div>
        ` : ''}
    </div>
</div>`;
    }

    static getBenchmarkTab(benchmarks) {
        if (!benchmarks || !benchmarks.original) {
            return `
<div id="benchmark" class="tab-panel">
    <div class="section">
        <h2 class="section-title">📈 Benchmark Comparativo</h2>
        <div class="alert alert-warning">
            Resultados de benchmark não disponíveis. Verifique a conexão com a API Gemini.
        </div>
    </div>
</div>`;
        }

        return `
<div id="benchmark" class="tab-panel">
    <div class="section">
        <h2 class="section-title">📈 Benchmark Comparativo de Performance</h2>

        <div class="benchmark-grid">
            <div class="benchmark-card">
                <div class="benchmark-label">⏱️ Tempo Original</div>
                <div class="benchmark-value">${benchmarks.original.executionTime || 1000}ms</div>
                <div class="benchmark-label">${benchmarks.original.complexity || 'O(n²)'}</div>
            </div>

            <div class="benchmark-card">
                <div class="benchmark-label">💾 Memória Original</div>
                <div class="benchmark-value">${benchmarks.original.memoryUsage || 100}MB</div>
                <div class="benchmark-label">Uso base de memória</div>
            </div>

            <div class="benchmark-card">
                <div class="benchmark-label">🔢 Operações</div>
                <div class="benchmark-value">${benchmarks.original.operations || 10000}</div>
                <div class="benchmark-label">Operações executadas</div>
            </div>
        </div>

        ${benchmarks.optimized && benchmarks.optimized.length > 0 ? `
        <div class="section">
            <h3>🚀 Resultados das Otimizações</h3>

            ${benchmarks.optimized.map((result, index) => `
                <div class="optimization-card">
                    <h4>⚡ ${result.strategyId || `Otimização ${index + 1}`}</h4>

                    <div class="benchmark-grid">
                        <div class="benchmark-card">
                            <div class="benchmark-label">⏱️ Tempo Otimizado</div>
                            <div class="benchmark-value">${result.executionTime || 500}ms</div>
                            <div class="improvement-bar">
                                <div class="improvement-fill" style="width: ${Math.min(100, (result.improvement || 2) * 20)}%"></div>
                            </div>
                            <div class="benchmark-label">${result.improvement || 2}x mais rápido</div>
                        </div>

                        <div class="benchmark-card">
                            <div class="benchmark-label">💾 Memória Otimizada</div>
                            <div class="benchmark-value">${result.memoryUsage || 80}MB</div>
                            <div class="benchmark-label">${result.complexity || 'O(n log n)'}</div>
                        </div>

                        <div class="benchmark-card">
                            <div class="benchmark-label">📊 Eficiência Geral</div>
                            <div class="benchmark-value">${result.efficiency || 8.5}/10</div>
                            <div class="confidence-meter">
                                <div class="confidence-fill" style="width: ${(result.efficiency || 8.5) * 10}%">
                                    ${result.efficiency || 8.5}/10
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
        ` : ''}

        <div class="alert alert-info">
            <strong>📝 Nota:</strong> Os benchmarks mostrados são estimativas baseadas na análise de complexidade.
            Para resultados precisos, execute testes reais com seus dados específicos.
        </div>
    </div>
</div>`;
    }

    static getRecommendationTab(recommendation, originalCode, language) {
        if (!recommendation) {
            return `
<div id="recommendation" class="tab-panel">
    <div class="section">
        <h2 class="section-title">🏆 Recomendação Final</h2>
        <div class="alert alert-warning">
            Recomendação final não disponível. Verifique a conexão com a API Gemini.
        </div>
    </div>
</div>`;
        }

        return `
<div id="recommendation" class="tab-panel">
    <div class="recommendation-section">
        <div class="recommendation-title">🏆 Recomendação Final</div>

        <div class="alert alert-success" style="background: rgba(255, 255, 255, 0.2); border-color: rgba(255, 255, 255, 0.3); color: white;">
            <strong>💡 Estratégia Recomendada:</strong> ${recommendation.recommendedStrategy || 'N/A'}
            <br><br>
            ${recommendation.recommendation || 'Recomendação não disponível'}
        </div>

        <div class="confidence-meter" style="margin: 20px 0;">
            <div class="confidence-fill" style="width: ${(recommendation.confidence || 8.5) * 10}%">
                Confiança: ${recommendation.confidence || 8.5}/10
            </div>
        </div>

        ${recommendation.benefits && recommendation.benefits.length > 0 ? `
        <div>
            <h3 style="color: white; margin-bottom: 15px;">✅ Benefícios da Implementação</h3>
            <div class="benefits-grid">
                ${recommendation.benefits.map(benefit => `
                    <div class="benefit-item">
                        <strong>✅</strong> ${benefit}
                    </div>
                `).join('')}
            </div>
        </div>
        ` : ''}

        ${recommendation.nextSteps && recommendation.nextSteps.length > 0 ? `
        <div class="next-steps">
            <h3 style="color: white; margin-bottom: 15px;">🚀 Próximos Passos</h3>
            ${recommendation.nextSteps.map(step => `
                <div class="step">${step}</div>
            `).join('')}
        </div>
        ` : ''}

        <div style="margin-top: 30px; text-align: center;">
            <div style="background: rgba(255, 255, 255, 0.1); padding: 15px; border-radius: 10px; display: inline-block;">
                <strong>⚠️ Nível de Risco:</strong> ${this.translateRisk(recommendation.riskLevel || 'baixo')}
            </div>
        </div>
    </div>

    <div class="section">
        <h3>📋 Resumo da Análise</h3>
        <div class="alert alert-info">
            <strong>📊 Análise Completa Finalizada</strong>
            <br><br>
            Esta análise super completa utilizou Google Gemini AI para processar seu código através de múltiplas etapas:
            <br>
            ✅ Análise inicial de complexidade<br>
            ✅ Identificação de gargalos de performance<br>
            ✅ Geração de estratégias de otimização<br>
            ✅ Implementação de código otimizado<br>
            ✅ Análise de trade-offs<br>
            ✅ Benchmark comparativo<br>
            ✅ Recomendação final personalizada<br>
            <br>
            <strong>🎯 Objetivo Alcançado:</strong> Redução de complexidade polinomial com manutenção da funcionalidade original.
        </div>
    </div>
</div>`;
    }

    static getJavaScript() {
        return `
<script>
    function showTab(tabName) {
        // Hide all tab panels
        const panels = document.querySelectorAll('.tab-panel');
        panels.forEach(panel => {
            panel.classList.remove('active');
        });

        // Remove active class from all nav tabs
        const navTabs = document.querySelectorAll('.nav-tab');
        navTabs.forEach(tab => {
            tab.classList.remove('active');
        });

        // Show selected tab panel
        const selectedPanel = document.getElementById(tabName);
        if (selectedPanel) {
            selectedPanel.classList.add('active');
        }

        // Add active class to clicked nav tab
        event.target.classList.add('active');

        // Animate progress bars when switching to benchmark tab
        if (tabName === 'benchmark') {
            setTimeout(() => {
                const improvementBars = document.querySelectorAll('.improvement-fill');
                improvementBars.forEach(bar => {
                    const width = bar.style.width;
                    bar.style.width = '0%';
                    setTimeout(() => {
                        bar.style.width = width;
                    }, 100);
                });
            }, 200);
        }

        // Animate confidence meters when switching to relevant tabs
        if (['initial', 'recommendation'].includes(tabName)) {
            setTimeout(() => {
                const confidenceFills = document.querySelectorAll('.confidence-fill');
                confidenceFills.forEach(fill => {
                    const width = fill.style.width;
                    fill.style.width = '0%';
                    setTimeout(() => {
                        fill.style.width = width;
                    }, 100);
                });
            }, 200);
        }
    }

    // Initialize page
    document.addEventListener('DOMContentLoaded', function() {
        console.log('🚀 Painel de Otimização Avançada carregado com sucesso!');

        // Animate the header shine effect
        setInterval(() => {
            const shineElements = document.querySelectorAll('.header::before, .overview-card::before');
            shineElements.forEach(element => {
                element.style.animation = 'none';
                setTimeout(() => {
                    element.style.animation = '';
                }, 100);
            });
        }, 5000);

        // Add hover effects to cards
        const cards = document.querySelectorAll('.optimization-card, .strategy-card, .tradeoff-card, .overview-card');
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-5px)';
                this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2)';
            });

            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = '';
            });
        });

        // Add click-to-copy functionality for code sections
        const codeSections = document.querySelectorAll('.code-section');
        codeSections.forEach(section => {
            section.style.cursor = 'pointer';
            section.title = 'Clique para copiar o código';

            section.addEventListener('click', function() {
                const code = (this.textContent || '').trim();
                if (!code) {
                    console.warn('Nenhum código encontrado para copiar');
                    return;
                }
                navigator.clipboard.writeText(code).then(() => {
                    // Show temporary feedback
                    const originalBg = this.style.background;
                    this.style.background = 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)';
                    this.style.color = 'white';

                    setTimeout(() => {
                        this.style.background = originalBg;
                        this.style.color = '';
                    }, 500);
                }).catch(err => {
                    console.error('Erro ao copiar código:', err);
                });
            });
        });

        // Add smooth scrolling for navigation
        const navTabs = document.querySelectorAll('.nav-tab');
        navTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                document.querySelector('.container').scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            });
        });
    });

    // Add keyboard navigation
    document.addEventListener('keydown', function(event) {
        if (event.ctrlKey || event.metaKey) {
            const activeTab = document.querySelector('.nav-tab.active');
            const allTabs = document.querySelectorAll('.nav-tab');
            const currentIndex = Array.from(allTabs).indexOf(activeTab);

            if (event.key === 'ArrowLeft' && currentIndex > 0) {
                allTabs[currentIndex - 1].click();
                event.preventDefault();
            } else if (event.key === 'ArrowRight' && currentIndex < allTabs.length - 1) {
                allTabs[currentIndex + 1].click();
                event.preventDefault();
            }
        }
    });

    // Export functionality
    function exportAnalysis() {
        const analysisData = {
            timestamp: new Date().toISOString(),
            // Add export logic here
        };

        const blob = new Blob([JSON.stringify(analysisData, null, 2)], {
            type: 'application/json'
        });

        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'optimization-analysis.json';
        a.click();
        URL.revokeObjectURL(url);
    }

    // Print functionality
    function printAnalysis() {
        window.print();
    }

    // Add performance monitoring
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });

    // Observe all sections for animation
    document.addEventListener('DOMContentLoaded', function() {
        const sections = document.querySelectorAll('.section, .optimization-card, .strategy-card');
        sections.forEach(section => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(20px)';
            section.style.transition = 'all 0.6s ease';
            observer.observe(section);
        });
    });
</script>`;
    }

    // Helper methods
    static getComplexityClass(complexity) {
        if (!complexity) return 'On';

        const complexityMap = {
            'O(1)': 'O1',
            'O(log n)': 'Ologn',
            'O(n)': 'On',
            'O(n log n)': 'Onlogn',
            'O(n²)': 'On2',
            'O(n^2)': 'On2',
            'O(n³)': 'On3',
            'O(n^3)': 'On3',
            'O(2^n)': 'O2n',
            'O(n!)': 'Onf'
        };

        return complexityMap[complexity] || 'On';
    }

    static translatePriority(priority) {
        const priorityMap = {
            'low': 'Baixa',
            'medium': 'Média',
            'high': 'Alta',
            'critical': 'Crítica'
        };

        return priorityMap[priority] || priority || 'Média';
    }

    static translateDifficulty(difficulty) {
        const difficultyMap = {
            'easy': 'Fácil',
            'medium': 'Médio',
            'hard': 'Difícil',
            'expert': 'Expert'
        };

        return difficultyMap[difficulty] || difficulty || 'Médio';
    }

    static translateRisk(risk) {
        const riskMap = {
            'low': 'Baixo',
            'medium': 'Médio',
            'high': 'Alto',
            'critical': 'Crítico'
        };

        return riskMap[risk] || risk || 'Baixo';
    }

    static getErrorHTML(errorMessage) {
        return `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>⚠️ Erro na Análise</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0;
        }
        .error-container {
            background: rgba(255, 255, 255, 0.95);
            border-radius: 20px;
            padding: 40px;
            text-align: center;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            max-width: 600px;
        }
        .error-icon { font-size: 4rem; margin-bottom: 20px; }
        .error-title { font-size: 2rem; color: #c62828; margin-bottom: 15px; }
        .error-message { color: #666; font-size: 1.1rem; margin-bottom: 30px; }
        .retry-btn {
            background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
            color: white;
            padding: 12px 30px;
            border: none;
            border-radius: 25px;
            font-size: 1rem;
            cursor: pointer;
            transition: transform 0.3s ease;
        }
        .retry-btn:hover { transform: translateY(-2px); }
    </style>
</head>
<body>
    <div class="error-container">
        <div class="error-icon">⚠️</div>
        <div class="error-title">Erro na Análise</div>
        <div class="error-message">${errorMessage || 'Erro desconhecido na análise'}</div>
        <button class="retry-btn" onclick="window.location.reload()">
            🔄 Tentar Novamente
        </button>
    </div>
</body>
</html>`;
    }
}

module.exports = AdvancedOptimizationPanel;