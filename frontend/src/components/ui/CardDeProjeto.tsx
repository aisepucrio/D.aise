"use client";

import Link from "next/link";
import { Icone } from "./Icone";

export type CardDeProjetoProps = {
  nome: string;
  descricao?: string;
  linguagemFramework?: string;
  fixado: boolean;
  origem: "github" | "local";
  readme: "gerado" | "naoGerado";
  onClick?: () => void;
  onAlternarFixado?: () => void;
  onExcluir?: () => void;
  onGerar?: () => void;
  hrefGerar?: string;
};

export function CardDeProjeto({
  nome,
  descricao,
  linguagemFramework,
  fixado,
  origem,
  readme,
  onClick,
  onAlternarFixado,
  onExcluir,
  onGerar,
  hrefGerar,
}: CardDeProjetoProps) {
  const isGithub = origem === "github";
  const readmeGerado = readme === "gerado";

  const metaTexto = [
    isGithub ? "GitHub" : "Local",
    linguagemFramework?.trim(),
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <article
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className={`group relative flex flex-col justify-between rounded-12 border border-stroke bg-surface-card p-[18px] text-left transition-colors hover:border-muted/60 hover:bg-surface-card/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
        onClick ? "cursor-pointer" : ""
      }`}
    >
      <div>
        {/* Cabeçalho: título + ações (excluir / fixar) */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="texto-titulo-card min-w-0 truncate text-foreground">
            {nome}
          </h3>

          <div
            className="flex shrink-0 items-center gap-1"
            onClick={(e) => e.stopPropagation()}
          >
            {onExcluir ? (
              <button
                type="button"
                onClick={onExcluir}
                title="Excluir projeto"
                aria-label={`Excluir ${nome}`}
                className="rounded-6 p-1 text-muted opacity-0 transition hover:bg-danger/10 hover:text-danger group-hover:opacity-100 focus:opacity-100"
              >
                <Icone nome="trash" tamanho={16} />
              </button>
            ) : null}

            {onAlternarFixado ? (
              <button
                type="button"
                onClick={onAlternarFixado}
                title={fixado ? "Desafixar projeto" : "Fixar projeto"}
                aria-label={fixado ? `Desafixar ${nome}` : `Fixar ${nome}`}
                className={`rounded-6 p-1 transition ${
                  fixado
                    ? "text-accent hover:bg-accent/15"
                    : "text-muted opacity-0 hover:bg-surface-elevated hover:text-accent group-hover:opacity-100 focus:opacity-100"
                }`}
              >
                <Icone nome="pin" tamanho={16} preenchido={fixado} />
              </button>
            ) : fixado ? (
              <span className="p-1 text-accent" aria-label="Fixado">
                <Icone nome="pin" tamanho={16} preenchido />
              </span>
            ) : null}
          </div>
        </div>

        {/* Descrição */}
        <p className="texto-corpo-sm mt-2 line-clamp-2 min-h-[2.375rem] text-secondary">
          {descricao?.trim() ? (
            descricao
          ) : (
            <span className="text-muted">Descrição do projeto.</span>
          )}
        </p>

        {/* Origem · Linguagem · Framework */}
        <div className="texto-mono mt-3 flex items-center gap-1.5 text-muted">
          <Icone
            nome={isGithub ? "github" : "monitor"}
            tamanho={14}
            className="text-muted"
          />
          <span className="truncate">{metaTexto}</span>
        </div>
      </div>

      {/* Divisória + Status do README */}
      <div className="mt-4 border-t border-stroke pt-3.5">
        <div className="texto-legenda flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <Icone
              nome="file"
              tamanho={16}
              className={readmeGerado ? "text-brand" : "text-muted"}
            />
            <span
              className={`truncate ${
                readmeGerado ? "text-secondary" : "text-muted"
              }`}
            >
              {readmeGerado ? "README gerado" : "README ainda não gerado"}
            </span>
          </div>

          {!readmeGerado &&
            (hrefGerar ? (
              <Link
                href={hrefGerar}
                onClick={(e) => e.stopPropagation()}
                className="texto-legenda-medio shrink-0 text-brand transition-colors hover:text-brand/90 hover:underline"
              >
                Gerar
              </Link>
            ) : onGerar ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onGerar();
                }}
                className="texto-legenda-medio shrink-0 text-brand transition-colors hover:text-brand/90 hover:underline"
              >
                Gerar
              </button>
            ) : (
              <span className="texto-legenda-medio shrink-0 text-brand">Gerar</span>
            ))}
        </div>
      </div>
    </article>
  );
}
