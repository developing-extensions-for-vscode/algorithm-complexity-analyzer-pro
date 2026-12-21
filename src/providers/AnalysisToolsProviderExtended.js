const vscode = require('vscode');

class AnalysisToolsProviderExtended {
    constructor() {
        this._onDidChangeTreeData = new vscode.EventEmitter();
        this.onDidChangeTreeData = this._onDidChangeTreeData.event;
    }

    refresh() {
        this._onDidChangeTreeData.fire();
    }

    getTreeItem(element) {
        return element;
    }

    getChildren(element) {
        if (!element) {
            return [
                // Seção de Complexity Analysis (Principal)
                new AnalysisToolCategory('🎯 Complexity Analysis', [
                    new AnalysisToolItem('Analyze Current File', '📝', 'algorithmAnalyzer.analyzeFile', 'Analyze complexity of the currently open file'),
                    new AnalysisToolItem('Analyze Entire Project', '📁', 'algorithmAnalyzer.analyzeProject', 'Analyze complexity of all files in the project'),
                    new AnalysisToolItem('Analyze Workspace', '🏢', 'algorithmAnalyzer.analyzeWorkspace', 'Analyze complexity across the entire workspace'),
                    new AnalysisToolItem('Quick Analysis', '⚡', 'algorithmAnalyzer.quickAnalysis', 'Quick complexity check of selected code'),
                    new AnalysisToolItem('Deep Analysis', '🔍', 'algorithmAnalyzer.deepAnalysis', 'Comprehensive complexity analysis with detailed insights'),
                    new AnalysisToolItem('Real-time Analysis', '🔄', 'algorithmAnalyzer.toggleRealTimeAnalysis', 'Enable/disable real-time complexity analysis'),
                    new AnalysisToolItem('Batch Analysis', '📊', 'algorithmAnalyzer.batchAnalysis', 'Analyze multiple files or directories at once')
                ]),

                // Seção de Configuration
                new AnalysisToolCategory('⚙️ Analysis Configuration', [
                    new AnalysisToolItem('Analysis Settings', '🔧', 'algorithmAnalyzer.openAnalysisSettings', 'Configure analysis parameters and options'),
                    new AnalysisToolItem('Complexity Filters', '🔍', 'algorithmAnalyzer.configureComplexityFilters', 'Set which complexity types to analyze'),
                    new AnalysisToolItem('Language Settings', '💻', 'algorithmAnalyzer.configureLanguageSettings', 'Configure language-specific analysis rules'),
                    new AnalysisToolItem('Ignore Patterns', '🙈', 'algorithmAnalyzer.configureIgnorePatterns', 'Set files/folders to ignore during analysis'),
                    new AnalysisToolItem('Performance Thresholds', '🏁', 'algorithmAnalyzer.configureThresholds', 'Set performance and complexity thresholds'),
                    new AnalysisToolItem('Export Settings', '📤', 'algorithmAnalyzer.exportSettings', 'Export analysis configuration'),
                    new AnalysisToolItem('Import Settings', '📥', 'algorithmAnalyzer.importSettings', 'Import analysis configuration')
                ]),

                // Seção de Algorithm Analysis
                new AnalysisToolCategory('📊 Algorithm Analysis', [
                    new AnalysisToolItem('Compare Algorithms', '⚖️', 'algorithmAnalyzer.compareAlgorithms', 'Compare multiple algorithm implementations'),
                    new AnalysisToolItem('Performance Test', '🚀', 'algorithmAnalyzer.runPerformanceTest', 'Run performance benchmarks'),
                    new AnalysisToolItem('Memory Analysis', '🧠', 'algorithmAnalyzer.memoryAnalysis', 'Analyze memory usage patterns'),
                    new AnalysisToolItem('Recursion Depth', '🔄', 'algorithmAnalyzer.recursionDepthAnalysis', 'Analyze recursion depth and patterns')
                ]),

                // Seção de Visualização
                new AnalysisToolCategory('🎨 Visualization Tools', [
                    new AnalysisToolItem('Visualize Execution', '🎬', 'algorithmAnalyzer.visualizeExecution', 'Step-by-step execution visualization'),
                    new AnalysisToolItem('Complexity Heatmap', '🔥', 'algorithmAnalyzer.complexityHeatmap', 'Visual complexity mapping'),
                    new AnalysisToolItem('Pattern Detector', '🔍', 'algorithmAnalyzer.algorithmPatternDetector', 'Detect common algorithm patterns'),
                    new AnalysisToolItem('Algorithm Optimizer', '⚡', 'algorithmAnalyzer.algorithmOptimizer', 'Get optimization suggestions')
                ]),

                // Nova Seção: 🤖 AI Optimization Avançada
                new AnalysisToolCategory('🤖 AI Optimization Avançada', [
                    new AnalysisToolItem('AI Optimize - Análise Automática 100%', '🎯', 'algorithmAnalyzer.aiOptimizeComplete', 'Análise completa automática com Google Gemini AI - sem intervenção humana'),
                    new AnalysisToolItem('Smart Code Analysis', '🧠', 'algorithmAnalyzer.smartCodeAnalysis', 'Análise inteligente de complexidade com sugestões automáticas'),
                    new AnalysisToolItem('Automatic Code Improvement', '⚡', 'algorithmAnalyzer.automaticCodeImprovement', 'Aplica melhorias automaticamente no código'),
                    new AnalysisToolItem('AI Suggestion Engine', '💡', 'algorithmAnalyzer.aiSuggestionEngine', 'Motor de sugestões inteligentes baseado em IA'),
                    new AnalysisToolItem('Real-time AI Optimization', '🔄', 'algorithmAnalyzer.realtimeAIOptimization', 'Otimização em tempo real enquanto você digita'),
                    new AnalysisToolItem('Professional Code Report', '📊', 'algorithmAnalyzer.professionalCodeReport', 'Relatórios profissionais de análise de código')
                ]),

                // Seção: Code Quality & AI Refactoring
                new AnalysisToolCategory('✨ Code Quality & AI Refactoring', [
                    new AnalysisToolItem('AI Code Refactoring', '🤖', 'algorithmAnalyzer.aiCodeRefactoring', 'Refactor code to reduce complexity using AI'),
                    new AnalysisToolItem('Smart Code Optimization', '⚡', 'algorithmAnalyzer.smartCodeOptimization', 'Optimize algorithms with AI suggestions'),
                    new AnalysisToolItem('Code Complexity Reducer', '📉', 'algorithmAnalyzer.complexityReducer', 'Automatically reduce algorithmic complexity'),
                    new AnalysisToolItem('Performance Enhancer', '🚀', 'algorithmAnalyzer.performanceEnhancer', 'Enhance code performance with AI'),
                    new AnalysisToolItem('Code Quality Scanner', '🔍', 'algorithmAnalyzer.codeQualityScanner', 'Comprehensive quality assessment'),
                    new AnalysisToolItem('Anti-Pattern Detector', '⚠️', 'algorithmAnalyzer.antiPatternDetector', 'Detect and fix anti-patterns'),
                    new AnalysisToolItem('Big-O Optimizer', '📈', 'algorithmAnalyzer.bigOOptimizer', 'Optimize Big-O notation complexity'),
                    new AnalysisToolItem('Data Structure Advisor', '🏗️', 'algorithmAnalyzer.dataStructureAdvisor', 'Suggest optimal data structures'),
                    new AnalysisToolItem('Algorithm Pattern Matcher', '🎯', 'algorithmAnalyzer.algorithmPatternMatcher', 'Match and apply algorithm patterns'),
                    new AnalysisToolItem('Code Style Improver', '💎', 'algorithmAnalyzer.codeStyleImprover', 'Improve code readability and style'),
                    new AnalysisToolItem('Memory Leak Detector', '🧠', 'algorithmAnalyzer.memoryLeakDetector', 'Detect potential memory issues'),
                    new AnalysisToolItem('Complexity Debug Mode', '🐛', 'algorithmAnalyzer.complexityDebugMode', 'Line-by-line complexity debugging')
                ]),

                // Seção de Debugging Avançado
                new AnalysisToolCategory('🐛 Advanced Debugging', [
                    new AnalysisToolItem('Toggle Debug Mode', '🔄', 'algorithmAnalyzer.toggleDebugMode', 'Enable/disable complexity debug mode'),
                    new AnalysisToolItem('Debug Current Line', '📍', 'algorithmAnalyzer.debugCurrentLine', 'Debug complexity of current line'),
                    new AnalysisToolItem('Step-by-Step Debug', '👣', 'algorithmAnalyzer.stepByStepDebug', 'Debug complexity step by step'),
                    new AnalysisToolItem('Performance Profiler', '📊', 'algorithmAnalyzer.performanceProfiler', 'Profile code performance in real-time')
                ]),

                // Nova Seção: Advanced Algorithm Tools (10 novas funcionalidades)
                new AnalysisToolCategory('🛠️ Advanced Algorithm Tools', [
                    new AnalysisToolItem('Code Complexity Mapper', '🗺️', 'algorithmAnalyzer.codeComplexityMapper', 'Create detailed complexity maps of your code structure'),
                    new AnalysisToolItem('Algorithm Generator', '🎲', 'algorithmAnalyzer.algorithmGenerator', 'Generate algorithms based on requirements and constraints'),
                    new AnalysisToolItem('Time Complexity Calculator', '⏱️', 'algorithmAnalyzer.timeComplexityCalculator', 'Calculate precise time complexity with mathematical analysis'),
                    new AnalysisToolItem('Space Complexity Analyzer', '💾', 'algorithmAnalyzer.spaceComplexityAnalyzer', 'Deep analysis of space complexity and memory allocation'),
                    new AnalysisToolItem('Algorithm Converter', '🔄', 'algorithmAnalyzer.algorithmConverter', 'Convert algorithms between different paradigms (iterative/recursive)'),
                    new AnalysisToolItem('Code Benchmark Suite', '🏁', 'algorithmAnalyzer.codeBenchmarkSuite', 'Comprehensive benchmarking with multiple test cases'),
                    new AnalysisToolItem('Algorithm Recommender', '💡', 'algorithmAnalyzer.algorithmRecommender', 'Get AI-powered algorithm recommendations for specific problems'),
                    new AnalysisToolItem('Code Vulnerability Scanner', '🔒', 'algorithmAnalyzer.vulnerabilityScanner', 'Scan for algorithmic vulnerabilities and security issues'),
                    new AnalysisToolItem('Parallel Processing Analyzer', '⚡', 'algorithmAnalyzer.parallelProcessing', 'Analyze parallelization opportunities in algorithms'),
                    new AnalysisToolItem('Algorithm Learning Assistant', '🎓', 'algorithmAnalyzer.learningAssistant', 'Interactive learning tool with explanations and examples')
                ])
            ];
        }

        // Se o elemento é uma categoria, retorna seus filhos
        if (element instanceof AnalysisToolCategory) {
            return element.children;
        }

        return [];
    }
}

class AnalysisToolCategory extends vscode.TreeItem {
    constructor(label, children) {
        super(label, vscode.TreeItemCollapsibleState.Expanded);
        this.children = children;
        this.iconPath = new vscode.ThemeIcon('folder');
        this.contextValue = 'category';
        this.tooltip = `${label} - ${children.length} tools available`;
    }
}

class AnalysisToolItem extends vscode.TreeItem {
    constructor(label, icon, command, tooltip) {
        super(label, vscode.TreeItemCollapsibleState.None);
        this.iconPath = new vscode.ThemeIcon('symbol-misc');
        this.command = {
            command: command,
            title: label
        };
        this.tooltip = `${icon} ${tooltip}`;
        this.description = icon;
        this.contextValue = 'tool';
    }
}

module.exports = AnalysisToolsProviderExtended;