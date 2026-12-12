import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Check,
  Clipboard,
  Loader2,
  Lock,
  MessageSquareText,
  Send,
  Sparkles,
  Wand2,
} from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { appParams } from "@/lib/app-params";
import {
  INTERNAL_SYSTEM_PROMPT,
  KNOWLEDGE_COUNT,
  retrieveKnowledge,
} from "@/lib/knowledgeBase";

const SUGGESTIONS = [
  "Is GumaKart really free?",
  "How do I explain GumaPay to a seller?",
  "What happens if a Facebook page is suspended?",
  "Which products are live today?",
];

function buildSourcesContext(sources) {
  return sources
    .map((source) => `[${source.title}]\n${source.content}`)
    .join("\n\n");
}

function sourceLabels(sources) {
  return sources.map((source) => source.title);
}

function localAnswer(question, sources) {
  const notes = sources
    .slice(0, 4)
    .map((source) => `• ${source.title}: ${source.content}`)
    .join("\n\n");
  return [
    "AI is not connected in this environment, so here are the relevant source notes instead:",
    notes,
    "If these do not answer the question, escalate to info@sggwebs.com.",
  ].join("\n\n");
}

async function invokeLLM(prompt) {
  const module = await import("@/api/base44Client");
  const client = module.base44;
  if (!client?.integrations?.Core?.InvokeLLM) {
    throw new Error("Base44 AI is not configured in this environment.");
  }
  const result = await client.integrations.Core.InvokeLLM({
    prompt,
    model: "gpt_5_mini",
  });
  return typeof result === "string" ? result : JSON.stringify(result);
}

