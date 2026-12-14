"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const HeroScene = dynamic(() => import("./three/HeroScene"), { ssr: false });
const SkillsScene = dynamic(() => import("./three/SkillsScene"), { ssr: false });

export function Hero3D() {
  const [mobile, setMobile] = useState(false);
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    setMobile(window.matchMedia("(max-width: 768px)").matches);
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  if (reduce) return <div className="h-full w-full bg-[radial-gradient(circle_at_60%_40%,#1d2a6b,transparent_60%)]" aria-hidden />;
  return <HeroScene mobile={mobile} />;
}
export function Skills3D() { return <SkillsScene />; }
