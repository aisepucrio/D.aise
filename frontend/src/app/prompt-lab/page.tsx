"use client";

import { useMemo } from "react";
import PromptLibraryPanel from "@/components/features/PromptLibraryPanel";
import { Botao } from "@/components/ui";
import { Select, type SelectOption } from "@/components/ui/Select";
import {
  PROMPT_TYPE_ORDER,
  usePromptLab,
} from "@/context/PromptLabContext";
import { useConfirm } from "@/context/ConfirmContext";

const ALL_VARIABLES = [
  { id: 1, name: "name", description: "Nome do projeto." },
  { id: 2, name: "folder_name", description: "Nome da pasta do projeto." },
  { id: 3, name: "description", description: "Descrição do projeto." },
  { id: 4, name: "tree", description: "Árvore de arquivos do repositório." },
  { id: 5, name: "language", description: "Linguagem principal." },
  { id: 6, name: "framework", description: "Framework utilizado." },
  {
    id: 7,
    name: "dependence_file_name",
    description: "Nome do arquivo de dependências (ex: package.json).",
  },
  {
    id: 8,
    name: "dependence_file_content",
    description: "Conteúdo do arquivo de dependências (ex: package.json).",
  },
  { id: 9, name: "commits", description: "Histórico de commits recentes." },
  { id: 10, name: "diff", description: "Diff das alterações recentes." },
  { id: 11, name: "readme_content", description: "Conteúdo atual do README." },
] as const;

type VariableName = (typeof ALL_VARIABLES)[number]["name"];

const REQUIRED_VARIABLES_BY_TYPE: Record<string, VariableName[]> = {
  "Analyze Project": ["tree"],
  "Create README": [
    "name",
    "folder_name",
    "description",
    "language",
    "framework",
    "dependence_file_content",
    "tree",
    "commits",
  ],
  "Update README": [
    "readme_content",
    "name",
    "description",
    "language",
    "framework",
    "dependence_file_name",
    "dependence_file_content",
    "tree",
    "commits",
  ],
};

const PROMPT_TYPE_OPTIONS: SelectOption[] = PROMPT_TYPE_ORDER.map((t) => ({
  value: t,
  label: t,
}));

