"use client";

import {
  Check,
  ChevronRight,
  ChevronsUpDown,
  Copy,
  Download,
  FilePlus,
  FileText,
  Folder,
  GitBranch,
  GitCommit,
  GitPullRequest,
  Library,
  Loader2,
  LogIn,
  LogOut,
  Monitor,
  PanelLeftClose,
  PanelLeftOpen,
  Pin,
  Plus,
  RefreshCw,
  Save,
  Search,
  Settings,
  Trash2,
  UserPlus,
  X,
  Zap,
} from "lucide-react";

export type NomeIcone =
  | "folder"
  | "library"
  | "pr"
  | "pin"
  | "plus"
  | "panel"
  | "panelOpen"
  | "updown"
  | "github"
  | "chevron"
  | "monitor"
  | "settings"
  | "logout"
  | "file"
  | "filePlus"
  | "download"
  | "branch"
  | "search"
  | "trash"
  | "close"
  | "loader"
  | "save"
  | "zap"
  | "refresh"
  | "commit"
  | "copy"
  | "check"
  | "login"
  | "userPlus";

type IconeProps = {
  nome: NomeIcone;
  /** Tamanho em px. Padrão do Figma: 20px. */
  tamanho?: number;
  preenchido?: boolean;
  className?: string;
};

export function Icone({
  nome,
  tamanho = 20,
  preenchido = false,
  className = "",
}: IconeProps) {
  const strokeWidth = 1.75;

  if (nome === "github") {
    return (
      <svg
        width={tamanho}
        height={tamanho}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden
        className={`shrink-0 ${className}`}
      >
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    );
  }

  const common = {
    size: tamanho,
    strokeWidth,
    "aria-hidden": true as const,
    className: `shrink-0 ${className}`,
  };

  switch (nome) {
    case "folder":
      return <Folder {...common} />;
    case "library":
      return <Library {...common} />;
    case "pr":
      return <GitPullRequest {...common} />;
    case "pin":
      return (
        <Pin {...common} fill={preenchido ? "currentColor" : "none"} />
      );
    case "plus":
      return <Plus {...common} strokeWidth={2.25} />;
    case "panel":
      return <PanelLeftClose {...common} />;
    case "panelOpen":
      return <PanelLeftOpen {...common} />;
    case "updown":
      return <ChevronsUpDown {...common} />;
    case "chevron":
      return <ChevronRight {...common} />;
    case "monitor":
      return <Monitor {...common} />;
    case "settings":
      return <Settings {...common} />;
    case "logout":
      return <LogOut {...common} />;
    case "file":
      return <FileText {...common} />;
    case "filePlus":
      return <FilePlus {...common} />;
    case "download":
      return <Download {...common} />;
    case "branch":
      return <GitBranch {...common} />;
    case "search":
      return <Search {...common} />;
    case "trash":
      return <Trash2 {...common} />;
    case "close":
      return <X {...common} />;
    case "loader":
      return <Loader2 {...common} className={`shrink-0 animate-spin ${className}`} />;
    case "save":
      return <Save {...common} />;
    case "zap":
      return <Zap {...common} />;
    case "refresh":
      return <RefreshCw {...common} />;
    case "commit":
      return <GitCommit {...common} />;
    case "copy":
      return <Copy {...common} />;
    case "check":
      return <Check {...common} />;
    case "login":
      return <LogIn {...common} />;
    case "userPlus":
      return <UserPlus {...common} />;
  }
}
