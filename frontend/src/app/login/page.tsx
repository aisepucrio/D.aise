"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Botao, Logo } from "@/components/ui";
import { useAuth } from "@/context/AuthContext";

type Mode = "login" | "register";

export default function LoginPage() {
  const router = useRouter();
  const { login, register } = useAuth();

  const [mode, setMode] = useState<Mode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const isLogin = mode === "login";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setIsBusy(true);
    try {
      if (isLogin) {
        await login(email.trim(), password);
        router.replace("/projects");
      } else {
        await register(email.trim(), password, name.trim());
        await login(email.trim(), password);
        router.replace("/projects");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Falha na autenticação.");
    } finally {
      setIsBusy(false);
    }
  }

  const inputClass =
    "texto-corpo w-full rounded-8 border border-stroke bg-surface-input px-4 py-2.5 text-foreground placeholder:text-muted focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand";

  return (
    <div className="flex min-h-screen items-center justify-center bg-background-app px-6 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Logo as="h1" />
          <p className="texto-corpo mt-2 text-secondary">
            {isLogin ? "Entre na sua conta para continuar." : "Crie uma conta para começar."}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-12 border border-stroke bg-surface-card p-6 shadow-glow-brand md:p-8"
        >
          <div className="flex flex-col gap-4">
            {!isLogin ? (
              <div>
                <label htmlFor="name" className="texto-rotulo mb-1.5 block text-muted">
                  Nome
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome"
                  className={inputClass}
                  autoComplete="name"
                />
              </div>
            ) : null}

            <div>
              <label htmlFor="email" className="texto-rotulo mb-1.5 block text-muted">
                E-mail
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="voce@exemplo.com"
                className={inputClass}
                autoComplete="email"
              />
            </div>

            <div>
              <label htmlFor="password" className="texto-rotulo mb-1.5 block text-muted">
                Senha
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={inputClass}
                autoComplete={isLogin ? "current-password" : "new-password"}
              />
            </div>

            {error ? <p className="texto-corpo text-danger">{error}</p> : null}
            {notice ? <p className="texto-corpo text-brand">{notice}</p> : null}

            <Botao
              type="submit"
              tipo="primario"
              icone={isLogin ? "login" : "userPlus"}
              label={isLogin ? "Entrar" : "Criar conta"}
              carregando={isBusy}
              larguraTotal
              className="mt-1"
            />
          </div>
        </form>

        <p className="texto-corpo mt-5 text-center text-secondary">
          {isLogin ? "Não tem conta?" : "Já tem conta?"}{" "}
          <button
            type="button"
            onClick={() => {
              setMode(isLogin ? "register" : "login");
              setError(null);
              setNotice(null);
            }}
            className="texto-corpo-medio text-brand hover:underline"
          >
            {isLogin ? "Criar conta" : "Entrar"}
          </button>
        </p>
      </div>
    </div>
  );
}
