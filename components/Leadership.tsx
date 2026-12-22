import { Star } from "lucide-react";
import { leadership } from "@/lib/data";
import { card, cardBorder, Container, SectionHeading } from "./ui";

export default function Leadership() {
  return (
    <section id="leadership" className="border-t border-slate-200/60 bg-slate-50/70 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Leadership & Involvement"
          title="Beyond the classroom"
          description="Building relationships, learning from practising actuaries, and staying close to the profession."
        />

        <div className="reveal grid gap-6 md:grid-cols-3" style={{ "--reveal-delay": "80ms" } as React.CSSProperties}>
          {leadership.map((item) => {
            return (
              <article
                key={item.organization}
                className={`${card} relative flex flex-col p-6 ${item.featured ? "border-blue-200 ring-1 ring-blue-100" : cardBorder}`}
              >
                <div className="mb-5 flex items-center justify-between">
                  <img src={item.logo} alt={`${item.organization} logo`} className="h-10 w-auto object-contain" />
                  {item.featured ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                      <Star className="h-3 w-3" />
                      Canada Life
                    </span>
                  ) : (
                    <span className="font-mono text-[11px] font-medium tabular-nums text-slate-400">{item.period}</span>
                  )}
                </div>

                <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">{item.role}</p>
                <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-slate-950">
                  {item.organization}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  {item.location}
                  {item.featured && ` · ${item.period}`}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
