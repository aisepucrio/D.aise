"use client";

import { useEffect } from "react";
import { Icone } from "@/components/ui";
import { useProjects } from "@/context/ProjectsContext";
import NewProjectOnboarding from "./NewProjectOnboarding";

export default function NewProjectModal() {
  const { isNewProjectModalOpen, closeNewProjectModal } = useProjects();

  useEffect(() => {
    if (!isNewProjectModalOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeNewProjectModal();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isNewProjectModalOpen, closeNewProjectModal]);

  if (!isNewProjectModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-on-brand/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Novo projeto"
      onClick={closeNewProjectModal}
    >
      <div
        className="relative w-full max-w-xl rounded-16 border border-stroke bg-surface-card p-6 shadow-2xl md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeNewProjectModal}
          aria-label="Fechar"
          className="absolute right-4 top-4 rounded-8 p-1.5 text-muted transition-colors hover:bg-surface-elevated hover:text-foreground"
        >
          <Icone nome="close" tamanho={18} />
        </button>

        <NewProjectOnboarding
          variant="modal"
          onSuccess={closeNewProjectModal}
        />
      </div>
    </div>
  );
}
