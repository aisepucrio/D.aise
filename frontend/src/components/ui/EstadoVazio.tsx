"use client";

import type { ReactNode } from "react";

export type NomeIconePixel =
  | "acesso-negado"
  | "arquivo-nao-encontrado"
  | "aviso"
  | "carregando"
  | "erro"
  | "erro-llm"
  | "gerando"
  | "nao-encontrado-404"
  | "repositorio-vazio"
  | "sem-conexao"
  | "sem-resultados"
  | "sucesso";

const ARQUIVO_ICONE: Record<NomeIconePixel, string> = {
  "acesso-negado": "/icons/acesso-negado.svg",
  "arquivo-nao-encontrado": "/icons/arquivo-nao-encontrado.svg",
  aviso: "/icons/aviso.svg",
  carregando: "/icons/carregando.svg",
  erro: "/icons/erro.svg",
  "erro-llm": "/icons/erro-llm.svg",
  gerando: "/icons/gerando.svg",
  "nao-encontrado-404": "/icons/nao-encontrado-404.svg",
  "repositorio-vazio": "/icons/repositorio-vazio.svg",
  "sem-conexao": "/icons/sem-conexao.svg",
  "sem-resultados": "/icons/sem-resultados.svg",
  sucesso: "/icons/sucesso.svg",
};

export type TomIconePixel = "neutro" | "acao" | "destaque" | "erro";

const COR_TOM: Record<TomIconePixel, string> = {
  neutro: "var(--cor-texto-terciario)",
  acao: "var(--cor-acao)",
  destaque: "var(--cor-apoio)",
  erro: "var(--cor-erro)",
};

export type EstadoVazioProps = {
  icone: NomeIconePixel;
  titulo: string;
  texto: string;
  acoes?: ReactNode;
  tom?: TomIconePixel;
  /** Remove moldura de card quando embutido dentro de um modal. */
  semMoldura?: boolean;
  className?: string;
};

export function EstadoVazio({
  icone,
  titulo,
  texto,
  acoes,
  tom = "neutro",
  semMoldura = false,
  className = "",
}: EstadoVazioProps) {
  const src = ARQUIVO_ICONE[icone];

  return (
    <section
      className={`w-full text-center ${
        semMoldura
          ? "p-0"
          : "rounded-16 border border-stroke bg-surface-card px-6 py-10 md:px-12 md:py-14"
      } ${className}`}
    >
      <div className="mx-auto flex max-w-xl flex-col items-center">
        <div
          aria-hidden
          className="mb-4 size-12 shrink-0"
          style={{
            backgroundColor: COR_TOM[tom],
            WebkitMaskImage: `url(${src})`,
            maskImage: `url(${src})`,
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            WebkitMaskPosition: "center",
            maskPosition: "center",
            WebkitMaskSize: "contain",
            maskSize: "contain",
            imageRendering: "pixelated",
          }}
        />

        <h2 className="texto-titulo-secao text-foreground">
          {titulo}
        </h2>

        <p className="texto-corpo-lg mt-2 max-w-md text-secondary">
          {texto}
        </p>

        {acoes ? <div className="mt-6 w-full">{acoes}</div> : null}
      </div>
    </section>
  );
}
