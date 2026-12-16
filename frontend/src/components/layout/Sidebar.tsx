"use client";

import { Suspense } from "react";
import { useParams, usePathname } from "next/navigation";

import {
  AvatarUsuario,
  Botao,
  Icone,
  LinhaDeProjeto,
  Logo,
  NavItem,
} from "@/components/ui";
import { useAuth } from "@/context/AuthContext";
import { useProjects } from "@/context/ProjectsContext";
import { useSidebar } from "@/context/SidebarContext";
import { isNavActive, sidebarNav } from "./nav-config";

function SidebarInner() {
  const pathname = usePathname();
  const params = useParams<{ id?: string }>();
  const selectedProjectId = params.id ? decodeURIComponent(params.id) : null;

  const { user, logout } = useAuth();
  const { collapsed, toggleCollapsed } = useSidebar();
  const { pinnedProjects, isNewProjectModalOpen, openNewProjectModal } =
    useProjects();

  const isNewProjectActive =
    isNewProjectModalOpen || pathname === "/projects/new";
  const isConfigActive =
    !isNewProjectActive &&
    (pathname === "/profile" || pathname === "/config-model");

  const displayName =
    user?.name?.trim() || user?.email?.split("@")[0] || "Usuário";
  const avatarInitial = displayName.charAt(0).toUpperCase();

  return (
    <aside
      className={`fixed left-0 top-0 z-50 flex h-screen flex-col border-r border-stroke bg-surface-sidebar transition-[width] duration-200 ease-out ${
        collapsed ? "w-16" : "w-64"
      }`}
    >
      {/* Topo: Logo + botão recolher */}
      <div
        className={`flex h-16 shrink-0 items-center ${
          collapsed ? "justify-center px-2" : "justify-between px-4"
        }`}
      >
        {!collapsed && <Logo href="/projects" />}

        <button
          type="button"
          onClick={toggleCollapsed}
          title={collapsed ? "Expandir barra lateral" : "Recolher barra lateral"}
          aria-label={
            collapsed ? "Expandir barra lateral" : "Recolher barra lateral"
          }
          className="rounded-8 p-1.5 text-muted transition-colors hover:bg-surface-elevated hover:text-foreground"
        >
          <Icone nome={collapsed ? "panelOpen" : "panel"} tamanho={18} />
        </button>
      </div>

      {/* CTA: + Novo Projeto */}
      <div className={collapsed ? "px-3 pb-4" : "px-4 pb-6"}>
        <Botao
          tipo="primario"
          icone="plus"
          label="Novo Projeto"
          ativo={isNewProjectActive}
          larguraTotal={!collapsed}
          apenasIcone={collapsed}
          onClick={openNewProjectModal}
        />
      </div>

      {/* Navegação principal + Fixados */}
      <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-3">
        <nav className="flex flex-col gap-1" aria-label="Navegação principal">
          {sidebarNav.map(({ href, label, icone, exact }) => (
            <NavItem
              key={href}
              href={href}
              icone={icone}
              label={label}
              ativo={!isNewProjectActive && isNavActive(pathname, href, exact)}
              recolhido={collapsed}
            />
          ))}
        </nav>

        {/* Seção FIXADOS */}
        <div>
          {!collapsed && (
            <p className="texto-rotulo mb-2 px-3 text-muted">
              Fixados
            </p>
          )}

          {pinnedProjects.length === 0 ? (
            !collapsed ? (
              <p className="texto-legenda px-3 py-1 text-muted/80">
                Nenhum projeto fixado
              </p>
            ) : null
          ) : (
            <ul className="flex flex-col gap-1">
              {pinnedProjects.map((project) => (
                <li key={project.folder_name}>
                  <LinhaDeProjeto
                    nome={project.name || project.folder_name}
                    fixado
                    ativo={selectedProjectId === project.folder_name}
                    href={`/projects/${encodeURIComponent(project.folder_name)}`}
                    recolhido={collapsed}
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Rodapé: Configurações, Sair e Avatar/Usuário */}
      <div className="shrink-0 px-3 pb-4 pt-2">
        <div className="flex flex-col gap-1">
          <NavItem
            href="/profile"
            icone="settings"
            label="Configurações"
            ativo={isConfigActive}
            recolhido={collapsed}
          />
          <NavItem
            icone="logout"
            label="Sair"
            ativo={false}
            onClick={() => logout()}
            recolhido={collapsed}
          />
        </div>

        {user ? (
          <div className="mt-4 border-t border-stroke pt-3">
            <AvatarUsuario
              nome={displayName}
              email={user.email}
              inicial={avatarInitial}
              href="/profile"
              recolhido={collapsed}
            />
          </div>
        ) : null}
      </div>
    </aside>
  );
}

export default function Sidebar() {
  return (
    <Suspense
      fallback={
        <aside className="fixed left-0 top-0 z-50 h-screen w-64 border-r border-stroke bg-surface-sidebar" />
      }
    >
      <SidebarInner />
    </Suspense>
  );
}
