"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { projects, type Project } from "@/content/portfolio";
import { Arrow } from "./motion";
import { GlassMaterial } from "./liquid-glass";

function ProjectPanel({project,index,onOpen}:{project:Project;index:number;onOpen:(index:number)=>void}) {
  const ref=useRef<HTMLElement>(null);
  const reduced=useReducedMotion();
  const {scrollYProgress}=useScroll({target:ref,offset:["start end","end start"]});
  const scale=useTransform(scrollYProgress,[0,.35,1],[.85,1,1.04]);
  const x=useTransform(scrollYProgress,[0,1],[80,-80]);
  return <article ref={ref} className="project-section" style={{"--project-bg":project.background,"--project-ink":project.ink} as CSSProperties} aria-labelledby={`project-${project.id}`}>
    <div className="project-stage">
      <div className="project-backdrop-layer" style={{position:"absolute",inset:0,zIndex:-3}} aria-hidden="true"><Image src={project.image} alt="" fill sizes="100vw" className="project-backdrop"/></div>
      <div className="project-shade" aria-hidden="true"/>
      <div className="project-top eyebrow"><span>({String(index+1).padStart(2,"0")})</span><span>Portfólio / {project.category}</span></div>
      <motion.div className="project-marquee" style={reduced?{}:{x}} aria-hidden="true"><div>{[0,1,2,3].map(n=><span key={n}>{project.name}<i> — </i></span>)}</div></motion.div>
      <motion.div className="project-figure" style={reduced?{}:{scale}}>
        <button className="project-open" onClick={()=>onOpen(index)} aria-label={`Ver projeto ${project.name}`} aria-haspopup="dialog"><Image src={project.image} alt={project.alt} width={1080} height={1080} sizes="(max-width: 700px) 90vw, 65vw" className="project-image"/><span className="project-open-label liquid-glass"><GlassMaterial/>Ver projeto <Arrow/></span></button>
        <div className="project-caption"><h3 id={`project-${project.id}`}>{project.name}</h3><p>{project.disciplines.map(d=><span key={d}>{d}</span>)}</p><button onClick={()=>onOpen(index)} aria-label={`Abrir detalhes de ${project.name}`}><Arrow/></button></div>
      </motion.div>
    </div>
  </article>;
}

export function Projects() {
  const [selected,setSelected]=useState<number|null>(null);
  const dialog=useRef<HTMLDialogElement>(null);
  const opener=useRef<HTMLElement|null>(null);
  const opened=selected!==null;
  const project=selected!==null?projects[selected]:null;
  useEffect(()=>{
    const element=dialog.current;
    if(!opened || !element) return;
    opener.current=document.activeElement as HTMLElement;
    const previous=document.body.style.overflow;
    element.showModal();
    document.body.style.overflow="hidden";
    return ()=>{element.close();document.body.style.overflow=previous;opener.current?.focus({preventScroll:true});};
  },[opened]);
  function move(direction:number) {setSelected(index=>index===null?null:(index+direction+projects.length)%projects.length);}
  return <>
    <div id="galeria" className="projects" aria-label="Galeria de projetos">{projects.map((project,index)=><ProjectPanel key={project.id} project={project} index={index} onOpen={setSelected}/>)}</div>
    <dialog ref={dialog} className="project-dialog" aria-labelledby="dialog-title" aria-describedby="dialog-description" onCancel={()=>setSelected(null)} onClose={()=>setSelected(null)} onClick={e=>{if(e.target===e.currentTarget)setSelected(null);}} onKeyDown={e=>{if(e.key==="ArrowRight")move(1);if(e.key==="ArrowLeft")move(-1);}}>
      {project && <div className="project-dialog-inner"><div className="dialog-header"><span className="eyebrow">Projeto selecionado / {String((selected??0)+1).padStart(2,"0")}</span><button className="close-button liquid-glass glass-control" data-glass-tone="light" aria-label="Fechar projeto" onClick={()=>setSelected(null)}><GlassMaterial/>×</button></div><div className="dialog-image" style={{background:project.background}}><Image src={project.image} alt={project.alt} width={1080} height={1080} sizes="(max-width: 700px) 90vw, 700px"/></div><div className="dialog-info"><div><p className="eyebrow">{project.category}</p><h2 id="dialog-title">{project.name}</h2></div><p id="dialog-description">{project.description}</p></div><div className="dialog-footer"><span aria-live="polite">{(selected??0)+1} de {projects.length} projetos</span><div><button className="liquid-glass glass-control" data-glass-tone="light" aria-label="Projeto anterior" onClick={()=>move(-1)}><GlassMaterial/>←</button><button className="liquid-glass glass-control" data-glass-tone="light" aria-label="Próximo projeto" onClick={()=>move(1)}><GlassMaterial/>→</button></div></div></div>}
    </dialog>
  </>;
}
