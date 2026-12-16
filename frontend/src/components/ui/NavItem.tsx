"use client";

import Link from "next/link";
import { Icone, type NomeIcone } from "./Icone";

export type NavItemProps = {
  ativo: boolean;
  icone: NomeIcone;
  label: string;
  href?: string;
  onClick?: () => void;
  recolhido?: boolean;
  className?: string;
};

export function NavItem({
  ativo,
  icone,
  label,
  href,
  onClick,
  recolhido = false,
  className = "",
}: NavItemProps) {
  const classes = `flex w-full items-center rounded-8 py-2.5 transition-colors ${
    ativo
      ? "texto-nav-ativo bg-surface-elevated text-foreground"
      : "texto-nav text-secondary hover:bg-surface-elevated/60 hover:text-foreground"
  } ${recolhido ? "justify-center px-0" : "gap-3 px-3"} ${className}`;

  const conteudo = (
    <>
      <Icone
        nome={icone}
        tamanho={20}
        className={ativo ? "text-foreground" : "text-secondary"}
      />
      {!recolhido && <span className="truncate">{label}</span>}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        title={recolhido ? label : undefined}
        aria-current={ativo ? "page" : undefined}
        className={classes}
      >
        {conteudo}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      title={recolhido ? label : undefined}
      className={classes}
    >
      {conteudo}
    </button>
  );
}
