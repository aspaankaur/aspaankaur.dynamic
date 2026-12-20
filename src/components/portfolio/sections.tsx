import { useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Award,
  Check,
  Cloud,
  Code2,
  Copy,
  GraduationCap,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import {
  certifications,
  education,
  experience,
  links,
  projects,
  skillGroups,
  stats,
} from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";
import { GithubIcon, LinkedinIcon } from "./icons";
import { Reveal } from "./reveal";

const focusRing =
  "focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden";
const external = { target: "_blank", rel: "noopener noreferrer" } as const;

function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <Reveal>
        <p className="font-mono text-xs font-medium tracking-[0.2em] text-lavender uppercase">
          {eyebrow}
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl">
          {title}
        </h2>
        {intro && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {intro}
          </p>
        )}
      </Reveal>
      <div className="mt-12">{children}</div>
    </section>
  );
}

function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-md border border-glass-border bg-secondary/60 px-2.5 py-1 font-mono text-xs text-secondary-foreground">
      {children}
    </span>
  );
}

export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-16 pb-16 sm:px-8 sm:pt-24 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:pb-24">
      <div className="min-w-0">
        <Reveal>
          <p className="glass inline-flex max-w-full items-center gap-2.5 rounded-full px-4 py-2 text-xs font-medium sm:text-sm">
            <span className="relative flex size-2 shrink-0">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-lavender opacity-70 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-lavender" />
            </span>
            <span>Open to Software Engineering &amp; Cloud Internships</span>
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="mt-7 text-5xl leading-[1.02] font-extrabold tracking-tight sm:text-7xl lg:text-8xl">
            <span className="text-gradient">Aspaan Kaur</span>
          </h1>
          <p className="mt-5 max-w-xl text-xl font-semibold tracking-tight text-balance sm:text-2xl">
            Cloud Builder, Full-Stack Developer &amp; Cybersecurity Enthusiast.
          </p>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Computer Science undergrad at GCEM Bengaluru building gamified full-stack apps, former
            lead of a 200+ member AWS student community, and exploring cloud-native &amp; security
            engineering.
          </p>
        </Reveal>
        <Reveal delay={240}>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className={cn(
                "inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5",
                focusRing,
              )}
            >
              View Projects
              <ArrowDown className="size-4" />
            </a>
            <a
              href={links.linkedin}
              {...external}
              className={cn(
                "glass inline-flex h-12 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors hover:text-lavender",
                focusRing,
              )}
            >
              <LinkedinIcon className="size-4" />
              LinkedIn
            </a>
            <a
              href={links.github}
              {...external}
              className={cn(
                "glass inline-flex h-12 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors hover:text-lavender",
                focusRing,
              )}
            >
              <GithubIcon className="size-4" />
              GitHub
            </a>
          </div>
        </Reveal>
      </div>

      <Reveal delay={200} className="min-w-0">
        <div className="glass rounded-2xl shadow-glow-lg">
          <div className="flex items-center gap-2 border-b border-glass-border px-5 py-3.5">
            <span className="size-2.5 rounded-full bg-primary" />
            <span className="size-2.5 rounded-full bg-lavender" />
            <span className="size-2.5 rounded-full bg-indigo" />
            <span className="ml-2 font-mono text-xs text-muted-foreground">at-a-glance</span>
          </div>
          <dl className="space-y-4 p-5 font-mono text-sm sm:p-6">
            {[
              ["role", "CSE undergrad · Developer"],
              ["based_in", "Bengaluru, India"],
              ["led", "AWS Student Builder Group, GCEM"],
              ["certified", "ISC2 CC — Cybersecurity"],
              ["builds_with", "React · Node.js · AWS"],
              ["seeking", "SWE & Cloud internships"],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3">
                <dt className="text-lavender">{k}</dt>
                <dd className="text-foreground">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </section>
  );
}

