const vscode = require('vscode');
const path = require('path');

class AnalysisHistoryProvider {
    constructor(context) {
        this.context = context;
        this._onDidChangeTreeData = new vscode.EventEmitter();
        this.onDidChangeTreeData = this._onDidChangeTreeData.event;
        this.history = this.loadHistory();
        this.groupByDate = true;
        this.sortOrder = 'newest'; // 'newest', 'oldest', 'complexity', 'language'
        this.filterComplexity = null; // null for all, or specific complexity
    }

    refresh() {
        this.history = this.loadHistory();
        this._onDidChangeTreeData.fire();
    }

    getTreeItem(element) {
        return element;
    }

    getChildren(element) {
        if (!element) {
            if (this.history.length === 0) {
                return [
                    new HistoryItem('📝 No analysis history yet', '💡', null, 'Start analyzing files to see history here'),
                    new ActionItem('🚀 Analyze Current File', 'algorithmAnalyzer.analyzeFile', 'Analyze the currently open file'),
                    new ActionItem('📁 Analyze Project', 'algorithmAnalyzer.analyzeProject', 'Analyze all files in the current project')
                ];
            }

            const filteredHistory = this.getFilteredAndSortedHistory();

            if (this.groupByDate) {
                return this.getGroupedByDateItems(filteredHistory);
            } else {
                return this.getHistoryItems(filteredHistory);
            }
        }

        // Handle grouped items (dates)
        if (element.isDateGroup) {
            return element.items.map((item, index) =>
                new HistoryItem(
                    `${item.fileName} - ${item.complexity}`,
                    this.getComplexityIcon(item.complexity),
                    'algorithmAnalyzer.showHistoryDetails',
                    this.getTooltip(item),
                    { historyIndex: this.history.indexOf(item) },
                    item
                )
            );
        }

        return [];
    }

    addToHistory(fileName, complexity, language, details) {
        const now = new Date();
        const historyItem = {
            id: this.generateId(),
            fileName: path.basename(fileName),
            fullPath: fileName,
            complexity,
            language,
            details,
            timestamp: now.toLocaleString(),
            date: now.toDateString(),
            analysisType: details?.analysisType || 'file',
            executionTime: details?.executionTime || 0,
            linesAnalyzed: details?.linesAnalyzed || 0,
            issues: details?.issues || 0,
            recommendations: details?.recommendations || []
        };

        this.history.unshift(historyItem);
        if (this.history.length > 100) { // Increased limit
            this.history = this.history.slice(0, 100);
        }

        this.saveHistory();
        this.refresh();
    }

    loadHistory() {
        return this.context.globalState.get('algorithmAnalyzer.history', []);
    }

    saveHistory() {
        this.context.globalState.update('algorithmAnalyzer.history', this.history);
    }

    clearHistory() {
        this.history = [];
        this.saveHistory();
        this.refresh();
    }

    getComplexityIcon(complexity) {
        if (!complexity) return '📊';
        if (complexity.includes('O(1)')) return '🟢';
        if (complexity.includes('O(log')) return '🟡';
        if (complexity.includes('O(√n)')) return '🟠';
        if (complexity.includes('O(n)') && !complexity.includes('O(n²)') && !complexity.includes('O(n!)')) return '🟨';
        if (complexity.includes('O(n log n)')) return '🧡';
        if (complexity.includes('O(n²)')) return '🔴';
        if (complexity.includes('O(n³)')) return '🟣';
        if (complexity.includes('O(2^n)')) return '🔴';
        if (complexity.includes('O(n!)')) return '⚫';
        return '📊';
    }

    generateId() {
        // Gera um UUID v4 válido para o PostgreSQL/Supabase
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
            const r = Math.random() * 16 | 0;
            const v = c == 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }

