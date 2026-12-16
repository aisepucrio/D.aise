"use client";

import { useState } from "react";
import { AlertTriangle, KeyRound } from "lucide-react";
import { Botao } from "@/components/ui";
import { clearCredentials } from "@/services/api";
import { useConfirm } from "@/context/ConfirmContext";

function DangerRow({
  icon,
  title,
  description,
  buttonLabel,
  confirm,
  onConfirm,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  buttonLabel: string;
  confirm: {
    title: string;
    description: string;
    confirmLabel: string;
  };
  onConfirm: () => Promise<{ message: string; removed: number }>;
}) {
  const ask = useConfirm();
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleClick() {
    const ok = await ask({
      title: confirm.title,
      description: confirm.description,
      confirmLabel: confirm.confirmLabel,
      danger: true,
    });
    if (!ok) return;

    setBusy(true);
    setError(null);
    try {
      const res = await onConfirm();
      setResult(`${res.message} (${res.removed})`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Falha ao executar.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 text-danger">{icon}</span>
        <div>
          <p className="texto-corpo-medio text-foreground">{title}</p>
          <p className="texto-legenda mt-0.5 max-w-md text-secondary">{description}</p>
          {result ? <p className="texto-legenda mt-1 text-brand">{result}</p> : null}
          {error ? <p className="texto-legenda mt-1 text-danger">{error}</p> : null}
        </div>
      </div>

      <Botao
        tipo="perigo"
        label={buttonLabel}
        carregando={busy}
        onClick={handleClick}
        className="shrink-0"
      />
    </div>
  );
}

export default function DataPrivacySection() {
  return (
    <div className="rounded-12 border border-danger/30 bg-surface-card p-6 md:p-8">
      <div className="mb-2 flex items-center gap-2">
        <AlertTriangle className="size-5 text-danger" strokeWidth={1.75} aria-hidden />
        <h2 className="texto-titulo-card text-foreground">Zona de perigo — Limpar dados</h2>
      </div>
      <p className="texto-corpo-sm mb-2 text-secondary">
        Ações irreversíveis sobre os seus dados. Não deixam rastro.
      </p>

      <div>
        <DangerRow
          icon={<KeyRound className="size-5" strokeWidth={1.75} />}
          title="Limpar credenciais (chaves e tokens)"
          description="Remove todas as chaves e tokens (Gemini, OpenAI, GitHub, Ollama) do banco e do host — cifradas ou locais. Sem rastro."
          buttonLabel="Limpar credenciais"
          confirm={{
            title: "Apagar todas as credenciais?",
            description:
              "Isto remove todas as suas chaves e tokens (Gemini, OpenAI, GitHub, Ollama), do banco e do host. A ação é irreversível.",
            confirmLabel: "Apagar credenciais",
          }}
          onConfirm={clearCredentials}
        />
      </div>
    </div>
  );
}
