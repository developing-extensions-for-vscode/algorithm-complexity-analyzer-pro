const vscode = require('vscode');
const LearningModeExtended = require('../modules/LearningModeExtended');

class LearningModeItem extends vscode.TreeItem {
    constructor(label, icon, command, description) {
        super(label, vscode.TreeItemCollapsibleState.None);
        this.iconPath = new vscode.ThemeIcon(icon);
        this.command = {
            command: command,
            title: label
        };
        this.tooltip = description;
        this.description = description;
    }
}

class LearningCategoryItem extends vscode.TreeItem {
    constructor(label, icon, children = []) {
        super(label, vscode.TreeItemCollapsibleState.Expanded);
        this.iconPath = new vscode.ThemeIcon(icon);
        this.children = children;
        this.contextValue = 'learningCategory';
    }
}

class LearningModeProvider {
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
            // Root level items
            return [
                new LearningCategoryItem('📖 Basic Concepts', 'book', [
                    new LearningModeItem(
                        'What is Big O?',
                        'question',
                        'algorithmAnalyzer.learningLesson',
                        'Introduction to algorithm complexity analysis'
                    ),
                //     new LearningModeItem(
                //         'Time vs Space Complexity',
                //         'clock',
                //         'algorithmAnalyzer.learningLesson',
                //         'Understanding different types of complexity'
                //     ),
                //     new LearningModeItem(
                //         'Best, Average, Worst Case',
                //         'graph-line',
                //         'algorithmAnalyzer.learningLesson',
                //         'Different scenarios in algorithm analysis'
                //     ),
                //     new LearningModeItem(
                //         'Common Complexity Classes',
                //         'symbol-class',
                //         'algorithmAnalyzer.learningLesson',
                //         'O(1), O(log n), O(n), O(n²), etc.'
                //     )
                // ]),
                // new LearningCategoryItem('🎯 Interactive Lessons', 'target', [
                //     new LearningModeItem(
                //         'Lesson 1: Constant Time O(1)',
                //         'symbol-numeric',
                //         'algorithmAnalyzer.startLesson',
                //         'Learn about constant time complexity'
                //     ),
                //     new LearningModeItem(
                //         'Lesson 2: Linear Time O(n)',
                //         'arrow-right',
                //         'algorithmAnalyzer.startLesson',
                //         'Understanding linear complexity'
                //     ),
                //     new LearningModeItem(
                //         'Lesson 3: Quadratic Time O(n²)',
                //         'grid',
                //         'algorithmAnalyzer.startLesson',
                //         'Nested loops and quadratic complexity'
                //     ),
                //     new LearningModeItem(
                //         'Lesson 4: Logarithmic Time O(log n)',
                //         'graph',
                //         'algorithmAnalyzer.startLesson',
                //         'Divide and conquer algorithms'
                //     )
                // ]),
                // new LearningCategoryItem('🧩 Practice Exercises', 'puzzle', [
                //     new LearningModeItem(
                //         'Identify Complexity Quiz',
                //         'checklist',
                //         'algorithmAnalyzer.startQuiz',
                //         'Test your knowledge with code examples'
                //     ),
                //     new LearningModeItem(
                //         'Algorithm Optimization Challenge',
                //         'zap',
                //         'algorithmAnalyzer.startChallenge',
                //         'Improve algorithm efficiency'
                //     ),
                //     new LearningModeItem(
                //         'Code Analysis Practice',
                //         'code',
                //         'algorithmAnalyzer.practiceAnalysis',
                //         'Analyze real code examples'
                //     ),
                //     new LearningModeItem(
                //         'Performance Prediction Game',
                //         'game',
                //         'algorithmAnalyzer.startGame',
                //         'Predict algorithm performance'
                //     )
                // ]),
                // new LearningCategoryItem('📊 Visualization Tools', 'graph-line', [
                //     new LearningModeItem(
                //         'Complexity Growth Charts',
                //         'graph',
                //         'algorithmAnalyzer.showGrowthCharts',
                //         'Visual comparison of complexity classes'
                //     ),
                //     new LearningModeItem(
                //         'Algorithm Animation',
                //         'play',
                //         'algorithmAnalyzer.showAnimations',
                //         'Watch algorithms in action'
                //     ),
                //     new LearningModeItem(
                //         'Performance Benchmarks',
                //         'dashboard',
                //         'algorithmAnalyzer.showBenchmarks',
                //         'Real-world performance comparisons'
                //     )
                // ]),
                // new LearningCategoryItem('🏆 Progress & Achievements', 'trophy', [
                //     new LearningModeItem(
                //         'Learning Progress',
                //         'pulse',
                //         'algorithmAnalyzer.showProgress',
                //         'Track your learning journey'
                //     ),
                //     new LearningModeItem(
                //         'Earned Badges',
                //         'star',
                //         'algorithmAnalyzer.showBadges',
                //         'View your complexity analysis achievements'
                //     ),
                //     new LearningModeItem(
                //         'Learning Statistics',
                //         'graph-line',
                //         'algorithmAnalyzer.showStats',
                //         'Detailed learning analytics'
                //     )
                // ]),
                // new LearningModeItem(
                //     'Start Learning Mode',
                //     'mortarboard',
                //     'algorithmAnalyzer.complexityLearningMode',
                //     'Begin the interactive complexity learning experience'
                // ),
                // new LearningModeItem(
                //     'Extended Learning Mode',
                //     'graduation-cap',
                //     'algorithmAnalyzer.learningModeExtended',
                //     'Advanced learning mode with AI assistance'
                // ),
                // new LearningModeItem(
                //     'Learning Preferences',
                //     'settings-gear',
                //     'algorithmAnalyzer.learningSettings',
                //     'Customize your learning experience'
                // ),
                // new LearningModeItem(
                //     'Reset Progress',
                //     'refresh',
                //     'algorithmAnalyzer.resetLearningProgress',
                //     'Start your learning journey over'
                // )
                    ]),
            ];
        } else if (element.children) {
            return element.children;
        } else {
            return [];
        }
    }

    getParent(element) {
        return null;
    }
}

module.exports = LearningModeProvider;