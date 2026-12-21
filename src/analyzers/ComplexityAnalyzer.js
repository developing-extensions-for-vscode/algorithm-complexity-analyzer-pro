
class ComplexityAnalyzer {
    analyze(code, language) {
        // Validar inputs
        if (!code || typeof code !== 'string') {
            return {
                // Format expected by AI template
                lineAnalysis: [],
                overallComplexity: 'O(1)',
                overallComplexityExplanation: 'Código inválido ou vazio',
                spaceComplexity: 'O(1)',
                spaceComplexityExplanation: 'Código inválido ou vazio',
                optimizationSuggestions: ['Forneça código válido para análise'],
                qualityScore: 0,
                aiPowered: false,
                analysisTimestamp: new Date().toISOString(),
                apiVersion: 'local',
                codeLength: 0,
                error: 'Código inválido ou vazio',
                // Legacy format for backward compatibility
                bestCase: 'O(1)'
            };
        }

        const lines = code.split('\n');
        const lineAnalysis = [];
        let overallComplexity = 'O(1)';
        
        lines.forEach((line, index) => {
            if (line.trim().length === 0) return;
            
            const analysis = this.analyzeLine(line.trim(), language);
            lineAnalysis.push({
                lineNumber: index,
                code: line.trim(),
                complexity: analysis.complexity,
                explanation: analysis.explanation
            });
            
            // Update overall complexity
            if (this.isWorseComplexity(analysis.complexity, overallComplexity)) {
                overallComplexity = analysis.complexity;
            }
        });
        
        // Remove constant complexity if there are higher complexities
        const filteredAnalysis = this.filterComplexities(lineAnalysis);
        
        const finalComplexity = this.calculateFinalComplexity(filteredAnalysis);
        const spaceComplexity = this.calculateSpaceComplexity(code, language);

        return {
            // Format expected by AI template
            lineAnalysis: filteredAnalysis.map(line => ({
                lineNumber: line.lineNumber + 1, // Fix zero-based indexing
                code: line.code,
                complexity: line.complexity,
                explanation: line.explanation
            })),

            overallComplexity: finalComplexity,
            overallComplexityExplanation: `Análise local baseada em padrões de código. Complexidade dominante: ${finalComplexity}`,
            spaceComplexity: spaceComplexity,
            spaceComplexityExplanation: `Análise de uso de memória: ${spaceComplexity}`,

            optimizationSuggestions: this.generateOptimizationSuggestions(finalComplexity, filteredAnalysis),

            qualityScore: this.calculateQualityScore(finalComplexity),

            aiPowered: false,
            analysisTimestamp: new Date().toISOString(),
            apiVersion: 'local',
            codeLength: lines.length,
            localModeByChoice: true,

            // Legacy format for backward compatibility
            bestCase: this.calculateBestCase(filteredAnalysis)
        };
    }
    
