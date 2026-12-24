const vscode = require('vscode');
const AlgorithmLibraryExtended = require('../modules/AlgorithmLibraryExtended');

class AlgorithmLibraryItem extends vscode.TreeItem {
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

class AlgorithmCategoryItem extends vscode.TreeItem {
    constructor(label, icon, children = []) {
        super(label, vscode.TreeItemCollapsibleState.Expanded);
        this.iconPath = new vscode.ThemeIcon(icon);
        this.children = children;
        this.contextValue = 'algorithmCategory';
    }
}

class AlgorithmLibraryProvider {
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
                new AlgorithmCategoryItem('📊 Sorting Algorithms', 'sort-precedence', [
                    new AlgorithmLibraryItem(
                        'Bubble Sort',
                        'arrow-swap',
                        'algorithmAnalyzer.showAlgorithmExample',
                        'Simple comparison-based sorting algorithm'
                    ),
                //     new AlgorithmLibraryItem(
                //         'Quick Sort',
                //         'rocket',
                //         'algorithmAnalyzer.showAlgorithmExample',
                //         'Efficient divide-and-conquer sorting algorithm'
                //     ),
                //     new AlgorithmLibraryItem(
                //         'Merge Sort',
                //         'git-merge',
                //         'algorithmAnalyzer.showAlgorithmExample',
                //         'Stable divide-and-conquer sorting algorithm'
                //     ),
                //     new AlgorithmLibraryItem(
                //         'Heap Sort',
                //         'triangle-up',
                //         'algorithmAnalyzer.showAlgorithmExample',
                //         'Comparison-based sorting using heap data structure'
                //     )
                // ]),
                // new AlgorithmCategoryItem('🔍 Search Algorithms', 'search', [
                //     new AlgorithmLibraryItem(
                //         'Binary Search',
                //         'search',
                //         'algorithmAnalyzer.showAlgorithmExample',
                //         'Efficient search in sorted arrays'
                //     ),
                //     new AlgorithmLibraryItem(
                //         'Linear Search',
                //         'list-flat',
                //         'algorithmAnalyzer.showAlgorithmExample',
                //         'Simple sequential search algorithm'
                //     ),
                //     new AlgorithmLibraryItem(
                //         'Depth-First Search',
                //         'type-hierarchy-sub',
                //         'algorithmAnalyzer.showAlgorithmExample',
                //         'Graph traversal algorithm using stack'
                //     ),
                //     new AlgorithmLibraryItem(
                //         'Breadth-First Search',
                //         'type-hierarchy',
                //         'algorithmAnalyzer.showAlgorithmExample',
                //         'Graph traversal algorithm using queue'
                //     )
                // ]),
                // new AlgorithmCategoryItem('🏗️ Data Structures', 'database', [
                //     new AlgorithmLibraryItem(
                //         'Stack Implementation',
                //         'symbol-array',
                //         'algorithmAnalyzer.showAlgorithmExample',
                //         'Last-In-First-Out data structure'
                //     ),
                //     new AlgorithmLibraryItem(
                //         'Queue Implementation',
                //         'list-ordered',
                //         'algorithmAnalyzer.showAlgorithmExample',
                //         'First-In-First-Out data structure'
                //     ),
                //     new AlgorithmLibraryItem(
                //         'Linked List',
                //         'arrow-right',
                //         'algorithmAnalyzer.showAlgorithmExample',
                //         'Dynamic data structure with nodes'
                //     ),
                //     new AlgorithmLibraryItem(
                //         'Binary Tree',
                //         'type-hierarchy-sub',
                //         'algorithmAnalyzer.showAlgorithmExample',
                //         'Hierarchical tree data structure'
                //     )
                // ]),
                // new AlgorithmCategoryItem('🧮 Mathematical', 'calculator', [
                //     new AlgorithmLibraryItem(
                //         'Fibonacci Sequence',
                //         'symbol-numeric',
                //         'algorithmAnalyzer.showAlgorithmExample',
                //         'Classic recursive mathematical sequence'
                //     ),
                //     new AlgorithmLibraryItem(
                //         'Prime Number Check',
                //         'symbol-key',
                //         'algorithmAnalyzer.showAlgorithmExample',
                //         'Algorithm to check if number is prime'
                //     ),
                //     new AlgorithmLibraryItem(
                //         'Greatest Common Divisor',
                //         'symbol-operator',
                //         'algorithmAnalyzer.showAlgorithmExample',
                //         'Euclidean algorithm for GCD'
                //     ),
                //     new AlgorithmLibraryItem(
                //         'Factorial Calculation',
                //         'symbol-misc',
                //         'algorithmAnalyzer.showAlgorithmExample',
                //         'Recursive and iterative factorial implementations'
                //     )
                // ]),
                // new AlgorithmCategoryItem('🎯 Dynamic Programming', 'target', [
                //     new AlgorithmLibraryItem(
                //         'Knapsack Problem',
                //         'package',
                //         'algorithmAnalyzer.showAlgorithmExample',
                //         'Classic optimization problem'
                //     ),
                //     new AlgorithmLibraryItem(
                //         'Longest Common Subsequence',
                //         'symbol-string',
                //         'algorithmAnalyzer.showAlgorithmExample',
                //         'String matching algorithm'
                //     ),
                //     new AlgorithmLibraryItem(
                //         'Coin Change Problem',
                //         'circle-filled',
                //         'algorithmAnalyzer.showAlgorithmExample',
                //         'Minimum coins for a given amount'
                //     )
                // ]),
                // new AlgorithmLibraryItem(
                //     'Browse Complete Library',
                //     'library',
                //     'algorithmAnalyzer.algorithmLibrary',
                //     'Open the complete algorithm library with examples'
                // ),
                // new AlgorithmLibraryItem(
                //     'Search Algorithms',
                //     'search',
                //     'algorithmAnalyzer.searchAlgorithms',
                //     'Search for specific algorithms by name or category'
                // ),
                // new AlgorithmLibraryItem(
                //     'AI Code Generation',
                //     'code',
                //     'algorithmAnalyzer.showCodeExamples',
                //     'Generate algorithm implementations using AI'
                // ),
                // new AlgorithmLibraryItem(
                //     'Algorithm Comparison',
                //     'graph',
                //     'algorithmAnalyzer.compareAlgorithms',
                //     'Compare complexity of different algorithms'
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

module.exports = AlgorithmLibraryProvider;