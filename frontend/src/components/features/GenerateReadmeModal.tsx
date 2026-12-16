"use client";

import { useCallback, useEffect, useId, useState } from "react";
import { Check, X } from "lucide-react";
import { Botao } from "@/components/ui";
import ModelPicker, { type ModelSelection } from "./ModelPicker";

export type GenerateReadmeFormData = {
  useLlm: boolean;
  includeName: boolean;
  includeDescription: boolean;
  includeLanguage: boolean;
  includeFramework: boolean;
  includeTree: boolean;
  includeCommitsTitleDesc: boolean;
  includeCommitsDiffs: boolean;
  includeDependenceFile: boolean;
  provider: string;
  model: string;
};

type FormState = GenerateReadmeFormData;

const initialFormState: FormState = {
  useLlm: true,
  includeName: false,
  includeDescription: false,
  includeLanguage: false,
  includeFramework: false,
  includeTree: true,
  includeCommitsTitleDesc: false,
  includeCommitsDiffs: false,
  includeDependenceFile: true,
  provider: "",
  model: "",
};

function FormCheckboxRow({
  checked,
  onChange,
  label,
  id,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  id: string;
}) {
  return (
    <label htmlFor={id} className="group flex cursor-pointer items-start gap-3">
      <input
        id={id}
        type="checkbox"
        className="sr-only"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span
        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition ${checked
          ? "border-brand bg-brand"
          : "border-stroke bg-surface-sunken group-hover:border-muted"
          }`}
        aria-hidden
      >
        {checked ? (
          <Check className="size-2.5 text-on-brand" strokeWidth={3.5} aria-hidden />
        ) : null}
      </span>
      <span
        className={`texto-corpo transition ${checked ? "text-foreground" : "text-secondary group-hover:text-foreground"
          }`}
      >
        {label}
      </span>
    </label>
  );
}

export type GenerateReadmeModalProps = {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: GenerateReadmeFormData) => void;
  isSubmitting?: boolean;
  submitError?: string | null;
};

export default function GenerateReadmeModal({
  open,
  onClose,
  onSubmit,
  isSubmitting = false,
  submitError,
}: GenerateReadmeModalProps) {
  const idPrefix = useId();
  const titleId = `${idPrefix}-title`;
  const [state, setState] = useState<FormState>(initialFormState);
  const [hasUsableModel, setHasUsableModel] = useState(true);

  const setSelection = useCallback((sel: ModelSelection) => {
    setState((s) => ({ ...s, provider: sel.provider, model: sel.model }));
  }, []);

  const handleEscape = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose],
  );

  useEffect(() => {
    if (open) setState(initialFormState);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    document.addEventListener("keydown", handleEscape);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = prev;
    };
  }, [open, handleEscape]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit(state.useLlm ? state : { ...state, provider: "", model: "" });
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="presentation"
    >
      <button
        type="button"
        className="absolute inset-0 z-0 cursor-default bg-on-brand/70 backdrop-blur-sm"
        aria-label="Close dialog"
        onClick={onClose}
      />
      <div
        className="relative z-10 flex max-h-[min(90dvh,640px)] w-full max-w-lg flex-col overflow-hidden rounded-12 border border-stroke bg-surface-card shadow-2xl ring-1 ring-stroke"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-stroke px-6 py-4">
          <h2
            id={titleId}
            className="texto-titulo-card text-foreground"
          >
            Generate README
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-6 p-1.5 text-muted transition hover:bg-surface-elevated hover:text-foreground"
            aria-label="Close"
          >
            <X className="size-5" strokeWidth={1.75} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
          <form className="space-y-3" onSubmit={handleSubmit}>
            {/* Seletor de provedor — só provedores com credencial ficam ativos */}
            <FormCheckboxRow
              id={`${idPrefix}-use-llm`}
              label="Usar LLM na geração"
              checked={state.useLlm}
              onChange={(v) => setState((s) => ({ ...s, useLlm: v }))}
            />

            {/* Seletor de provedor — só aparece com LLM ligado */}
            {state.useLlm ? (
              <div className="mb-2">
                <label className="texto-rotulo mb-2 block text-muted">
                  Provedor de IA
                </label>
                <ModelPicker
                  value={{ provider: state.provider, model: state.model }}
                  onChange={setSelection}
                  onReady={setHasUsableModel}
                />
              </div>
            ) : null}
            <p className="texto-corpo-sm pt-1 text-secondary">
              Selecione as informações a incluir na geração do README:
            </p>

            <FormCheckboxRow
              id={`${idPrefix}-name`}
              label="Project name"
              checked={state.includeName}
              onChange={(v) => setState((s) => ({ ...s, includeName: v }))}
            />
            <FormCheckboxRow
              id={`${idPrefix}-desc`}
              label="Description"
              checked={state.includeDescription}
              onChange={(v) => setState((s) => ({ ...s, includeDescription: v }))}
            />
            <FormCheckboxRow
              id={`${idPrefix}-lang`}
              label="Language"
              checked={state.includeLanguage}
              onChange={(v) => setState((s) => ({ ...s, includeLanguage: v }))}
            />
            <FormCheckboxRow
              id={`${idPrefix}-fw`}
              label="Framework"
              checked={state.includeFramework}
              onChange={(v) => setState((s) => ({ ...s, includeFramework: v }))}
            />
            <FormCheckboxRow
              id={`${idPrefix}-tree`}
              label="Tree"
              checked={state.includeTree}
              onChange={(v) => setState((s) => ({ ...s, includeTree: v }))}
            />
            <FormCheckboxRow
              id={`${idPrefix}-commits-title`}
              label="Commits (title and description)"
              checked={state.includeCommitsTitleDesc}
              onChange={(v) => setState((s) => ({ ...s, includeCommitsTitleDesc: v }))}
            />
            <FormCheckboxRow
              id={`${idPrefix}-commits-diff`}
              label="Commits (Diff)"
              checked={state.includeCommitsDiffs}
              onChange={(v) => setState((s) => ({ ...s, includeCommitsDiffs: v }))}
            />
            <FormCheckboxRow
              id={`${idPrefix}-dep`}
              label="Dependence file"
              checked={state.includeDependenceFile}
              onChange={(v) => setState((s) => ({ ...s, includeDependenceFile: v }))}
            />

            <div className="border-t border-stroke pt-5 space-y-3">
              {submitError ? (
                <p className="texto-corpo rounded-8 border border-danger/30 bg-danger/10 px-4 py-2.5 text-danger">
                  {submitError}
                </p>
              ) : null}
              <Botao
                type="submit"
                tipo="primario"
                label={isSubmitting ? "Generating…" : "Generate README"}
                carregando={isSubmitting}
                disabled={state.useLlm && (!hasUsableModel || !state.model)}
                larguraTotal
              />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
