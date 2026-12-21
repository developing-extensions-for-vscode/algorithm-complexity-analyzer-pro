#!/bin/bash

# 🛠️ Script de Setup do Ambiente de Desenvolvimento
# Algorithm Complexity Analyzer
# Autor: Algorithm Tools Team

set -e

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

log_info() {
    echo -e "${BLUE}ℹ️  INFO${NC}: $1"
}

log_success() {
    echo -e "${GREEN}✅ SUCCESS${NC}: $1"
}

log_warning() {
    echo -e "${YELLOW}⚠️  WARNING${NC}: $1"
}

log_error() {
    echo -e "${RED}❌ ERROR${NC}: $1"
}

log_step() {
    echo -e "${PURPLE}🔄 STEP${NC}: $1"
}

# Banner
echo -e "${CYAN}"
cat << "EOF"
╔══════════════════════════════════════════════════════════════╗
║           🛠️  ALGORITHM COMPLEXITY ANALYZER 🛠️             ║
║                Development Environment Setup                ║
║                                                              ║
║  Setting up everything for VS Code extension development    ║
╚══════════════════════════════════════════════════════════════╝
EOF
echo -e "${NC}"

log_step "Configurando ambiente de desenvolvimento..."

# Verificar Node.js
if ! command -v node &> /dev/null; then
    log_error "Node.js não encontrado. Instale em https://nodejs.org/"
    exit 1
fi

NODE_VERSION=$(node --version)
log_success "Node.js encontrado: $NODE_VERSION"

# Verificar NPM
if ! command -v npm &> /dev/null; then
    log_error "NPM não encontrado."
    exit 1
fi

NPM_VERSION=$(npm --version)
log_success "NPM encontrado: $NPM_VERSION"

# Instalar dependências globais
log_step "Instalando dependências globais..."

# VSCE para empacotamento e publicação (versão compatível com Node.js v18)
if ! command -v vsce &> /dev/null; then
    log_info "Instalando VSCE versão compatível..."
    npm install -g @vscode/vsce@2.15.0
    log_success "VSCE instalado!"
else
    # Verificar se é uma versão compatível
    VSCE_VERSION=$(vsce --version 2>/dev/null || echo "unknown")
    if [[ "$VSCE_VERSION" == "unknown" ]] || [[ "$VSCE_VERSION" =~ ^3\. ]]; then
        log_warning "Versão do VSCE incompatível com Node.js v18. Reinstalando versão compatível..."
        npm uninstall -g @vscode/vsce 2>/dev/null || true
        npm install -g @vscode/vsce@2.15.0
        log_success "VSCE reinstalado com versão compatível!"
    else
        log_info "VSCE já está instalado com versão compatível."
    fi
fi

# Yeoman e generator para extensões (opcional)
if ! command -v yo &> /dev/null; then
    log_info "Instalando Yeoman..."
    npm install -g yo generator-code
    log_success "Yeoman instalado!"
fi

# Instalar dependências do projeto
log_step "Instalando dependências do projeto..."
npm install
log_success "Dependências do projeto instaladas!"

# Verificar VS Code
if ! command -v code &> /dev/null; then
    log_warning "VS Code não encontrado no PATH."
    log_info "Certifique-se de ter o VS Code instalado e configurado."
else
    VSCODE_VERSION=$(code --version | head -n1)
    log_success "VS Code encontrado: $VSCODE_VERSION"
fi

# Criar estrutura de diretórios se não existir
log_step "Verificando estrutura de diretórios..."

REQUIRED_DIRS=("scripts" "dist" "test-files" ".vscode")
for dir in "${REQUIRED_DIRS[@]}"; do
    if [ ! -d "$dir" ]; then
        mkdir -p "$dir"
        log_success "Diretório criado: $dir"
    fi
done

# Configurar VS Code settings para desenvolvimento
log_step "Configurando settings do VS Code..."

