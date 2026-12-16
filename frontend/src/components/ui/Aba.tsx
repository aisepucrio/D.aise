"use client";

import type { ReactNode } from "react";
import { Icone, type NomeIcone } from "./Icone";

export type AbaProps = {
  ativo: boolean;
  label: string;
  icone?: NomeIcone;
  onClick?: () => void;
  className?: string;
};

export function Aba({
  ativo,
  label,
  icone,
  onClick,
  className = "",
}: AbaProps) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={ativo}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-6 px-3 py-1.5 transition-colors ${
        ativo
          ? "texto-legenda-medio bg-surface-elevated text-foreground"
          : "texto-legenda text-muted hover:text-secondary"
      } ${className}`}
    >
      {icone ? <Icone nome={icone} tamanho={14} /> : null}
      <span>{label}</span>
    </button>
  );
}

export function GrupoAbas({
  children,
  ariaLabel,
  className = "",
}: {
  children: ReactNode;
  ariaLabel?: string;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`inline-flex items-center gap-1 rounded-8 border border-stroke bg-surface-sunken p-1 ${className}`}
    >
      {children}
    </div>
  );
}
