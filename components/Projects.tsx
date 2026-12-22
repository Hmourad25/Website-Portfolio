"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, BarChart3, Plus, Sparkles } from "lucide-react";
import { projects, type ProjectType } from "@/lib/data";
import { Container, GithubIcon, SectionHeading, Tag } from "./ui";

type Project = (typeof projects)[number];

const filters: { id: "all" | ProjectType; label: string }[] = [
  { id: "all", label: "All" },
  { id: "statistical", label: "Statistical" },
];

function StatisticalPreview() {
  const bars = [8, 18, 34, 56, 78, 92, 78, 56, 34, 18, 8];
  return (
    <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
      {[25, 50, 75].map((y) => (
        <line key={y} x1="10" x2="210" y1={y} y2={y} className="stroke-slate-200" strokeDasharray="3 3" />
      ))}
      {bars.map((h, i) => (
        <rect
          key={i}
          x={14 + i * 18}
          y={100 - h}
          width="12"
          height={h}
          rx="2"
          className="fill-blue-600/15 transition-colors duration-300 group-hover:fill-blue-600/25"
        />
      ))}
      <path
        d="M10 98 C 60 98, 75 10, 110 8 S 160 98, 210 98"
        fill="none"
        className="stroke-blue-600"
        strokeWidth="2"
      />
      <line x1="10" x2="210" y1="100" y2="100" className="stroke-slate-300" />
    </svg>
  );
}

function smilePoints(width: number, zeroY: number, depth: number) {
  const left = 10;
  const right = width - 10;
  const mid = (left + right) / 2;
  const half = (right - left) / 2;
  return Array.from({ length: 41 }, (_, i) => {
    const x = left + (i * (right - left)) / 40;
    const shift = (x - mid) / half;
    return `${x.toFixed(1)},${(zeroY - depth * shift * shift).toFixed(1)}`;
  }).join(" ");
}

function ImmunizationPreview() {
  const width = 220;
  const end = width - 10;
  const mid = width / 2;
  const zeroY = 92;
  const points = smilePoints(width, zeroY, 78);
  return (
    <svg viewBox={`0 0 ${width} 110`} className="h-full w-full" aria-hidden="true">
      {[24, 47, 70].map((y) => (
        <line key={y} x1="10" x2={end} y1={y} y2={y} className="stroke-slate-200" strokeDasharray="3 3" />
      ))}
      <polygon points={`10,${zeroY} ${points} ${end},${zeroY}`} className="fill-blue-600/10 transition-colors duration-300 group-hover:fill-blue-600/15" />
      <line x1={mid} x2={mid} y1="8" y2={zeroY} className="stroke-slate-400" strokeWidth="1" strokeDasharray="2 3" />
      <line x1="10" x2={end} y1={zeroY} y2={zeroY} className="stroke-emerald-500" strokeWidth="1.5" strokeDasharray="4 3" />
      <polyline points={points} fill="none" className="stroke-blue-600" strokeWidth="2" />
      <line x1="10" x2="10" y1="8" y2="102" className="stroke-slate-300" />
      <line x1="10" x2={end} y1="102" y2="102" className="stroke-slate-300" />
    </svg>
  );
}

