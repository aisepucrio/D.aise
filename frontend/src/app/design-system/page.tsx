"use client";

import { useState } from "react";
import {
  Aba,
  AvatarUsuario,
  Botao,
  CampoBusca,
  CardDeProjeto,
  EstadoVazio,
  FiltroChip,
  GrupoAbas,
  Icone,
  LinhaDeProjeto,
  Logo,
  NavItem,
  PassoComoFunciona,
  type NomeIcone,
  type NomeIconePixel,
} from "@/components/ui";

const ICONES_BASE: NomeIcone[] = [
  "folder",
  "library",
  "pr",
  "pin",
  "plus",
  "panel",
  "updown",
  "github",
  "chevron",
];

const ICONES_PIXEL: NomeIconePixel[] = [
  "repositorio-vazio",
  "sem-resultados",
  "arquivo-nao-encontrado",
  "gerando",
  "carregando",
  "sucesso",
  "aviso",
  "erro",
  "erro-llm",
  "sem-conexao",
  "acesso-negado",
  "nao-encontrado-404",
];

const TOKENS_TIPOGRAFIA = [
  { classe: "texto-logo", nome: "logo", spec: "Bruno Ace · 400 · 24 / 100% · 0", exemplo: "D.aise" },
  { classe: "texto-titulo-pagina", nome: "titulo-pagina", spec: "Space Grotesk · 500 · 32 / auto · -0.6px", exemplo: "Projetos" },
  { classe: "texto-titulo-secao", nome: "titulo-secao", spec: "Space Grotesk · 500 · 24 / auto · -0.3px", exemplo: "Comece seu primeiro projeto" },
  { classe: "texto-titulo-card", nome: "titulo-card", spec: "Space Grotesk · 500 · 17 / auto · 0", exemplo: "annotaise" },
  { classe: "texto-corpo-lg", nome: "corpo-lg", spec: "Space Grotesk · 400 · 15 / 22 · 0", exemplo: "Traga um repositório do GitHub ou do seu computador." },
  { classe: "texto-nav", nome: "nav", spec: "Space Grotesk · 500 (ativo 700) · 15 / auto · 0", exemplo: "Projetos / Prompt Lab" },
  { classe: "texto-botao", nome: "botao", spec: "Space Grotesk · 700 · 14 / auto · 0", exemplo: "Novo Projeto" },
  { classe: "texto-corpo", nome: "corpo", spec: "Space Grotesk · 400 / 500 · 14 / auto · 0", exemplo: "Carla Quintas" },
  { classe: "texto-corpo-sm", nome: "corpo-sm", spec: "Space Grotesk · 400 · 13 / 19 · 0", exemplo: "Descrição do projeto no card." },
  { classe: "texto-rotulo", nome: "rotulo", spec: "Space Grotesk · 700 · maiúsculas · 13 / auto · 1px", exemplo: "Fixados" },
  { classe: "texto-legenda", nome: "legenda", spec: "Space Grotesk · 400 / 500 · 12 / auto · 0", exemplo: "README gerado · Gerar" },
  { classe: "texto-mono", nome: "mono", spec: "Space Mono · 400 · 12 / auto · 0", exemplo: "GitHub · TypeScript · React" },
  { classe: "texto-micro", nome: "micro", spec: "Space Grotesk · 500 · 11 / auto · 0", exemplo: "v3 · 6" },
] as const;

function Secao({
  titulo,
  subtitulo,
  children,
}: {
  titulo: string;
  subtitulo?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-16 border border-stroke bg-surface-card p-6">
      <div className="mb-5">
        <h2 className="texto-titulo-card text-foreground">{titulo}</h2>
        {subtitulo ? (
          <p className="texto-legenda mt-1 text-muted">{subtitulo}</p>
        ) : null}
      </div>
      {children}
    </section>
  );
}