export function Stats() {
  return (
    <section aria-label="Quick impact" className="mx-auto max-w-6xl px-5 sm:px-8">
      <Reveal>
        <dl className="glass grid grid-cols-2 overflow-hidden rounded-2xl lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.value}
              className={cn(
                "flex flex-col-reverse justify-end gap-2 p-5 sm:p-7",
                i % 2 === 1 && "border-l border-glass-border",
                i >= 2 && "border-t border-glass-border lg:border-t-0",
                i === 2 && "lg:border-l",
              )}
            >
              <dt className="text-sm leading-snug text-muted-foreground">{s.label}</dt>
              <dd className="text-gradient text-3xl font-extrabold tracking-tight sm:text-4xl">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}

const focusAreas = [
  {
    icon: Cloud,
    title: "Cloud",
    text: "Former AWS Student Builder Group Lead with hands-on coursework in EC2, S3 and DynamoDB.",
  },
  {
    icon: Code2,
    title: "Full-stack",
    text: "Ships gamified apps end to end with React, Node.js, Express and SQLite.",
  },
  {
    icon: ShieldCheck,
    title: "Security",
    text: "ISC2 Certified in Cybersecurity (CC), exploring cloud-native and security engineering.",
  },
] as const;

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Builder first, community lead second."
      intro="Aspaan is a Computer Science & Engineering student in Bengaluru, India, who learns by shipping — and by teaching others to do the same."
    >
      <div className="grid gap-5 md:grid-cols-3">
        {focusAreas.map((f, i) => (
          <Reveal key={f.title} delay={i * 90}>
            <article className="glass h-full rounded-2xl p-6">
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary/15 text-lavender">
                <f.icon className="size-5" />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Featured projects"
      title="Things I've built and shipped."
    >
      <div className="grid gap-5 lg:grid-cols-6">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={i * 90} className="lg:col-span-3">
            <article className="glass hover-glow flex h-full flex-col rounded-2xl p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="rounded-full bg-primary/15 px-3 py-1 font-mono text-xs font-medium text-lavender">
                  {p.tag}
                </span>
                {p.github && (
                  <a
                    href={p.github}
                    {...external}
                    aria-label={`${p.name} on GitHub`}
                    className={cn(
                      "inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-glass-border text-muted-foreground transition-colors hover:text-lavender",
                      focusRing,
                    )}
                  >
                    <GithubIcon className="size-4" />
                  </a>
                )}
              </div>
              <h3 className="mt-6 text-2xl font-bold tracking-tight sm:text-3xl">{p.name}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{p.description}</p>
              <ul className="mt-5 space-y-2 text-sm">
                {p.highlights.map((h) => (
                  <li key={h} className="grid grid-cols-[auto_minmax(0,1fr)] gap-2.5">
                    <Check className="mt-0.5 size-4 text-lavender" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-2 pt-7">
                {p.stack.map((s) => (
                  <Pill key={s}>{s}</Pill>
                ))}
              </div>
              {p.github && (
                <a
                  href={p.github}
                  {...external}
                  className={cn(
                    "mt-6 inline-flex items-center gap-1.5 self-start rounded-md text-sm font-semibold text-lavender hover:underline",
                    focusRing,
                  )}
                >
                  View repository
                  <ArrowUpRight className="size-4" />
                </a>
              )}
            </article>
          </Reveal>
        ))}
        <Reveal className="lg:col-span-6">
          <a
            href={links.github}
            {...external}
            className={cn(
              "glass hover-glow grid grid-cols-[minmax(0,1fr)_auto] items-center gap-5 rounded-2xl p-6 sm:p-8",
              focusRing,
            )}
          >
            <span className="min-w-0">
              <span className="block text-xl font-bold tracking-tight sm:text-2xl">
                Explore more repositories on GitHub
              </span>
              <span className="mt-1 block truncate font-mono text-sm text-muted-foreground">
                github.com/aspaankaur
              </span>
            </span>
            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-glow">
              <ArrowUpRight className="size-5" />
            </span>
          </a>
        </Reveal>
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Leadership & community"
      title="Growing communities, not just codebases."
    >
      <ol className="relative ml-2 space-y-8 border-l border-glass-border pl-7 sm:ml-3 sm:pl-10">
        {experience.map((e, i) => (
          <li key={e.role} className="relative">
            <span
              aria-hidden="true"
              className="absolute top-7 -left-[calc(1.75rem+6.5px)] size-3 rounded-full bg-primary shadow-glow ring-4 ring-background sm:-left-[calc(2.5rem+6.5px)]"
            />
            <Reveal delay={i * 90}>
              <article className="glass rounded-2xl p-6 sm:p-8">
                <span className="font-mono text-xs font-medium tracking-wider text-lavender uppercase">
                  {e.badge}
                </span>
                <h3 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">{e.role}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{e.org}</p>
                <ul className="mt-5 space-y-3">
                  {e.points.map((pt) => (
                    <li
                      key={pt}
                      className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 leading-relaxed"
                    >
                      <span className="mt-2.5 size-1.5 rounded-full bg-lavender" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="Certifications & skills"
      title="Credentials and the toolkit behind them."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {certifications.map((c, i) => (
          <Reveal key={c.name} delay={i * 90}>
            <article className="glass grid h-full grid-cols-[auto_minmax(0,1fr)] gap-5 rounded-2xl p-6">
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-primary/15 text-lavender">
                <Award className="size-6" />
              </span>
              <div className="min-w-0">
                <h3 className="text-lg font-semibold">{c.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{c.issuer}</p>
                <p className="mt-3 font-mono text-xs text-lavender">{c.date}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-5">
        <div className="glass divide-y divide-glass-border rounded-2xl">
          {skillGroups.map((g) => (
            <div
              key={g.title}
              className="grid gap-3 p-5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:items-center sm:p-6"
            >
              <h3 className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
                {g.title}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s}>
                    <Pill>{s}</Pill>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-5 sm:px-8">
      <Reveal>
        <article className="glass grid gap-5 rounded-2xl p-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center sm:p-8">
          <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-primary/15 text-lavender">
            <GraduationCap className="size-7" />
          </span>
          <div className="min-w-0">
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-lavender uppercase">
              Education
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              {education.degree}
            </h2>
            <p className="mt-2 text-muted-foreground">{education.school}</p>
            <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="size-4 shrink-0" />
              {education.location}
            </p>
          </div>
        </article>
      </Reveal>
    </section>
  );
}

function CopyLink({ url, label }: { url: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("Copy this link", url);
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${label} link`}
      className={cn(
        "inline-flex items-center gap-2 rounded-md font-mono text-xs text-muted-foreground transition-colors hover:text-lavender sm:text-sm",
        focusRing,
      )}
    >
      {copied ? <Check className="size-4 text-lavender" /> : <Copy className="size-4" />}
      <span aria-live="polite">{copied ? "Copied" : url.replace("https://www.", "").replace("https://", "")}</span>
    </button>
  );
}

export function Contact() {
  return (
    <>
      <section id="contact" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <div className="glass relative overflow-hidden rounded-3xl px-6 py-14 text-center shadow-glow-lg sm:px-12 sm:py-20">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-aura" />
            <div className="relative">
              <p className="font-mono text-xs font-medium tracking-[0.2em] text-lavender uppercase">
                Contact
              </p>
              <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-balance sm:text-6xl">
                Let's build something <span className="text-gradient">meaningful.</span>
              </h2>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={links.linkedin}
                  {...external}
                  className={cn(
                    "inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5",
                    focusRing,
                  )}
                >
                  <LinkedinIcon className="size-4" />
                  Connect on LinkedIn
                </a>
                <a
                  href={links.github}
                  {...external}
                  className={cn(
                    "glass inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors hover:text-lavender",
                    focusRing,
                  )}
                >
                  <GithubIcon className="size-4" />
                  Follow on GitHub
                </a>
              </div>
              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-8">
                <CopyLink url={links.linkedin} label="LinkedIn" />
                <CopyLink url={links.github} label="GitHub" />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:px-8">
          <p>© {new Date().getFullYear()} Aspaan Kaur. All rights reserved.</p>
          <a
            href="#top"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md font-medium hover:text-lavender",
              focusRing,
            )}
          >
            Back to top
            <ArrowUp className="size-4" />
          </a>
        </div>
      </footer>
    </>
  );
}
