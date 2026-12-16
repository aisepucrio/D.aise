"use client";

import { useMemo, useState } from "react";
import {
  Botao,
  CampoBusca,
  EstadoVazio,
  FiltroChip,
  Icone,
} from "@/components/ui";
import { useConfirm } from "@/context/ConfirmContext";
import { useProjects } from "@/context/ProjectsContext";
import type { ApiProject } from "@/types/api";
import NewProjectOnboarding from "./NewProjectOnboarding";
import ProjectCard from "./ProjectCard";

type FilterTab = "all" | "pinned" | "github" | "local";

export default function ProjectsDashboard() {
  const { projects, loading, error, togglePin, removeProject } = useProjects();
  const confirm = useConfirm();

  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");

  const counts = useMemo(() => {
    let pinned = 0;
    let github = 0;
    let local = 0;
    for (const p of projects) {
      if (p.is_pinned) pinned++;
      if (p.source === "github") github++;
      else local++;
    }
    return {
      all: projects.length,
      pinned,
      github,
      local,
    };
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (activeFilter === "pinned" && !p.is_pinned) return false;
      if (activeFilter === "github" && p.source !== "github") return false;
      if (activeFilter === "local" && p.source === "github") return false;

      if (!q) return true;
      const haystack = [
        p.name,
        p.folder_name,
        p.description,
        p.github_repo,
        p.language,
        p.framework,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [projects, activeFilter, query]);

  async function handleDelete(project: ApiProject) {
    const ok = await confirm({
      title: "Excluir projeto?",
      description: `O projeto "${project.name || project.folder_name}" será removido. Esta ação não pode ser desfeita.`,
      confirmLabel: "Excluir",
      danger: true,
    });
    if (!ok) return;
    await removeProject(project.folder_name);
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background-app">
        <Icone nome="loader" tamanho={24} className="text-accent" />
      </div>
    );
  }

  const hasProjects = projects.length > 0;

  const filterTabs: { id: FilterTab; label: string; count: number }[] = [
    { id: "all", label: "Todos", count: counts.all },
    { id: "pinned", label: "Fixados", count: counts.pinned },
    { id: "github", label: "GitHub", count: counts.github },
    { id: "local", label: "Local", count: counts.local },
  ];

  return (
    <div className="min-h-screen bg-background-app px-6 py-8 md:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Cabeçalho (quando há projetos) */}
        {hasProjects && (
          <header className="mb-5 flex items-baseline gap-3">
            <h1 className="texto-titulo-pagina text-foreground">
              Projetos
            </h1>
            <span className="texto-corpo text-muted">
              {counts.all} {counts.all === 1 ? "projeto" : "projetos"}
            </span>
          </header>
        )}

        {/* Barra de busca */}
        <CampoBusca
          valor={query}
          onChange={setQuery}
          desabilitado={!hasProjects}
          className="mb-5"
        />

        {/* Erro de carregamento */}
        {error && (
          <div className="texto-corpo mb-5 rounded-12 border border-danger/30 bg-danger/10 px-4 py-3 text-danger">
            {error}
          </div>
        )}

        {/* Estado vazio vs Lista de projetos */}
        {!hasProjects ? (
          <NewProjectOnboarding variant="empty-state" />
        ) : (
          <>
            {/* Filtros */}
            <div
              className="mb-6 flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filtrar projetos"
            >
              {filterTabs.map((tab) => (
                <FiltroChip
                  key={tab.id}
                  label={tab.label}
                  contador={tab.count}
                  ativo={activeFilter === tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                />
              ))}
            </div>

            {/* Grid de cards ou EstadoVazio de busca */}
            {filteredProjects.length === 0 ? (
              <EstadoVazio
                icone="sem-resultados"
                titulo="Nenhum projeto encontrado"
                texto="Tente ajustar sua busca ou trocar o filtro selecionado."
                acoes={
                  <div className="flex justify-center">
                    <Botao
                      tipo="secundario"
                      label="Limpar filtros"
                      onClick={() => {
                        setQuery("");
                        setActiveFilter("all");
                      }}
                    />
                  </div>
                }
              />
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.folder_name}
                    project={project}
                    onTogglePin={togglePin}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
