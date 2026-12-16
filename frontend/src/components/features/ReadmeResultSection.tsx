"use client";

import { useCallback, useEffect, useState } from "react";
import { GitCompare } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { Botao } from "@/components/ui";
import type { ApiProject } from "@/types/api";
import { applyReadme, applyReadmeGithub, gitCommitReadme } from "@/services/api";
import CommitGithubModal from "./CommitGithubModal";
import ReadmeDiffView from "./ReadmeDiffView";

type OverwriteReadmeModalProps = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

function OverwriteReadmeModal({
  open,
  onClose,
  onConfirm,
}: OverwriteReadmeModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-brand/70 px-4">
      <div className="w-full max-w-md rounded-12 border border-stroke bg-surface-card p-6 shadow-2xl">
        <h2 className="texto-titulo-card text-foreground">
          Save README in project?
        </h2>

        <p className="texto-corpo-sm mt-3 text-secondary">
          This will overwrite the current file in the local repository.
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <Botao tipo="secundario" label="Cancel" onClick={onClose} />
          <Botao tipo="primario" label="Confirm" onClick={onConfirm} />
        </div>
      </div>
    </div>
  );
}


export type ReadmeResultSectionProps = {
  readmeText: string;
  project: ApiProject;
  onReadmeCreated?: () => void;
  /** README atual do projeto — quando presente, habilita o diff (liga/desliga). */
  oldReadmeText?: string;
};

type ActionState = "idle" | "loading" | "success" | "error";
type Tab = "markdown" | "preview";

