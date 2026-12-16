"use client";

import { useEffect, useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  History,
  Loader2,
  Lock,
  SlidersHorizontal,
  User as UserIcon,
} from "lucide-react";
import { Botao } from "@/components/ui";
import { useAuth } from "@/context/AuthContext";
import {
  changePassword,
  getAccountGeneration,
  getAccountHistory,
  updateProfile,
} from "@/services/api";
import type { ApiGeneration } from "@/types/api";
import DataPrivacySection from "@/components/features/DataPrivacySection";
import GithubTokenForm from "@/components/features/GithubTokenForm";
import LLMConfigForm from "@/components/features/LLMConfigForm";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

const inputClass =
  "texto-corpo w-full rounded-8 border border-stroke bg-surface-input px-4 py-2.5 text-foreground placeholder:text-muted focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand";
const labelClass = "texto-rotulo mb-1.5 block text-muted";

function Card({ children }: { children: React.ReactNode }) {
  return <div className="rounded-12 border border-stroke bg-surface-card p-6 md:p-8">{children}</div>;
}

function SectionTitle({ icon, children }: { icon: React.ReactNode; children: string }) {
  return (
    <div className="mb-4 flex items-center gap-2">
      <span className="text-brand">{icon}</span>
      <h2 className="texto-titulo-card text-foreground">{children}</h2>
    </div>
  );
}

// ─── Perfil (nome/email) ─────────────────────────────────────────────────────
function ProfileForm() {
  const { user, applyUser } = useAuth();
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setOk(false);
    setError(null);
    try {
      const res = await updateProfile({ name, email });
      applyUser(res.user);
      setOk(true);
      setTimeout(() => setOk(false), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Falha ao salvar.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card>
      <SectionTitle icon={<UserIcon className="size-5" strokeWidth={1.75} />}>Perfil</SectionTitle>
      <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="p-name" className={labelClass}>Nome</label>
          <input id="p-name" className={inputClass} value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label htmlFor="p-email" className={labelClass}>E-mail</label>
          <input id="p-email" type="email" className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="sm:col-span-2 flex items-center gap-3">
          <Botao type="submit" tipo="primario" icone="save" label="Salvar" carregando={busy} />
          {ok ? <span className="texto-corpo text-brand">Salvo!</span> : null}
          {error ? <span className="texto-corpo text-danger">{error}</span> : null}
        </div>
      </form>
    </Card>
  );
}

// ─── Senha ───────────────────────────────────────────────────────────────────
function PasswordForm() {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setOk(false);
    setError(null);
    try {
      await changePassword({ current_password: current, new_password: next });
      setOk(true);
      setCurrent("");
      setNext("");
      setTimeout(() => setOk(false), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Falha ao trocar a senha.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card>
      <SectionTitle icon={<Lock className="size-5" strokeWidth={1.75} />}>Senha</SectionTitle>
      <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="p-cur" className={labelClass}>Senha atual</label>
          <input id="p-cur" type="password" className={inputClass} value={current} onChange={(e) => setCurrent(e.target.value)} autoComplete="current-password" />
        </div>
        <div>
          <label htmlFor="p-new" className={labelClass}>Nova senha</label>
          <input id="p-new" type="password" className={inputClass} value={next} onChange={(e) => setNext(e.target.value)} autoComplete="new-password" />
        </div>
        <div className="sm:col-span-2 flex items-center gap-3">
          <Botao type="submit" tipo="primario" icone="save" label="Trocar senha" carregando={busy} />
          {ok ? <span className="texto-corpo text-brand">Senha alterada!</span> : null}
          {error ? <span className="texto-corpo text-danger">{error}</span> : null}
        </div>
      </form>
    </Card>
  );
}

// ─── Detalhe técnico de uma geração ──────────────────────────────────────────
function Meta({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-6 border border-stroke bg-surface-sunken px-3 py-2">
      <div className="texto-micro uppercase text-muted">
        {label}
      </div>
      <div className="texto-mono mt-0.5 text-foreground break-words">
        {value === null || value === undefined || value === "" ? "—" : value}
      </div>
    </div>
  );
}

function CodeBlock({
  label,
  text,
  maxHeight = "max-h-80",
}: {
  label: string;
  text: string;
  maxHeight?: string;
}) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }
  return (
    <div className="rounded-8 border border-stroke bg-surface-sunken">
      <div className="flex items-center justify-between border-b border-stroke px-3 py-2">
        <span className="texto-micro uppercase text-secondary">
          {label}
        </span>
        <button
          type="button"
          onClick={copy}
          className="texto-micro inline-flex items-center gap-1.5 rounded-6 px-2 py-1 text-secondary transition hover:bg-surface-elevated hover:text-foreground"
        >
          {copied ? (
            <Check className="size-3.5 text-brand" strokeWidth={2} />
          ) : (
            <Copy className="size-3.5" strokeWidth={1.75} />
          )}
          {copied ? "Copiado!" : "Copiar"}
        </button>
      </div>
      <pre
        className={`${maxHeight} texto-mono overflow-auto px-3 py-2.5 text-secondary whitespace-pre-wrap break-words`}
      >
{text || "(vazio)"}
      </pre>
    </div>
  );
}

