"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { navigation, site } from "@/content/portfolio";
import { Arrow, LinkLabel } from "./motion";
import { BrandLogo } from "./brand-logo";
import { GlassEnvironment, GlassMaterial } from "./liquid-glass";

export function Navigation() {
  const [menuOpen,setMenuOpen]=useState(false);
  const [floating,setFloating]=useState(false);
  const dialog=useRef<HTMLDialogElement>(null);
  const trigger=useRef<HTMLButtonElement>(null);
  const {scrollY}=useScroll();
  useMotionValueEvent(scrollY,"change",y=>setFloating(y>600));
  useEffect(()=>{
    const element=dialog.current;
    if(!menuOpen || !element) return;
    trigger.current=document.activeElement as HTMLButtonElement;
    const previous=document.body.style.overflow;
    element.showModal();
    document.body.style.overflow="hidden";
    return ()=>{element.close();document.body.style.overflow=previous;trigger.current?.focus({preventScroll:true});};
  },[menuOpen]);
  return <>
    <GlassEnvironment/>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <header className="header liquid-glass" data-glass-adaptive data-glass-tone="dark">
      <GlassMaterial/>
      <a className="brand" href="#inicio" aria-label="Jeremias Thomaz, início"><BrandLogo/></a>
      <span className="header-descriptor">Design, movimento<br/>e experiências digitais.</span>
      <nav aria-label="Navegação principal" className="desktop-nav">{navigation.slice(1,4).map(link=><a key={link.href} href={link.href}>{link.label}</a>)}</nav>
      <a href="#contato" className="button button-orange header-cta liquid-glass glass-control"><GlassMaterial/><LinkLabel>Vamos conversar</LinkLabel><Arrow/></a>
      <button className="mobile-menu liquid-glass glass-control" aria-label="Abrir menu" aria-haspopup="dialog" onClick={()=>setMenuOpen(true)}><GlassMaterial/><span/><span/></button>
    </header>
    <button className={`floating-menu liquid-glass glass-control ${floating?"is-visible":""}`} data-glass-adaptive data-glass-tone="dark" aria-label="Abrir menu de navegação" aria-haspopup="dialog" onClick={()=>setMenuOpen(true)} tabIndex={floating?0:-1}><GlassMaterial/><span/><span/><span/></button>
    <dialog ref={dialog} className="menu-dialog liquid-glass" aria-labelledby="menu-title" onCancel={()=>setMenuOpen(false)} onClose={()=>setMenuOpen(false)}>
      <GlassMaterial/>
      <div className="menu-top"><span id="menu-title" className="eyebrow">Navegação</span><button className="close-button liquid-glass glass-control" aria-label="Fechar menu" onClick={()=>setMenuOpen(false)}><GlassMaterial/>×</button></div>
      <nav aria-label="Menu expandido">{navigation.map((item,i)=><a href={item.href} key={item.href} onClick={()=>setMenuOpen(false)}><small>0{i+1}</small><span>{item.label}</span><Arrow/></a>)}</nav>
      <div className="menu-bottom"><span>Jeremias Thomaz<br/>Designer multidisciplinar · Brasil</span><a href={site.behance} target="_blank" rel="noreferrer">Behance <Arrow/></a></div>
    </dialog>
  </>;
}
