import { useMemo, useState } from "react";
import {
  AlertTriangle,
  Bot,
  Check,
  ChevronDown,
  Loader2,
  Send,
  Sparkles,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";
import { annualSaving, PRICING_FAQS, PRICING_TIERS } from "@/lib/pricing";
import { retrieveKnowledge } from "@/lib/knowledgeBase";

const PUBLIC_AI_PROMPT = `You are Guma AI, the public assistant on the GUMA OS pricing page.

Use ONLY the supplied source excerpts. Do not invent prices, features, launch dates, customer counts, integrations or testimonials.
- Starter is free.
- Growth is ₱899/month or ₱719/month billed annually.
- Pro + Live Studio is ₱2,499/month or ₱1,999/month billed annually.
- Products marked MVP or development are not fully launched.
- GumaChat drafts messages; a human approves before anything is sent.
- If the sources do not cover the question, say so and direct the visitor to info@sggwebs.com.
- Answer in clear English, or Taglish if the visitor asks. Keep it concise.`;

function sourceContext(sources) {
  return sources.map((source) => `[${source.title}]\n${source.content}`).join("\n\n");
}

function localAnswer(sources) {
  return [
    "AI is not connected in this preview. Here are the relevant facts from the site:",
    ...sources.slice(0, 3).map((source) => `• ${source.title}: ${source.content}`),
    "For a specific account or technical question, email info@sggwebs.com.",
  ].join("\n\n");
}

async function askLLM(prompt) {
  const module = await import("@/api/base44Client");
  const client = module.base44;
  if (!client?.integrations?.Core?.InvokeLLM) {
    throw new Error("AI is not configured in this environment.");
  }
  const result = await client.integrations.Core.InvokeLLM({ prompt, model: "gpt_5_mini" });
  return typeof result === "string" ? result : JSON.stringify(result);
}

export default function PricingAndFaqSection() {
  const [annual, setAnnual] = useState(true);
  const [openFaq, setOpenFaq] = useState(0);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Kumusta! 👋 I’m Guma AI. I answer from the current products, pricing rules and FAQs on this site. Ask me about the plans, GCash matching, BayanGo or live selling.",
      sources: [],
    },
  ]);
  const [prompt, setPrompt] = useState("");
  const [asking, setAsking] = useState(false);

  const pricingFaqs = useMemo(() => PRICING_FAQS, []);

  const handleAskAi = async (event, preset) => {
    event?.preventDefault();
    const text = (preset ?? prompt).trim();
    if (!text || asking) return;
    setPrompt("");
    setMessages((current) => [...current, { role: "user", text }]);
    setAsking(true);
    const sources = retrieveKnowledge(text, 5);
    try {
      const result = await askLLM(
        `${PUBLIC_AI_PROMPT}\n\nSOURCE EXCERPTS:\n${sourceContext(sources)}\n\nVISITOR QUESTION:\n${text}`,
      );
      setMessages((current) => [
        ...current,
        { role: "assistant", text: result, sources: sources.map((source) => source.title) },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        { role: "assistant", text: localAnswer(sources), sources: sources.map((source) => source.title), local: true },
      ]);
    } finally {
      setAsking(false);
    }
  };

  return (
    <section className="border-t border-slate-200/80 bg-[#F8FAFC] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-emerald-950 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-emerald-300">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            Simple PHP Pricing
          </span>
          <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-950 sm:text-4xl lg:text-[42px]">
            Start free. Upgrade when your DMs get busy.
          </h1>
          <p className="mt-3.5 text-base text-slate-600 sm:text-lg">
            Zero setup fees. Cancel or switch plans anytime as your orders grow.
          </p>

          <div className="mt-7 inline-flex items-center rounded-2xl border border-slate-300/70 bg-slate-200/80 p-1.5">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                !annual ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                annual ? "bg-[#064E3B] text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Annual
              <span className="rounded-full bg-amber-300 px-2 py-0.5 text-[10px] font-extrabold text-emerald-950">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        <div className="mb-5 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => {
            const price = annual ? tier.annualPrice : tier.monthlyPrice;
            return (
              <div
                key={tier.name}
                className={`relative flex flex-col justify-between rounded-3xl p-7 transition-all sm:p-8 ${
                  tier.featured
                    ? "border-2 border-amber-300/80 bg-gradient-to-b from-[#064E3B] via-[#053F30] to-[#042F24] text-white shadow-[0_24px_60px_-15px_rgba(6,78,59,0.4)] lg:-translate-y-2"
                    : "border border-slate-200/90 bg-white text-slate-900 shadow-sm"
                }`}
              >
                {tier.featured && (
                  <span className="absolute -top-3.5 right-6 inline-flex items-center gap-1 rounded-full bg-amber-300 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-emerald-950 shadow-sm">
                    <Zap className="h-3 w-3 fill-emerald-950" /> Most Popular
                  </span>
                )}

                <div>
                  <h2 className="text-xl font-extrabold">{tier.name}</h2>
                  <p className={`mt-1.5 text-sm ${tier.featured ? "text-emerald-100/85" : "text-slate-500"}`}>
                    {tier.tagline}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className="text-4xl font-extrabold tracking-tight">₱{price.toLocaleString()}</span>
                    <span className={`text-xs font-medium ${tier.featured ? "text-emerald-200" : "text-slate-500"}`}>
                      / month {price > 0 && annual ? "(billed annually)" : ""}
                    </span>
                  </div>
                  {price > 0 && annual && (
                    <p className={`mt-1 text-[11px] ${tier.featured ? "text-emerald-200/70" : "text-slate-400"}`}>
                      Save {annualSaving(tier)}% vs monthly
                    </p>
                  )}

                  <ul className="mt-7 space-y-3 text-sm">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check className={`mt-0.5 h-4 w-4 shrink-0 ${tier.featured ? "text-amber-300" : "text-emerald-600"}`} />
                        <span className={tier.featured ? "text-emerald-50" : "text-slate-700"}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={tier.href}
                  target={tier.href.startsWith("http") ? "_blank" : undefined}
                  rel={tier.href.startsWith("http") ? "noopener" : undefined}
                  className={`mt-8 block w-full rounded-2xl px-5 py-3.5 text-center text-sm font-extrabold transition-all ${
                    tier.featured
                      ? "bg-amber-300 text-emerald-950 shadow-md hover:bg-amber-200"
                      : "bg-slate-900 text-white hover:bg-emerald-950"
                  }`}
                >
                  {tier.cta} →
                </a>
              </div>
            );
          })}
        </div>

        <p className="mb-24 text-center text-[11px] leading-relaxed text-slate-500">
          Starter is available today. Growth and Pro are pilot plans; features marked MVP or early access are being
          rolled out before general availability.
        </p>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="mb-6 text-2xl font-extrabold text-slate-950 sm:text-3xl">Frequently asked questions</h2>
            <div className="space-y-3">
              {pricingFaqs.map((item, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={item.question} className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left font-bold text-slate-900 transition-colors hover:bg-slate-50/70"
                    >
                      {item.question}
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${isOpen ? "rotate-180 text-emerald-700" : ""}`}
                      />
                    </button>
                    {isOpen && <p className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600">{item.answer}</p>}
                  </div>
                );
              })}
            </div>
            <Link to="/faq" className="mt-5 inline-block text-sm font-semibold text-emerald-700 underline decoration-2 underline-offset-4">
              See all FAQs
            </Link>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-emerald-800/70 bg-gradient-to-b from-[#064E3B] to-[#042F24] text-white shadow-[0_20px_50px_-18px_rgba(6,78,59,0.45)]">
              <div className="flex items-center justify-between gap-2 border-b border-white/10 px-5 py-4">
                <div className="flex items-center gap-2">
                  <span className="grid h-8 w-8 place-items-center rounded-xl bg-emerald-300/15 text-emerald-200">
                    <Bot className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-extrabold">Ask Guma AI</p>
                    <p className="text-[10px] text-emerald-200/70">Grounded on current products, pricing &amp; FAQs</p>
                  </div>
                </div>
                <Sparkles className="h-4 w-4 text-amber-300" />
              </div>

              <div className="max-h-[330px] space-y-3 overflow-y-auto p-4">
                {messages.map((message, index) => (
                  <div
                    key={`${message.role}-${index}`}
                    className={`rounded-xl p-3 text-xs leading-relaxed ${
                      message.role === "assistant"
                        ? "border border-emerald-800/60 bg-emerald-900/70 text-emerald-50"
                        : "ml-6 bg-amber-300 font-semibold text-emerald-950"
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{message.text}</p>
                    {message.local && (
                      <p className="mt-2 flex items-center gap-1 text-[9px] font-bold uppercase tracking-wide text-amber-300">
                        <AlertTriangle className="h-3 w-3" /> Preview mode · AI not connected
                      </p>
                    )}
                    {message.sources?.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {message.sources.map((source) => (
                          <span key={source} className="rounded bg-white/10 px-1.5 py-0.5 text-[8px] font-medium text-emerald-100/70">
                            {source}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                {asking && (
                  <div className="inline-flex items-center gap-2 text-[10px] text-emerald-100/70">
                    <Loader2 className="h-3 w-3 animate-spin" /> Checking the current sources…
                  </div>
                )}
              </div>

              <div className="border-t border-white/10 p-3">
                <div className="mb-2 flex flex-wrap gap-1.5">
                  {[
                    "Which plan fits live selling?",
                    "How does GCash matching work?",
                    "What is included in Growth?",
                  ].map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={(event) => handleAskAi(event, chip)}
                      className="rounded-lg border border-emerald-700/60 bg-emerald-900/80 px-2.5 py-1 text-[10px] font-semibold text-emerald-100 transition-colors hover:bg-emerald-800"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
                <form onSubmit={(event) => handleAskAi(event)} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={prompt}
                    onChange={(event) => setPrompt(event.target.value)}
                    placeholder="Ask in English or Taglish..."
                    className="min-w-0 flex-1 rounded-xl bg-white/95 px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-300"
                  />
                  <button
                    type="submit"
                    disabled={asking || !prompt.trim()}
                    aria-label="Ask Guma AI"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-amber-300 text-emerald-950 disabled:opacity-40"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>
                <p className="mt-2 text-[9px] leading-relaxed text-emerald-100/50">
                  Public answers only. Do not share passwords or card numbers. Verify account-specific answers with the team.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