function GenerationDetail({ gen }: { gen: ApiGeneration }) {
  const when = new Date(gen.created_at).toLocaleString("pt-BR");
  const inputs = gen.inputs ?? {};
  const inputEntries = Object.entries(inputs);

  return (
    <div className="space-y-4">
      {/* Parâmetros da execução */}
      <div>
        <div className="texto-rotulo mb-2 text-brand">
          Parâmetros da execução
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          <Meta label="Operação" value={gen.operation} />
          <Meta label="Provider" value={gen.provider} />
          <Meta label="Modelo" value={gen.model} />
          <Meta
            label="Temperature"
            value={gen.temperature != null ? gen.temperature.toFixed(2) : null}
          />
          <Meta
            label="Max output tokens"
            value={gen.max_output_tokens ?? null}
          />
          <Meta label="Tokens entrada" value={gen.input_tokens ?? null} />
          <Meta label="Tokens saída" value={gen.output_tokens ?? null} />
          <Meta
            label="Duração"
            value={gen.duration_ms != null ? `${gen.duration_ms} ms` : null}
          />
          <Meta
            label="Status"
            value={
              <span
                className={
                  gen.status === "success" ? "text-brand" : "text-danger"
                }
              >
                {gen.status}
              </span>
            }
          />
          <Meta label="Data" value={when} />
          <Meta label="Prompt ID" value={gen.prompt_id ?? null} />
          <Meta label="Generation ID" value={gen.id} />
        </div>
      </div>

      {/* Erro, se houver */}
      {gen.error_message ? (
        <div className="texto-legenda rounded-8 border border-danger/30 bg-danger/10 px-3 py-2 text-danger">
          <span className="texto-legenda-medio">Erro:</span> {gen.error_message}
        </div>
      ) : null}

      {/* Inputs enviados ao gerador */}
      {inputEntries.length > 0 ? (
        <div>
          <div className="texto-rotulo mb-2 text-brand">
            Inputs do gerador
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {inputEntries.map(([k, v]) => (
              <Meta
                key={k}
                label={k}
                value={
                  typeof v === "boolean"
                    ? v
                      ? "sim"
                      : "não"
                    : Array.isArray(v)
                      ? v.length
                        ? v.join(", ")
                        : "—"
                      : v === null || v === undefined
                        ? null
                        : String(v)
                }
              />
            ))}
          </div>
        </div>
      ) : null}

      {/* Prompt enviado à LLM (o pedido pelo pesquisador) */}
      <CodeBlock
        label="Prompt enviado à LLM"
        text={gen.prompt_rendered ?? ""}
        maxHeight="max-h-96"
      />

      {/* README proposto */}
      <CodeBlock label="README proposto (saída da LLM)" text={gen.output ?? ""} />

      {/* README anterior, se houver */}
      {gen.previous_readme ? (
        <CodeBlock label="README anterior (antes da geração)" text={gen.previous_readme} />
      ) : null}

      {/* Avaliação de qualidade, se houver */}
      {gen.rating != null || gen.quality_note ? (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-4">
          <Meta label="Rating" value={gen.rating != null ? `${gen.rating}/5` : null} />
          <div className="sm:col-span-3">
            <Meta label="Nota de qualidade" value={gen.quality_note ?? null} />
          </div>
        </div>
      ) : null}

      {/* Decisões humanas (aprovação / reprovação) */}
      {gen.decisions.length > 0 ? (
        <div>
          <div className="texto-rotulo mb-2 text-brand">
            Decisões
          </div>
          <div className="space-y-2">
            {gen.decisions.map((d) => (
              <div
                key={d.id}
                className="texto-mono flex flex-wrap items-center gap-x-3 gap-y-1 rounded-6 border border-stroke bg-surface-sunken px-3 py-2 text-secondary"
              >
                <span
                  className={`texto-micro rounded-6 px-1.5 py-0.5 ${
                    d.decision === "approved"
                      ? "bg-brand/15 text-brand"
                      : "bg-danger/15 text-danger"
                  }`}
                >
                  {d.decision === "approved" ? "aprovado" : "reprovado"}
                </span>
                {d.apply_target ? <span>alvo: {d.apply_target}</span> : null}
                {d.commit_hash ? <span>commit: {d.commit_hash.slice(0, 10)}</span> : null}
                {d.commit_url ? (
                  <a
                    href={d.commit_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-brand underline"
                  >
                    link
                  </a>
                ) : null}
                {d.note ? <span className="text-secondary">“{d.note}”</span> : null}
                <span className="text-muted">
                  {new Date(d.created_at).toLocaleString("pt-BR")}
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

// ─── Histórico de gerações ───────────────────────────────────────────────────
function HistoryRow({ gen }: { gen: ApiGeneration }) {
  const [open, setOpen] = useState(false);
  const [detail, setDetail] = useState<ApiGeneration | null>(null);
  const [loading, setLoading] = useState(false);

  async function toggle() {
    const next = !open;
    setOpen(next);
    if (next && !detail) {
      setLoading(true);
      try {
        setDetail(await getAccountGeneration(gen.id));
      } catch {
        /* silencioso */
      } finally {
        setLoading(false);
      }
    }
  }

  const when = new Date(gen.created_at).toLocaleString("pt-BR");
  const opLabel =
    gen.operation === "create_readme" ? "Criar README"
    : gen.operation === "update_readme" ? "Atualizar README"
    : gen.operation;

  return (
    <div className="border-b border-stroke last:border-0">
      <button type="button" onClick={toggle} className="flex w-full items-center gap-3 py-3 text-left hover:bg-surface-elevated/40">
        {open ? <ChevronDown className="size-4 shrink-0 text-brand" /> : <ChevronRight className="size-4 shrink-0 text-muted" />}
        <div className="min-w-0 flex-1">
          <div className="texto-corpo-medio flex flex-wrap items-center gap-x-2 text-foreground">
            <span>{opLabel}</span>
            {gen.project ? <span className="texto-mono text-secondary">· {gen.project}</span> : null}
          </div>
          <div className="texto-mono mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
            <span>{when}</span>
            <span>{gen.provider}{gen.model ? `/${gen.model}` : ""}</span>
            {gen.duration_ms != null ? <span>{gen.duration_ms} ms</span> : null}
            {gen.input_tokens != null || gen.output_tokens != null ? (
              <span>{gen.input_tokens ?? "?"}→{gen.output_tokens ?? "?"} tok</span>
            ) : null}
          </div>
        </div>
        <div className="flex shrink-0 gap-1">
          {gen.decisions.map((d) => (
            <span key={d.id}
              className={`texto-micro rounded-6 px-1.5 py-0.5 ${
                d.decision === "approved"
                  ? "bg-brand/15 text-brand"
                  : "bg-danger/15 text-danger"
              }`}>
              {d.decision === "approved" ? `aprovado${d.apply_target ? `·${d.apply_target}` : ""}` : "reprovado"}
            </span>
          ))}
        </div>
      </button>
      {open ? (
        <div className="pb-4 pl-7">
          {loading ? (
            <div className="texto-legenda flex items-center gap-2 text-muted"><Loader2 className="size-3.5 animate-spin" /> carregando…</div>
          ) : detail ? (
            <GenerationDetail gen={detail} />
          ) : (
            <p className="texto-legenda text-muted">Não foi possível carregar o detalhe.</p>
          )}
        </div>
      ) : null}
    </div>
  );
}

function HistorySection() {
  const [items, setItems] = useState<ApiGeneration[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getAccountHistory().then(setItems).catch((e) =>
      setError(e instanceof Error ? e.message : "Falha ao carregar histórico."),
    );
  }, []);

  return (
    <Card>
      <SectionTitle icon={<History className="size-5" strokeWidth={1.75} />}>Histórico de gerações</SectionTitle>
      {error ? <p className="texto-corpo text-danger">{error}</p> : null}
      {items === null && !error ? (
        <div className="texto-corpo flex items-center gap-2 text-muted"><Loader2 className="size-4 animate-spin" /> carregando…</div>
      ) : items && items.length === 0 ? (
        <p className="texto-corpo text-secondary">Nenhuma geração ainda. Gere um README em um projeto para ver o histórico aqui.</p>
      ) : items ? (
        <div>{items.map((g) => <HistoryRow key={g.id} gen={g} />)}</div>
      ) : null}
    </Card>
  );
}

type Tab = "user" | "history" | "github" | "llm";

const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: "user", label: "Usuário", icon: <UserIcon className="size-4" strokeWidth={1.75} /> },
  { id: "history", label: "Histórico", icon: <History className="size-4" strokeWidth={1.75} /> },
  { id: "github", label: "GitHub", icon: <GithubIcon className="size-4" /> },
  { id: "llm", label: "LLM Configs", icon: <SlidersHorizontal className="size-4" strokeWidth={1.75} /> },
];

export default function ProfilePage() {
  const { user } = useAuth();
  const [tab, setTab] = useState<Tab>("user");

  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-8 md:px-10 md:py-10">
      <h1 className="texto-titulo-pagina text-foreground">Configurações</h1>
      {user ? <p className="texto-corpo mt-1 text-secondary">{user.email}</p> : null}

      {/* Abas */}
      <div className="mt-6 flex gap-1 border-b border-stroke">
        {TABS.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`texto-corpo-medio -mb-px inline-flex items-center gap-2 border-b-2 px-4 py-2.5 transition ${
                active
                  ? "border-brand text-brand"
                  : "border-transparent text-secondary hover:text-foreground"
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Conteúdo */}
      <div className="mt-8 space-y-8">
        {tab === "user" ? (
          <>
            <ProfileForm />
            <PasswordForm />
            <DataPrivacySection />
          </>
        ) : null}

        {tab === "history" ? <HistorySection /> : null}

        {tab === "github" ? <GithubTokenForm /> : null}

        {tab === "llm" ? <LLMConfigForm /> : null}
      </div>
    </div>
  );
}
