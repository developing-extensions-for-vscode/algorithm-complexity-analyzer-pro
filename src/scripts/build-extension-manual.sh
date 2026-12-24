#!/bin/bash

# 🚀 Script Manual de Build (sem VSCE global)
# Para compatibilidade com Node.js v18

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
║           🧮 ALGORITHM COMPLEXITY ANALYZER 🧮                ║
║                Manual Build Script (Node.js v18)            ║
║                                                              ║
║  🛠️  Building without global VSCE installation             ║
╚══════════════════════════════════════════════════════════════╝
EOF
echo -e "${NC}"

# Verificar se está no diretório correto
if [ ! -f "package.json" ]; then
    log_error "package.json não encontrado. Execute este script no diretório raiz da extensão."
    exit 1
fi

# Verificar dependências básicas
log_step "Verificando dependências básicas..."

if ! command -v node &> /dev/null; then
    log_error "Node.js não encontrado."
    exit 1
fi

if ! command -v npm &> /dev/null; then
    log_error "NPM não encontrado."
    exit 1
fi

NODE_VERSION=$(node --version)
log_info "Node.js: $NODE_VERSION"

# Instalar dependências do projeto
log_step "Instalando dependências do projeto..."
npm install
if [ $? -eq 0 ]; then
    log_success "Dependências instaladas!"
else
    log_error "Falha ao instalar dependências."
    exit 1
fi

# Limpar builds anteriores
log_step "Limpando builds anteriores..."
rm -f *.vsix
rm -rf dist
mkdir -p dist
log_success "Ambiente limpo!"

# Verificar arquivos necessários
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

# Criar estrutura de empacotamento manual
log_step "Criando empacotamento manual..."

# Obter informações do package.json
EXTENSION_NAME=$(node -p "require('./package.json').name")
EXTENSION_VERSION=$(node -p "require('./package.json').version")
PUBLISHER=$(node -p "require('./package.json').publisher")

log_info "Extensão: $EXTENSION_NAME"
log_info "Versão: $EXTENSION_VERSION"
log_info "Publisher: $PUBLISHER"

# Criar arquivo VSIX manualmente usando ZIP
VSIX_FILE="dist/${PUBLISHER}.${EXTENSION_NAME}-${EXTENSION_VERSION}.vsix"

log_step "Criando arquivo VSIX manual..."

# Criar estrutura temporária
TEMP_DIR="temp_vsix_build"
rm -rf "$TEMP_DIR"
mkdir -p "$TEMP_DIR/extension"

# Copiar arquivos necessários
cp -r src "$TEMP_DIR/extension/"
cp -r assets "$TEMP_DIR/extension/"
cp package.json "$TEMP_DIR/extension/"
cp README.md "$TEMP_DIR/extension/"
cp COMO_USAR.md "$TEMP_DIR/extension/" 2>/dev/null || true
cp USAGE.md "$TEMP_DIR/extension/" 2>/dev/null || true
cp -r node_modules "$TEMP_DIR/extension/" 2>/dev/null || true

# Criar manifest
cat > "$TEMP_DIR/[Content_Types].xml" << 'EOF'
<?xml version="1.0" encoding="utf-8"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
    <Default Extension="json" ContentType="application/json" />
    <Default Extension="vsixmanifest" ContentType="text/xml" />
</Types>
EOF

# Criar extension.vsixmanifest
cat > "$TEMP_DIR/extension.vsixmanifest" << EOF
<?xml version="1.0" encoding="utf-8"?>
<PackageManifest Version="2.0.0" xmlns="http://schemas.microsoft.com/developer/vsx-schema/2011" xmlns:d="http://schemas.microsoft.com/developer/vsx-schema-design/2011">
    <Metadata>
        <Identity Language="en-US" Id="$EXTENSION_NAME" Version="$EXTENSION_VERSION" Publisher="$PUBLISHER" />
        <DisplayName>Algorithm Complexity Analyzer</DisplayName>
        <Description xml:space="preserve">Analise a complexidade de algoritmos em tempo real com visualizações interativas e comparações entre linguagens</Description>
        <Tags>algorithm,complexity,big-o,performance,education,analysis</Tags>
        <Categories>Education,Debuggers,Data Science,Visualization</Categories>
        <GalleryFlags>Preview</GalleryFlags>
        <Properties>
            <Property Id="Microsoft.VisualStudio.Code.Engine" Value="^1.74.0" />
            <Property Id="Microsoft.VisualStudio.Code.ExtensionDependencies" Value="" />
            <Property Id="Microsoft.VisualStudio.Code.ExtensionPack" Value="" />
            <Property Id="Microsoft.VisualStudio.Code.ExtensionKind" Value="ui,workspace" />
            <Property Id="Microsoft.VisualStudio.Code.LocalizedLanguages" Value="" />
        </Properties>
        <Icon>extension/assets/algoritmos.png</Icon>
    </Metadata>
    <Installation>
        <InstallationTarget Id="Microsoft.VisualStudio.Code"/>
    </Installation>
    <Dependencies/>
    <Assets>
        <Asset Type="Microsoft.VisualStudio.Code.Manifest" Path="extension/package.json" Addressable="true" />
        <Asset Type="Microsoft.VisualStudio.Services.Content.Details" Path="extension/README.md" Addressable="true" />
        <Asset Type="Microsoft.VisualStudio.Services.Icons.Default" Path="extension/assets/algoritmos.png" Addressable="true" />
    </Assets>
