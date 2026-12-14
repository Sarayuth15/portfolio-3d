"use client";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { ExternalLink, Github, Linkedin, Facebook, Mail, Send, Briefcase, GraduationCap, Award, Trophy } from "lucide-react";
import { profile, skills, projects, timeline, type Project } from "@/lib/data";
import { Hero3D, Skills3D } from "./LazyScenes";

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      <div className="absolute inset-0"><Hero3D /></div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-void via-void/60 to-transparent" />
      <div className="relative mx-auto w-full max-w-6xl px-6 pt-24">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7, duration: 0.9 }} className="max-w-2xl">
          <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl">
            Hi, I&apos;m <span className="grad-text">{profile.name}</span>
          </h1>
          <p className="mt-5 text-lg text-cyan-200/90 sm:text-xl">{profile.role}</p>
          <p className="mt-4 max-w-lg text-slate-400">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => go("projects")} className="rounded-full bg-gradient-to-r from-neon-blue to-neon-violet px-6 py-3 font-medium text-white shadow-[0_0_30px_-5px_#8b5cf6] transition hover:scale-105">View my projects</button>
            <button onClick={() => go("contact")} className="glass rounded-full px-6 py-3 font-medium transition hover:bg-white/10">Contact me</button>
          </div>
          <div className="mt-8 flex gap-3">
            {[[Github, profile.github, "GitHub"], [Linkedin, profile.linkedin, "LinkedIn"], [Facebook, profile.facebook, "Facebook"]].map(([Icon, href, label]) => {
              const I = Icon as typeof Github;
              return <a key={label as string} href={href as string} aria-label={label as string} target="_blank" rel="noreferrer" className="glass grid h-11 w-11 place-items-center rounded-full text-slate-300 transition hover:-translate-y-1 hover:text-neon-cyan"><I size={18} /></a>;
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const v = useMotionValue(0);
  const text = useTransform(v, (n) => Math.round(n).toString());
  useEffect(() => { if (inView) { const c = animate(v, to, { duration: 1.8, ease: "easeOut" }); return () => c.stop(); } }, [inView, to, v]);
  return <span ref={ref}><motion.span>{text}</motion.span>+</span>;
}

const Title = ({ children, sub }: { children: React.ReactNode; sub?: string }) => (
  <div className="mb-12">
    <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">{children}</h2>
    {sub && <p className="mt-3 max-w-xl text-slate-400">{sub}</p>}
  </div>
);

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-28">
      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <Title>About me</Title>
          <div className="space-y-4 text-lg leading-relaxed text-slate-300">{profile.about.map((p) => <p key={p}>{p}</p>)}</div>
        </motion.div>
        <div className="grid content-center gap-4">
          {profile.stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
              className="glass flex items-baseline justify-between rounded-2xl px-6 py-5">
              <span className="text-slate-400">{s.label}</span>
              <span className="grad-text font-display text-4xl font-semibold"><Counter to={s.value} /></span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-28">
      <div className="absolute inset-0 opacity-70" aria-hidden><Skills3D /></div>
      <div className="relative mx-auto max-w-6xl px-6">
        <Title sub="The tools I reach for most often.">Skills</Title>
        <div className="grid gap-6 md:grid-cols-2">
          {skills.map((g) => (
            <div key={g.category} className="glass rounded-3xl p-6">
              <h3 className="mb-4 font-display text-xl text-cyan-200">{g.category}</h3>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {g.items.map((t) => (
                  <motion.li key={t} whileHover={{ y: -6, rotateX: 12, rotateY: -12, scale: 1.05 }} style={{ transformPerspective: 500 }}
                    className="flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-2 py-4 text-center text-sm hover:border-neon-cyan/60 hover:shadow-[0_0_24px_-6px_#22d3ee]">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-neon-blue/40 to-neon-violet/40 font-display font-semibold">{t.slice(0, 2)}</span>
                    {t}
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Card({ p }: { p: Project }) {
  const rx = useMotionValue(0), ry = useMotionValue(0);
  return (
    <motion.article layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); ry.set(((e.clientX - r.left) / r.width - 0.5) * 14); rx.set(-((e.clientY - r.top) / r.height - 0.5) * 14); }}
      onMouseLeave={() => { rx.set(0); ry.set(0); }}
      className="glass group overflow-hidden rounded-3xl">
      <div className="relative h-44" style={{ background: `radial-gradient(circle at 30% 30%, hsl(${p.hue} 90% 60% / .55), transparent 60%), linear-gradient(135deg, hsl(${p.hue} 60% 15%), #05060f)` }}>
        <span className="absolute bottom-3 left-4 font-display text-2xl font-semibold text-white/90">{p.title}</span>
        <span className="absolute right-4 top-4 rounded-full bg-black/40 px-3 py-1 text-xs">{p.category}</span>
      </div>
      <div className="p-5">
        <p className="text-sm text-slate-400">{p.desc}</p>
        <ul className="mt-4 flex flex-wrap gap-2">{p.tags.map((t) => <li key={t} className="rounded-full border border-neon-violet/40 px-3 py-1 text-xs text-violet-200">{t}</li>)}</ul>
        <div className="mt-5 flex gap-3 text-sm">
          <a href={p.demo} className="flex items-center gap-1.5 rounded-full bg-neon-blue/20 px-4 py-2 transition hover:bg-neon-blue/40"><ExternalLink size={14} />Live demo</a>
          <a href={p.repo} className="flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 transition hover:bg-white/10"><Github size={14} />Repository</a>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const cats = ["All", "Web", "Backend", "3D"] as const;
  const [cat, setCat] = useState<(typeof cats)[number]>("All");
  const list = projects.filter((p) => cat === "All" || p.category === cat);
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-28">
      <Title sub="Sample projects. Replace them in lib/data.ts.">Projects</Title>
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        {cats.map((c) => (
          <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
            className={`rounded-full px-5 py-2 text-sm transition ${cat === c ? "bg-gradient-to-r from-neon-blue to-neon-violet text-white" : "glass text-slate-300 hover:bg-white/10"}`}>{c}</button>
        ))}
      </div>
      <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => <Card key={p.title} p={p} />)}
      </motion.div>
    </section>
  );
}

const icons = { Work: Briefcase, Education: GraduationCap, Certification: Award, Achievement: Trophy };
export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-4xl px-6 py-28">
      <Title>Experience</Title>
      <ol className="relative space-y-10 border-l border-white/15 pl-8">
        {timeline.map((t, i) => {
          const I = icons[t.kind];
          return (
            <motion.li key={t.title} initial={{ opacity: 0, x: i % 2 ? 40 : -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-80px" }} className="relative">
              <span className="absolute -left-[3.15rem] grid h-9 w-9 place-items-center rounded-full border border-neon-cyan/50 bg-void text-neon-cyan"><I size={16} /></span>
              <div className="glass rounded-2xl p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg">{t.title}</h3>
                  <span className="text-sm text-cyan-200/80">{t.period}</span>
                </div>
                <p className="text-sm text-violet-200">{t.org} · {t.kind}</p>
                <p className="mt-2 text-slate-400">{t.text}</p>
              </div>
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
}

type Errors = Partial<Record<"name" | "email" | "subject" | "message", string>>;
export function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "fail">("idle");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const er: Errors = {};
    if (d.name.trim().length < 2) er.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) er.email = "Enter a valid email address.";
    if (d.subject.trim().length < 3) er.subject = "Enter a subject.";
    if (d.message.trim().length < 10) er.message = "Write at least 10 characters.";
    setErrors(er);
    if (Object.keys(er).length) return;
    setStatus("sending");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) });
      if (!r.ok) throw new Error();
      setStatus("ok"); form.reset();
    } catch { setStatus("fail"); }
  }
  const field = "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 outline-none transition focus:border-neon-cyan/70";
  return (
    <section id="contact" className="relative overflow-hidden py-28">
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 animate-pulse rounded-full bg-neon-violet/20 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 animate-pulse rounded-full bg-neon-cyan/15 blur-3xl" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <Title sub="Have a project or role in mind? Send a message and I'll reply within two days.">Contact</Title>
          <ul className="space-y-4 text-slate-300">
            <li><a className="flex items-center gap-3 hover:text-neon-cyan" href={`mailto:${profile.email}`}><Mail size={18} />{profile.email}</a></li>
            <li><a className="flex items-center gap-3 hover:text-neon-cyan" href={profile.github} target="_blank" rel="noreferrer"><Github size={18} />GitHub profile</a></li>
            <li><a className="flex items-center gap-3 hover:text-neon-cyan" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} />LinkedIn profile</a></li>
          </ul>
        </div>
        <form onSubmit={onSubmit} noValidate className="glass space-y-4 rounded-3xl p-6 sm:p-8">
          {(["name", "email", "subject"] as const).map((f) => (
            <div key={f}>
              <label htmlFor={f} className="mb-1.5 block text-sm capitalize text-slate-300">{f}</label>
              <input id={f} name={f} type={f === "email" ? "email" : "text"} className={field} aria-invalid={!!errors[f]} aria-describedby={errors[f] ? `${f}-err` : undefined} />
              {errors[f] && <p id={`${f}-err`} className="mt-1 text-sm text-rose-400">{errors[f]}</p>}
            </div>
          ))}
          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm text-slate-300">Message</label>
            <textarea id="message" name="message" rows={5} className={field} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} />
            {errors.message && <p id="message-err" className="mt-1 text-sm text-rose-400">{errors.message}</p>}
          </div>
          <button disabled={status === "sending"} className="flex items-center gap-2 rounded-full bg-gradient-to-r from-neon-blue to-neon-violet px-7 py-3 font-medium disabled:opacity-60">
            <Send size={16} />{status === "sending" ? "Sending…" : "Send message"}
          </button>
          <p role="status" className="min-h-6 text-sm">
            {status === "ok" && <span className="text-emerald-400">Message sent. I&apos;ll reply soon.</span>}
            {status === "fail" && <span className="text-rose-400">Couldn&apos;t send the message. Try again or email me directly.</span>}
          </p>
        </form>
      </div>
      <p className="relative mt-20 text-center text-sm text-slate-500">© {new Date().getFullYear()} {profile.name}</p>
    </section>
  );
}