    getFilteredAndSortedHistory() {
        let filtered = this.history;

        // Apply complexity filter
        if (this.filterComplexity) {
            filtered = filtered.filter(item =>
                item.complexity && item.complexity.includes(this.filterComplexity)
            );
        }

        // Apply sorting
        switch (this.sortOrder) {
            case 'oldest':
                filtered = [...filtered].reverse();
                break;
            case 'complexity':
                filtered = [...filtered].sort((a, b) =>
                    this.getComplexityOrder(a.complexity) - this.getComplexityOrder(b.complexity)
                );
                break;
            case 'language':
                filtered = [...filtered].sort((a, b) =>
                    a.language.localeCompare(b.language)
                );
                break;
            case 'newest':
            default:
                // Already in newest first order
                break;
        }

        return filtered;
    }

    getComplexityOrder(complexity) {
        if (!complexity) return 10;

        const orders = {
            'O(1)': 1,
            'O(log n)': 2,
            'O(√n)': 3,
            'O(n)': 4,
            'O(n log n)': 5,
            'O(n²)': 6,
            'O(n³)': 7,
            'O(2^n)': 8,
            'O(n!)': 9
        };

        for (const [key, order] of Object.entries(orders)) {
            if (complexity.includes(key)) return order;
        }
        return 10;
    }

