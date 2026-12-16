"use client";

export type FiltroChipProps = {
  label: string;
  contador: number;
  ativo: boolean;
  onClick?: () => void;
};

export function FiltroChip({
  label,
  contador,
  ativo,
  onClick,
}: FiltroChipProps) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={ativo}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-pilula px-3.5 py-1.5 transition-colors ${
        ativo
          ? "texto-legenda-medio bg-surface-elevated text-foreground ring-1 ring-stroke"
          : "texto-legenda text-secondary hover:bg-surface-elevated/60 hover:text-foreground"
      }`}
    >
      <span>{label}</span>
      <span className={`texto-micro ${ativo ? "text-secondary" : "text-muted"}`}>
        {contador}
      </span>
    </button>
  );
}
