import { Award, CircleDot, Flag, GraduationCap, PencilLine } from "lucide-react";
import { roadmap, type RoadmapStatus } from "@/lib/data";
import { Container, SectionHeading } from "./ui";

const statusStyles: Record<
  RoadmapStatus,
  { label: string; badge: string; dot: string; icon: typeof Award }
> = {
  "in-progress": {
    label: "In progress",
    badge: "border-emerald-200 bg-emerald-50 text-emerald-700",
    dot: "bg-gradient-to-b from-blue-500 to-blue-600 text-white ring-blue-100 shadow-[0_4px_14px_-2px_rgb(37_99_235/0.5)]",
    icon: PencilLine,
  },
  coursework: {
    label: "Via coursework",
    badge: "border-blue-200 bg-blue-50 text-blue-700",
    dot: "bg-white text-blue-600 ring-white border border-blue-300",
    icon: GraduationCap,
  },
  planned: {
    label: "Planned",
    badge: "border-slate-200 bg-slate-50 text-slate-600",
    dot: "bg-white text-slate-400 ring-white border border-slate-300",
    icon: CircleDot,
  },
  goal: {
    label: "Goal",
    badge: "border-amber-200 bg-amber-50 text-amber-700",
    dot: "bg-white text-amber-600 ring-white border border-amber-300",
    icon: Flag,
  },
};

export default function Accreditations() {
  return (
    <section id="accreditations" className="border-t border-slate-200/60 bg-white py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="SOA (ASA) Exam Roadmap"
          title="My path to ASA"
          description="My plan through the Society of Actuaries (SOA) Associateship pathway, starting with Exam FM in February 2027."
        />

        <ol
          className="reveal grid lg:grid-cols-4 lg:gap-5"
          style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
        >
          {roadmap.map((step, i) => {
            const style = statusStyles[step.status];
            const Icon = style.icon;
            const active = step.status === "in-progress";
            const isLast = i === roadmap.length - 1;
            return (
              <li key={step.title} className="relative flex gap-5 lg:flex-col lg:gap-5">
                <div className="flex flex-col items-center lg:flex-row">
                  <span
                    className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ring-4 ${style.dot}`}
                  >
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 animate-ping rounded-full bg-blue-400/40 [animation-duration:2s] motion-reduce:animate-none"
                      />
                    )}
                    <Icon className="relative h-4 w-4" />
                  </span>
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className={`my-2 w-px flex-1 lg:my-0 lg:ml-3 lg:-mr-2 lg:h-px lg:w-auto ${
                        active
                          ? "bg-gradient-to-b from-blue-500 to-slate-200 lg:bg-gradient-to-r"
                          : "bg-slate-200"
                      }`}
                    />
                  )}
                </div>

                <article
                  className={`mb-6 flex-1 rounded-2xl border p-5 transition-all duration-200 lg:mb-0 ${
                    active
                      ? "border-blue-300 bg-white shadow-[0_1px_2px_rgb(15_23_42/0.04),0_12px_32px_-8px_rgb(37_99_235/0.3)] ring-4 ring-blue-50"
                      : "border-slate-200/80 bg-slate-50/60 hover:border-slate-300 hover:bg-white"
                  }`}
                >
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${style.badge}`}
                  >
                    {active && (
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      </span>
                    )}
                    {style.label}
                  </span>
                  <h3
                    className={`mt-3 text-base font-semibold leading-snug tracking-tight ${
                      active ? "text-slate-950" : "text-slate-800"
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={`mt-1 font-mono text-[13px] font-medium tabular-nums ${
                      active ? "text-blue-600" : "text-slate-500"
                    }`}
                  >
                    {step.period}
                  </p>
                  <p className={`mt-3 text-sm leading-relaxed ${active ? "text-slate-600" : "text-slate-500"}`}>
                    {step.description}
                  </p>
                </article>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