cat > .vscode/settings.json << 'EOF'
{
    "files.exclude": {
        "**/node_modules": true,
        "**/.git": true,
        "**/dist": false,
        "**/*.vsix": false
    },
    "search.exclude": {
        "**/node_modules": true,
        "**/dist": false
    },
    "typescript.preferences.includePackageJsonAutoImports": "auto",
    "javascript.preferences.includePackageJsonAutoImports": "auto",
    "editor.codeActionsOnSave": {
        "source.fixAll": true
    },
    "files.associations": {
        "*.json": "jsonc"
    },
    "emmet.includeLanguages": {
        "javascript": "javascriptreact"
    }
}
EOF

# Configurar launch.json para debug
cat > .vscode/launch.json << 'EOF'
{
    "version": "0.2.0",
    "configurations": [
        {
            "name": "🧮 Launch Extension",
            "type": "extensionHost",
            "request": "launch",
            "args": [
                "--extensionDevelopmentPath=${workspaceFolder}"
            ],
            "outFiles": [
                "${workspaceFolder}/src/**/*.js"
            ],
            "preLaunchTask": "${workspaceFolder}/scripts/build-extension.sh"
        },
        {
            "name": "🔧 Debug Extension",
            "type": "extensionHost",
            "request": "launch",
            "args": [
                "--extensionDevelopmentPath=${workspaceFolder}",
                "--disable-extensions"
            ],
            "outFiles": [
                "${workspaceFolder}/src/**/*.js"
            ]
        }
    ]
}
EOF

# Configurar tasks.json
cat > .vscode/tasks.json << 'EOF'
{
    "version": "2.0.0",
    "tasks": [
        {
            "label": "📦 Build Extension",
            "type": "shell",
            "command": "./scripts/build-extension.sh",
            "group": {
                "kind": "build",
                "isDefault": true
            },
            "presentation": {
                "echo": true,
                "reveal": "always",
                "focus": false,
                "panel": "shared"
            },
            "problemMatcher": []
        },
        {
            "label": "🚀 Publish Extension",
            "type": "shell",
            "command": "./scripts/publish-extension.sh",
            "group": "build",
            "presentation": {
                "echo": true,
                "reveal": "always",
                "focus": false,
                "panel": "shared"
            },
            "problemMatcher": []
        },
        {
            "label": "🧪 Install Local",
            "type": "shell",
            "command": "./scripts/install-extension.sh --local",
            "group": "build",
            "dependsOn": "📦 Build Extension",
            "presentation": {
                "echo": true,
                "reveal": "always",
                "focus": false,
                "panel": "shared"
            },
            "problemMatcher": []
        }
    ]
}
EOF

log_success "Configurações do VS Code criadas!"

# Criar .gitignore se não existir
if [ ! -f ".gitignore" ]; then
    log_step "Criando .gitignore..."
    cat > .gitignore << 'EOF'
# Dependencies
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Build outputs
dist/
*.vsix
backup/

# Logs
logs/
*.log
deploy.log

# Runtime data
pids/
*.pid
*.seed
*.pid.lock

# Directory for instrumented libs generated by jscoverage/JSCover
lib-cov/

# Coverage directory used by tools like istanbul
coverage/

# Grunt intermediate storage
.grunt/

# node-waf configuration
.lock-wscript

# Compiled binary addons
build/Release/

# Dependency directories
jspm_packages/

# Optional npm cache directory
.npm/

# Optional REPL history
.node_repl_history

# Output of 'npm pack'
*.tgz

# Yarn Integrity file
.yarn-integrity

# dotenv environment variables file
.env

# VS Code
.vscode/settings.json
!.vscode/launch.json
!.vscode/tasks.json
!.vscode/extensions.json

# macOS
.DS_Store
.AppleDouble
.LSOverride

# Windows
Thumbs.db
ehthumbs.db
Desktop.ini

# Linux
*~

# Temporary files
temp_*
*.tmp
*.temp

# Extension specific
test-results/
coverage-reports/
EOF
    log_success ".gitignore criado!"
