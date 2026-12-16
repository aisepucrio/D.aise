import NewProjectOnboarding from "@/components/features/NewProjectOnboarding";

export default function NewProjectPage() {
  return (
    <div className="min-h-screen bg-background-app px-6 py-8 md:px-10">
      <div className="mx-auto max-w-5xl">
        <header className="mb-6">
          <h1 className="texto-titulo-pagina text-foreground">Novo Projeto</h1>
        </header>

        <NewProjectOnboarding variant="empty-state" />
      </div>
    </div>
  );
}
