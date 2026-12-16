"use client";

import { useRouter } from "next/navigation";
import { CardDeProjeto } from "@/components/ui";
import type { ApiProject } from "@/types/api";

type ProjectCardProps = {
  project: ApiProject;
  onTogglePin: (folderName: string) => void;
  onDelete: (project: ApiProject) => void;
};

/**
 * Adaptador de domínio: traduz ApiProject -> CardDeProjeto (props do Figma).
 */
export default function ProjectCard({
  project,
  onTogglePin,
  onDelete,
}: ProjectCardProps) {
  const router = useRouter();
  const projectHref = `/projects/${encodeURIComponent(project.folder_name)}`;
  const hasReadme = Boolean(project.has_readme || project.readme?.trim());

  const linguagemFramework = [
    project.language?.trim(),
    project.framework?.trim(),
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <CardDeProjeto
      nome={project.name || project.folder_name}
      descricao={project.description}
      linguagemFramework={linguagemFramework}
      fixado={Boolean(project.is_pinned)}
      origem={project.source === "github" ? "github" : "local"}
      readme={hasReadme ? "gerado" : "naoGerado"}
      onClick={() => router.push(projectHref)}
      onAlternarFixado={() => onTogglePin(project.folder_name)}
      onExcluir={() => onDelete(project)}
      hrefGerar={`${projectHref}?action=generate`}
    />
  );
}
