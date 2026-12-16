"use client";

import Link from "next/link";
import { Icone } from "./Icone";

export type StatusProjeto = "pronto" | "gerando" | "erro";

export type LinhaDeProjetoProps = {
  nome: string;
  tag?: string;
  mostrarTag?: boolean;
  fixado?: boolean;
  status?: StatusProjeto;
  ativo?: boolean;
  href?: string;
  onClick?: () => void;
  recolhido?: boolean;
};

const COR_STATUS: Record<StatusProjeto, string> = {
  pronto: "bg-brand",
  gerando: "bg-accent animate-pulse",
  erro: "bg-danger",
};

const LABEL_STATUS: Record<StatusProjeto, string> = {
  pronto: "Pronto",
  gerando: "Gerando",
  erro: "Erro",
};

export function LinhaDeProjeto({
  nome,
  tag,
  mostrarTag = false,
  fixado = false,
  status,
  ativo = false,
  href,
  onClick,
  recolhido = false,
}: LinhaDeProjetoProps) {
  const classes = `flex w-full items-center rounded-8 py-2 transition-colors ${
    ativo
      ? "texto-corpo-medio bg-surface-elevated text-foreground"
      : "texto-corpo text-secondary hover:bg-surface-elevated/60 hover:text-foreground"
  } ${recolhido ? "justify-center px-0" : "gap-2.5 px-3"}`;

  const conteudo = (
    <>
      <Icone
        nome={fixado ? "pin" : "folder"}
        tamanho={16}
        preenchido={fixado && ativo}
        className={ativo && fixado ? "text-accent" : "text-muted"}
      />

      {!recolhido && (
        <>
          <span className="min-w-0 flex-1 truncate">{nome}</span>

          {mostrarTag && tag ? (
            <span className="texto-micro shrink-0 rounded-6 bg-accent-soft px-1.5 py-0.5 text-accent-text">
              {tag}
            </span>
          ) : null}

          {status ? (
            <span
              title={LABEL_STATUS[status]}
              aria-label={`Status: ${LABEL_STATUS[status]}`}
              className={`size-2 shrink-0 rounded-pilula ${COR_STATUS[status]}`}
            />
          ) : null}
        </>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} title={nome} className={classes}>
        {conteudo}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} title={nome} className={classes}>
      {conteudo}
    </button>
  );
}
