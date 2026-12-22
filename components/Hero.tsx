import Image from "next/image";
import { ArrowRight, Download, Languages, Mail, MapPin } from "lucide-react";
import { highlights, profile, spokenLanguages } from "@/lib/data";
import headshot from "@/public/headshot-new.jpg";
import { buttonIconShift, Container, LinkedinIcon, primaryButton } from "./ui";

export default function Hero() {
  const quickLinks = [
    { label: profile.location, icon: MapPin },
    { label: spokenLanguages, icon: Languages },
    { label: "Email", icon: Mail, href: `mailto:${profile.email}` },
    { label: "LinkedIn", icon: LinkedinIcon, href: profile.linkedin, external: true },
    { label: "Download Resume", icon: Download, href: profile.resume, download: "Hadi_Mourad_Resume.pdf" },
  ];

  return (
    <section id="home" aria-label="Introduction" className="relative isolate overflow-hidden pt-16 pb-24 sm:pt-24 sm:pb-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(55%_60%_at_15%_0%,rgb(59_130_246/0.14),transparent_70%),radial-gradient(40%_45%_at_90%_10%,rgb(99_102_241/0.10),transparent_70%),radial-gradient(50%_40%_at_70%_90%,rgb(148_163_184/0.12),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgb(15_23_42/0.09)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_30%,black_30%,transparent_80%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-white" />
      </div>

      <Container>
        <div className="grid items-center gap-12 md:grid-cols-[1fr_auto] md:gap-16">
          <div className="order-2 md:order-1">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-white/80 px-3 py-1 text-xs font-medium text-slate-700 shadow-card backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Available <span className="font-mono tabular-nums">May 2027</span> · Co-op / Internship
            </span>
            <p className="mb-5 text-sm font-medium text-slate-500">Hi, I&apos;m</p>
            <h1 className="text-5xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-6xl lg:text-7xl">
              {profile.name}
            </h1>
            <p className="mt-4 text-xl font-medium tracking-tight text-slate-500 sm:text-2xl">
              {profile.title}
            </p>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-pretty text-slate-600 sm:text-lg">
              {profile.bio}
            </p>
            <p className="mt-5 max-w-xl border-l-2 border-blue-600 pl-4 text-sm font-medium leading-relaxed text-slate-800 sm:text-base">
              {profile.target}
            </p>

            <dl className="mt-8 grid max-w-xl grid-cols-2 gap-2.5 sm:grid-cols-4">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col justify-between gap-2 rounded-xl border border-slate-200/80 bg-white/90 px-4 py-3 shadow-card backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-card-hover"
                >
                  <dt className="text-[11px] font-medium uppercase leading-snug tracking-wider text-slate-500">{item.label}</dt>
                  <dd className="font-mono text-[15px] font-semibold tracking-tight whitespace-nowrap tabular-nums text-slate-950">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <ul className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-slate-600">
              {quickLinks.map(({ label, icon: Icon, href, external, download }, i) => (
                <li key={label} className="flex items-center gap-5">
                  {href ? (
                    <a
                      href={href}
                      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                      {...(download && { download })}
                      className="inline-flex items-center gap-1.5 underline-offset-4 transition-colors hover:text-blue-600 hover:underline"
                    >
                      <Icon className="h-4 w-4" />
                      {label}
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5">
                      <Icon className="h-4 w-4" />
                      {label}
                    </span>
                  )}
                  {i < quickLinks.length - 1 && (
                    <span aria-hidden="true" className="hidden h-4 w-px bg-slate-300 sm:block" />
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#projects" className={`${primaryButton} gap-2 px-6 py-3 text-sm`}>
                View my work
                <ArrowRight className={`h-4 w-4 ${buttonIconShift}`} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/70 px-6 py-3 text-sm font-medium text-slate-700 shadow-card backdrop-blur-sm transition-all duration-200 hover:-translate-y-px hover:border-slate-400 hover:text-slate-950"
              >
                Get in touch
              </a>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="group relative mx-auto aspect-[3/4] w-48 sm:w-56 md:w-64 lg:w-72">
              <div
                aria-hidden="true"
                className="absolute -inset-8 -z-10 rounded-[3rem] bg-[radial-gradient(closest-side,rgb(59_130_246/0.18),transparent)] blur-2xl"
              />
              <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl border border-blue-200 transition-transform duration-500 ease-out group-hover:translate-x-4 group-hover:translate-y-4" />
              <div className="relative h-full w-full overflow-hidden rounded-3xl bg-slate-200 shadow-[0_1px_2px_rgb(15_23_42/0.06),0_12px_28px_-8px_rgb(15_23_42/0.18),0_32px_64px_-20px_rgb(37_99_235/0.28)] ring-1 ring-slate-900/10 transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                <Image
                  src={headshot}
                  alt={`Portrait of ${profile.name}`}
                  fill
                  priority
                  placeholder="blur"
                  sizes="(min-width: 1024px) 288px, (min-width: 768px) 256px, (min-width: 640px) 224px, 192px"
                  className="object-cover object-[25%_top]"
                />
                <div aria-hidden="true" className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/20" />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
