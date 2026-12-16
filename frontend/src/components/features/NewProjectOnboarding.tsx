"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Aba,
  Botao,
  EstadoVazio,
  GrupoAbas,
  Icone,
  PassoComoFunciona,
} from "@/components/ui";
import {
  chooseLocalRepository,
  cloneRepository,
  importGithub,
} from "@/services/api";
import { useProjects } from "@/context/ProjectsContext";

const HOW_IT_WORKS_STEPS = [
  {
    numero: 1,
    titulo: "Conecte o repositório",
    texto:
      "Cole a URL e importe pela API do GitHub ou clone o repositório. Também dá para usar uma pasta local.",
  },
  {
    numero: 2,
    titulo: "Escolha um prompt",
    texto:
      "No Prompt Lab, use um prompt da biblioteca (Analyze Project, Create README, Update README) ou crie o seu.",
  },
  {
    numero: 3,
    titulo: "Gere e revise o README",
    texto:
      "O D.aise preenche o prompt com os dados do projeto e mostra o README para você revisar.",
  },
] as const;

type NewProjectOnboardingProps = {
  variant?: "empty-state" | "modal";
  onSuccess?: () => void;
};

export default function NewProjectOnboarding({
  variant = "empty-state",
  onSuccess,
}: NewProjectOnboardingProps) {
  const router = useRouter();
  const { refreshProjects } = useProjects();

  const [sourceTab, setSourceTab] = useState<"github" | "local">("github");
  const [urlValue, setUrlValue] = useState("");
  const [loadingAction, setLoadingAction] = useState<
    null | "local" | "import" | "clone"
  >(null);
  const [error, setError] = useState<string | null>(null);

  const isLocalMode = process.env.NEXT_PUBLIC_APP_MODE === "local";
  const isBusy = loadingAction !== null;
  const isModal = variant === "modal";

  async function finishAndNavigate(folderName: string) {
    await refreshProjects();
    onSuccess?.();
    router.push(`/projects/${encodeURIComponent(folderName)}`);
  }

  async function handleSelectLocal() {
    setError(null);
    setLoadingAction("local");
    try {
      const res = await chooseLocalRepository();
      if (res.project) {
        await finishAndNavigate(res.project.folder_name);
      } else {
        setError(res.message ?? "Nenhuma pasta selecionada.");
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro ao selecionar pasta.");
    } finally {
      setLoadingAction(null);
    }
  }

  async function handleImportGithub() {
    const url = urlValue.trim();
    if (!url) {
      setError("Cole a URL do repositório GitHub no campo acima.");
      return;
    }
    setError(null);
    setLoadingAction("import");
    try {
      const res = await importGithub(url);
      if (res.project) {
        await finishAndNavigate(res.project.folder_name);
      } else {
        setError(res.message ?? "Erro ao importar repositório.");
      }
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Erro ao importar repositório.",
      );
    } finally {
      setLoadingAction(null);
    }
  }

  async function handleCloneRepository() {
    const url = urlValue.trim();
    if (!url) {
      setError("Cole a URL do repositório GitHub no campo acima.");
      return;
    }
    setError(null);
    setLoadingAction("clone");
    try {
      const res = await cloneRepository(url);
      if (res.project) {
        await finishAndNavigate(res.project.folder_name);
      } else {
        setError(res.message ?? "Erro ao clonar repositório.");
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro ao clonar repositório.");
    } finally {
      setLoadingAction(null);
    }
  }

  const acoes = (
    <div className="mx-auto flex w-full max-w-md flex-col items-center gap-4">
      {sourceTab === "github" ? (
        <div className="w-full space-y-3">
          <div className="flex items-center gap-2.5 rounded-8 border border-stroke bg-surface-input px-3.5 py-2.5 focus-within:border-brand focus-within:ring-1 focus-within:ring-brand">
            <Icone nome="folder" tamanho={18} className="text-muted" />
            <input
              type="text"
              value={urlValue}
              onChange={(e) => {
                setUrlValue(e.target.value);
                if (error) setError(null);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !isBusy) {
                  handleCloneRepository();
                }
              }}
              placeholder="Cole a URL do repositório no GitHub..."
              className="texto-corpo w-full min-w-0 bg-transparent text-foreground placeholder:text-muted focus:outline-none"
              aria-label="URL do repositório no GitHub"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Botao
              tipo="secundario"
              icone="download"
              label="Importar pela API do GitHub"
              carregando={loadingAction === "import"}
              disabled={isBusy}
              larguraTotal
              onClick={handleImportGithub}
            />
            <Botao
              tipo="primario"
              icone="branch"
              label="Clonar repositório"
              carregando={loadingAction === "clone"}
              disabled={isBusy}
              larguraTotal
              onClick={handleCloneRepository}
            />
          </div>
        </div>
      ) : (
        <div className="w-full space-y-3">
          <Botao
            tipo="primario"
            icone="folder"
            label="Selecionar pasta local"
            carregando={loadingAction === "local"}
            disabled={isBusy || !isLocalMode}
            larguraTotal
            onClick={handleSelectLocal}
          />

          {!isLocalMode && (
            <p className="texto-legenda text-muted">
              A seleção de pasta local está disponível apenas rodando o backend
              fora do Docker (
              <code className="texto-mono text-secondary">
                NEXT_PUBLIC_APP_MODE=local
              </code>
              ). No Docker, use a aba <strong className="texto-legenda-medio text-foreground">GitHub</strong>.
            </p>
          )}
        </div>
      )}

      {error ? (
        <p className="texto-legenda w-full rounded-8 border border-danger/30 bg-danger/10 px-3.5 py-2 text-danger">
          {error}
        </p>
      ) : null}

      <GrupoAbas ariaLabel="Origem do repositório" className="mt-2">
        <Aba
          ativo={sourceTab === "local"}
          icone="monitor"
          label="Local"
          onClick={() => {
            setSourceTab("local");
            setError(null);
          }}
        />
        <Aba
          ativo={sourceTab === "github"}
          icone="github"
          label="GitHub"
          onClick={() => {
            setSourceTab("github");
            setError(null);
          }}
        />
      </GrupoAbas>
    </div>
  );

  return (
    <div className="w-full">
      <EstadoVazio
        icone="repositorio-vazio"
        titulo={isModal ? "Novo projeto" : "Comece seu primeiro projeto"}
        texto="Traga um repositório do GitHub ou do seu computador e o D.aise analisa o código para gerar o README."
        acoes={acoes}
        semMoldura={isModal}
      />

      {!isModal && (
        <section className="mt-8" aria-label="Como funciona">
          <h3 className="texto-rotulo mb-3 text-muted">Como funciona</h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <PassoComoFunciona
                key={step.numero}
                numero={step.numero}
                titulo={step.titulo}
                texto={step.texto}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