    analyzeLine(line, language) {
        const patterns = {
            // Nested loops detection
            nestedLoops: /for.*for|while.*while|for.*while|while.*for/gi,
            tripleNested: /for.*for.*for|while.*while.*while/gi,
            
            // Single loops
            forLoop: /for\s*\(|for\s+\w+\s+in|for\s+\w+\s+of/gi,
            whileLoop: /while\s*\(/gi,
            
            // Recursive patterns
            recursion: /\w+\s*\(.*\1\s*\(/gi,
            factorial: /factorial|permutation|combination/gi,
            
            // Sorting algorithms
            sort: /\.sort\(|sort\s*\(|mergeSort|quickSort|heapSort/gi,
            bubbleSort: /bubbleSort|bubble\s+sort/gi,
            
            // Search algorithms
            binarySearch: /binarySearch|binary\s+search/gi,
            linearSearch: /indexOf|find\(|search/gi,
            
            // Data structure operations
            hashAccess: /\[\w+\]|map\.get|dict\[|dictionary\[/gi,
            arrayAccess: /\[\d+\]|arr\[|array\[/gi,
            
            // Mathematical operations
            logarithmic: /Math\.log|log\(|logarithm/gi,
            exponential: /Math\.pow|\*\*|power/gi
        };
        
        // Check for factorial complexity
        if (patterns.factorial.test(line)) {
            return { complexity: 'O(n!)', explanation: 'Factorial operation - generates all permutations' };
        }
        
        // Check for triple nested loops
        if (patterns.tripleNested.test(line)) {
            return { complexity: 'O(n^3)', explanation: 'Triple nested loop structure' };
        }
        
        // Check for nested loops
        if (patterns.nestedLoops.test(line)) {
            return { complexity: 'O(n^2)', explanation: 'Nested loop structure' };
        }
        
        // Check for sorting algorithms
        if (patterns.bubbleSort.test(line)) {
            return { complexity: 'O(n^2)', explanation: 'Bubble sort algorithm' };
        }
        
        if (patterns.sort.test(line)) {
            return { complexity: 'O(n log n)', explanation: 'Efficient sorting algorithm' };
        }
        
        // Check for single loops
        if (patterns.forLoop.test(line) || patterns.whileLoop.test(line)) {
            return { complexity: 'O(n)', explanation: 'Single loop iteration' };
        }
        
        // Check for binary search
        if (patterns.binarySearch.test(line)) {
            return { complexity: 'O(log n)', explanation: 'Binary search algorithm' };
        }
        
        // Check for logarithmic operations
        if (patterns.logarithmic.test(line)) {
            return { complexity: 'O(log n)', explanation: 'Logarithmic operation' };
        }
        
        // Check for linear search
        if (patterns.linearSearch.test(line)) {
            return { complexity: 'O(n)', explanation: 'Linear search operation' };
        }
        
        // Check for hash/array access
        if (patterns.hashAccess.test(line) || patterns.arrayAccess.test(line)) {
            return { complexity: 'O(1)', explanation: 'Direct access operation' };
        }
        
        // Default case
        return { complexity: 'O(1)', explanation: 'Constant time operation' };
    }
    
    isWorseComplexity(complexity1, complexity2) {
        const complexityOrder = {
            'O(1)': 1,
            'O(log n)': 2,
            'O(n)': 3,
            'O(n log n)': 4,
            'O(n^2)': 5,
            'O(n^3)': 6,
            'O(n!)': 7
        };
        
        return complexityOrder[complexity1] > complexityOrder[complexity2];
    }
    
    filterComplexities(lineAnalysis) {
        // If there are complexities higher than O(1), remove O(1) operations
        const hasHigherComplexity = lineAnalysis.some(line => line.complexity !== 'O(1)');
        
        if (hasHigherComplexity) {
            return lineAnalysis.filter(line => line.complexity !== 'O(1)');
        }
        
        return lineAnalysis;
    }
    
    calculateFinalComplexity(lineAnalysis) {
        if (lineAnalysis.length === 0) return 'O(1)';
        
        const complexities = lineAnalysis.map(line => line.complexity);
        const uniqueComplexities = [...new Set(complexities)];
        
        // Return the worst complexity
        return uniqueComplexities.reduce((worst, current) => {
            return this.isWorseComplexity(current, worst) ? current : worst;
        }, 'O(1)');
    }
    
    calculateBestCase(lineAnalysis) {
        if (lineAnalysis.length === 0) return 'O(1)';
        
        const complexities = lineAnalysis.map(line => line.complexity);
        const uniqueComplexities = [...new Set(complexities)];
        
        // Return the best complexity
        return uniqueComplexities.reduce((best, current) => {
            return this.isWorseComplexity(best, current) ? current : best;
        }, 'O(n!)');
    }
    
    calculateSpaceComplexity(code, language) {
        // Simple space complexity analysis
        if (code.includes('new Array') || code.includes('[]') || code.includes('list')) {
            return 'O(n)';
        }
        
        if (code.includes('recursion') || code.includes('recursive')) {
            return 'O(n)'; // Stack space
        }
        
        return 'O(1)';
    }

    generateOptimizationSuggestions(complexity, lineAnalysis) {
        const suggestions = [];

        if (complexity === 'O(n^3)' || complexity === 'O(n!)') {
            suggestions.push('Considere algoritmos mais eficientes ou técnicas de otimização');
            suggestions.push('Revise a lógica para evitar operações desnecessárias');
        } else if (complexity === 'O(n^2)') {
            suggestions.push('Considere usar estruturas de dados mais eficientes como hash tables');
            suggestions.push('Verifique se é possível reduzir loops aninhados');
        } else if (complexity === 'O(n)') {
            suggestions.push('Boa performance linear, considere memoização se houver recálculos');
        } else {
            suggestions.push('Complexidade já está otimizada');
        }

        // Check for specific patterns
        const hasNestedLoops = lineAnalysis.some(line => line.complexity === 'O(n^2)');
        if (hasNestedLoops) {
            suggestions.push('Considere otimizar loops aninhados usando técnicas como two-pointers');
        }

        const hasLinearSearch = lineAnalysis.some(line => line.explanation.includes('Linear search'));
        if (hasLinearSearch) {
            suggestions.push('Considere usar binary search se os dados estiverem ordenados');
        }

        return suggestions;
    }

    calculateQualityScore(complexity) {
        const qualityMap = {
            'O(1)': 10,
            'O(log n)': 9,
            'O(n)': 7,
            'O(n log n)': 6,
            'O(n^2)': 4,
            'O(n^3)': 2,
            'O(n!)': 1
        };

        return qualityMap[complexity] || 5;
    }
}

module.exports = ComplexityAnalyzer;
