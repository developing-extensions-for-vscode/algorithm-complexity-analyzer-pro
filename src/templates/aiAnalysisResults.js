function getAIAnalysisResultsHTML(analysis) {
    const aiBadge = analysis.aiPowered ?
        '<span class="ai-badge">🤖 Powered by Gemini AI</span>' :
        '<span class="fallback-badge">📊 Local Analysis</span>';

    const qualityStars = '★'.repeat(Math.floor(analysis.qualityScore / 2)) +
                        '☆'.repeat(5 - Math.floor(analysis.qualityScore / 2));

    return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Algorithm Analysis - AI Powered</title>
        <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
        <style>
            body {
                font-family: 'Segoe UI', sans-serif;
                background: linear-gradient(135deg, #1e1e1e 0%, #2d2d30 100%);
                color: #fff;
                padding: 20px;
                margin: 0;
                line-height: 1.6;
            }
            .container {
                max-width: 1200px;
                margin: 0 auto;
            }
            .header {
                text-align: center;
                margin-bottom: 30px;
                padding: 25px;
                background: linear-gradient(45deg, #007acc, #005a9e);
                border-radius: 15px;
                box-shadow: 0 8px 32px rgba(0, 122, 204, 0.3);
            }
            .ai-badge {
                background: linear-gradient(45deg, #4CAF50, #45a049);
                color: white;
                padding: 8px 16px;
                border-radius: 20px;
                font-size: 14px;
                font-weight: bold;
                display: inline-block;
                margin-bottom: 10px;
                animation: pulse 2s infinite;
            }
            .fallback-badge {
                background: linear-gradient(45deg, #ff9800, #f57c00);
                color: white;
                padding: 8px 16px;
                border-radius: 20px;
                font-size: 14px;
                font-weight: bold;
                display: inline-block;
                margin-bottom: 10px;
            }
            @keyframes pulse {
                0% { box-shadow: 0 0 0 0 rgba(76, 175, 80, 0.7); }
                70% { box-shadow: 0 0 0 10px rgba(76, 175, 80, 0); }
                100% { box-shadow: 0 0 0 0 rgba(76, 175, 80, 0); }
            }
            .main-grid {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 20px;
                margin-bottom: 20px;
            }
            .complexity-card {
                background: rgba(255, 255, 255, 0.1);
                backdrop-filter: blur(10px);
                border-radius: 15px;
                padding: 25px;
                border: 1px solid rgba(255, 255, 255, 0.2);
                box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
            }
            .complexity-value {
                font-size: 2.5em;
                font-weight: bold;
                text-align: center;
                margin: 15px 0;
                text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
            }
            .O1 { color: #4CAF50; }
            .Ologn { color: #8BC34A; }
            .On { color: #FFC107; }
            .Onlogn { color: #FF9800; }
            .On2 { color: #FF5722; }
            .On3 { color: #F44336; }
            .O2n { color: #9C27B0; }
            .Onf { color: #E91E63; }
            .tabs {
                display: flex;
                background: rgba(255, 255, 255, 0.1);
                border-radius: 10px 10px 0 0;
                margin-top: 20px;
            }
            .tab {
                flex: 1;
                padding: 15px;
                text-align: center;
                cursor: pointer;
                border-radius: 10px 10px 0 0;
                transition: all 0.3s ease;
                border: none;
                background: transparent;
                color: #fff;
                font-size: 14px;
                font-weight: bold;
            }
            .tab.active {
                background: linear-gradient(45deg, #007acc, #005a9e);
                box-shadow: 0 4px 15px rgba(0, 122, 204, 0.4);
            }
            .tab-content {
                background: rgba(255, 255, 255, 0.1);
                backdrop-filter: blur(10px);
                border-radius: 0 0 15px 15px;
                padding: 25px;
                border: 1px solid rgba(255, 255, 255, 0.2);
                display: none;
            }
            .tab-content.active {
                display: block;
            }
            .line-analysis {
                margin: 10px 0;
                padding: 15px;
                background: rgba(0, 0, 0, 0.3);
                border-radius: 8px;
                border-left: 4px solid #007acc;
            }
            .line-number {
                color: #888;
                font-weight: bold;
                margin-right: 10px;
            }
            .code-line {
                font-family: 'Consolas', 'Monaco', monospace;
                background: rgba(0, 0, 0, 0.5);
                padding: 8px;
                border-radius: 4px;
                margin: 8px 0;
                white-space: pre-wrap;
            }
            .optimization-item {
                background: rgba(76, 175, 80, 0.2);
                border: 1px solid rgba(76, 175, 80, 0.4);
                border-radius: 8px;
                padding: 15px;
                margin: 10px 0;
                border-left: 4px solid #4CAF50;
            }
            .memory-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 15px;
                margin: 20px 0;
            }
            .memory-item {
                background: rgba(255, 255, 255, 0.1);
                padding: 15px;
                border-radius: 10px;
                text-align: center;
                border: 1px solid rgba(255, 255, 255, 0.2);
            }
            .quality-score {
                text-align: center;
                margin: 20px 0;
                padding: 20px;
                background: rgba(255, 255, 255, 0.1);
                border-radius: 15px;
            }
            .stars {
                font-size: 2em;
                color: #FFD700;
                margin: 10px 0;
            }
            .performance-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 15px;
                margin: 20px 0;
            }
            .performance-item {
                background: rgba(255, 255, 255, 0.1);
                padding: 20px;
                border-radius: 10px;
                border: 1px solid rgba(255, 255, 255, 0.2);
            }
            .chart-container {
                position: relative;
                height: 300px;
                margin: 20px 0;
                background: rgba(255, 255, 255, 0.1);
                border-radius: 15px;
                padding: 20px;
            }
            .timestamp {
                text-align: center;
                color: #888;
                font-size: 12px;
                margin-top: 20px;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                ${aiBadge}
                <h1>🧮 Algorithm Complexity Analysis</h1>
                <p>${analysis.algorithmPattern || 'Algorithm Pattern Analysis'}</p>
                <div class="quality-score">
                    <div>Code Quality Score</div>
                    <div class="stars">${qualityStars}</div>
                    <div>${analysis.qualityScore}/10</div>
                </div>
            </div>

            <div class="main-grid">
                <div class="complexity-card">
                    <h3>📊 Time Complexity</h3>
                    <div class="complexity-value ${getComplexityClass(analysis.overallComplexity)}">
                        ${analysis.overallComplexity}
                    </div>
                    <p><strong>Explanation:</strong> ${analysis.overallComplexityExplanation || 'Overall algorithm complexity'}</p>

                    ${analysis.timeComplexity ? `
                    <div style="margin-top: 20px;">
                        <div><strong>Best Case:</strong> ${analysis.timeComplexity.best}</div>
                        <div><strong>Average Case:</strong> ${analysis.timeComplexity.average}</div>
                        <div><strong>Worst Case:</strong> ${analysis.timeComplexity.worst}</div>
                    </div>
                    ` : ''}
                </div>

                <div class="complexity-card">
                    <h3>🧠 Space Complexity</h3>
                    <div class="complexity-value ${getComplexityClass(analysis.spaceComplexity)}">
                        ${analysis.spaceComplexity}
                    </div>
                    <p><strong>Explanation:</strong> ${analysis.spaceComplexityExplanation || 'Memory usage analysis'}</p>

                    ${analysis.memoryUsage ? `
                    <div class="memory-grid">
                        <div class="memory-item">
                            <strong>Variables</strong><br>
                            ${analysis.memoryUsage.variables}
                        </div>
                        <div class="memory-item">
                            <strong>Stack</strong><br>
                            ${analysis.memoryUsage.recursiveStack}
                        </div>
                        <div class="memory-item">
                            <strong>Auxiliary</strong><br>
                            ${analysis.memoryUsage.auxiliarySpace}
                        </div>
                    </div>
                    ` : ''}
                </div>
            </div>

            <div class="tabs">
                <button class="tab active" onclick="showTab('analysis')">📋 Line Analysis</button>
                <button class="tab" onclick="showTab('optimization')">⚡ Optimizations</button>
                <button class="tab" onclick="showTab('performance')">📈 Performance</button>
                <button class="tab" onclick="showTab('comparison')">🔄 Alternatives</button>
            </div>

            <div id="analysis-content" class="tab-content active">
                <h3>📋 Detailed Line Analysis</h3>
                ${analysis.lineAnalysis && Array.isArray(analysis.lineAnalysis) ? analysis.lineAnalysis.map(line => `
                    <div class="line-analysis">
                        <div>
                            <span class="line-number">Line ${line.lineNumber}:</span>
                            <span class="complexity-value ${getComplexityClass(line.complexity)}" style="font-size: 1.2em;">
                                ${line.complexity}
                            </span>
                        </div>
                        <div class="code-line">${escapeHtml(line.code)}</div>
                        <div><strong>Analysis:</strong> ${line.explanation}</div>
                    </div>
                `).join('') : '<p>No detailed line analysis available.</p>'}
            </div>

            <div id="optimization-content" class="tab-content">
                <h3>⚡ Optimization Suggestions</h3>
                ${analysis.optimizationSuggestions && Array.isArray(analysis.optimizationSuggestions) ? analysis.optimizationSuggestions.map(suggestion => `
                    <div class="optimization-item">
                        <strong>💡 Suggestion:</strong> ${suggestion}
                    </div>
                `).join('') : '<p>No optimization suggestions available.</p>'}

                ${analysis.dataStructures && Array.isArray(analysis.dataStructures) ? `
                <h4>🏗️ Data Structures Used</h4>
                <div style="background: rgba(0, 0, 0, 0.3); padding: 15px; border-radius: 8px;">
                    ${analysis.dataStructures.map(ds => `<span style="background: #007acc; padding: 5px 10px; margin: 5px; border-radius: 15px; display: inline-block;">${ds}</span>`).join('')}
                </div>
                ` : ''}
            </div>

            <div id="performance-content" class="tab-content">
                <h3>📈 Real-World Performance</h3>
                ${analysis.realWorldPerformance ? `
                <div class="performance-grid">
                    <div class="performance-item">
                        <h4>🔹 Small Input (n < 100)</h4>
                        <p>${analysis.realWorldPerformance.smallInput}</p>
                    </div>
                    <div class="performance-item">
                        <h4>🔸 Medium Input (n = 1K-10K)</h4>
                        <p>${analysis.realWorldPerformance.mediumInput}</p>
                    </div>
                    <div class="performance-item">
                        <h4>🔴 Large Input (n > 100K)</h4>
                        <p>${analysis.realWorldPerformance.largeInput}</p>
                    </div>
                </div>
                ` : '<p>Performance analysis not available.</p>'}

                ${analysis.scalability ? `
                <div class="complexity-card">
                    <h4>📊 Scalability Analysis</h4>
                    <div class="complexity-value">Rating: ${analysis.scalability.rating}/10</div>
                    <p>${analysis.scalability.explanation}</p>
                </div>
                ` : ''}

                <div class="chart-container">
                    <canvas id="complexityChart"></canvas>
                </div>
            </div>

            <div id="comparison-content" class="tab-content">
                <h3>🔄 Alternative Algorithms</h3>
                ${analysis.comparison ? `
                <h4>💡 Better Alternatives</h4>
                ${analysis.comparison.betterAlternatives && Array.isArray(analysis.comparison.betterAlternatives) ? analysis.comparison.betterAlternatives.map(alt => `
                    <div style="background: rgba(76, 175, 80, 0.2); padding: 15px; margin: 10px 0; border-radius: 8px; border-left: 4px solid #4CAF50;">
                        <strong>Alternative:</strong> ${alt}
                    </div>
                `).join('') : '<p>No better alternatives identified.</p>'}

                <h4>⚖️ Trade-offs Analysis</h4>
                <div style="background: rgba(255, 193, 7, 0.2); padding: 15px; border-radius: 8px; border-left: 4px solid #FFC107;">
                    ${analysis.comparison.tradeoffs || 'No trade-offs analysis available.'}
                </div>
                ` : '<p>Comparison analysis not available.</p>'}

                <h4>🎯 Problem Classification</h4>
                <div style="background: rgba(0, 122, 204, 0.2); padding: 15px; border-radius: 8px; border-left: 4px solid #007acc;">
                    <strong>Problem Type:</strong> ${analysis.problemType || 'Not classified'}
                </div>
            </div>

            <div class="timestamp">
                Analysis completed at: ${analysis.analysisTimestamp || new Date().toISOString()}<br>
                Code length: ${analysis.codeLength || 'N/A'} lines |
                Engine: ${analysis.apiVersion || 'local'} |
                AI Powered: ${analysis.aiPowered ? 'Yes' : 'No'}
                ${analysis.fallbackReason ? `<br>Fallback reason: ${analysis.fallbackReason}` : ''}
            </div>
        </div>

        <script>
            function showTab(tabName) {
                // Hide all tab contents
                document.querySelectorAll('.tab-content').forEach(content => {
                    content.classList.remove('active');
                });

                // Hide all tab buttons
                document.querySelectorAll('.tab').forEach(tab => {
                    tab.classList.remove('active');
                });

                // Show selected tab content
                document.getElementById(tabName + '-content').classList.add('active');

                // Activate selected tab button
                event.target.classList.add('active');
            }

            // Create complexity comparison chart
            const ctx = document.getElementById('complexityChart').getContext('2d');
            new Chart(ctx, {
                type: 'line',
                data: {
                    labels: ['1', '10', '100', '1K', '10K', '100K', '1M'],
                    datasets: [{
                        label: 'Current Algorithm',
                        data: getComplexityData('${analysis.overallComplexity}'),
                        borderColor: '#007acc',
                        backgroundColor: 'rgba(0, 122, 204, 0.2)',
                        tension: 0.4
                    }, {
                        label: 'O(1) - Ideal',
                        data: [1, 1, 1, 1, 1, 1, 1],
                        borderColor: '#4CAF50',
                        backgroundColor: 'rgba(76, 175, 80, 0.1)',
                        borderDash: [5, 5]
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        y: {
                            type: 'logarithmic',
                            title: {
                                display: true,
                                text: 'Operations'
                            },
                            grid: {
                                color: 'rgba(255, 255, 255, 0.1)'
                            },
                            ticks: {
                                color: '#fff'
                            }
                        },
                        x: {
                            title: {
                                display: true,
                                text: 'Input Size (n)'
                            },
                            grid: {
                                color: 'rgba(255, 255, 255, 0.1)'
                            },
                            ticks: {
                                color: '#fff'
                            }
                        }
                    },
                    plugins: {
                        legend: {
                            labels: {
                                color: '#fff'
                            }
                        }
                    }
                }
            });

            function getComplexityData(complexity) {
                const n = [1, 10, 100, 1000, 10000, 100000, 1000000];
                switch(complexity) {
                    case 'O(1)': return [1, 1, 1, 1, 1, 1, 1];
                    case 'O(log n)': return n.map(x => Math.log2(x));
                    case 'O(n)': return n;
                    case 'O(n log n)': return n.map(x => x * Math.log2(x));
                    case 'O(n^2)': return n.map(x => x * x);
                    case 'O(n^3)': return n.map(x => x * x * x);
                    case 'O(2^n)': return n.map(x => Math.pow(2, Math.min(x, 20))); // Limit to prevent overflow
                    default: return n;
                }
            }
        </script>
    </body>
    </html>
    `;
}

function getComplexityClass(complexity) {
    const classMap = {
        'O(1)': 'O1',
        'O(log n)': 'Ologn',
        'O(n)': 'On',
        'O(n log n)': 'Onlogn',
        'O(n^2)': 'On2',
        'O(n^3)': 'On3',
        'O(2^n)': 'O2n',
        'O(n!)': 'Onf'
    };
    return classMap[complexity] || 'On';
}

function escapeHtml(text) {
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

module.exports = { getAIAnalysisResultsHTML };