fi

# Tornar scripts executáveis
log_step "Configurando permissões dos scripts..."
chmod +x scripts/*.sh
log_success "Permissões dos scripts configuradas!"

# Criar exemplo de teste
if [ ! -f "test-files/example.js" ]; then
    log_step "Criando arquivos de exemplo para testes..."

    mkdir -p test-files

    cat > test-files/example.js << 'EOF'
// 🧮 Exemplo de algoritmo para testar a extensão Algorithm Complexity Analyzer
// Experimente analisar este código!

// Busca linear - O(n)
function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }
    return -1;
}

// Bubble sort - O(n²)
function bubbleSort(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            }
        }
    }
    return arr;
}

// Binary search - O(log n)
function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        if (arr[mid] === target) {
            return mid;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;
}

// Fibonacci recursivo - O(2^n)
function fibonacci(n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

// Fibonacci com memoização - O(n)
function fibonacciMemo(n, memo = {}) {
    if (n in memo) return memo[n];
    if (n <= 1) return n;

    memo[n] = fibonacciMemo(n - 1, memo) + fibonacciMemo(n - 2, memo);
    return memo[n];
}
EOF

    cat > test-files/example.py << 'EOF'
# 🧮 Exemplo de algoritmo Python para testar a extensão
# Experimente analisar este código!

def linear_search(arr, target):
    """Busca linear - O(n)"""
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1

def bubble_sort(arr):
    """Bubble sort - O(n²)"""
    n = len(arr)
    for i in range(n):
        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    return arr

def binary_search(arr, target):
    """Binary search - O(log n)"""
    left, right = 0, len(arr) - 1

    while left <= right:
        mid = (left + right) // 2

        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return -1

def fibonacci(n):
    """Fibonacci recursivo - O(2^n)"""
    if n <= 1:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

def fibonacci_memo(n, memo={}):
    """Fibonacci com memoização - O(n)"""
    if n in memo:
        return memo[n]
    if n <= 1:
        return n

    memo[n] = fibonacci_memo(n - 1, memo) + fibonacci_memo(n - 2, memo)
    return memo[n]
EOF

    log_success "Arquivos de exemplo criados!"
fi

# Informações finais
echo -e "${GREEN}"
cat << "EOF"
╔══════════════════════════════════════════════════════════════╗
║                🎉 SETUP CONCLUÍDO! 🎉                      ║
╚══════════════════════════════════════════════════════════════╝
EOF
echo -e "${NC}"

echo -e "${CYAN}🛠️  AMBIENTE DE DESENVOLVIMENTO CONFIGURADO:${NC}"
echo "  ✅ Node.js e NPM verificados"
echo "  ✅ VSCE instalado para empacotamento"
echo "  ✅ Dependências do projeto instaladas"
echo "  ✅ Configurações do VS Code criadas"
echo "  ✅ Scripts de build tornados executáveis"
echo "  ✅ Arquivos de exemplo criados"

echo
echo -e "${BLUE}🚀 COMO USAR:${NC}"
echo "  1. 🔥 Pressione F5 para executar a extensão em modo debug"
echo "  2. 📦 Use Ctrl+Shift+P → 'Tasks: Run Task' → 'Build Extension'"
echo "  3. 🧪 Teste com os arquivos em test-files/"
echo "  4. 📊 Analise algoritmos com Ctrl+Shift+P → 'Algorithm Analyzer'"

echo
echo -e "${YELLOW}📝 COMANDOS ÚTEIS:${NC}"
echo "  ./scripts/build-extension.sh     - Build da extensão"
echo "  ./scripts/publish-extension.sh   - Publicar no marketplace"
echo "  ./scripts/install-extension.sh   - Instalar/gerenciar extensão"
echo "  ./scripts/deploy-extension.sh    - Deploy completo"

echo
echo -e "${GREEN}✨ Pronto para desenvolvimento! Boa codificação! 🚀${NC}"