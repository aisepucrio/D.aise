import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

const typographyUtilities = plugin(({ addUtilities }) => {
  addUtilities({
    ".texto-logo": {
      fontFamily: "var(--fonte-logo)",
      fontSize: "var(--texto-logo-tamanho)",
      fontWeight: "var(--texto-logo-peso)",
      lineHeight: "var(--texto-logo-linha)",
      letterSpacing: "var(--texto-logo-espacamento)",
    },
    ".texto-titulo-pagina": {
      fontFamily: "var(--fonte-principal)",
      fontSize: "var(--texto-titulo-pagina-tamanho)",
      fontWeight: "var(--texto-titulo-pagina-peso)",
      lineHeight: "var(--texto-titulo-pagina-linha)",
      letterSpacing: "var(--texto-titulo-pagina-espacamento)",
    },
    ".texto-titulo-secao": {
      fontFamily: "var(--fonte-principal)",
      fontSize: "var(--texto-titulo-secao-tamanho)",
      fontWeight: "var(--texto-titulo-secao-peso)",
      lineHeight: "var(--texto-titulo-secao-linha)",
      letterSpacing: "var(--texto-titulo-secao-espacamento)",
    },
    ".texto-titulo-card": {
      fontFamily: "var(--fonte-principal)",
      fontSize: "var(--texto-titulo-card-tamanho)",
      fontWeight: "var(--texto-titulo-card-peso)",
      lineHeight: "var(--texto-titulo-card-linha)",
      letterSpacing: "var(--texto-titulo-card-espacamento)",
    },
    ".texto-corpo-lg": {
      fontFamily: "var(--fonte-principal)",
      fontSize: "var(--texto-corpo-lg-tamanho)",
      fontWeight: "var(--texto-corpo-lg-peso)",
      lineHeight: "var(--texto-corpo-lg-linha)",
      letterSpacing: "var(--texto-corpo-lg-espacamento)",
    },
    ".texto-nav": {
      fontFamily: "var(--fonte-principal)",
      fontSize: "var(--texto-nav-tamanho)",
      fontWeight: "var(--texto-nav-peso)",
      lineHeight: "var(--texto-nav-linha)",
      letterSpacing: "var(--texto-nav-espacamento)",
    },
    ".texto-nav-ativo": {
      fontFamily: "var(--fonte-principal)",
      fontSize: "var(--texto-nav-tamanho)",
      fontWeight: "var(--texto-nav-ativo-peso)",
      lineHeight: "var(--texto-nav-linha)",
      letterSpacing: "var(--texto-nav-espacamento)",
    },
    ".texto-botao": {
      fontFamily: "var(--fonte-principal)",
      fontSize: "var(--texto-botao-tamanho)",
      fontWeight: "var(--texto-botao-peso)",
      lineHeight: "var(--texto-botao-linha)",
      letterSpacing: "var(--texto-botao-espacamento)",
    },
    ".texto-corpo": {
      fontFamily: "var(--fonte-principal)",
      fontSize: "var(--texto-corpo-tamanho)",
      fontWeight: "var(--texto-corpo-peso)",
      lineHeight: "var(--texto-corpo-linha)",
      letterSpacing: "var(--texto-corpo-espacamento)",
    },
    ".texto-corpo-medio": {
      fontFamily: "var(--fonte-principal)",
      fontSize: "var(--texto-corpo-tamanho)",
      fontWeight: "var(--texto-corpo-medio-peso)",
      lineHeight: "var(--texto-corpo-linha)",
      letterSpacing: "var(--texto-corpo-espacamento)",
    },
    ".texto-corpo-sm": {
      fontFamily: "var(--fonte-principal)",
      fontSize: "var(--texto-corpo-sm-tamanho)",
      fontWeight: "var(--texto-corpo-sm-peso)",
      lineHeight: "var(--texto-corpo-sm-linha)",
      letterSpacing: "var(--texto-corpo-sm-espacamento)",
    },
    ".texto-rotulo": {
      fontFamily: "var(--fonte-principal)",
      fontSize: "var(--texto-rotulo-tamanho)",
      fontWeight: "var(--texto-rotulo-peso)",
      lineHeight: "var(--texto-rotulo-linha)",
      letterSpacing: "var(--texto-rotulo-espacamento)",
      textTransform: "uppercase",
    },
    ".texto-legenda": {
      fontFamily: "var(--fonte-principal)",
      fontSize: "var(--texto-legenda-tamanho)",
      fontWeight: "var(--texto-legenda-peso)",
      lineHeight: "var(--texto-legenda-linha)",
      letterSpacing: "var(--texto-legenda-espacamento)",
    },
    ".texto-legenda-medio": {
      fontFamily: "var(--fonte-principal)",
      fontSize: "var(--texto-legenda-tamanho)",
      fontWeight: "var(--texto-legenda-medio-peso)",
      lineHeight: "var(--texto-legenda-linha)",
      letterSpacing: "var(--texto-legenda-espacamento)",
    },
    ".texto-mono": {
      fontFamily: "var(--fonte-mono)",
      fontSize: "var(--texto-mono-tamanho)",
      fontWeight: "var(--texto-mono-peso)",
      lineHeight: "var(--texto-mono-linha)",
      letterSpacing: "var(--texto-mono-espacamento)",
    },
    ".texto-micro": {
      fontFamily: "var(--fonte-principal)",
      fontSize: "var(--texto-micro-tamanho)",
      fontWeight: "var(--texto-micro-peso)",
      lineHeight: "var(--texto-micro-linha)",
      letterSpacing: "var(--texto-micro-espacamento)",
    },
  });
});

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        /** Ação Principal (--cor-acao): onde clicar */
        brand: {
          DEFAULT: "rgb(var(--cor-acao-rgb) / <alpha-value>)",
        },
        /** Texto sobre ação (--cor-texto-sobre-acao) */
        "on-brand": "rgb(var(--cor-texto-sobre-acao-rgb) / <alpha-value>)",
        /** Apoio (--cor-apoio): gerando, fixado, passos, anel do avatar */
        accent: {
          DEFAULT: "rgb(var(--cor-apoio-rgb) / <alpha-value>)",
          soft: "var(--cor-apoio-suave)",
          text: "rgb(var(--cor-apoio-texto-rgb) / <alpha-value>)",
        },
        /** Erro (--cor-erro): só para erro */
        danger: {
          DEFAULT: "rgb(var(--cor-erro-rgb) / <alpha-value>)",
        },
        /** Fundo das telas (--cor-fundo) */
        "background-app": "rgb(var(--cor-fundo-rgb) / <alpha-value>)",
        /** Sidebar (--cor-sidebar) */
        "surface-sidebar": "rgb(var(--cor-sidebar-rgb) / <alpha-value>)",
        /** Cards de projeto e caixa do estado vazio (--cor-superficie) */
        "surface-card": "rgb(var(--cor-superficie-rgb) / <alpha-value>)",
        /** Campos, seletor Local/GitHub e cards de passos (--cor-afundado) */
        "surface-sunken": "rgb(var(--cor-afundado-rgb) / <alpha-value>)",
        "surface-input": "rgb(var(--cor-afundado-rgb) / <alpha-value>)",
        /** Filtro ativo, botão secundário, aba ativa (--cor-elevado) */
        "surface-elevated": "rgb(var(--cor-elevado-rgb) / <alpha-value>)",
        "surface-hover": "rgb(var(--cor-elevado-rgb) / <alpha-value>)",
        /** Texto Principal (--cor-texto-principal) */
        foreground: "rgb(var(--cor-texto-principal-rgb) / <alpha-value>)",
        /** Texto Secundário (--cor-texto-secundario) */
        secondary: "rgb(var(--cor-texto-secundario-rgb) / <alpha-value>)",
        /** Texto Terciário (--cor-texto-terciario) */
        muted: "rgb(var(--cor-texto-terciario-rgb) / <alpha-value>)",
        /** Bordas e divisores (--cor-borda) */
        stroke: "var(--cor-borda)",
      },
      /* Raios padronizados (DAISE-560): 6, 8, 12, 16, 999 */
      borderRadius: {
        6: "6px",
        8: "8px",
        12: "12px",
        16: "16px",
        pilula: "999px",
        card: "12px",
        panel: "16px",
        button: "8px",
        input: "8px",
      },
      fontFamily: {
        logo: [
          "var(--font-bruno-ace)",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        sans: [
          "var(--font-space-grotesk)",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        mono: [
          "var(--font-space-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Consolas",
          "monospace",
        ],
      },
      boxShadow: {
        "glow-brand":
          "0 0 24px -4px rgb(var(--cor-acao-rgb) / 0.25), 0 0 8px -2px rgb(var(--cor-acao-rgb) / 0.15)",
      },
    },
  },
  plugins: [require("@tailwindcss/typography"), typographyUtilities],
};

export default config;
