<p align="center">
  <img src="assets/algoritmos.png" alt="Logo Algorithm Complexity Analyzer Pro" width="128">
</p>

<h1 align="center">Algorithm Complexity Analyzer Pro</h1>

<p align="center">Mede a complexidade de algoritmos dentro do VS Code, com Big O em tempo real, comparação entre linguagens e material de estudo.</p>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=estevamsouza.algorithm-complexity-analyzer-pro"><img alt="Visual Studio Marketplace" src="https://img.shields.io/badge/Marketplace-1.4.10-0078D4"></a>
  <a href="https://github.com/estevam5s/algorithm-complexity-analyzer-pro/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/estevam5s/algorithm-complexity-analyzer-pro/actions/workflows/ci.yml/badge.svg"></a>
  <img alt="VS Code" src="https://img.shields.io/badge/VS%20Code-1.74.0%2B-2C2C32">
  <img alt="Licença MIT" src="https://img.shields.io/badge/licen%C3%A7a-MIT-2C2C32">
</p>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=estevamsouza.algorithm-complexity-analyzer-pro">Marketplace</a> ·
  <a href="https://lojaextensoes.sysresearch.com.br/itens/estevamsouza.algorithm-complexity-analyzer-pro">Encaixe</a> ·
  <a href="CHANGELOG.md">Mudanças</a> ·
  <a href="https://github.com/estevam5s/algorithm-complexity-analyzer-pro/issues">Problemas</a>
</p>

Abra um arquivo e a extensão estima a complexidade de tempo e de espaço de cada função, mostra o Big O ao lado do código e guarda o histórico das análises. Um painel próprio reúne ferramentas de análise, guia de Big O, biblioteca de algoritmos, testes de desempenho e uma área de estudo.

A análise estática funciona sem internet e sem chave. Os recursos com inteligência artificial usam o Google Gemini com a **sua** chave.

## Índice

