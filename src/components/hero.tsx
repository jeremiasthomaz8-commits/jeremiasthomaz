"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Arrow, Reveal, WordReveal } from "./motion";

export function Hero() {
  const ref=useRef<HTMLElement>(null);
  const reduced=useReducedMotion();
  const {scrollYProgress}=useScroll({target:ref,offset:["start start","end start"]});
  const y=useTransform(scrollYProgress,[0,1],[0,100]);
  const rotate=useTransform(scrollYProgress,[0,1],[-24,-15]);
  return <section ref={ref} id="inicio" className="hero" aria-labelledby="hero-title">
    <div className="hero-grid" aria-hidden="true"/>
    <motion.div className="hero-art" style={reduced?{}:{y}} aria-hidden="true"><Image src="/images/jeremias-about.webp" alt="" fill sizes="100vw" preload className="hero-portrait"/><div className="hero-art-shade"/></motion.div>
    <motion.div className="hero-beam" style={reduced?{}:{rotate}} aria-hidden="true"/>
    <div className="hero-frame">
      <i className="corner corner-tl"/><i className="corner corner-tr"/><i className="corner corner-bl"/><i className="corner corner-br"/>
      <Reveal><p className="eyebrow hero-eyebrow">Designer multidisciplinar · Brasil</p></Reveal>
      <Reveal delay={.08}><h1 id="hero-title" className="hero-name"><span>Jeremias</span><span className="hero-surname">Thomaz<span className="hero-star" aria-hidden="true">✳</span></span></h1></Reveal>
      <div className="hero-description">
        <WordReveal className="hero-copy" text="Marcas, imagens e experiências feitas para marcar. Estratégia, direção visual e execução em cada detalhe."/>
        <Reveal delay={.25} className="hero-person"><Image src="/images/jeremias-hero.webp" width={42} height={42} alt=""/><p>Jeremias Thomaz<span>Designer & criativo</span></p></Reveal>
      </div>
      <div className="hero-bottom"><div className="hero-disciplines"><span>Design</span><i>/</i><span>Motion</span><i>/</i><span>Web</span></div><a href="#projetos" className="hero-explore">Explorar projetos <Arrow direction="down"/></a></div>
    </div>
    <div className="hero-meta"><span><span className="status-dot"/>Independente. Multidisciplinar.</span><a href="#sobre">Role para descobrir <Arrow direction="down"/></a><span>Brasil <span className="meta-divider">/</span> Criação sem fronteiras</span></div>
  </section>;
}