export default function ReadmeResultSection({
  readmeText,
  project,
  onReadmeCreated,
  oldReadmeText = "",
}: ReadmeResultSectionProps) {
  const [tab, setTab] = useState<Tab>("preview");
  const [diffOn, setDiffOn] = useState(false);
  const [applyState, setApplyState] = useState<ActionState>("idle");
  const [commitState, setCommitState] = useState<ActionState>("idle");
  const [commitModalOpen, setCommitModalOpen] = useState(false);
  const [commitError, setCommitError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const [editableReadme, setEditableReadme] = useState(readmeText);

  const [overwriteModalOpen, setOverwriteModalOpen] = useState(false);

  useEffect(() => {
    setEditableReadme(readmeText);
  }, [readmeText]);

  useEffect(() => {
    setTab("preview");
    setDiffOn(false);
    setApplyState("idle");
    setCommitState("idle");
    setCommitModalOpen(false);
    setCommitError(null);
    setCopied(false);
    setActionError(null);
  }, [readmeText]);

  const hasOldReadme = oldReadmeText.trim().length > 0;

  const sectionRef = useCallback((node: HTMLDivElement | null) => {
    if (node) {
      node.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  function handleDownload() {
    const blob = new Blob([editableReadme], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "README.md";
    a.click();
    URL.revokeObjectURL(url);
  }


  async function handleLocalCommit(title: string, message: string) {
    setCommitState("loading");
    setCommitError(null);

    try {
      await gitCommitReadme({
        path: project.path,
        commit_title: title,
        commit_message: message,
      });

      setCommitState("success");
      setCommitModalOpen(false);
    } catch (e) {
      setCommitError(
        e instanceof Error ? e.message : "Erro ao criar commit.",
      );

      setCommitState("error");
    }
  }
  async function handleCopy() {
    // await navigator.clipboard.writeText(readmeText);
    await navigator.clipboard.writeText(editableReadme);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function handleApply() {
    setApplyState("loading");
    setActionError(null);

    try {
      await applyReadme({
        folder_project: project.folder_name,
        path: project.path,
        readme_text: editableReadme,
      });

      setApplyState("success");
      if (!project.has_readme) {
        onReadmeCreated?.();
      }
      setCommitError(null);
      setCommitModalOpen(true);
    } catch (e) {
      setActionError(e instanceof Error ? e.message : "Erro ao aplicar README.");
      setApplyState("error");
    }
  }

  async function handleCommitGithub(title: string, message: string) {
    setCommitState("loading");
    setCommitError(null);
    try {
      await applyReadmeGithub({
        folder_name: project.folder_name,
        readme_content: readmeText,
        commit_title: title,
        commit_message: message,
      });
      setCommitState("success");
      setCommitModalOpen(false);
      if (!project.has_readme) {
        onReadmeCreated?.();
      }
    } catch (e) {
      setCommitError(e instanceof Error ? e.message : "Erro ao aplicar no GitHub.");
      setCommitState("error");
    }
  }

  const isLocal = project.source === "local";
  const isGithub = project.source === "github";

  return (
    <div
      ref={sectionRef}
      className="flex flex-col rounded-12 border border-stroke bg-surface-card overflow-hidden"
    >
      {/* Header + tabs */}
      {/* Header */}
      <div className="shrink-0 border-b border-stroke px-6 py-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Left */}
          <div className="flex flex-col gap-3">
            <span className="texto-rotulo text-brand">
              Generated README
            </span>

            {/* Tabs + toggle de diff */}
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex">
                {(["markdown", "preview"] as Tab[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      setDiffOn(false);
                      setTab(t);
                    }}
                    className={`texto-legenda-medio border-b-2 px-4 py-2 uppercase transition ${
                      tab === t && !diffOn
                        ? "border-brand text-brand"
                        : "border-transparent text-muted hover:text-secondary"
                    }`}
                  >
                    {t === "markdown" ? "Markdown" : "Preview"}
                  </button>
                ))}
              </div>

              {/* Liga/desliga do diff — só quando há README atual para comparar */}
              {hasOldReadme ? (
                <button
                  type="button"
                  role="switch"
                  aria-checked={diffOn}
                  onClick={() => setDiffOn((v) => !v)}
                  className={`texto-legenda-medio inline-flex items-center gap-2 rounded-pilula border px-2.5 py-1 transition ${
                    diffOn
                      ? "border-brand/50 bg-brand/10 text-brand"
                      : "border-stroke text-secondary hover:text-foreground"
                  }`}
                  title="Comparar o README proposto com o atual"
                >
                  <GitCompare className="size-3.5" strokeWidth={1.75} aria-hidden />
                  Diff
                  <span
                    className={`relative inline-block h-4 w-7 shrink-0 rounded-pilula transition ${
                      diffOn ? "bg-brand" : "bg-surface-elevated"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 size-3 rounded-pilula bg-on-brand transition-all ${
                        diffOn ? "left-3.5" : "left-0.5"
                      }`}
                    />
                  </span>
                </button>
              ) : null}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-2">
            {/* Copy */}
            <Botao
              tipo="secundario"
              icone={copied ? "check" : "copy"}
              label={copied ? "Copied!" : "Copy"}
              onClick={handleCopy}
            />

            {/* Download */}
            <Botao
              tipo="secundario"
              icone="download"
              label="Download Markdown"
              onClick={handleDownload}
            />

            {/* Apply local */}
            {isLocal ? (
              <Botao
                tipo="secundario"
                icone={applyState === "success" ? "check" : undefined}
                label={applyState === "success" ? "Applied!" : "Apply to disk"}
                carregando={applyState === "loading"}
                onClick={() => {
                  if (project.has_readme) {
                    setOverwriteModalOpen(true);
                    return;
                  }
                  handleApply();
                }}
              />
            ) : null}

            {/* Commit github */}
            {isGithub ? (
              <Botao
                tipo="primario"
                icone={commitState === "success" ? "check" : "commit"}
                label={commitState === "success" ? "Committed!" : "Commit to GitHub"}
                carregando={commitState === "loading"}
                onClick={() => {
                  setCommitError(null);
                  setCommitModalOpen(true);
                }}
              />
            ) : null}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-5">
        {diffOn && hasOldReadme ? (
          <div className="rounded-8 border border-stroke bg-surface-sunken">
            <ReadmeDiffView oldText={oldReadmeText} newText={editableReadme} />
          </div>
        ) : tab === "markdown" ? (
          <textarea
            // readOnly
            value={editableReadme}
            onChange={(e) => setEditableReadme(e.target.value)}
            className="texto-mono h-[600px] w-full resize-none rounded-8 border border-stroke bg-surface-sunken px-4 py-3 text-foreground focus:outline-none"
            aria-label="README gerado (markdown)"
          />
        ) : (
          <div className="h-[600px] overflow-y-auto rounded-8 border border-stroke bg-surface-sunken px-5 py-4 prose prose-invert prose-sm max-w-none text-secondary prose-headings:text-foreground prose-headings:font-medium prose-a:text-brand prose-code:text-brand prose-code:bg-surface-elevated prose-code:rounded-6 prose-code:px-1 prose-pre:bg-background-app prose-pre:border prose-pre:border-stroke">
            <ReactMarkdown>{editableReadme}</ReactMarkdown>
          </div>
        )}
      </div>

      {/* Error */}
      {actionError ? (
        <p className="texto-corpo shrink-0 px-6 pb-2 text-danger">{actionError}</p>
      ) : null}


      <CommitGithubModal
        open={commitModalOpen}
        onClose={() => setCommitModalOpen(false)}
        // onConfirm={handleCommitGithub}
        onConfirm={isLocal ? handleLocalCommit : handleCommitGithub}
        isSubmitting={commitState === "loading"}
        submitError={commitError}
        defaultTitle="docs: create README"
      />

      <OverwriteReadmeModal
        open={overwriteModalOpen}
        onClose={() => setOverwriteModalOpen(false)}
        onConfirm={async () => {
          setOverwriteModalOpen(false);
          await handleApply();
        }}
      />
    </div>
  );
}