    getGroupedByDateItems(history) {
        const grouped = {};

        history.forEach(item => {
            const date = item.date || new Date(item.timestamp).toDateString();
            if (!grouped[date]) {
                grouped[date] = [];
            }
            grouped[date].push(item);
        });

        const result = [];

        // Add action items at the top
        result.push(
            new ActionItem('🚀 Analyze Current File', 'algorithmAnalyzer.analyzeFile', 'Analyze the currently open file'),
            new ActionItem('📁 Analyze Project', 'algorithmAnalyzer.analyzeProject', 'Analyze all files in the current project'),
            new ActionItem('⚙️ Analysis Settings', 'algorithmAnalyzer.openAnalysisSettings', 'Configure analysis options'),
            new SeparatorItem('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
        );

        // Add grouped history
        Object.entries(grouped)
            .sort(([a], [b]) => new Date(b) - new Date(a))
            .forEach(([date, items]) => {
                const totalItems = items.length;
                const avgComplexity = this.getAverageComplexity(items);

                result.push(new DateGroupItem(
                    `📅 ${this.formatDate(date)} (${totalItems} analyses)`,
                    items,
                    `Average complexity: ${avgComplexity}\nTotal analyses: ${totalItems}\nClick to expand`
                ));
            });

        return result;
    }

    getHistoryItems(history) {
        const result = [];

        // Add action items at the top
        result.push(
            new ActionItem('🚀 Analyze Current File', 'algorithmAnalyzer.analyzeFile', 'Analyze the currently open file'),
            new ActionItem('📁 Analyze Project', 'algorithmAnalyzer.analyzeProject', 'Analyze all files in the current project'),
            new ActionItem('⚙️ Analysis Settings', 'algorithmAnalyzer.openAnalysisSettings', 'Configure analysis options'),
            new SeparatorItem('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
        );

        // Add history items
        result.push(...history.slice(0, 20).map((item, index) =>
            new HistoryItem(
                `${item.fileName} - ${item.complexity}`,
                this.getComplexityIcon(item.complexity),
                'algorithmAnalyzer.showHistoryDetails',
                this.getTooltip(item),
                { historyIndex: index },
                item
            )
        ));

        return result;
    }

    getTooltip(item) {
        return [
            `📁 File: ${item.fileName}`,
            `⚡ Complexity: ${item.complexity}`,
            `🔤 Language: ${item.language}`,
            `📅 Time: ${item.timestamp}`,
            item.executionTime ? `⏱️ Analysis time: ${item.executionTime}ms` : '',
            item.linesAnalyzed ? `📝 Lines analyzed: ${item.linesAnalyzed}` : '',
            item.issues ? `⚠️ Issues found: ${item.issues}` : '',
            '',
            '🖱️ Click to view details'
        ].filter(Boolean).join('\n');
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        if (date.toDateString() === today.toDateString()) {
            return 'Today';
        } else if (date.toDateString() === yesterday.toDateString()) {
            return 'Yesterday';
        } else {
            return date.toLocaleDateString('pt-BR', {
                weekday: 'short',
                month: 'short',
                day: 'numeric'
            });
        }
    }

    getAverageComplexity(items) {
        const complexities = items.map(item => this.getComplexityOrder(item.complexity));
        const avg = complexities.reduce((a, b) => a + b, 0) / complexities.length;

        const orders = ['O(1)', 'O(log n)', 'O(√n)', 'O(n)', 'O(n log n)', 'O(n²)', 'O(n³)', 'O(2^n)', 'O(n!)'];
        return orders[Math.round(avg) - 1] || 'Mixed';
    }

    // Filter and sort methods
    setComplexityFilter(complexity) {
        this.filterComplexity = complexity;
        this.refresh();
    }

    setSortOrder(order) {
        this.sortOrder = order;
        this.refresh();
    }

    toggleGroupByDate() {
        this.groupByDate = !this.groupByDate;
        this.refresh();
    }

    getStatistics() {
        const total = this.history.length;
        const byComplexity = {};
        const byLanguage = {};

        this.history.forEach(item => {
            // Count by complexity
            const complexity = item.complexity;
            byComplexity[complexity] = (byComplexity[complexity] || 0) + 1;

            // Count by language
            const language = item.language;
            byLanguage[language] = (byLanguage[language] || 0) + 1;
        });

        return {
            total,
            byComplexity,
            byLanguage,
            mostCommonComplexity: Object.keys(byComplexity).reduce((a, b) =>
                byComplexity[a] > byComplexity[b] ? a : b, 'N/A'
            ),
            mostCommonLanguage: Object.keys(byLanguage).reduce((a, b) =>
                byLanguage[a] > byLanguage[b] ? a : b, 'N/A'
            )
        };
    }

    exportHistory() {
        const stats = this.getStatistics();
        return {
            exportDate: new Date().toISOString(),
            totalAnalyses: stats.total,
            statistics: stats,
            history: this.history
        };
    }
}

class HistoryItem extends vscode.TreeItem {
    constructor(label, icon, command, tooltip, commandArgs, historyData = null) {
        super(label, vscode.TreeItemCollapsibleState.None);
        this.iconPath = new vscode.ThemeIcon('history');
        if (command) {
            this.command = {
                command: command,
                title: label,
                arguments: [commandArgs]
            };
        }
        this.tooltip = tooltip;
        this.description = icon;
        this.historyData = historyData;
        this.contextValue = 'historyItem';
    }
}

class DateGroupItem extends vscode.TreeItem {
    constructor(label, items, tooltip) {
        super(label, vscode.TreeItemCollapsibleState.Collapsed);
        this.iconPath = new vscode.ThemeIcon('calendar');
        this.tooltip = tooltip;
        this.items = items;
        this.isDateGroup = true;
        this.contextValue = 'dateGroup';
    }
}

class ActionItem extends vscode.TreeItem {
    constructor(label, command, tooltip) {
        super(label, vscode.TreeItemCollapsibleState.None);
        this.iconPath = new vscode.ThemeIcon('play');
        this.command = {
            command: command,
            title: label
        };
        this.tooltip = tooltip;
        this.contextValue = 'actionItem';
    }
}

class SeparatorItem extends vscode.TreeItem {
    constructor(label) {
        super(label, vscode.TreeItemCollapsibleState.None);
        this.iconPath = new vscode.ThemeIcon('dash');
        this.contextValue = 'separator';
        this.description = '';
    }
}

module.exports = { AnalysisHistoryProvider, HistoryItem, DateGroupItem, ActionItem, SeparatorItem };