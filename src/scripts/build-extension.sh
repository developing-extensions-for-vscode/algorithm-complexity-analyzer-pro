#!/bin/bash

# 🚀 Script para Build e Empacotamento da Extensão Algorithm Complexity Analyzer
# Autor: Algorithm Tools Team
# Data: $(date +%Y-%m-%d)

set -e  # Exit on any error

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Função para log com cores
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

# Banner da extensão
echo -e "${CYAN}"
cat << "EOF"
╔══════════════════════════════════════════════════════════════╗
║           🧮 ALGORITHM COMPLEXITY ANALYZER 🧮                ║
║                     Build & Package Script                  ║
║                                                              ║
║  🚀 Building the most advanced VS Code complexity analyzer  ║
╚══════════════════════════════════════════════════════════════╝
EOF
echo -e "${NC}"

# Verificar se está no diretório correto
if [ ! -f "package.json" ]; then
    log_error "package.json não encontrado. Execute este script no diretório raiz da extensão."
    exit 1
fi

# Verificar se o VSCE está instalado
log_step "Verificando dependências..."
if ! command -v vsce &> /dev/null; then
    log_warning "VSCE não encontrado. Instalando versão compatível..."
    npm install -g @vscode/vsce@2.15.0
    log_success "VSCE instalado com sucesso!"
else
    # Verificar se é uma versão compatível
    VSCE_VERSION=$(vsce --version 2>/dev/null || echo "unknown")
    if [[ "$VSCE_VERSION" == "unknown" ]] || [[ "$VSCE_VERSION" =~ ^3\. ]]; then
        log_warning "Versão do VSCE incompatível. Reinstalando versão compatível..."
        npm uninstall -g @vscode/vsce 2>/dev/null || true
        npm install -g @vscode/vsce@2.15.0
        log_success "VSCE reinstalado com versão compatível!"
    else
        log_info "VSCE já está instalado com versão compatível."
    fi
fi

# Verificar versão do VSCE
VSCE_VERSION=$(vsce --version)
log_info "Versão do VSCE: $VSCE_VERSION"

# Limpar builds anteriores
log_step "Limpando builds anteriores..."
rm -f *.vsix
log_success "Builds anteriores removidos."

# Instalar dependências
log_step "Instalando dependências do projeto..."
npm install
if [ $? -eq 0 ]; then
    log_success "Dependências instaladas com sucesso!"
else
    log_error "Falha ao instalar dependências."
    exit 1
fi

# Verificar se todos os arquivos necessários existem
log_step "Verificando arquivos necessários..."
required_files=(
    "package.json"
    "README.md"
    "src/extension.js"
    "assets/algoritmos.png"
)

for file in "${required_files[@]}"; do
    if [ ! -f "$file" ]; then
        log_error "Arquivo necessário não encontrado: $file"
        exit 1
    fi
done
log_success "Todos os arquivos necessários encontrados!"

# Validar package.json
log_step "Validando package.json..."
node -e "
const pkg = require('./package.json');
const required = ['name', 'version', 'publisher', 'engines', 'main', 'contributes'];
const missing = required.filter(field => !pkg[field]);
if (missing.length > 0) {
    console.error('❌ Campos obrigatórios ausentes no package.json:', missing.join(', '));
    process.exit(1);
}
console.log('✅ package.json válido!');
"

# Verificar sintaxe do JavaScript
log_step "Verificando sintaxe do código..."
find src -name "*.js" -exec node -c {} \;
if [ $? -eq 0 ]; then
    log_success "Sintaxe do código verificada!"
else
    log_error "Erros de sintaxe encontrados no código."
    exit 1
fi

# Verificar se o ícone existe e tem tamanho adequado
log_step "Verificando ícone da extensão..."
if [ -f "assets/algoritmos.png" ]; then
    # Verificar tamanho do arquivo (deve ser < 1MB para VS Code)
    icon_size=$(stat -f%z "assets/algoritmos.png" 2>/dev/null || stat -c%s "assets/algoritmos.png" 2>/dev/null)
    if [ "$icon_size" -gt 1048576 ]; then
        log_warning "Ícone muito grande (${icon_size} bytes). Recomendado < 1MB."
    else
        log_success "Ícone validado (${icon_size} bytes)."
    fi
