"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  deleteProject,
  getProjects,
  setProjectPinned,
} from "@/services/api";
import type { ApiProject } from "@/types/api";

type ProjectsContextValue = {
  projects: ApiProject[];
  pinnedProjects: ApiProject[];
  loading: boolean;
  error: string | null;
  refreshProjects: () => Promise<void>;
  togglePin: (folderName: string) => Promise<void>;
  removeProject: (folderName: string) => Promise<void>;
  isNewProjectModalOpen: boolean;
  openNewProjectModal: () => void;
  closeNewProjectModal: () => void;
};

const ProjectsContext = createContext<ProjectsContextValue | null>(null);

export function ProjectsProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState<ApiProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isNewProjectModalOpen, setIsNewProjectModalOpen] = useState(false);

  const refreshProjects = useCallback(async () => {
    try {
      setError(null);
      const list = await getProjects();
      setProjects(list);
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Erro ao carregar projetos.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshProjects();
  }, [refreshProjects]);

  const togglePin = useCallback(async (folderName: string) => {
    let nextPinned = true;
    setProjects((prev) =>
      prev.map((p) => {
        if (p.folder_name !== folderName) return p;
        nextPinned = !Boolean(p.is_pinned);
        return { ...p, is_pinned: nextPinned };
      }),
    );

    try {
      const res = await setProjectPinned(folderName, nextPinned);
      setProjects((prev) =>
        prev.map((p) =>
          p.folder_name === folderName
            ? { ...p, ...res.project, is_pinned: res.is_pinned }
            : p,
        ),
      );
    } catch {
      // Rollback otimista se falhar
      setProjects((prev) =>
        prev.map((p) =>
          p.folder_name === folderName ? { ...p, is_pinned: !nextPinned } : p,
        ),
      );
    }
  }, []);

  const removeProject = useCallback(async (folderName: string) => {
    await deleteProject(folderName);
    setProjects((prev) => prev.filter((p) => p.folder_name !== folderName));
  }, []);

  const pinnedProjects = useMemo(
    () => projects.filter((p) => Boolean(p.is_pinned)),
    [projects],
  );

  const openNewProjectModal = useCallback(
    () => setIsNewProjectModalOpen(true),
    [],
  );
  const closeNewProjectModal = useCallback(
    () => setIsNewProjectModalOpen(false),
    [],
  );

  return (
    <ProjectsContext.Provider
      value={{
        projects,
        pinnedProjects,
        loading,
        error,
        refreshProjects,
        togglePin,
        removeProject,
        isNewProjectModalOpen,
        openNewProjectModal,
        closeNewProjectModal,
      }}
    >
      {children}
    </ProjectsContext.Provider>
  );
}

export function useProjects() {
  const ctx = useContext(ProjectsContext);
  if (!ctx) {
    throw new Error("useProjects deve ser usado dentro de ProjectsProvider.");
  }
  return ctx;
}
