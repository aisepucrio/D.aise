import type { NomeIcone } from "@/components/ui";

/** Links principais da Sidebar. */
export const sidebarNav: readonly {
  href: string;
  label: string;
  icone: NomeIcone;
  exact?: boolean;
}[] = [
  { href: "/projects", label: "Projetos", icone: "folder", exact: true },
  { href: "/prompt-lab", label: "Prompt Lab", icone: "library" },
] as const;

export function isNavActive(
  pathname: string,
  href: string,
  exact = false,
): boolean {
  if (href === "/projects" && pathname === "/") return true;
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}
