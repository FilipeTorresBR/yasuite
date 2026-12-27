Suíte da Yas — Calculadora de Execução Penal

Aplicação web modular em JavaScript puro (ES Modules) para cálculos de execução penal, contando com tela inicial personalizada (relógio, calendário e previsão do tempo animada) e sistema de temas dinâmicos.

Funcionalidades

Tela Inicial: Saudação dinâmica, relógio em tempo real, calendário mensal interativo e previsão do tempo com animações meteorológicas.

Operações com Prazos (ano comercial de 360 dias / mês de 30 dias): Soma, Subtração, Multiplicação, Divisão e Fração/Percentuais da LEP (art. 112).

Operações com Datas: Soma de prazo à data (direta e com cômputo do 1º dia -1 dia) e soma de diferença entre múltiplos períodos.

Cópia por Extenso: Os botões Copiar convertem automaticamente o resultado para texto por extenso (ex.: 2 anos, 3 meses e 15 dias).

Temas Personalizáveis: Suporte a modo claro/escuro, paletas temáticas (Barbie, Harry Potter, One Piece, Kuromi, Papel & Grafite) e padrões SVG repetidos no fundo com controle de opacidade, tamanho, espaçamento e inclinação.

Estrutura do Projeto

├── index.html               # Ponto de entrada e layout principal
├── styles/                  # Folhas de estilo (tokens, layout, componentes e temas)
├── core/                    # Motor matemático, gerenciador de temas, roteador e helpers
└── components/              # Componentes isolados (calendário, clima e calculadoras)

Como Executar

Como o projeto utiliza módulos ES (type="module"), abra a pasta através de um servidor local:

VS Code: Clique com o botão direito em index.html e selecione Open with Live Server.

Terminal: Execute npx serve . ou python -m http.server 8080 na raiz do projeto e acesse http://localhost:8080.