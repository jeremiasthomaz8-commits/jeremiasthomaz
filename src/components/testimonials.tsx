"use client";

import { useState } from "react";
import { testimonials } from "@/content/portfolio";
import { Display } from "./motion";
import { GlassMaterial } from "./liquid-glass";

export function Testimonials() {
  const [active,setActive]=useState(0);
  const testimonial=testimonials[active];
  return <section className="testimonials section-grid" aria-labelledby="testimonials-title"><div className="testimonials-heading" id="testimonials-title"><p className="eyebrow">Parcerias que ficam</p><Display lines={["Quem cria","junto,","conta."]}/></div><div className="testimonial-content"><p className="eyebrow">Palavras de clientes</p><div className="testimonial-quote" aria-live="polite" aria-atomic="true"><blockquote key={active}>“{testimonial.quote}”</blockquote><div className="testimonial-author"><span className="client-mark" aria-hidden="true">{testimonial.client.slice(0,1)}</span><p>{testimonial.client}<span>{testimonial.project}</span></p></div></div><div className="testimonial-controls"><span>0{active+1}<i> / 0{testimonials.length}</i></span><div><button className="liquid-glass glass-control" data-glass-tone="light" aria-label="Depoimento anterior" onClick={()=>setActive(i=>(i-1+testimonials.length)%testimonials.length)}><GlassMaterial/>←</button><button className="liquid-glass glass-control" data-glass-tone="light" aria-label="Próximo depoimento" onClick={()=>setActive(i=>(i+1)%testimonials.length)}><GlassMaterial/>→</button></div></div></div></section>;
}
