import { Activity, Code2, Languages, Sigma } from "lucide-react";
import { skillGroups, spokenLanguages } from "@/lib/data";
import { card, cardBorder, Container, SectionHeading } from "./ui";

const icons = { code: Code2, sigma: Sigma, activity: Activity };

export default function Skills() {
  return (
    <section id="skills" className="border-t border-slate-200/60 bg-slate-50/70 py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="Technical Skills" title="Tools & disciplines" />

        <div className="reveal grid gap-5 lg:grid-cols-3" style={{ "--reveal-delay": "80ms" } as React.CSSProperties}>
          {skillGroups.map((group) => {
            const Icon = icons[group.icon];
            return (
              <div key={group.title} className={`${card} ${cardBorder} p-7`}>
                <div className="mb-6 flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600 ring-1 ring-blue-100">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-950">
                    {group.title}
                  </h3>
                </div>
                <ul className="space-y-3">
                  {group.skills.map((skill) => (
                    <li key={skill} className="text-base leading-snug text-slate-600">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <p className="mt-6 inline-flex items-center gap-2 text-sm text-slate-500">
          <Languages className="h-4 w-4" />
          {spokenLanguages}
        </p>
      </Container>
    </section>
  );
}
