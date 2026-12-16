# D.aise — Frontend

Interface web do **D.aise** construída com Next.js, TypeScript e Tailwind CSS.

## Executando localmente

```bash
npm install
npm run dev
```

Acesse em [http://localhost:3000](http://localhost:3000).

## Tokens de cor (DAISE-561)

Toda cor da interface vem de um token semântico definido em [`src/styles/tokens.css`](./src/styles/tokens.css) e exposto no Tailwind em [`tailwind.config.ts`](./tailwind.config.ts). Não use valores hexadecimais (`#...`) ou `rgb(...)` soltos em componentes — referencie sempre o token pelo **papel**, nunca pelo valor.

### Regra de uso

> **Verde (`--cor-acao`)** = onde clicar.
> **Lilás (`--cor-apoio`)** = o que está acontecendo ou é especial (gerando, fixado, passos).
> **Vermelho (`--cor-erro`)** = só para erro.
> **Nunca verde e lilás no mesmo elemento.**

### Tokens base (seção Cores do Figma)

| Token CSS | Classe Tailwind | Valor | Papel / onde usar |
| --- | --- | --- | --- |
| `--cor-fundo` | `background-app` | `#1F1F1F` | Fundo das telas Projetos e Novo Projeto |
| `--cor-sidebar` | `surface-sidebar` | `#2C2C2C` | Fundo da sidebar |
| `--cor-acao` | `brand` | `#AEE659` | Botões primários, link "Gerar", ícone "README gerado", status pronto |
| `--cor-apoio` | `accent` | `#A78BFA` | Pin dos fixados, anel do avatar, status gerando |
| `--cor-erro` | `danger` | `#F87171` | Status e mensagens de erro |
| `--cor-texto-principal` | `foreground` | `#FFFFFF` | Títulos, nome do projeto, item ativo do menu |
| `--cor-texto-secundario` | `secondary` | `#B3B3B3` | Descrições, filtros inativos |
| `--cor-texto-terciario` | `muted` | `#8A8A8A` | Metadados, placeholders, "README ainda não gerado" |

### Tokens complementares

| Token CSS | Classe Tailwind | Valor | Papel / onde usar |
| --- | --- | --- | --- |
| `--cor-superficie` | `surface-card` | `#242424` | Cards de projeto, caixa do estado vazio |
| `--cor-afundado` | `surface-sunken` / `surface-input` | `#1A1A1A` | Campo de busca, campo de URL, seletor Local/GitHub, cards de passos |
| `--cor-elevado` | `surface-elevated` / `surface-hover` | `#2F2F2F` | Filtro ativo ("Todos"), botão secundário, aba ativa (GitHub) |
| `--cor-borda` | `stroke` | `#FFFFFF` a 8% | Borda dos cards e campos, divisores |
| `--cor-apoio-suave` | `accent-soft` | `#A78BFA` a 12% | Fundo do número dos passos e da tag de versão (`v3`) |
| `--cor-apoio-texto` | `accent-text` | `#C4B5FD` | Texto do número dos passos e da tag de versão (`v3`) |
| `--cor-texto-sobre-acao` | `on-brand` | `#121212` | Texto em cima do verde (botões primários) |

## Tokens de tipografia (DAISE-562)

Fontes carregadas no bundle (`src/app/layout.tsx`): **Bruno Ace** (`400`), **Space Grotesk** (`400`, `500`, `700`) e **Space Mono** (`400`).

Todo texto deve usar uma das classes de token abaixo (definidas em [`src/styles/tokens.css`](./src/styles/tokens.css) e [`tailwind.config.ts`](./tailwind.config.ts)) em vez de `font-size` / `font-weight` soltos:

| Token | Classe | Fonte | Peso | Tamanho / linha | Espaç. | Onde aparece |
| --- | --- | --- | --- | --- | --- | --- |
| `logo` | `texto-logo` | Bruno Ace | 400 | 24 / 100% | 0 | Logo "D.aise" (sidebar e login) |
| `titulo-pagina` | `texto-titulo-pagina` | Space Grotesk | 500 | 32 / auto | -0.6px | "Projetos", "Novo Projeto" |
| `titulo-secao` | `texto-titulo-secao` | Space Grotesk | 500 | 24 / auto | -0.3px | "Comece seu primeiro projeto" |
| `titulo-card` | `texto-titulo-card` | Space Grotesk | 500 | 17 / auto | 0 | Nome no card |
| `corpo-lg` | `texto-corpo-lg` | Space Grotesk | 400 | 15 / 22 | 0 | Texto do estado vazio |
| `nav` | `texto-nav` / `texto-nav-ativo` | Space Grotesk | 500 (ativo 700) | 15 / auto | 0 | Itens da sidebar |
| `botao` | `texto-botao` | Space Grotesk | 700 | 14 / auto | 0 | Botões ("Novo Projeto", etc.) |
| `corpo` | `texto-corpo` / `texto-corpo-medio` | Space Grotesk | 400 / 500 | 14 / auto | 0 | Nome do usuário, listas, inputs |
| `corpo-sm` | `texto-corpo-sm` | Space Grotesk | 400 | 13 / 19 | 0 | Descrição do card |
| `rotulo` | `texto-rotulo` | Space Grotesk | 700, maiúsculas | 13 / auto | 1px | "FIXADOS", rótulos de seção |
| `legenda` | `texto-legenda` / `texto-legenda-medio` | Space Grotesk | 400 / 500 | 12 / auto | 0 | E-mail, "Gerar", README gerado |
| `mono` | `texto-mono` | Space Mono | 400 | 12 / auto | 0 | "GitHub · TypeScript · React" |
| `micro` | `texto-micro` | Space Grotesk | 500 | 11 / auto | 0 | Contadores, tag de versão |

Para mais detalhes sobre componentes e padrões visuais, consulte [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) ou abra `/design-system` em desenvolvimento.

## Licença

Distribuído sob a licença MIT. Veja o arquivo [LICENSE](../LICENSE) na raiz do repositório.