- [Em números](#em-números)
- [Instalação](#instalação)
- [Como usar](#como-usar)
- [Comandos](#comandos)
- [Configurações](#configurações)
- [Chaves, dados e manual](#chaves-dados-e-manual)
- [Como funciona](#como-funciona)
- [Estrutura do repositório](#estrutura-do-repositório)
- [Problemas comuns](#problemas-comuns)
- [Perguntas frequentes](#perguntas-frequentes)
- [Desenvolvimento](#desenvolvimento)
- [Publicação e CI](#publicação-e-ci)
- [Outras extensões do autor](#outras-extensões-do-autor)
- [Problemas e sugestões](#problemas-e-sugestões)
- [Licença](#licença)

## Em números

| | |
|---|---|
| Comandos | 20 |
| Configurações | 25 |
| Bibliotecas de terceiros | 5 |
| Roda código no editor | sim |
| VS Code mínimo | 1.74.0 |
| Versão | 1.4.10 |

## Instalação

No VS Code, abra o painel de extensões (`Ctrl+Shift+X`), procure por **Algorithm Complexity Analyzer Pro** e clique em **Instalar**. Pelo terminal:

```bash
code --install-extension estevamsouza.algorithm-complexity-analyzer-pro
```

Também dá para baixar o `.vsix` nas [releases](https://github.com/estevam5s/algorithm-complexity-analyzer-pro/releases) ou na [página da extensão na Encaixe](https://lojaextensoes.sysresearch.com.br/itens/estevamsouza.algorithm-complexity-analyzer-pro) e usar **Instalar do VSIX** no menu do painel de extensões.

## Como usar

1. Abra um arquivo em JavaScript, TypeScript, Python, C, C++ ou Java.
2. Rode `Analyze Algorithm Complexity` na paleta de comandos, ou selecione um trecho e use `Analisar Complexidade Big O (Seleção)`.
3. Clique no ícone da extensão na barra de atividades para abrir o painel, o histórico e as ferramentas.
4. Para ligar a IA, rode `Configure API Key` ou preencha `algorithmAnalyzer.geminiApiKey` e recarregue a janela.

## Comandos

| Comando | Identificador |
|---|---|
| Analyze Algorithm Complexity | `algorithmAnalyzer.analyzeFile` |
| Open Dashboard | `algorithmAnalyzer.openDashboard` |
| Compare Algorithms | `algorithmAnalyzer.compareAlgorithms` |
| Run Performance Test | `algorithmAnalyzer.runPerformanceTest` |
| Big O Notation Guide | `algorithmAnalyzer.showBigOGuide` |
| Gerar Relatório de Complexidade Avançado | `algorithmAnalyzer.generateAdvancedReport` |
| Algorithm Library | `algorithmAnalyzer.algorithmLibrary` |
| Configure API Key | `algorithmAnalyzer.configureApiKey` |
| Refresh Views | `algorithmAnalyzer.refreshViews` |
| Parallel Processing Analyzer | `algorithmAnalyzer.parallelProcessing` |
| Algorithm Learning Assistant | `algorithmAnalyzer.learningAssistant` |
| Abrir Site de Algoritmos | `algorithmResources.openWebsite` |
| Download Livro | `algorithmResources.downloadBook` |
| Abrir Livro | `algorithmResources.openBook` |
| Analisar Complexidade Big O (Seleção) | `algorithmAnalyzer.analyzeBigOSelection` |
| Analisar Big O da Seleção (Paleta) | `algorithmAnalyzer.analyzeBigOFromPalette` |

## Configurações

| Chave | Padrão | Para quê |
|---|---|---|
| `algorithmAnalyzer.enableRealTimeAnalysis` | `true` | Análise em tempo real enquanto digita |
| `algorithmAnalyzer.showComplexityInline` | `true` | Mostrar complexidade inline no código |
| `algorithmAnalyzer.autoRunTests` | `false` | Executar testes automaticamente |
| `algorithmAnalyzer.useGeminiAI` | `true` | Usar Google Gemini AI para análise avançada de código |
| `algorithmAnalyzer.geminiApiKey` | `""` | Sua chave da API do Google Gemini. Sem ela, os recursos de IA ficam desligados. |
| `algorithmAnalyzer.enablePerformanceMonitoring` | `true` | Monitorar performance de algoritmos em tempo real |
| `algorithmAnalyzer.enableMemoryAnalysis` | `false` | Análise de uso de memória dos algoritmos |
| `algorithmAnalyzer.enableCodeQualityCheck` | `true` | Verificação automática de qualidade do código |
| `algorithmAnalyzer.enableSmartSuggestions` | `true` | Sugestões inteligentes de otimização |
| `algorithmAnalyzer.enableComplexityAlerts` | `true` | Alertas quando complexidade excede limites |
| `algorithmAnalyzer.enableAutoDocumentation` | `false` | Gerar documentação automática de complexidade |
| `algorithmAnalyzer.enableBenchmarking` | `false` | Benchmark automático contra algoritmos padrão |
| `algorithmAnalyzer.enableDeepAnalysis` | `false` | Análise profunda com IA para otimizações avançadas |
| `algorithmAnalyzer.enableCollaborativeInsights` | `false` | Compartilhar insights de performance com time |
| `algorithmAnalyzer.enablePredictiveAnalysis` | `false` | Previsão de performance com datasets maiores |
| `algorithmAnalyzer.complexityThreshold` | `"medium"` | Limite para alertas de complexidade |
| `algorithmAnalyzer.analysisDepth` | `"standard"` | Profundidade da análise de código |
| `algorithmAnalyzer.notificationLevel` | `"normal"` | Nível de notificações do sistema |
| `algorithmAnalyzer.complexityFilters` | `["O(1)", "O(log n)", "O(n)", "O(n log n)", "O(n^2)", "O(n^3)", "O(2^n)", "O(n!)"]` | Filtros de complexidade para análise |
| `algorithmAnalyzer.ignorePatterns` | `["node_modules/**", "*.min.js", "dist/**", "build/**"]` | Padrões de arquivos a serem ignorados na análise |
| `algorithmAnalyzer.performanceThresholds` | `{"timeComplexity": "O(n^2)", "spaceComplexity": "O(n)", "executionTime": 1000, "memoryUsage": 100}` | Limites de performance para alertas |
| `algorithmAnalyzer.languageSettings` | `{"javascript": {"enabled": true, "strictMode": false, "includeComments": true}, "typescript": {"enabled": true, "strictMode": true, "includeComments": true}, "python": {"enabled": true, "strictMode": false, "includeComments": true}}` | Configurações específicas por linguagem |
| `algorithmAnalyzer.supabaseUrl` | `""` | Endereço do seu projeto Supabase, para a Plataforma Educacional. |
| `algorithmAnalyzer.supabaseAnonKey` | `""` | Chave pública (anon) do seu projeto Supabase. |
| `algorithmAnalyzer.studentAccessKey` | `""` | Chave de acesso dos alunos na Plataforma Educacional. |

## Chaves, dados e manual

- A chave do Gemini é criada por você em [Google AI Studio](https://aistudio.google.com/apikey). Sem chave, só os recursos de IA ficam desligados.
- O trecho analisado com IA é enviado ao Google. A análise estática não envia nada.
- A Plataforma Educacional precisa de um projeto Supabase seu. Os nomes das variáveis estão em [`.env.example`](.env.example) e o esquema do banco em [`src/database`](src/database).

O manual completo, com cada tela, está em [docs/MANUAL.md](docs/MANUAL.md).

## Como funciona

A extensão só liga quando é usada, e conversa com o editor pela API do VS Code.

```mermaid
flowchart LR
  A[Comando, atalho ou menu] --> B[src/extension.js]
  B --> C[API do VS Code]
  C --> D[Editor, avisos e painéis]
```

## Estrutura do repositório

```text
algorithm-complexity-analyzer-pro/
├── .github/               integração e publicação (1 arquivo)
├── assets/                imagens (1 arquivo)
├── docs/                  documentação completa (1 arquivo)
├── scripts/               conferência antes de publicar (1 arquivo)
├── src/                   código da extensão (90 arquivos)
├── CHANGELOG.md           o que mudou em cada versão
├── LICENSE                licença MIT
└── package.json           manifesto: nome, versão e o que a extensão oferece
```

## Problemas comuns

| O que acontece | O que fazer |
|---|---|
| O comando não aparece na paleta | Confira se o VS Code é 1.74.0 ou mais novo e recarregue a janela (**Developer: Reload Window**). |
| O comando dá erro | Abra **Ajuda, Alternar Ferramentas do Desenvolvedor**, aba Console, copie a mensagem e mande numa issue. |

## Perguntas frequentes

**Funciona no Cursor, Windsurf ou VSCodium?**

Esses editores usam outra loja. Baixe o `.vsix` nas [releases](https://github.com/estevam5s/algorithm-complexity-analyzer-pro/releases) e use **Instalar do VSIX**. Não é testada neles.

**Como atualizo?**

O VS Code atualiza sozinho. Para forçar, abra a extensão no painel e clique em **Atualizar**.

**Como removo?**

`code --uninstall-extension EstevamSouza.algorithm-complexity-analyzer-pro`

## Desenvolvimento

```bash
git clone https://github.com/estevam5s/algorithm-complexity-analyzer-pro.git
cd algorithm-complexity-analyzer-pro
npm install
node scripts/verificar.mjs   # confere arquivos, JSON, comandos e chaves esquecidas
npm run empacotar             # gera o .vsix
```

Para testar no editor, abra a pasta no VS Code e aperte `F5`, ou instale o `.vsix` gerado com `code --install-extension algorithm-complexity-analyzer-pro-1.4.10.vsix`.

## Publicação e CI

Cada envio para a `main` passa pelo [GitHub Actions](.github/workflows/ci.yml): confere a extensão, compila e gera o pacote.

Uma tag de versão publica:

```bash
npm version patch            # sobe a versão e cria a tag
git push --follow-tags
```

Se a versão do `package.json` ainda não saiu, crie só a tag: `git tag v1.4.10 && git push origin v1.4.10`.

O fluxo envia o `.vsix` e o código para a [Encaixe](https://lojaextensoes.sysresearch.com.br), que publica no Visual Studio Marketplace, e cria a release aqui com o pacote anexado. O repositório não guarda senha: a loja confere a identidade que o próprio GitHub assina em cada execução e só aceita a extensão deste repositório. Antes de criar a tag, escreva a versão nova no [CHANGELOG.md](CHANGELOG.md).

## Outras extensões do autor

| Grupo | Extensões |
|---|---|
| Atalhos de código | [NestJS Snippets](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.nestjs-snippets-for-vscode) · [Fastify Snippets](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.fastify-snippets-for-vscode) · [Apollo Snippets](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.apollo-snippets) · [Ultimate Snippets](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.js-ultimate-snippets) · [CodeCraft C/C++ Snippets](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.codecraftcplusplussnippets) · [C and C++ Snippets](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.csnippetsforvscode) · [Emoji Programming Languages Badges](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.emoji-programming-languages-badges) |
| Temas e ícones | [The Best Themes for Programmers](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.the-best-themes-for-programmers) · [NestJS Full Color Theme](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.nestjs-codes-vscode-theme) · [Slick Icon Theme](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.slick-icon-theme) · [PyTrack Themes](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.pytrack-themes) |
| Python | [Python Project API](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.generate-python-project) · [Python Project Creator API Master](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.pp-ai-api) · [PyTrack para VS Code](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.pytrack) · [PyTrack Autocomplete](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.pytrack-autocomplete) |
| Pacotes | [Nest Essentials](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.nest-essentials) · [Pack Essentials](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.pack-extension-essentials) · [Node.js Full Pack](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.nodejs-full-pack) |
| Ferramentas | [Emoji Commits](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.the-best-commited-for-vscode) · [TypeScript Docstrings](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.snippets-ts-docstrings) · [JavaScript Docstrings](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.snippets-js-docstrings) · [Barreira ._](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.barreira-appledouble) · [DataForge para VS Code](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.dataforge-language) |

## Problemas e sugestões

Abra uma [issue](https://github.com/estevam5s/algorithm-complexity-analyzer-pro/issues) com a versão do VS Code, o que você fez e o que esperava ver. O que mudou em cada versão está no [CHANGELOG.md](CHANGELOG.md).

## Licença

[MIT](LICENSE).
