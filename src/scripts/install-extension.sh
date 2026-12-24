#!/bin/bash

# 📦 Script para Instalação da Extensão Algorithm Complexity Analyzer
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

# Configurações da extensão
EXTENSION_ID="estevamsouza.algorithm-complexity-analyzer"
EXTENSION_NAME="Algorithm Complexity Analyzer"
MARKETPLACE_URL="https://marketplace.visualstudio.com/items?itemName=$EXTENSION_ID"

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

# Banner da instalação
echo -e "${CYAN}"
cat << "EOF"
╔══════════════════════════════════════════════════════════════╗
║           📦 ALGORITHM COMPLEXITY ANALYZER 📦               ║
║                     Install Script                          ║
║                                                              ║
║  🔧 Easy Installation & Setup Guide                         ║
╚══════════════════════════════════════════════════════════════╝
EOF
echo -e "${NC}"

# Função para mostrar menu de opções
show_menu() {
    echo -e "${YELLOW}📋 OPÇÕES DE INSTALAÇÃO:${NC}"
    echo "1. 🌐 Instalar do VS Code Marketplace (Recomendado)"
    echo "2. 📁 Instalar arquivo .vsix local"
    echo "3. 💻 Instalar via linha de comando"
    echo "4. 🔧 Instalar para desenvolvimento"
    echo "5. ℹ️  Verificar se já está instalado"
    echo "6. 🗑️  Desinstalar extensão"
    echo "7. 📖 Ver informações da extensão"
    echo "8. 🚪 Sair"
    echo
}

# Função para verificar se VS Code está instalado
check_vscode() {
    if command -v code &> /dev/null; then
        local version=$(code --version | head -n1)
        log_success "VS Code encontrado: $version"
        return 0
    else
        log_error "VS Code não encontrado no PATH."
        echo -e "${YELLOW}💡 DICA: Instale o VS Code em https://code.visualstudio.com/${NC}"
        return 1
    fi
}

# Função para verificar se extensão está instalada
check_extension_installed() {
    if code --list-extensions | grep -q "$EXTENSION_ID"; then
        local version=$(code --list-extensions --show-versions | grep "$EXTENSION_ID" | cut -d'@' -f2)
        return 0
    else
        return 1
    fi
}

# Função para instalar do marketplace
install_from_marketplace() {
    log_step "Instalando $EXTENSION_NAME do VS Code Marketplace..."

    if check_extension_installed; then
        log_warning "Extensão já está instalada."
        read -p "Deseja reinstalar? (y/N): " -n 1 -r
        echo
        if [[ ! $REPLY =~ ^[Yy]$ ]]; then
            return 0
        fi
        log_info "Reinstalando extensão..."
    fi

    echo -e "${CYAN}🌐 Baixando e instalando do marketplace...${NC}"
    code --install-extension "$EXTENSION_ID"

    if [ $? -eq 0 ]; then
        log_success "Extensão instalada com sucesso!"
        show_post_install_info
    else
        log_error "Falha na instalação do marketplace."
        return 1
    fi
}

