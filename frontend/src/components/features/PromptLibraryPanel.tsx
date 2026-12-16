"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Copy, Filter, Star, X } from "lucide-react";
import { useSidebar } from "@/context/SidebarContext";
import { useConfirm } from "@/context/ConfirmContext";
import {
  PROMPT_TYPE_ORDER,
  usePromptLab,
  type PromptLabType,
  type SavedPrompt,
} from "@/context/PromptLabContext";

type ActiveFilter = "All" | PromptLabType;

const FILTER_MENU_OPTIONS: ActiveFilter[] = ["All", ...PROMPT_TYPE_ORDER];

function groupByType(
  prompts: SavedPrompt[],
): Record<PromptLabType, SavedPrompt[]> {
  const map = {
    "Analyze Project": [] as SavedPrompt[],
    "Create README": [] as SavedPrompt[],
    "Update README": [] as SavedPrompt[],
  };
  for (const p of prompts) {
    map[p.type].push(p);
  }
  return map;
}

export default function PromptLibraryPanel() {
  const pathname = usePathname();
  const isPromptLab =
    pathname === "/prompt-lab" || pathname.startsWith("/prompt-lab/");
  // const { isLibraryOpen, closeLibrary, loadSavedPrompt, savedPrompts, toggleFavorite, promptId, } = usePromptLab();
  const {
    loadSavedPrompt,
    savedPrompts,
    toggleFavorite,
    promptId,
    removePrompt,
    duplicatePrompt,
    newPrompt,
  } = usePromptLab();
  const confirm = useConfirm();
  // const { collapsed } = useSidebar();

  const [activeFilter, setActiveFilter] = useState<ActiveFilter>("All");
  const [isFilterMenuOpen, setIsFilterMenuOpen] = useState(false);

  const [openSections, setOpenSections] = useState<
    Record<PromptLabType, boolean>
  >({
    "Analyze Project": true,
    "Create README": false,
    "Update README": false,
  });

  function toggleSection(type: PromptLabType) {
    setOpenSections((prev) => ({
      ...prev,
      [type]: !prev[type],
    }));
  }


  // useEffect(() => {
  //   if (!isLibraryOpen) setIsFilterMenuOpen(false);
  // }, [isLibraryOpen]);

  // useEffect(() => {
  //   if (!isPromptLab || !isLibraryOpen) return;
  //   function onKey(e: KeyboardEvent) {
  //     if (e.key === "Escape") closeLibrary();
  //   }
  //   document.addEventListener("keydown", onKey);
  //   return () => document.removeEventListener("keydown", onKey);
  // }, [isPromptLab, isLibraryOpen, closeLibrary]);

  // if (!isPromptLab || !isLibraryOpen) return null;
  if (!isPromptLab) return null;

  const grouped = groupByType(savedPrompts);
  const typesToRender: PromptLabType[] =
    activeFilter === "All" ? [...PROMPT_TYPE_ORDER] : [activeFilter];

  return (
    <aside
      className="flex w-full flex-col bg-surface-card"
      aria-label="Prompt Library"
    >
      <div className="relative z-[60] shrink-0 border-b border-stroke">
        <div className="flex items-center justify-between px-4 py-3">
          <h2 className="texto-rotulo text-foreground">
            Library
          </h2>
          <button
            type="button"
            aria-label="Filtrar por tipo de prompt"
            aria-expanded={isFilterMenuOpen}
            aria-haspopup="true"
            onClick={() => setIsFilterMenuOpen((open) => !open)}
            className="rounded-6 p-1 text-brand transition-colors hover:bg-surface-elevated focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <Filter className="size-4" strokeWidth={1.75} aria-hidden />
          </button>
        </div>

        {isFilterMenuOpen ? (
          <div
            className="absolute left-2 right-2 top-full z-[70] mt-1 rounded-8 border border-stroke bg-surface-card py-1 shadow-lg"
            role="menu"
          >
            {FILTER_MENU_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                role="menuitem"
                onClick={() => {
                  setActiveFilter(option);
                  setIsFilterMenuOpen(false);
                }}
                className={`flex w-full px-3 py-2 text-left transition-colors hover:bg-surface-elevated ${activeFilter === option
                  ? "texto-corpo-medio text-brand"
                  : "texto-corpo text-secondary"
                  }`}
              >
                {option}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <div className="relative z-10 min-h-0 flex-1 overflow-y-auto px-2 py-3">
        {typesToRender.map((type) => {
          const items = grouped[type];
          if (!items.length) return null;
          return (
            <section key={type} className="mb-4 last:mb-0">
              <button
                type="button"
                onClick={() => toggleSection(type)}
                className="flex w-full items-center gap-2 rounded-6 px-2 py-2 text-left transition hover:bg-surface-elevated"
              >
                <span
                  className={`texto-legenda transition-transform ${openSections[type] ? "rotate-90" : ""
                    }`}
                >
                  ▶
                </span>

                <span className="texto-micro uppercase text-muted">
                  {type}
                </span>
              </button>

              {openSections[type] && (
                <ul className="mt-1 space-y-1">
                  {items.map((prompt) => (
                    <li key={prompt.id}>
                      <div
                        className={`flex w-full items-start gap-1 rounded-8 px-1 py-1 transition-colors ${prompt.id === promptId
                          ? "bg-brand/10 ring-1 ring-brand/30"
                          : "hover:bg-surface-elevated"
                          }`}
                      >
                        {" "}
                        <button
                          type="button"
                          aria-label={
                            prompt.isFavorite
                              ? "Remover dos favoritos"
                              : "Marcar como favorito desta categoria"
                          }
                          aria-pressed={prompt.isFavorite}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(prompt.id);
                          }}
                          className="mt-0.5 shrink-0 rounded-6 p-1 text-muted transition-colors hover:bg-surface-elevated hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                        >
                          <Star
                            className={`size-4 ${prompt.isFavorite
                              ? "fill-brand text-brand"
                              : "text-muted"
                              }`}
                            strokeWidth={prompt.isFavorite ? 0 : 1.75}
                            aria-hidden
                          />
                        </button>
                        <div className="flex min-w-0 flex-1 items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => loadSavedPrompt(prompt)}
                            className="min-w-0 flex-1 rounded-6 px-1 py-1.5 text-left"
                          >
                            <span
                              className={`texto-corpo-medio block ${prompt.id === promptId
                                ? "text-foreground"
                                : prompt.isFavorite
                                  ? "text-brand"
                                  : "text-secondary"
                                }`}
                            >
                              {prompt.name}
                            </span>

                            <span className="texto-micro mt-0.5 block text-muted">
                              {new Date(prompt.lastUpdated).toLocaleDateString(
                                "pt-BR",
                                {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                },
                              )}
                            </span>
                          </button>

                          <div className="flex items-center gap-1 pr-1">
                            <button
                              title="Duplicate prompt"
                              type="button"
                              onClick={async (e) => {
                                e.stopPropagation();
                                await duplicatePrompt(prompt.id);
                              }}
                              className="rounded-md p-1 text-muted transition hover:bg-surface-elevated hover:text-foreground"
                            >
                              <Copy className="size-3.5" />
                            </button>

                            <button
                              title="Delete prompt"
                              type="button"
                              onClick={async (e) => {
                                e.stopPropagation();
                                const confirmed = await confirm({
                                  title: "Excluir prompt?",
                                  description: "Este prompt será removido. Esta ação não pode ser desfeita.",
                                  confirmLabel: "Excluir",
                                  danger: true,
                                });
                                if (!confirmed) return;

                                await removePrompt(prompt.id);

                                if (prompt.id === promptId) {
                                  newPrompt();
                                }
                              }}
                              className="rounded-md p-1 text-muted transition hover:bg-danger/10 hover:text-danger"
                            >
                              <X className="size-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </aside>
    // </div>
  );
}
