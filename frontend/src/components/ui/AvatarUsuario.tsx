"use client";

import Link from "next/link";

export type AvatarUsuarioProps = {
  nome: string;
  email: string;
  inicial?: string;
  href?: string;
  recolhido?: boolean;
};

export function AvatarUsuario({
  nome,
  email,
  inicial,
  href,
  recolhido = false,
}: AvatarUsuarioProps) {
  const letra = (
    inicial?.trim() ||
    nome?.trim() ||
    email?.trim() ||
    "U"
  )
    .charAt(0)
    .toUpperCase();

  const conteudo = (
    <>
      <div className="texto-corpo-medio flex size-9 shrink-0 items-center justify-center rounded-pilula border-2 border-accent bg-background-app text-foreground">
        {letra}
      </div>
      {!recolhido && (
        <div className="min-w-0 flex-1 text-left">
          <p className="texto-corpo-medio truncate text-foreground">{nome}</p>
          <p className="texto-legenda truncate text-muted">{email}</p>
        </div>
      )}
    </>
  );

  const classes = `flex items-center rounded-8 py-1 transition-opacity hover:opacity-90 ${
    recolhido ? "justify-center" : "gap-3"
  }`;

  if (href) {
    return (
      <Link href={href} title={`${nome} (${email})`} className={classes}>
        {conteudo}
      </Link>
    );
  }

  return (
    <div title={`${nome} (${email})`} className={classes}>
      {conteudo}
    </div>
  );
}