function BrowserPreview({ project }: { project: Project }) {
  const shot = project.screenshot!;
  const frame = (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-[radial-gradient(ellipse_at_center,rgb(37_99_235/0.22),transparent_70%)] blur-2xl transition-opacity duration-300 group-hover/preview:opacity-100 sm:-inset-6 lg:opacity-80"
      />
      <div className="relative flex flex-1 flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-[0_1px_2px_rgb(15_23_42/0.06),0_8px_24px_-6px_rgb(15_23_42/0.12),0_24px_56px_-12px_rgb(37_99_235/0.22)] transition-all duration-300 ease-out group-hover/preview:-translate-y-1 group-hover/preview:shadow-[0_2px_4px_rgb(15_23_42/0.06),0_14px_32px_-6px_rgb(15_23_42/0.16),0_32px_72px_-12px_rgb(37_99_235/0.3)]">
        <div className="grid grid-cols-[3.25rem_1fr_3.25rem] items-center gap-2 border-b border-[#E2E8F0] bg-slate-50/90 px-3 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
          </div>
          <span className="justify-self-center truncate rounded-md border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-[10px] text-slate-500 sm:px-3 sm:text-[11px]">
            {shot.urlLabel}
          </span>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 lg:aspect-auto lg:min-h-80 lg:flex-1">
          <Image
            src={shot.src}
            alt={shot.alt}
            fill
            sizes="(min-width: 1024px) 440px, (min-width: 640px) 80vw, 100vw"
            className="object-cover object-top transition-transform duration-300 ease-out group-hover/preview:scale-[1.015]"
          />
        </div>
      </div>
    </>
  );

  return project.link ? (
    <a
      href={project.link.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open the ${project.title} live demo in a new tab`}
      className="group/preview relative flex flex-1 flex-col rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
    >
      {frame}
    </a>
  ) : (
    <div className="group/preview relative flex flex-1 flex-col">{frame}</div>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <article className="group mb-6 overflow-hidden rounded-3xl border border-blue-200 bg-white shadow-[0_12px_40px_rgb(37,99,235,0.08)] ring-1 ring-blue-100 transition-shadow duration-300 hover:shadow-[0_20px_60px_rgb(37,99,235,0.14)]">
      <div className="grid lg:grid-cols-[1.05fr_1fr]">
        <div className="flex flex-col gap-6 border-b border-blue-100 bg-gradient-to-br from-blue-50 via-slate-50 to-white p-6 sm:p-8 lg:border-r lg:border-b-0">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
              <Sparkles className="h-3.5 w-3.5" />
              Featured project
            </span>
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-slate-500">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Live app
            </span>
          </div>

          {project.screenshot && (
            <div className="flex flex-1 flex-col">
              <BrowserPreview project={project} />
            </div>
          )}

          {project.metrics && (
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-4">
              {project.metrics.map((m) => (
                <div key={m.label} className="flex flex-col justify-between gap-2 bg-white px-3 py-3">
                  <dt className="text-[11px] font-medium uppercase leading-snug tracking-wider text-slate-500">{m.label}</dt>
                  <dd className="whitespace-nowrap text-lg font-semibold tracking-tight text-slate-900">{m.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        <div className="flex flex-col p-6 sm:p-8 lg:p-10">
          <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-blue-600">
            <BarChart3 className="h-3.5 w-3.5" />
            {project.category}
          </div>
          <h3 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">{project.title}</h3>
          {project.subtitle && (
            <p className="mt-2 text-sm font-medium text-slate-500">{project.subtitle}</p>
          )}
          <p className="mt-4 text-base leading-relaxed text-slate-600">{project.description}</p>

          {project.modules && (
            <ol className="mt-6 flex-1 space-y-3.5">
              {project.modules.map((m, i) => (
                <li key={m.title} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-blue-700">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{m.title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-slate-600">{m.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          )}

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>

          {(project.link || project.repo) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.link && (
                <a
                  href={project.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-medium text-white shadow-sm shadow-blue-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md hover:shadow-blue-600/25"
                >
                  {project.link.label}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              )}
              {project.repo && (
                <a
                  href={project.repo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-900"
                >
                  <GithubIcon className="h-4 w-4" />
                  {project.repo.label}
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_12px_40px_rgb(15,23,42,0.08)]">
      <div className="h-44 border-b border-slate-100 bg-slate-50 p-5">
        {project.preview === "immunization" ? <ImmunizationPreview /> : <StatisticalPreview />}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-blue-600">
          <BarChart3 className="h-3.5 w-3.5" />
          {project.category}
        </div>
        <h3 className="text-lg font-semibold tracking-tight text-slate-900">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{project.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
        {project.link && (
          <a
            href={project.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 self-start text-sm font-medium text-blue-600 transition-colors hover:text-blue-700"
          >
            {project.link.label}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<"all" | ProjectType>("all");
  const visible = projects.filter((p) => filter === "all" || p.type === filter);
  const featured = visible.filter((p) => p.featured);
  const rest = visible.filter((p) => !p.featured);

  return (
    <section id="projects" className="border-t border-slate-200 bg-white py-24 sm:py-32">
      <Container>
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Projects & Coursework"
            title="Selected work"
            description="Actuarial modelling, financial mathematics, and quantitative study."
            className="mb-0"
          />
          <div
            role="tablist"
            aria-label="Filter projects"
            className="inline-flex shrink-0 self-start rounded-full border border-slate-200 bg-white p-1 sm:self-auto"
          >
            {filters.map((f) => {
              const count = f.id === "all" ? projects.length : projects.filter((p) => p.type === f.id).length;
              return (
                <button
                  key={f.id}
                  role="tab"
                  type="button"
                  aria-selected={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                    filter === f.id ? "bg-slate-900 text-white" : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {f.label}
                  <span className="ml-1.5 text-xs text-slate-400">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {featured.map((project) => (
          <FeaturedProject key={project.title} project={project} />
        ))}

        <div className="grid gap-6 sm:grid-cols-2">
          {rest.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}

          <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 p-6 text-center">
            <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-400">
              <Plus className="h-5 w-5" />
            </span>
            <p className="text-sm font-medium text-slate-700">More projects in progress</p>
            <p className="mt-1 text-sm text-slate-500">New actuarial and statistical work coming soon.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
