const vscode = require('vscode');

class AnalysisToolsProvider {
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
                new AnalysisToolItem('Analyze Current File', '📊', 'algorithmAnalyzer.analyzeFile', 'Analyze complexity of the current file'),
                new AnalysisToolItem('Compare Algorithms', '⚖️', 'algorithmAnalyzer.compareAlgorithms', 'Compare multiple algorithm implementations'),
                new AnalysisToolItem('Performance Test', '🚀', 'algorithmAnalyzer.runPerformanceTest', 'Run performance benchmarks'),
                new AnalysisToolItem('Memory Analysis', '🧠', 'algorithmAnalyzer.memoryAnalysis', 'Analyze memory usage patterns'),
                new AnalysisToolItem('Recursion Depth', '🔄', 'algorithmAnalyzer.recursionDepthAnalysis', 'Analyze recursion depth and patterns'),
                new AnalysisToolItem('Visualize Execution', '🎬', 'algorithmAnalyzer.visualizeExecution', 'Step-by-step execution visualization'),
                new AnalysisToolItem('Algorithm Optimizer', '⚡', 'algorithmAnalyzer.algorithmOptimizer', 'Get optimization suggestions'),
                new AnalysisToolItem('Complexity Heatmap', '🔥', 'algorithmAnalyzer.complexityHeatmap', 'Visual complexity mapping'),
                new AnalysisToolItem('Pattern Detector', '🔍', 'algorithmAnalyzer.algorithmPatternDetector', 'Detect common algorithm patterns'),
                new AnalysisToolItem('Code Quality Analysis', '✨', 'algorithmAnalyzer.codeQualityAnalysis', 'Comprehensive code quality assessment')
            ];
        }
        return [];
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
    }
}

module.exports = AnalysisToolsProvider;