export default function InternalAssistant() {
  const { user, isAuthenticated, isLoadingAuth, navigateToLogin } = useAuth();
  const [tab, setTab] = useState("ask");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi. I’m the internal Guma OS assistant. Ask me about the products, pricing, support, payments or customer data. I answer from the current site knowledge and show my sources.",
      sources: [],
      local: false,
    },
  ]);
  const [question, setQuestion] = useState("");
  const [asking, setAsking] = useState(false);
  const [lastSources, setLastSources] = useState([]);
  const [customerMessage, setCustomerMessage] = useState("");
  const [channel, setChannel] = useState("Messenger");
  const [tone, setTone] = useState("Clear");
  const [draft, setDraft] = useState("");
  const [draftSources, setDraftSources] = useState([]);
  const [draftLocal, setDraftLocal] = useState(false);
  const [draftLoading, setDraftLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const allowedEmails = useMemo(
    () =>
      (import.meta.env.VITE_INTERNAL_AGENT_EMAILS || "")
        .split(",")
        .map((email) => email.trim().toLowerCase())
        .filter(Boolean),
    [],
  );
  const preview = import.meta.env.DEV && (!appParams.appId || allowedEmails.length === 0);
  const configured = allowedEmails.length > 0;
  const aiConfigured = Boolean(appParams.appId);
  const email = user?.email?.toLowerCase() ?? "";
  const authorized = preview || (isAuthenticated && configured && allowedEmails.includes(email));

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Internal assistant · GUMA OS";
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex,nofollow";
    document.head.appendChild(robots);
    return () => {
      document.title = previousTitle;
      robots.remove();
    };
  }, []);

  const handleAsk = async (value = question) => {
    const text = value.trim();
    if (!text || asking) return;
    setQuestion("");
    setMessages((current) => [...current, { role: "user", content: text }]);
    setAsking(true);
    const sources = retrieveKnowledge(text, 6);
    setLastSources(sourceLabels(sources));
    const prompt = `${INTERNAL_SYSTEM_PROMPT}

SOURCE EXCERPTS:
${buildSourcesContext(sources)}

STAFF QUESTION:
${text}

Answer from the sources only.`;
    try {
      const answer = await invokeLLM(prompt);
      setMessages((current) => [...current, { role: "assistant", content: answer, sources: sourceLabels(sources), local: false }]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: localAnswer(text, sources),
          sources: sourceLabels(sources),
          local: true,
        },
      ]);
    } finally {
      setAsking(false);
    }
  };

  const handleDraft = async () => {
    if (!customerMessage.trim() || draftLoading) return;
    setDraftLoading(true);
    setDraft("");
    setCopied(false);
    const sources = retrieveKnowledge(`${customerMessage} ${channel} ${tone}`, 6);
    setDraftSources(sourceLabels(sources));
    const prompt = `${INTERNAL_SYSTEM_PROMPT}

SOURCE EXCERPTS:
${buildSourcesContext(sources)}

TASK:
Draft a customer reply for a Philippine social seller.
Channel: ${channel}
Tone: ${tone}
Customer message: ${customerMessage}

Return only the reply text. Do not say it was sent. If a fact is missing, ask a short clarifying question instead of inventing it.`;
    try {
      const result = await invokeLLM(prompt);
      setDraft(result);
      setDraftLocal(false);
    } catch {
      setDraft(
        "AI is not connected in this environment. Use the source notes below to write the reply manually, or connect Base44 AI before using this with customers.",
      );
      setDraftLocal(true);
    } finally {
      setDraftLoading(false);
    }
  };

  const copyDraft = async () => {
    if (!draft) return;
    await navigator.clipboard.writeText(draft);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  if (isLoadingAuth) {
    return (
      <div className="grid min-h-svh place-items-center bg-slate-50">
        <Loader2 className="h-6 w-6 animate-spin text-emerald-700" />
      </div>
    );
  }

  if (!preview && (!isAuthenticated || !configured || !authorized)) {
    return (
      <div className="grid min-h-svh place-items-center bg-slate-50 px-6">
        <div className="max-w-md rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200">
          <Lock className="mx-auto h-7 w-7 text-emerald-700" />
          <h1 className="mt-4 text-xl font-bold text-slate-900">Internal access only</h1>
          <p className="mt-2 text-sm text-slate-600">
            {!isAuthenticated
              ? "Sign in with your Guma One staff account to open the assistant."
              : !configured
                ? "Staff access is not configured yet. Set VITE_INTERNAL_AGENT_EMAILS on the deployment."
                : "This account is not on the internal assistant allowlist."}
          </p>
          {!isAuthenticated && (
            <button
              type="button"
              onClick={navigateToLogin}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#064E3B] px-5 py-3 text-sm font-semibold text-white"
            >
              Sign in
            </button>
          )}
          <Link to="/" className="mt-5 block text-xs font-semibold text-slate-500 underline underline-offset-4">
            Back to guma.one
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-svh bg-slate-50 text-slate-900">
      <header className="bg-[#064E3B] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 md:px-8">
          <div className="flex items-center gap-3">
            <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-100/80 hover:text-white">
              <ArrowLeft className="h-3.5 w-3.5" /> guma.one
            </Link>
            <span className="h-4 w-px bg-white/20" aria-hidden="true" />
            <p className="font-spartan text-sm font-bold">GUMA OS · Internal assistant</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-100">
            <Lock className="h-3 w-3" /> Staff only
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">Home-based team</p>
            <h1 className="mt-2 max-w-[18ch] text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
              Answer faster. Never invent a fact.
            </h1>
            <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-slate-600">
              Grounded on the current GUMA OS site, product statuses and {KNOWLEDGE_COUNT} knowledge entries.
              Drafts are for staff review; nothing is sent automatically.
            </p>

            <div className="mt-6 inline-flex rounded-xl border border-slate-200 bg-white p-1">
              <button
                type="button"
                onClick={() => setTab("ask")}
                className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold ${tab === "ask" ? "bg-[#064E3B] text-white" : "text-slate-600 hover:text-slate-900"}`}
              >
                <BookOpen className="h-3.5 w-3.5" /> Ask the assistant
              </button>
              <button
                type="button"
                onClick={() => setTab("draft")}
                className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold ${tab === "draft" ? "bg-[#064E3B] text-white" : "text-slate-600 hover:text-slate-900"}`}
              >
                <Wand2 className="h-3.5 w-3.5" /> Draft a reply
              </button>
            </div>

            {tab === "ask" ? (
              <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="max-h-[520px] space-y-4 overflow-y-auto p-4 sm:p-5">
                  {messages.map((message, index) => (
                    <div key={`${message.role}-${index}`} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                      <div className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${message.role === "user" ? "bg-[#064E3B] text-white" : "bg-slate-50 text-slate-700 ring-1 ring-slate-200"}`}>
                        <p className="whitespace-pre-wrap">{message.content}</p>
                        {message.local && (
                          <p className="mt-2 flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide text-amber-700">
                            <AlertTriangle className="h-3 w-3" /> Local grounded mode
                          </p>
                        )}
                        {message.sources?.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-1">
                            {message.sources.map((source) => (
                              <span key={source} className="rounded bg-white px-1.5 py-0.5 text-[9px] font-medium text-slate-500 ring-1 ring-slate-200">
                                {source}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  {asking && (
                    <div className="flex justify-start">
                      <div className="inline-flex items-center gap-2 rounded-2xl bg-slate-50 px-4 py-3 text-xs text-slate-500 ring-1 ring-slate-200">
                        <Loader2 className="h-3.5 w-3.5 animate-spin" /> Checking the sources…
                      </div>
                    </div>
                  )}
                </div>

                <div className="border-t border-slate-100 p-3 sm:p-4">
                  <div className="mb-2 flex flex-wrap gap-1.5">
                    {SUGGESTIONS.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => handleAsk(suggestion)}
                        className="rounded-full border border-slate-200 px-2.5 py-1 text-[10px] font-medium text-slate-600 hover:border-emerald-400 hover:text-emerald-800"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                  <form
                    onSubmit={(event) => {
                      event.preventDefault();
                      handleAsk();
                    }}
                    className="flex items-end gap-2"
                  >
                    <textarea
                      value={question}
                      onChange={(event) => setQuestion(event.target.value)}
                      rows={2}
                      placeholder="Ask about pricing, a product, delivery or customer data…"
                      className="min-h-[44px] flex-1 resize-none rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-emerald-600"
                    />
                    <button
                      type="submit"
                      disabled={asking || !question.trim()}
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#064E3B] text-white disabled:opacity-40"
                      aria-label="Ask assistant"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </form>
                </div>
              </div>
            ) : (
              <div className="mt-4 grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-700">Customer message</p>
                  <textarea
                    value={customerMessage}
                    onChange={(event) => setCustomerMessage(event.target.value)}
                    rows={7}
                    placeholder='Paste the customer message here, e.g. "Sis, mine 2 pcs! Send GCash."'
                    className="mt-3 w-full resize-y rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-emerald-600"
                  />
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <label className="text-xs font-semibold text-slate-500">
                      Channel
                      <select value={channel} onChange={(event) => setChannel(event.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-sm text-slate-800 outline-none focus:border-emerald-600">
                        <option>Messenger</option>
                        <option>TikTok</option>
                        <option>Facebook comment</option>
                        <option>GCash question</option>
                      </select>
                    </label>
                    <label className="text-xs font-semibold text-slate-500">
                      Tone
                      <select value={tone} onChange={(event) => setTone(event.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-sm text-slate-800 outline-none focus:border-emerald-600">
                        <option>Clear</option>
                        <option>Warm</option>
                        <option>Taglish</option>
                        <option>Short</option>
                      </select>
                    </label>
                  </div>
                  <button
                    type="button"
                    onClick={handleDraft}
                    disabled={draftLoading || !customerMessage.trim()}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-4 py-3 text-sm font-bold text-white disabled:opacity-40"
                  >
                    {draftLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                    {draftLoading ? "Drafting…" : "Draft reply"}
                  </button>
                  <p className="mt-2 text-[10px] text-slate-500">Draft only. A human must review before sending.</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-700">Draft for review</p>
                    {draft && (
                      <button type="button" onClick={copyDraft} className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-[10px] font-semibold text-slate-600 hover:border-emerald-300">
                        {copied ? <Check className="h-3 w-3 text-emerald-600" /> : <Clipboard className="h-3 w-3" />}
                        {copied ? "Copied" : "Copy"}
                      </button>
                    )}
                  </div>
                  <div className="mt-3 min-h-[260px] rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 ring-1 ring-slate-200">
                    {draft ? (
                      <p className="whitespace-pre-wrap">{draft}</p>
                    ) : (
                      <p className="text-slate-400">Paste a customer message and generate a reply. The assistant will not invent prices or delivery promises.</p>
                    )}
                  </div>
                  {draftLocal && (
                    <p className="mt-2 flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide text-amber-700">
                      <AlertTriangle className="h-3 w-3" /> Local mode — AI not connected
                    </p>
                  )}
                  {draftSources.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1">
                      {draftSources.map((source) => (
                        <span key={source} className="rounded bg-slate-100 px-1.5 py-0.5 text-[9px] font-medium text-slate-500">
                          {source}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-4">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-800">
                <Lock className="h-3 w-3" /> Staff only
              </p>
              <p className="mt-2 text-xs leading-relaxed text-emerald-900/80">
                Do not paste full card numbers, passwords or private customer files. Ask for only what the draft needs.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">Grounding</p>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {KNOWLEDGE_COUNT} entries from the live site, product statuses and the public FAQ. The assistant is
                instructed to say “I don’t know” rather than invent an answer.
              </p>
              <p className="mt-3 text-[10px] text-slate-500">
                {lastSources.length ? `Last sources: ${lastSources.join(" · ")}` : "Sources appear beside each answer."}
              </p>
              <p className={`mt-3 inline-flex items-center gap-1 text-[10px] font-semibold ${aiConfigured ? "text-emerald-700" : "text-amber-700"}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${aiConfigured ? "bg-emerald-500" : "bg-amber-500"}`} />
                {aiConfigured ? "Base44 AI connected" : "Preview mode · AI not connected"}
              </p>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-amber-800">
                <AlertTriangle className="h-3 w-3" /> Approval required
              </p>
              <p className="mt-2 text-xs leading-relaxed text-amber-900/80">
                Nothing is sent automatically. Review every draft for price, stock, delivery coverage and tone before
                sending.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
                <MessageSquareText className="h-3 w-3" /> Need a human?
              </p>
              <a href="mailto:info@sggwebs.com" className="mt-2 block text-sm font-semibold text-emerald-700 underline underline-offset-4">
                info@sggwebs.com
              </a>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
