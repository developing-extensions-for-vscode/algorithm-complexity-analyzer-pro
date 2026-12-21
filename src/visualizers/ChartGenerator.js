
class ChartGenerator {
    static generateComplexityChart(data) {
        return {
            type: 'line',
            data: {
                labels: data.labels,
                datasets: data.datasets
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Algorithm Complexity Comparison'
                    }
                },
                scales: {
                    y: {
                        type: 'logarithmic',
                        title: {
                            display: true,
                            text: 'Operations'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Input Size (n)'
                        }
                    }
                }
            }
        };
    }
    
    static generatePerformanceChart(results) {
        return {
            type: 'bar',
            data: {
                labels: results.map(r => `n=${r.size}`),
                datasets: [{
                    label: 'Execution Time (ms)',
                    data: results.map(r => r.time),
                    backgroundColor: 'rgba(102, 126, 234, 0.8)',
                    borderColor: 'rgba(102, 126, 234, 1)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Performance Test Results'
                    }
                },
                scales: {
                    y: {
                        title: {
                            display: true,
                            text: 'Time (ms)'
                        }
                    }
                }
            }
        };
    }
}

module.exports = ChartGenerator;
