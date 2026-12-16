# Design System - D.aise (Documentação de Repositórios)

Este documento define os padrões visuais e componentes base da interface do D.aise.

## 1. Cores (DAISE-561)

A fonte da verdade de cores é [`src/styles/tokens.css`](./src/styles/tokens.css) (baseado na seção **Cores** do Figma, nó `83:197`), mapeado para o Tailwind em [`tailwind.config.ts`](./tailwind.config.ts). Nenhum hex ou `rgb(...)` literal deve existir fora do arquivo de tokens.

### Regra de uso

- **Verde (`--cor-acao`)** = onde clicar.
- **Lilás (`--cor-apoio`)** = o que está acontecendo ou é especial (gerando, fixado, passos).
- **Vermelho (`--cor-erro`)** = só para erro.
- **Nunca verde e lilás no mesmo elemento.**

### Tokens base

- **Fundo (`--cor-fundo` / `background-app`):** `#1F1F1F` — fundo das telas Projetos e Novo Projeto.
- **Sidebar (`--cor-sidebar` / `surface-sidebar`):** `#2C2C2C` — fundo da sidebar.
- **Ação Principal (`--cor-acao` / `brand`):** `#AEE659` — ponto da logo `D.aise`, botões primários (`+ Novo Projeto`, `Clonar repositório`), link `Gerar`, ícone `README gerado`, status `pronto`.
- **Apoio (`--cor-apoio` / `accent`):** `#A78BFA` — pin dos fixados no card, anel do avatar, status `gerando`.
- **Erro (`--cor-erro` / `danger`):** `#F87171` — status e alertas de erro.
- **Textos:**
  - Principal (`--cor-texto-principal` / `foreground`): `#FFFFFF` — títulos, nome do projeto, item ativo do menu.
  - Secundário (`--cor-texto-secundario` / `secondary`): `#B3B3B3` — descrições, filtros inativos.
  - Terciário (`--cor-texto-terciario` / `muted`): `#8A8A8A` — metadados (`GitHub · TypeScript`), placeholders, "README ainda não gerado", rótulo `FIXADOS` e e-mail na sidebar.

### Tokens complementares

- **Superfície (`--cor-superficie` / `surface-card`):** `#242424` — cards de projeto e caixa do estado vazio.
- **Afundado (`--cor-afundado` / `surface-sunken` / `surface-input`):** `#1A1A1A` — campo de busca, campo de URL, seletor Local/GitHub e cards dos passos "Como funciona".
- **Elevado (`--cor-elevado` / `surface-elevated` / `surface-hover`):** `#2F2F2F` — filtro ativo ("Todos"), botão secundário e aba ativa (GitHub).
- **Borda (`--cor-borda` / `stroke`):** `#FFFFFF` a 8% (`rgb(255 255 255 / 0.08)`) — borda dos cards e campos, divisores.
- **Apoio Suave (`--cor-apoio-suave` / `accent-soft`):** `#A78BFA` a 12% — fundo do número dos passos e da tag de versão (`v3`).
- **Apoio Texto (`--cor-apoio-texto` / `accent-text`):** `#C4B5FD` — texto do número dos passos e da tag de versão (`v3`).
- **Texto sobre Ação (`--cor-texto-sobre-acao` / `on-brand`):** `#121212` — texto em cima do verde (botões primários).

## 2. Tipografia (DAISE-562)

- **Famílias carregadas:** **Bruno Ace** (`400`) para a logo (`--fonte-logo`), **Space Grotesk** (`400`, `500`, `700`) para interface geral (`--fonte-principal`) e **Space Mono** (`400`) para metadados técnicos e código (`--fonte-mono`).
- **Tokens:** `texto-logo`, `texto-titulo-pagina`, `texto-titulo-secao`, `texto-titulo-card`, `texto-corpo-lg`, `texto-nav` / `texto-nav-ativo`, `texto-botao`, `texto-corpo` / `texto-corpo-medio`, `texto-corpo-sm`, `texto-rotulo`, `texto-legenda` / `texto-legenda-medio`, `texto-mono`, `texto-micro`. Todo texto deve usar um desses tokens (sem `font-size`/`font-weight` soltos).

## 3. Componentes Base

### Sidebar Unificada
- Fixa à esquerda (`h-screen`), retrátil (`w-64` expandida / `w-16` recolhida), fundo `--cor-sidebar` (`bg-surface-sidebar`).
- Contém: logo `D.aise` (ponto em `--cor-acao`) + botão recolher, CTA `+ Novo Projeto` (`bg-brand text-on-brand`), links principais (`Projetos`, `Prompt Lab`), seção `FIXADOS` com projetos fixados pelo usuário, e rodapé com `Configurações`, `Sair` e perfil do usuário (avatar com anel `--cor-apoio`).

### Cards de Projeto
- Fundo `--cor-superficie` (`bg-surface-card`), borda `--cor-borda` (`border-stroke`), `rounded-12`, `p-[18px]`.
- Cabeçalho com nome + ação de fixar (`Pin` em `--cor-apoio` quando ativo), descrição (`text-secondary`), metadados (`text-muted`), divisória (`border-stroke`) e rodapé de status do README (`README gerado` com ícone `--cor-acao` ou `README ainda não gerado` + link `Gerar` em `--cor-acao`).
