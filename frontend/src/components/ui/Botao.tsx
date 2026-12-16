"use client";

import type { ButtonHTMLAttributes } from "react";
import { Icone, type NomeIcone } from "./Icone";

export type BotaoProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children"
> & {
  tipo?: "primario" | "secundario" | "perigo";
  icone?: NomeIcone;
  label: string;
  carregando?: boolean;
  larguraTotal?: boolean;
  apenasIcone?: boolean;
  ativo?: boolean;
};

export function Botao({
  tipo = "primario",
  icone,
  label,
  carregando = false,
  larguraTotal = false,
  apenasIcone = false,
  ativo = false,
  disabled,
  className = "",
  type = "button",
  title,
  ...rest
}: BotaoProps) {
  const estiloTipo =
    tipo === "primario"
      ? "bg-brand text-on-brand hover:bg-brand/90"
      : tipo === "perigo"
        ? "border border-danger/40 bg-danger/15 text-danger hover:bg-danger/25"
        : "border border-stroke bg-surface-elevated text-foreground hover:bg-surface-elevated/80";

  const iconeExibido: NomeIcone | undefined = carregando ? "loader" : icone;

  return (
    <button
      type={type}
      disabled={disabled || carregando}
      title={title ?? (apenasIcone ? label : undefined)}
      aria-label={apenasIcone ? label : undefined}
      aria-current={ativo ? "page" : undefined}
      className={`texto-botao inline-flex items-center justify-center gap-2 rounded-8 transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${estiloTipo} ${
        ativo ? "ring-2 ring-brand/40 ring-offset-2 ring-offset-surface-sidebar" : ""
      } ${apenasIcone ? "h-10 w-10 px-0" : "px-4 py-2.5"} ${
        larguraTotal ? "w-full" : ""
      } ${className}`}
      {...rest}
    >
      {iconeExibido ? <Icone nome={iconeExibido} tamanho={18} /> : null}
      {!apenasIcone && <span className="truncate">{label}</span>}
    </button>
  );
}
