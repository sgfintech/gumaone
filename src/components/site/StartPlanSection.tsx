import { Section } from "@/components/site/Kit";

const STEPS = [
  ["Open a free GumaKart store", "Your shop, order form and checkout link in one place."],
  ["Turn your next chat into an order", "Send the link, confirm the order and collect the customer record."],
  ["Add GumaPay and BayanGo when orders come", "Match payments and book local riders without changing tools again."],
];

export default function StartPlanSection() {
  return (
    <Section
      eyebrow="Start in three steps"
      title="Start with the next chat."
      lead="No migration. No setup marathon. Start with the conversation already in front of you."
    >
      <ol className="mt-10 grid gap-4 md:grid-cols-3">
        {STEPS.map(([title, body], index) => (
          <li key={title} className="rounded-[24px] bg-white p-6 ring-1 ring-tone-3">
            <p className="font-mono text-xs font-bold text-sunink">0{index + 1}</p>
            <h3 className="mt-3 t-lead font-semibold">{title}</h3>
            <p className="mt-2 text-slate2">{body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
