"use client";

import { Icone } from "./Icone";

export type CampoBuscaProps = {
  placeholder?: string;
  valor: string;
  onChange: (valor: string) => void;
  desabilitado?: boolean;
  ariaLabel?: string;
  className?: string;
};

export function CampoBusca({
  placeholder = "Buscar projetos por nome ou repositório...",
  valor,
  onChange,
  desabilitado = false,
  ariaLabel = "Buscar projetos",
  className = "",
}: CampoBuscaProps) {
  return (
    <div className={`relative ${className}`}>
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted">
        <Icone nome="search" tamanho={18} />
      </span>

      <input
        type="search"
        value={valor}
        onChange={(e) => onChange(e.target.value)}
        disabled={desabilitado}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="texto-corpo w-full rounded-12 border border-stroke bg-surface-sunken py-3 pl-11 pr-10 text-foreground placeholder:text-muted transition-colors focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand disabled:cursor-not-allowed disabled:opacity-50"
      />

      {valor && !desabilitado ? (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Limpar busca"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-6 p-1 text-muted transition-colors hover:text-foreground"
        >
          <Icone nome="close" tamanho={16} />
        </button>
      ) : null}
    </div>
  );
}
