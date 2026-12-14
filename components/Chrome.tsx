"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUp, Menu, X } from "lucide-react";
import { sections } from "@/lib/data";

export function Loader() {
  const [done, setDone] = useState(false);
  useEffect(() => { const t = setTimeout(() => setDone(true), 1600); return () => clearTimeout(t); }, []);
  return (
    <AnimatePresence>
      {!done && (
        <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="fixed inset-0 z-[100] grid place-items-center bg-void" role="status" aria-label="Loading">
          <div className="[perspective:600px]">
            <motion.div animate={{ rotateX: 360, rotateY: 360 }} transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
              className="relative h-16 w-16 [transform-style:preserve-3d]">
              {[0, 90, 180, 270].map((r) => (
                <span key={r} className="absolute inset-0 border border-neon-cyan/70 bg-neon-blue/10" style={{ transform: `rotateY(${r}deg) translateZ(32px)` }} />
              ))}
              <span className="absolute inset-0 border border-neon-violet/70 bg-neon-violet/10" style={{ transform: "rotateX(90deg) translateZ(32px)" }} />
              <span className="absolute inset-0 border border-neon-violet/70 bg-neon-violet/10" style={{ transform: "rotateX(-90deg) translateZ(32px)" }} />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(min-width:1024px) and (pointer:fine)").matches) return;
    document.body.classList.add("custom-cursor");
    let x = 0, y = 0, rx = 0, ry = 0, raf = 0;
    const move = (e: MouseEvent) => { x = e.clientX; y = e.clientY; if (dot.current) dot.current.style.transform = `translate(${x - 3}px,${y - 3}px)`; };
    const loop = () => { rx += (x - rx) * 0.15; ry += (y - ry) * 0.15; if (ring.current) ring.current.style.transform = `translate(${rx - 16}px,${ry - 16}px)`; raf = requestAnimationFrame(loop); };
    window.addEventListener("mousemove", move); raf = requestAnimationFrame(loop);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); document.body.classList.remove("custom-cursor"); };
  }, []);
  return (
    <>
      <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[90] hidden h-1.5 w-1.5 rounded-full bg-neon-cyan lg:block" aria-hidden />
      <div ref={ring} className="pointer-events-none fixed left-0 top-0 z-[90] hidden h-8 w-8 rounded-full border border-neon-cyan/50 lg:block" aria-hidden />
    </>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <motion.div style={{ scaleX }} className="fixed left-0 right-0 top-0 z-[80] h-[3px] origin-left bg-gradient-to-r from-neon-cyan via-neon-violet to-neon-blue" aria-hidden />;
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => { const f = () => setShow(window.scrollY > 700); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"
          className="glass fixed bottom-6 right-6 z-50 grid h-12 w-12 place-items-center rounded-full text-neon-cyan hover:bg-white/10">
          <ArrowUp size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export function Navbar() {
  const [active, setActive] = useState<string>("home");
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => { const el = document.getElementById(s); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);
  const go = (id: string) => { setOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };
  return (
    <header className="fixed inset-x-0 top-4 z-[70] flex justify-center px-4">
      <nav aria-label="Main" className="glass relative flex items-center gap-1 rounded-full px-2 py-2">
        <ul className="hidden items-center gap-1 md:flex">
          {sections.map((s) => (
            <li key={s} className="relative">
              <button onClick={() => go(s)} aria-current={active === s ? "page" : undefined}
                className={`relative rounded-full px-4 py-2 text-sm capitalize transition-colors ${active === s ? "text-white" : "text-slate-400 hover:text-white"}`}>
                {active === s && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-neon-blue/40 to-neon-violet/40" />}
                {s}
              </button>
            </li>
          ))}
        </ul>
        <button className="px-4 py-2 text-sm capitalize text-white md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        <span className="px-3 text-sm capitalize text-slate-300 md:hidden">{active}</span>
        <AnimatePresence>
          {open && (
            <motion.ul initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
              className="glass absolute left-0 right-0 top-14 flex flex-col rounded-3xl p-2 md:hidden">
              {sections.map((s) => (
                <li key={s}><button onClick={() => go(s)} className="w-full rounded-2xl px-4 py-3 text-left capitalize text-slate-200 hover:bg-white/10">{s}</button></li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