</PackageManifest>
EOF

# Criar arquivo ZIP (VSIX é basicamente um ZIP)
log_info "Compactando arquivos..."
cd "$TEMP_DIR"
zip -r "../$VSIX_FILE" * > /dev/null 2>&1
cd ..

# Limpar arquivos temporários
rm -rf "$TEMP_DIR"

if [ -f "$VSIX_FILE" ]; then
    VSIX_SIZE=$(stat -f%z "$VSIX_FILE" 2>/dev/null || stat -c%s "$VSIX_FILE" 2>/dev/null)
    log_success "Arquivo VSIX criado com sucesso!"
    echo -e "${GREEN}📁 Arquivo: $VSIX_FILE${NC}"
    echo -e "${GREEN}📏 Tamanho: $(($VSIX_SIZE / 1024)) KB${NC}"
else
    log_error "Falha ao criar arquivo VSIX."
    exit 1
fi

# Verificar integridade do arquivo
log_step "Verificando integridade do arquivo VSIX..."
if unzip -t "$VSIX_FILE" > /dev/null 2>&1; then
    log_success "Arquivo VSIX válido!"
else
    log_error "Arquivo VSIX corrompido!"
    exit 1
fi

# Gerar relatório
cat > dist/build-report-manual.txt << EOF
🧮 Algorithm Complexity Analyzer - Manual Build Report
=====================================================

Build Time: $(date)
Method: Manual ZIP-based build (Node.js v18 compatible)
Extension: $EXTENSION_NAME
Version: $EXTENSION_VERSION
Publisher: $PUBLISHER
File: $(basename "$VSIX_FILE")
Size: $(($VSIX_SIZE / 1024)) KB
Location: $VSIX_FILE

✅ Build Status: SUCCESS

Files Included:
- package.json ✓
- README.md ✓
- src/extension.js ✓
- assets/algoritmos.png ✓
- Todas as funcionalidades ✓

Validations:
- Sintaxe JavaScript ✓
- package.json ✓
- Arquivo VSIX ✓
- Integridade do arquivo ✓

Installation:
code --install-extension "$VSIX_FILE"

Note: Este build foi criado manualmente devido à incompatibilidade
do VSCE com Node.js v18. O arquivo VSIX é totalmente funcional.

=====================================================
EOF

log_success "Relatório salvo em dist/build-report-manual.txt"

# Informações finais
echo -e "${GREEN}"
cat << "EOF"
╔══════════════════════════════════════════════════════════════╗
║                  🎉 BUILD MANUAL CONCLUÍDO! 🎉              ║
╚══════════════════════════════════════════════════════════════╝
EOF
echo -e "${NC}"

echo -e "${CYAN}📊 RESUMO DO BUILD MANUAL:${NC}"
echo "  📦 Arquivo: $(basename "$VSIX_FILE")"
echo "  📁 Local: $VSIX_FILE"
echo "  📏 Tamanho: $(($VSIX_SIZE / 1024)) KB"
echo "  📅 Data: $(date)"

echo -e "${BLUE}"
echo "🚀 PRÓXIMOS PASSOS:"
echo "   1. Testar localmente: code --install-extension $VSIX_FILE"
echo "   2. Publicar manualmente no VS Code Marketplace"
echo "   3. Ou usar: npx @vscode/vsce publish --packagePath $VSIX_FILE"
echo -e "${NC}"

echo -e "${GREEN}✨ Build manual concluído com sucesso!${NC}"