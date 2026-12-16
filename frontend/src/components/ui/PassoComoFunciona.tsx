"use client";

export type PassoComoFuncionaProps = {
  numero: number;
  titulo: string;
  texto: string;
};

export function PassoComoFunciona({
  numero,
  titulo,
  texto,
}: PassoComoFuncionaProps) {
  return (
    <article className="rounded-12 border border-stroke bg-surface-sunken p-5">
      <div className="texto-micro mb-3 flex size-6 items-center justify-center rounded-pilula bg-accent-soft text-accent-text">
        {numero}
      </div>
      <h4 className="texto-corpo-medio text-foreground">{titulo}</h4>
      <p className="texto-corpo-sm mt-1.5 text-secondary">{texto}</p>
    </article>
  );
}