export default function PromptLabPage() {
  const {
    isLibraryOpen,
    promptName,
    setPromptName,
    shortDescription,
    setShortDescription,
    promptType,
    setPromptType,
    promptContent,
    setPromptContent,
    promptId,
    removePrompt,
    newPrompt,
    saveCurrentPrompt,
    isSaving,
    saveError,
  } = usePromptLab();
  const confirm = useConfirm();

  // Required variables for the currently selected prompt type.
  const requiredVariables = useMemo(() => {
    const names = REQUIRED_VARIABLES_BY_TYPE[promptType] ?? [];
    return names
      .map((name) => ALL_VARIABLES.find((v) => v.name === name))
      .filter(Boolean) as (typeof ALL_VARIABLES)[number][];
  }, [promptType]);

  const detectedCount = useMemo(
    () =>
      requiredVariables.filter((v) =>
        promptContent.includes(`{{${v.name}}}`),
      ).length,
    [requiredVariables, promptContent],
  );

  return (
    <div className="min-h-screen bg-background-app px-6 py-8 md:px-10 md:py-10">
      {isLibraryOpen ? (
        <span className="sr-only">Prompt Library aberta</span>
      ) : null}
      <div className="mx-auto flex max-w-7xl flex-col gap-8 xl:flex-row xl:items-start">
        {/* Biblioteca interna de prompts (anteriormente na sidebar global) */}
        <div className="w-full shrink-0 xl:w-72">
          <div className="overflow-hidden rounded-12 border border-stroke bg-surface-card">
            <div className="border-b border-stroke p-3">
              <Botao
                tipo="primario"
                icone="plus"
                label="Novo Prompt"
                larguraTotal
                onClick={newPrompt}
              />
            </div>
            <div className="max-h-[32rem] overflow-y-auto xl:max-h-[calc(100vh-11rem)]">
              <PromptLibraryPanel />
            </div>
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h1 className="texto-titulo-pagina text-foreground">
                Prompt Lab
              </h1>
              <p className="texto-corpo-lg mt-2 max-w-2xl text-secondary">
                Engineer high-performance prompts with real-time variable injection
                and version control.
              </p>
            </div>
            <div className="flex flex-col items-end gap-2 self-start sm:self-auto">
              <Botao
                tipo="primario"
                icone="save"
                label={isSaving ? "Saving…" : "Save"}
                carregando={isSaving}
                onClick={saveCurrentPrompt}
                className="shrink-0 px-5"
              />
              {saveError ? (
                <p className="texto-legenda text-danger">{saveError}</p>
              ) : null}
            </div>
          </header>

          <div className="mb-6">
            {promptId ? (
              <div>
                <h2 className="texto-titulo-secao text-foreground">
                  Edit prompt
                </h2>

                <p className="texto-mono mt-1 text-muted">
                  ID: {promptId}
                </p>
              </div>
            ) : (
              <h2 className="texto-titulo-secao text-foreground">
                Create new prompt
              </h2>
            )}
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              <div>
                <label
                  htmlFor="prompt-name"
                  className="texto-rotulo mb-2 block text-brand"
                >
                  Prompt name
                </label>
                <input
                  id="prompt-name"
                  type="text"
                  value={promptName}
                  onChange={(e) => setPromptName(e.target.value)}
                  placeholder="e.g., Customer Support Optimizer v2"
                  className="texto-corpo-medio w-full rounded-8 border border-stroke bg-surface-card px-4 py-2.5 text-foreground placeholder:text-muted shadow-sm transition-colors focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                />
              </div>

              <div>
                <label
                  htmlFor="prompt-type"
                  className="texto-rotulo mb-2 block text-brand"
                >
                  Prompt type
                </label>
                <Select
                  id="prompt-type"
                  value={promptType}
                  onChange={setPromptType}
                  options={PROMPT_TYPE_OPTIONS}
                />
              </div>

              <div>
                <label
                  htmlFor="short-description"
                  className="texto-rotulo mb-2 block text-brand"
                >
                  Short description
                </label>
                <textarea
                  id="short-description"
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  placeholder="Briefly describe the intent of this model interaction..."
                  rows={3}
                  className="texto-corpo-medio w-full resize-y rounded-8 border border-stroke bg-surface-card px-4 py-2.5 text-foreground placeholder:text-muted shadow-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                />
              </div>

              <div>
                <label
                  htmlFor="prompt-content"
                  className="texto-rotulo mb-2 block text-brand"
                >
                  Prompt content
                </label>
                <textarea
                  id="prompt-content"
                  value={promptContent}
                  onChange={(e) => setPromptContent(e.target.value)}
                  placeholder="Write your prompt here. Use {{variable_name}} for variables."
                  className="texto-mono min-h-[400px] w-full resize-y overflow-y-auto rounded-8 border border-stroke bg-surface-card px-4 py-3 text-foreground placeholder:text-muted focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                />
              </div>
            </div>

            <aside className="lg:col-span-1">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="texto-rotulo text-brand">
                    Available variables
                  </h2>
                  <span className="texto-micro rounded-pilula border border-brand/40 bg-brand/10 px-2 py-0.5 uppercase text-brand">
                    {detectedCount} detected
                  </span>
                </div>

                <ul className="space-y-3">
                  {requiredVariables.map((v) => {
                    const used = promptContent.includes(`{{${v.name}}}`);
                    return (
                      <li key={v.id}>
                        <div
                          className={`rounded-8 border p-4 transition-colors ${used
                            ? "border-brand bg-brand/5 ring-1 ring-brand/20"
                            : "border-stroke bg-surface-card shadow-sm"
                            }`}
                        >
                          <h3
                            className={`texto-mono ${used ? "text-brand" : "text-secondary"
                              }`}
                          >
                            {`{{${v.name}}}`}
                          </h3>
                          <p className="texto-corpo-sm mt-1.5 text-muted">
                            {v.description}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>
          </div>
          {promptId ? (
            <div className="mt-10 flex justify-end">
              <Botao
                tipo="perigo"
                icone="trash"
                label="Delete"
                onClick={async () => {
                  const confirmed = await confirm({
                    title: "Excluir prompt?",
                    description: "Este prompt será removido. Esta ação não pode ser desfeita.",
                    confirmLabel: "Excluir",
                    danger: true,
                  });
                  if (!confirmed) return;

                  await removePrompt(promptId);
                  newPrompt();
                }}
              />
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