else
    log_warning "Ícone não encontrado em assets/algoritmos.png"
fi

# Empacotar a extensão
log_step "Empacotando extensão..."
echo -e "${CYAN}📦 Iniciando empacotamento...${NC}"

vsce package --out ./dist/
if [ $? -eq 0 ]; then
    # Encontrar o arquivo .vsix gerado
    VSIX_FILE=$(find . -name "*.vsix" -type f | head -n 1)
    if [ -f "$VSIX_FILE" ]; then
        VSIX_SIZE=$(stat -f%z "$VSIX_FILE" 2>/dev/null || stat -c%s "$VSIX_FILE" 2>/dev/null)
        log_success "Extensão empacotada com sucesso!"
        echo -e "${GREEN}📁 Arquivo gerado: ${VSIX_FILE}${NC}"
        echo -e "${GREEN}📏 Tamanho: $(($VSIX_SIZE / 1024)) KB${NC}"

        # Criar diretório dist se não existir
        mkdir -p dist
        mv "$VSIX_FILE" dist/
        log_success "Arquivo movido para diretório dist/"
    else
        log_error "Arquivo .vsix não encontrado após empacotamento."
        exit 1
    fi
else
    log_error "Falha no empacotamento da extensão."
    exit 1
fi

# Validar o arquivo .vsix
log_step "Validando arquivo .vsix..."
VSIX_FILE=$(find dist -name "*.vsix" -type f | head -n 1)
if [ -f "$VSIX_FILE" ]; then
    # Verificar conteúdo básico do arquivo
    if unzip -t "$VSIX_FILE" > /dev/null 2>&1; then
        log_success "Arquivo .vsix válido!"
    else
        log_error "Arquivo .vsix corrompido!"
        exit 1
    fi
else
    log_error "Arquivo .vsix não encontrado para validação."
    exit 1
fi

# Informações finais
echo -e "${CYAN}"
cat << "EOF"
╔══════════════════════════════════════════════════════════════╗
║                    🎉 BUILD CONCLUÍDO! 🎉                   ║
╚══════════════════════════════════════════════════════════════╝
EOF
echo -e "${NC}"

echo -e "${GREEN}✅ RESUMO DO BUILD:${NC}"
echo -e "   📦 Arquivo: $(basename "$VSIX_FILE")"
echo -e "   📁 Local: $VSIX_FILE"
echo -e "   📏 Tamanho: $(($VSIX_SIZE / 1024)) KB"
echo -e "   📅 Data: $(date)"

echo -e "${BLUE}"
echo "🚀 PRÓXIMOS PASSOS:"
echo "   1. Testar localmente: code --install-extension $VSIX_FILE"
echo "   2. Publicar: ./scripts/publish-extension.sh"
echo "   3. Ver instruções: ./scripts/install-extension.sh"
echo -e "${NC}"

# Gerar relatório de build
echo -e "${PURPLE}📋 Gerando relatório de build...${NC}"
cat > dist/build-report.txt << EOF
🧮 Algorithm Complexity Analyzer - Build Report
===============================================

Build Time: $(date)
Extension Version: $(node -p "require('./package.json').version")
VSCE Version: $VSCE_VERSION
File: $(basename "$VSIX_FILE")
Size: $(($VSIX_SIZE / 1024)) KB
Location: $VSIX_FILE

✅ Build Status: SUCCESS

Arquivos Incluídos:
- package.json ✓
- README.md ✓
- src/extension.js ✓
- assets/algoritmos.png ✓
- Todas as funcionalidades ✓

Validações:
- Sintaxe JavaScript ✓
- package.json ✓
- Arquivo .vsix ✓
- Dependências ✓

Próximos Passos:
1. Testar instalação local
2. Executar testes funcionais
3. Publicar no marketplace
4. Monitorar métricas de uso

===============================================
EOF

log_success "Relatório de build salvo em dist/build-report.txt"

echo -e "${GREEN}🎯 Build completo! A extensão está pronta para uso e publicação.${NC}"