export default function DesignSystemPage() {
  const [aba, setAba] = useState<"local" | "github">("github");
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState("Todos");

  return (
    <div className="min-h-screen bg-background-app px-6 py-8 md:px-10">
      <div className="mx-auto max-w-6xl space-y-6">
        <header>
          <p className="texto-mono uppercase text-brand">
            DAISE-560 · DAISE-561 · DAISE-562 · Design System
          </p>
          <h1 className="texto-titulo-pagina mt-1 text-foreground">
            Componentes Modulares
          </h1>
          <p className="texto-corpo-lg mt-1 text-secondary">
            Catálogo interativo com todas as variantes dos 11 componentes do
            Figma e tokens de cor e tipografia padronizados.
          </p>
        </header>

        {/* 0. Tokens de Tipografia */}
        <Secao
          titulo="Tokens de Tipografia (DAISE-562)"
          subtitulo="Fontes: Bruno Ace (400), Space Grotesk (400, 500, 700) e Space Mono (400)"
        >
          <div className="divide-y divide-stroke">
            {TOKENS_TIPOGRAFIA.map((t) => (
              <div
                key={t.nome}
                className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between"
              >
                {t.nome === "logo" ? (
                  <Logo />
                ) : (
                  <span className={`${t.classe} text-foreground`}>{t.exemplo}</span>
                )}
                <span className="texto-mono text-muted">
                  .{t.classe} · {t.spec}
                </span>
              </div>
            ))}
          </div>
        </Secao>

        {/* 1. Botão */}
        <Secao
          titulo="Botão"
          subtitulo="Props: tipo (primario | secundario), icone?, label, carregando?"
        >
          <div className="flex flex-wrap items-center gap-3">
            <Botao tipo="primario" icone="plus" label="Novo Projeto" />
            <Botao tipo="primario" icone="branch" label="Clonar repositório" />
            <Botao
              tipo="secundario"
              icone="download"
              label="Importar pela API do GitHub"
            />
            <Botao tipo="primario" label="Carregando" carregando />
            <Botao tipo="secundario" label="Desabilitado" disabled />
          </div>
        </Secao>

        {/* 2. NavItem + AvatarUsuario */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Secao
            titulo="NavItem"
            subtitulo="Props: ativo (usa --cor-elevado e peso 700), icone, label"
          >
            <div className="max-w-xs space-y-1">
              <NavItem ativo icone="folder" label="Projetos" />
              <NavItem ativo={false} icone="library" label="Prompt Lab" />
              <NavItem ativo={false} icone="settings" label="Configurações" />
              <NavItem ativo={false} icone="logout" label="Sair" />
            </div>
          </Secao>

          <Secao
            titulo="AvatarUsuario"
            subtitulo="Props: nome, email, inicial (rodapé da sidebar)"
          >
            <div className="max-w-xs space-y-4">
              <AvatarUsuario
                nome="Carla Quintas"
                email="carlaquintas@aise.com"
                inicial="C"
              />
              <AvatarUsuario
                nome="Carla Quintas"
                email="carlaquintas@aise.com"
                inicial="C"
                recolhido
              />
            </div>
          </Secao>
        </div>

        {/* 3. Aba + FiltroChip */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Secao titulo="Aba" subtitulo="Props: ativo, label (seletor Local/GitHub)">
            <GrupoAbas ariaLabel="Exemplo de abas">
              <Aba
                ativo={aba === "local"}
                icone="monitor"
                label="Local"
                onClick={() => setAba("local")}
              />
              <Aba
                ativo={aba === "github"}
                icone="github"
                label="GitHub"
                onClick={() => setAba("github")}
              />
            </GrupoAbas>
          </Secao>

          <Secao
            titulo="FiltroChip"
            subtitulo="Props: label, contador, ativo (radius pílula 999px)"
          >
            <div className="flex flex-wrap gap-2">
              {[
                { label: "Todos", contador: 6 },
                { label: "Fixados", contador: 3 },
                { label: "GitHub", contador: 4 },
                { label: "Local", contador: 2 },
              ].map((item) => (
                <FiltroChip
                  key={item.label}
                  label={item.label}
                  contador={item.contador}
                  ativo={filtro === item.label}
                  onClick={() => setFiltro(item.label)}
                />
              ))}
            </div>
          </Secao>
        </div>

        {/* 4. Ícone */}
        <Secao
          titulo="Ícone (20px)"
          subtitulo="Props: nome — folder, library, pr, pin, plus, panel, updown, github, chevron"
        >
          <div className="flex flex-wrap gap-4">
            {ICONES_BASE.map((nome) => (
              <div
                key={nome}
                className="flex flex-col items-center gap-2 rounded-8 border border-stroke bg-background-app px-4 py-3"
              >
                <Icone nome={nome} tamanho={20} className="text-foreground" />
                <span className="texto-mono text-muted">{nome}</span>
              </div>
            ))}
          </div>
        </Secao>

        {/* 5. LinhaDeProjeto */}
        <Secao
          titulo="LinhaDeProjeto"
          subtitulo="Props: nome, tag?, mostrarTag, fixado, status (pronto | gerando [pulsa] | erro)"
        >
          <div className="max-w-sm space-y-1">
            <LinhaDeProjeto
              nome="annotaise"
              tag="v3"
              mostrarTag
              fixado
              status="pronto"
              ativo
            />
            <LinhaDeProjeto
              nome="D.aise"
              tag="GitHub"
              mostrarTag
              fixado
              status="gerando"
            />
            <LinhaDeProjeto
              nome="buddyments"
              tag="Local"
              mostrarTag
              fixado
              status="erro"
            />
            <LinhaDeProjeto
              nome="front-portal"
              mostrarTag={false}
              fixado={false}
              status="pronto"
            />
          </div>
        </Secao>

        {/* 6. CampoBusca */}
        <Secao titulo="CampoBusca" subtitulo="Props: placeholder, valor, onChange">
          <CampoBusca valor={busca} onChange={setBusca} />
        </Secao>

        {/* 7. CardDeProjeto */}
        <Secao
          titulo="CardDeProjeto"
          subtitulo="Radius 12px, padding 18px; 4 variações (github | local × gerado | naoGerado)"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <CardDeProjeto
              nome="annotaise"
              descricao="Descrição do projeto."
              linguagemFramework="TypeScript · React"
              fixado
              origem="github"
              readme="gerado"
            />
            <CardDeProjeto
              nome="annotaise"
              descricao="Descrição do projeto."
              linguagemFramework="TypeScript · React"
              fixado={false}
              origem="github"
              readme="naoGerado"
            />
            <CardDeProjeto
              nome="annotaise"
              descricao="Descrição do projeto."
              linguagemFramework="TypeScript · React"
              fixado
              origem="local"
              readme="gerado"
            />
            <CardDeProjeto
              nome="annotaise"
              descricao="Descrição do projeto."
              linguagemFramework="TypeScript · React"
              fixado={false}
              origem="local"
              readme="naoGerado"
            />
          </div>
        </Secao>

        {/* 8. PassoComoFunciona */}
        <Secao
          titulo="PassoComoFunciona"
          subtitulo="Props: numero, titulo, texto (3 cards em linha)"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <PassoComoFunciona
              numero={1}
              titulo="Conecte o repositório"
              texto="Cole a URL e importe pela API do GitHub ou clone o repositório."
            />
            <PassoComoFunciona
              numero={2}
              titulo="Escolha um prompt"
              texto="Use um prompt da biblioteca no Prompt Lab ou crie o seu."
            />
            <PassoComoFunciona
              numero={3}
              titulo="Gere e revise o README"
              texto="O D.aise preenche o prompt e mostra o README para você revisar."
            />
          </div>
        </Secao>

        {/* 9. EstadoVazio + Pixel icons */}
        <Secao
          titulo="EstadoVazio & Ícones Pixel (/icons)"
          subtitulo="Props: icone, titulo, texto, acoes"
        >
          <div className="space-y-6">
            <EstadoVazio
              icone="repositorio-vazio"
              titulo="Comece seu primeiro projeto"
              texto="Traga um repositório do GitHub ou do seu computador e o D.aise analisa o código para gerar o README."
              acoes={
                <div className="flex justify-center gap-3">
                  <Botao
                    tipo="secundario"
                    icone="download"
                    label="Importar pela API"
                  />
                  <Botao
                    tipo="primario"
                    icone="branch"
                    label="Clonar repositório"
                  />
                </div>
              }
            />

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6">
              {ICONES_PIXEL.map((icone) => (
                <div
                  key={icone}
                  className="flex flex-col items-center gap-2 rounded-8 border border-stroke bg-background-app p-3 text-center"
                >
                  <div
                    className="size-8"
                    style={{
                      backgroundColor:
                        icone === "sucesso"
                          ? "var(--cor-acao)"
                          : icone.includes("erro") || icone === "acesso-negado"
                            ? "var(--cor-erro)"
                            : icone === "gerando" || icone === "carregando"
                              ? "var(--cor-apoio)"
                              : "var(--cor-texto-terciario)",
                      WebkitMaskImage: `url(/icons/${icone}.svg)`,
                      maskImage: `url(/icons/${icone}.svg)`,
                      WebkitMaskRepeat: "no-repeat",
                      maskRepeat: "no-repeat",
                      WebkitMaskPosition: "center",
                      maskPosition: "center",
                      WebkitMaskSize: "contain",
                      maskSize: "contain",
                      imageRendering: "pixelated",
                    }}
                  />
                  <span className="texto-micro text-muted">
                    {icone}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Secao>
      </div>
    </div>
  );
}
