"use client";

import { useCallback, useEffect, useId, useState } from "react";
import { X } from "lucide-react";
import { Botao } from "@/components/ui";

export type CommitGithubModalProps = {
  open: boolean;
  onClose: () => void;
  onConfirm: (title: string, message: string) => void;
  isSubmitting?: boolean;
  submitError?: string | null;
  defaultTitle?: string;
};

const inputClass =
  "texto-corpo w-full rounded-8 border border-stroke bg-surface-input px-3 py-2.5 text-foreground placeholder:text-muted focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand";

export default function CommitGithubModal({
  open,
  onClose,
  onConfirm,
  isSubmitting = false,
  submitError,
  defaultTitle = "docs: update README",
}: CommitGithubModalProps) {
  const idPrefix = useId();
  const titleId = `${idPrefix}-title`;
  const [commitTitle, setCommitTitle] = useState(defaultTitle);
  const [commitMessage, setCommitMessage] = useState("");

  const handleEscape = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose],
  );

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
    onConfirm(commitTitle.trim(), commitMessage.trim());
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
        className="relative z-10 flex w-full max-w-md flex-col overflow-hidden rounded-12 border border-stroke bg-surface-card shadow-2xl ring-1 ring-stroke"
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
            Commit to GitHub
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

        <form className="px-6 py-5 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor={`${idPrefix}-commit-title`}
              className="texto-rotulo mb-1.5 block text-muted"
            >
              Commit title <span className="text-danger">*</span>
            </label>
            <input
              id={`${idPrefix}-commit-title`}
              type="text"
              required
              value={commitTitle}
              onChange={(e) => setCommitTitle(e.target.value)}
              className={inputClass}
              placeholder="e.g. docs: update README"
              autoFocus
            />
          </div>

          <div>
            <label
              htmlFor={`${idPrefix}-commit-message`}
              className="texto-rotulo mb-1.5 block text-muted"
            >
              Commit message <span className="text-muted">(optional)</span>
            </label>
            <textarea
              id={`${idPrefix}-commit-message`}
              value={commitMessage}
              onChange={(e) => setCommitMessage(e.target.value)}
              rows={3}
              className={`${inputClass} resize-y`}
              placeholder="Optional extended description…"
            />
          </div>

          {submitError ? (
            <p className="texto-corpo rounded-8 border border-danger/30 bg-danger/10 px-4 py-2.5 text-danger">
              {submitError}
            </p>
          ) : null}

          <div className="flex gap-2 border-t border-stroke pt-4">
            <Botao
              tipo="secundario"
              label="Cancel"
              disabled={isSubmitting}
              onClick={onClose}
              className="flex-1"
            />
            <Botao
              type="submit"
              tipo="primario"
              icone="commit"
              label={isSubmitting ? "Committing…" : "Confirm commit"}
              carregando={isSubmitting}
              disabled={!commitTitle.trim()}
              className="flex-1"
            />
          </div>
        </form>
      </div>
    </div>
  );
}
