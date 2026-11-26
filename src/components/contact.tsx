import Image from "next/image";
import { emailUrl, primaryContact, site, whatsappUrl } from "@/content/portfolio";
import { BrandLogo } from "./brand-logo";
import { Arrow, Display, LinkLabel, Reveal } from "./motion";
import { CurrentYear } from "./current-year";
import { LoopControl } from "./loop-control";
import { GlassMaterial } from "./liquid-glass";

export function Contact() {
  return <section id="contato" className="contact section-grid" aria-labelledby="contact-title"><div className="contact-person"><Reveal><div className="contact-portrait"><Image src="/images/jeremias-hero.webp" alt="Retrato de Jeremias Thomaz, com óculos e suéter bege" width={896} height={896} sizes="(max-width: 700px) 80vw, 25vw"/><span>Prazer, Jeremias Thomaz.</span></div><p className="contact-person-caption">Seu próximo projeto começa<br/>com uma boa conversa.</p></Reveal><div className="contact-details"><p className="eyebrow">Contato direto</p>{whatsappUrl&&<a href={whatsappUrl} target="_blank" rel="noreferrer">{site.whatsappLabel} <Arrow/></a>}{emailUrl&&<a href={emailUrl}>{site.email} <Arrow/></a>}</div></div><div className="contact-main"><p className="eyebrow">Tem uma ideia?</p><div id="contact-title"><Display lines={["Vamos","criar","juntos."]}/></div><p className="contact-description">Uma marca, um conteúdo, um vídeo ou uma experiência digital. Vamos dar forma ao seu próximo projeto.</p><a href={primaryContact} target="_blank" rel="noreferrer" className="button button-light contact-cta liquid-glass glass-control"><GlassMaterial/><LinkLabel>Vamos criar algo juntos</LinkLabel><Arrow/></a><div className="contact-social"><a href={site.behance} target="_blank" rel="noreferrer">Behance <Arrow/></a>{site.instagram&&<a href={site.instagram} target="_blank" rel="noreferrer">Instagram <Arrow/></a>}{emailUrl&&<a href={emailUrl}>Enviar um e-mail <Arrow/></a>}</div></div></section>;
}

export function Footer() {
  const year=new Intl.DateTimeFormat("pt-BR",{year:"numeric",timeZone:"America/Sao_Paulo"}).format(new Date());
  return <footer className="footer"><a href="#inicio" className="brand" aria-label="Jeremias Thomaz, voltar ao início"><BrandLogo/></a><p>Design, movimento<br/>e experiências digitais.</p><a href="#inicio" className="back-top">Voltar ao topo <Arrow/></a><div className="footer-bottom"><span>© <CurrentYear initial={year}/> Jeremias Thomaz</span><span>Designer multidisciplinar / Brasil</span><LoopControl/></div></footer>;
}
