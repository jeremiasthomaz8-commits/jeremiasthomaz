import Image from "next/image";
import { primaryContact, services } from "@/content/portfolio";
import { Arrow, Reveal } from "./motion";

export function Services() {
  return <section id="servicos" className="services" aria-labelledby="services-title">
    <div className="services-intro section-grid"><h2 className="eyebrow" id="services-title">O que eu faço</h2><Reveal><p>Uma ideia pode ganhar muitas formas. O cuidado em cada uma delas é o que conecta todo o meu trabalho.</p></Reveal></div>
    <div className="service-list">{services.map((service,index)=><details className="service" name="creative-services" key={service.title} open={index===0}>
      <summary><span className="service-number">0{index+1}</span><h3>{service.title}</h3><span className="service-summary-label">Explorar serviço</span><span className="service-toggle" aria-hidden="true"/></summary>
      <div className="service-content"><div className="service-description"><p>{service.description}</p><p>{service.detail}</p></div><ul className="service-tags" aria-label="Especialidades">{service.tags.map(tag=><li key={tag}>{tag}</li>)}</ul>{service.image ? <div className="service-image"><Image src={service.image} alt={service.alt} width={1080} height={1080} sizes="(max-width: 700px) 90vw, 46vw"/></div> : <div className={`service-type-preview ${index===2?"is-motion":"is-video"}`} aria-hidden="true"><span>{index===2?"Ideias em":"Histórias em"}</span><strong>{index===2?"movimento.":"cada corte."}</strong><div className="preview-timeline">{Array.from({length:18},(_,i)=><i key={i}/>)}</div></div>}<a className="text-link" href={primaryContact} target="_blank" rel="noreferrer">Vamos conversar sobre seu projeto <Arrow/></a></div>
    </details>)}</div>
  </section>;
}
