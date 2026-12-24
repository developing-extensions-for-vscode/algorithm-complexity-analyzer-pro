#!/usr/bin/env node

/**
 * Script to update all files to use environment configuration
 * This script replaces hardcoded API keys and URLs with environment variables
 */

const fs = require('fs');
const path = require('path');

// Configuration for replacements
const replacements = [
    {
        // Gemini API Key replacement
        pattern: /this\.GEMINI_API_KEY = ['"`]AIzaSy[^'"`]+['"`];?/g,
        replacement: "this.GEMINI_API_KEY = environmentConfig.GEMINI_API_KEY;"
    },
    {
        // Gemini API URL replacement
        pattern: /this\.GEMINI_API_URL = ['"`]https:\/\/generativelanguage\.googleapis\.com[^'"`]+['"`];?/g,
        replacement: "this.GEMINI_API_URL = environmentConfig.GEMINI_API_URL;"
    },
    {
        // Supabase URL replacement
        pattern: /this\.supabaseUrl = ['"`]https:\/\/[^'"`]+\.supabase\.co['"`];?/g,
        replacement: "this.supabaseUrl = environmentConfig.SUPABASE_URL;"
    },
    {
        // Supabase key replacement
        pattern: /this\.supabaseAnonKey = ['"`]eyJ[^'"`]+['"`];?/g,
        replacement: "this.supabaseAnonKey = environmentConfig.SUPABASE_ANON_KEY;"
    }
];

// Import statements to add
const environmentImport = "const environmentConfig = require('../config/environment');";
const environmentImportVariations = [
    "const environmentConfig = require('../config/environment');",
    "const environmentConfig = require('../../config/environment');",
    "const environmentConfig = require('./config/environment');",
    "const environmentConfig = require('../../../config/environment');"
];

function findCorrectImportPath(filePath) {
    const configPath = path.join(__dirname, '../src/config/environment.js');
    const fileDir = path.dirname(filePath);
    const relativePath = path.relative(fileDir, configPath);

    // Convert backslashes to forward slashes for cross-platform compatibility
    const normalizedPath = relativePath.replace(/\\/g, '/');

    // Ensure it starts with ./ or ../
    if (!normalizedPath.startsWith('.')) {
        return './' + normalizedPath;
    }

    return normalizedPath.replace('.js', '');
}

function updateFile(filePath) {
    console.log(`📝 Processing: ${filePath}`);

    try {
        let content = fs.readFileSync(filePath, 'utf8');
        let modified = false;

        // Check if file needs environment config
        const needsEnvironmentConfig = replacements.some(rep => rep.pattern.test(content));

        if (!needsEnvironmentConfig) {
            console.log(`   ✅ No changes needed`);
            return;
        }

        // Add environment import if not present
        if (!content.includes('environmentConfig')) {
            const correctImportPath = findCorrectImportPath(filePath);
            const importStatement = `const environmentConfig = require('${correctImportPath}');`;

            // Find the best place to insert the import
            const lines = content.split('\n');
            let insertIndex = 0;

            // Insert after existing requires
            for (let i = 0; i < lines.length; i++) {
                if (lines[i].trim().startsWith('const ') && lines[i].includes('require(')) {
                    insertIndex = i + 1;
                } else if (lines[i].trim().startsWith('class ') ||
                          lines[i].trim().startsWith('function ') ||
                          lines[i].trim().startsWith('module.exports')) {
                    break;
                }
            }

            lines.splice(insertIndex, 0, importStatement);
            content = lines.join('\n');
            modified = true;
            console.log(`   📦 Added environment import`);
        }

        // Apply replacements
        for (const replacement of replacements) {
            if (replacement.pattern.test(content)) {
                content = content.replace(replacement.pattern, replacement.replacement);
                modified = true;
                console.log(`   🔄 Applied replacement: ${replacement.replacement}`);
            }
        }

        if (modified) {
            fs.writeFileSync(filePath, content);
            console.log(`   ✅ File updated successfully`);
        }

    } catch (error) {
        console.error(`   ❌ Error processing file: ${error.message}`);
    }
}

function findJavaScriptFiles(dir, extensions = ['.js']) {
    let files = [];

    try {
        const items = fs.readdirSync(dir);

        for (const item of items) {
            const fullPath = path.join(dir, item);
            const stat = fs.statSync(fullPath);

            if (stat.isDirectory()) {
                // Skip node_modules and other irrelevant directories
                if (!['node_modules', '.git', '.vscode', 'dist', 'out'].includes(item)) {
                    files = files.concat(findJavaScriptFiles(fullPath, extensions));
                }
            } else if (extensions.some(ext => item.endsWith(ext))) {
                files.push(fullPath);
            }
        }
    } catch (error) {
        console.error(`Error reading directory ${dir}:`, error.message);
    }

    return files;
}

function main() {
    console.log('🚀 Starting environment configuration update...\n');

    const srcDir = path.join(__dirname, '../src');
    const jsFiles = findJavaScriptFiles(srcDir);

    console.log(`📁 Found ${jsFiles.length} JavaScript files to process\n`);

    for (const file of jsFiles) {
        updateFile(file);
    }

    console.log('\n✨ Environment configuration update completed!');
    console.log('\n📋 Summary:');
    console.log('   - All API keys and URLs now use environment variables');
    console.log('   - Environment config imports added where needed');
    console.log('   - Files updated to use centralized configuration');
    console.log('\n💡 Next steps:');
    console.log('   1. Review the updated files');
    console.log('   2. Test the extension to ensure everything works');
    console.log('   3. Update your .env file with correct values');
    console.log('   4. Add .env to .gitignore if not already there');
}

if (require.main === module) {
    main();
}

module.exports = { updateFile, findJavaScriptFiles };