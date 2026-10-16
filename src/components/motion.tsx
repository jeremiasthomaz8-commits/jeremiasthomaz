"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

export const ease = [0.22, 1, 0.36, 1] as const;

/** Progressive enhancement: content is visible in the HTML, even without JS. */
export function Reveal({children,className="",delay=0}:{children:ReactNode;className?:string;delay?:number}) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref,{once:true,margin:"0px 0px -35px 0px"});
  const reduced = useReducedMotion();
  useEffect(()=>{
    if(!visible || reduced || !ref.current) return;
    const controls = animate(ref.current,{opacity:[0,1],y:[26,0]},{duration:.8,delay,ease});
    return ()=>controls.stop();
  },[visible,reduced,delay]);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

export function Display({lines,as:Tag="h2",className=""}:{lines:string[];as?:"h1"|"h2";className?:string}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const visible = useInView(ref,{once:true,margin:"0px 0px -20px 0px"});
  const reduced = useReducedMotion();
  useEffect(()=>{
    if(!visible || reduced || !ref.current) return;
    const pieces = ref.current.querySelectorAll<HTMLElement>(".display-piece");
    const controls = Array.from(pieces).map((piece,i)=>animate(piece,{y:["110%","0%"]},{duration:1,delay:i*.1,ease}));
    return ()=>controls.forEach(control=>control.stop());
  },[visible,reduced]);
  return <Tag ref={ref} className={`display ${className}`} aria-label={lines.join(" ")}>
    {lines.map((line,i)=><span className="display-mask" key={`${line}-${i}`} aria-hidden="true"><span className="display-piece">{line}</span></span>)}
  </Tag>;
}

export function WordReveal({text,className=""}:{text:string;className?:string}) {
  const ref=useRef<HTMLParagraphElement>(null);
  const visible=useInView(ref,{once:true,margin:"0px 0px -25px 0px"});
  const reduced=useReducedMotion();
  useEffect(()=>{
    if(!visible || reduced || !ref.current) return;
    const words=ref.current.querySelectorAll<HTMLElement>(".word");
    const controls=Array.from(words).map((word,i)=>animate(word,{opacity:[.12,1],filter:["blur(3px)","blur(0px)"]},{duration:.6,delay:i*.025,ease}));
    return ()=>controls.forEach(c=>c.stop());
  },[visible,reduced]);
  return <p ref={ref} className={className} aria-label={text}>{text.split(" ").map((word,i)=><span key={i} aria-hidden="true"><span className="word">{word}</span>{" "}</span>)}</p>;
}

export function Counter({value}:{value:number}) {
  const ref=useRef<HTMLSpanElement>(null);
  const visible=useInView(ref,{once:true});
  const reduced=useReducedMotion();
  useEffect(()=>{
    if(reduced && ref.current) {ref.current.textContent=String(value);return;}
    if(!visible || reduced || !ref.current) return;
    const controls=animate(0,value,{duration:1.6,ease,onUpdate:(v)=>{
      if(ref.current) ref.current.textContent=Math.round(v).toString();
    }});
    return ()=>controls.stop();
  },[visible,reduced,value]);
  return <span className="counter"><span className="sr-only">{value}+</span><span ref={ref} aria-hidden="true">{value}</span><span aria-hidden="true">+</span></span>;
}

export function Arrow({direction="up"}:{direction?:"up"|"down"|"right"}) {
  return <svg className={`arrow arrow-${direction}`} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" strokeWidth="1.6"/></svg>;
}

export function LinkLabel({children}:{children:ReactNode}) {
  return <span className="link-label"><span>{children}</span><span aria-hidden="true">{children}</span></span>;
}