# Função para instalar arquivo local
install_from_vsix() {
    log_step "Procurando arquivo .vsix local..."

    # Procurar arquivo .vsix no diretório atual e dist/
    VSIX_FILE=""
    if [ -f dist/*.vsix ]; then
        VSIX_FILE=$(find dist -name "*.vsix" -type f | head -n 1)
    elif [ -f *.vsix ]; then
        VSIX_FILE=$(find . -maxdepth 1 -name "*.vsix" -type f | head -n 1)
    fi

    if [ -z "$VSIX_FILE" ]; then
        log_error "Arquivo .vsix não encontrado."
        echo "Procurando em:"
        echo "  - ./dist/*.vsix"
        echo "  - ./*.vsix"
        echo
        read -p "Digite o caminho para o arquivo .vsix: " VSIX_FILE

        if [ ! -f "$VSIX_FILE" ]; then
            log_error "Arquivo não encontrado: $VSIX_FILE"
            return 1
        fi
    fi

    log_info "Arquivo encontrado: $VSIX_FILE"

    if check_extension_installed; then
        log_warning "Extensão já está instalada."
        read -p "Deseja reinstalar? (y/N): " -n 1 -r
        echo
        if [[ ! $REPLY =~ ^[Yy]$ ]]; then
            return 0
        fi
    fi

    echo -e "${CYAN}📁 Instalando arquivo local...${NC}"
    code --install-extension "$VSIX_FILE"

    if [ $? -eq 0 ]; then
        log_success "Extensão instalada com sucesso!"
        show_post_install_info
    else
        log_error "Falha na instalação do arquivo local."
        return 1
    fi
}

# Função para instalação via linha de comando
install_via_cli() {
    echo -e "${BLUE}💻 INSTALAÇÃO VIA LINHA DE COMANDO:${NC}"
    echo
    echo "Execute um dos comandos abaixo no terminal:"
    echo
    echo -e "${GREEN}# Instalar do marketplace:${NC}"
    echo "code --install-extension $EXTENSION_ID"
    echo
    echo -e "${GREEN}# Instalar arquivo local:${NC}"
    echo "code --install-extension ./caminho/para/arquivo.vsix"
    echo
    echo -e "${GREEN}# Verificar instalação:${NC}"
    echo "code --list-extensions | grep algorithm"
    echo
}

# Função para setup de desenvolvimento
install_dev_setup() {
    log_step "Configurando ambiente de desenvolvimento..."

    if [ ! -f "package.json" ]; then
        log_error "Este não parece ser o diretório da extensão (package.json não encontrado)."
        return 1
    fi

    # Instalar dependências
    if [ -f "package.json" ]; then
        log_info "Instalando dependências..."
        npm install
        if [ $? -eq 0 ]; then
            log_success "Dependências instaladas!"
        else
            log_error "Falha ao instalar dependências."
            return 1
        fi
    fi

    # Instalar VSCE se não estiver instalado
    if ! command -v vsce &> /dev/null; then
        log_info "Instalando VSCE..."
        npm install -g @vscode/vsce
        if [ $? -eq 0 ]; then
            log_success "VSCE instalado!"
        else
            log_error "Falha ao instalar VSCE."
            return 1
        fi
    fi

    log_success "Ambiente de desenvolvimento configurado!"
    echo
    echo -e "${BLUE}🛠️  COMANDOS ÚTEIS PARA DESENVOLVIMENTO:${NC}"
    echo "  F5                    - Executar extensão em modo debug"
    echo "  Ctrl+Shift+P          - Command Palette"
    echo "  npm run build         - Build da extensão"
    echo "  vsce package          - Empacotar .vsix"
    echo "  vsce publish          - Publicar no marketplace"
    echo
}

# Função para verificar instalação
verify_installation() {
    log_step "Verificando instalação da extensão..."

    if check_extension_installed; then
        local version=$(code --list-extensions --show-versions | grep "$EXTENSION_ID" | cut -d'@' -f2)
        log_success "Extensão instalada: $EXTENSION_ID@$version"

        echo -e "${GREEN}📋 INFORMAÇÕES DA INSTALAÇÃO:${NC}"
        echo "  📦 ID: $EXTENSION_ID"
        echo "  🏷️  Versão: $version"
        echo "  📁 Nome: $EXTENSION_NAME"
        echo "  🌐 Marketplace: $MARKETPLACE_URL"
        echo

        # Verificar se extensão está ativa
        echo -e "${BLUE}🔧 COMO USAR:${NC}"
        echo "  1. Abra um arquivo de código (JS, Python, C++, etc.)"
        echo "  2. Pressione Ctrl+Shift+P"
        echo "  3. Digite 'Algorithm Analyzer'"
        echo "  4. Escolha uma das opções disponíveis"
        echo

        return 0
    else
        log_error "Extensão não está instalada."
        return 1
    fi
}

# Função para desinstalar
uninstall_extension() {
    log_step "Verificando se extensão está instalada..."

    if ! check_extension_installed; then
        log_warning "Extensão não está instalada."
        return 0
    fi

    read -p "Tem certeza que deseja desinstalar? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        log_info "Desinstalação cancelada."
        return 0
    fi

    log_step "Desinstalando extensão..."
    code --uninstall-extension "$EXTENSION_ID"

    if [ $? -eq 0 ]; then
        log_success "Extensão desinstalada com sucesso!"
    else
        log_error "Falha na desinstalação."
        return 1
    fi
}

# Função para mostrar informações da extensão
show_extension_info() {
    echo -e "${CYAN}📖 INFORMAÇÕES DA EXTENSÃO:${NC}"
    echo
    echo -e "${GREEN}🧮 Algorithm Complexity Analyzer${NC}"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo
    echo -e "${BLUE}📋 Descrição:${NC}"
    echo "  A extensão mais avançada do VS Code para análise de complexidade"
    echo "  de algoritmos em tempo real com IA integrada e visualizações"
    echo "  interativas."
    echo
    echo -e "${BLUE}✨ Funcionalidades Principais:${NC}"
    echo "  📊 Análise de Complexidade em Tempo Real"
    echo "  🎬 Visualização de Execução Step-by-Step"
    echo "  🎯 Dashboard Interativo com Gráficos"
    echo "  ⚡ Comparação de Performance"
    echo "  🧠 Análise de Uso de Memória"
    echo "  🔥 Mapa de Calor de Complexidade"
    echo "  🤖 Otimizador com IA"
    echo "  📚 Biblioteca de Algoritmos"
    echo "  🎓 Modo de Aprendizado Interativo"
    echo "  🏗️  Recomendador de Estruturas de Dados"
    echo
    echo -e "${BLUE}🌐 Links Úteis:${NC}"
    echo "  Marketplace: $MARKETPLACE_URL"
    echo "  GitHub: https://github.com/algorithm-tools/algorithm-complexity-analyzer"
    echo "  Documentação: https://docs.algorithm-analyzer.com"
    echo "  Suporte: https://discord.gg/algorithm-analyzer"
    echo
    echo -e "${BLUE}💻 Linguagens Suportadas:${NC}"
    echo "  JavaScript/TypeScript, Python, C/C++, Java, Go, Rust"
    echo
}

# Função para mostrar informações pós-instalação
show_post_install_info() {
    echo -e "${GREEN}"
    echo "🎉 INSTALAÇÃO CONCLUÍDA COM SUCESSO!"
    echo
    echo "🚀 PRIMEIROS PASSOS:"
    echo "  1. Reinicie o VS Code para garantir que a extensão carregue"
    echo "  2. Abra um arquivo de código"
    echo "  3. Pressione Ctrl+Shift+P"
    echo "  4. Digite 'Algorithm Analyzer' e explore as opções"
    echo
    echo "📚 RECURSOS DISPONÍVEIS:"
    echo "  📊 Análise de Complexidade     - Ctrl+Shift+P → 'Analyze Algorithm'"
    echo "  🎯 Dashboard                   - Ctrl+Shift+P → 'Open Dashboard'"
    echo "  🎬 Visualização               - Ctrl+Shift+P → 'Visualize Execution'"
    echo "  📚 Biblioteca de Algoritmos   - Ctrl+Shift+P → 'Algorithm Library'"
    echo "  🎓 Modo Aprendizado          - Ctrl+Shift+P → 'Learning Mode'"
    echo -e "${NC}"
}

# Menu principal
main_menu() {
    while true; do
        echo
        show_menu
        read -p "Escolha uma opção (1-8): " choice
        echo

        case $choice in
            1)
                if check_vscode; then
                    install_from_marketplace
                fi
                ;;
            2)
                if check_vscode; then
                    install_from_vsix
                fi
                ;;
            3)
                install_via_cli
                ;;
            4)
                install_dev_setup
                ;;
            5)
                if check_vscode; then
                    verify_installation
                fi
                ;;
            6)
                if check_vscode; then
                    uninstall_extension
                fi
                ;;
            7)
                show_extension_info
                ;;
            8)
                echo -e "${CYAN}👋 Obrigado por usar Algorithm Complexity Analyzer!${NC}"
                exit 0
                ;;
            *)
                log_error "Opção inválida. Escolha entre 1-8."
                ;;
        esac

        echo
        read -p "Pressione Enter para continuar..."
    done
}

# Verificar argumentos da linha de comando
if [ $# -gt 0 ]; then
    case $1 in
        --marketplace)
            check_vscode && install_from_marketplace
            ;;
        --local)
            check_vscode && install_from_vsix
            ;;
        --dev)
            install_dev_setup
            ;;
        --verify)
            check_vscode && verify_installation
            ;;
        --uninstall)
            check_vscode && uninstall_extension
            ;;
        --info)
            show_extension_info
            ;;
        --help)
            echo "Uso: $0 [opção]"
            echo
            echo "Opções:"
            echo "  --marketplace   Instalar do VS Code Marketplace"
            echo "  --local         Instalar arquivo .vsix local"
            echo "  --dev           Setup ambiente desenvolvimento"
            echo "  --verify        Verificar instalação"
            echo "  --uninstall     Desinstalar extensão"
            echo "  --info          Mostrar informações da extensão"
            echo "  --help          Mostrar esta ajuda"
            echo
            echo "Sem argumentos: Mostrar menu interativo"
            ;;
        *)
            log_error "Opção inválida: $1"
            echo "Use --help para ver as opções disponíveis."
            exit 1
            ;;
    esac
else
    # Modo interativo
    main_menu
fi