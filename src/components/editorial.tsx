import Image from "next/image";
import { site, tools } from "@/content/portfolio";
import { Arrow, Counter, Display, Reveal, WordReveal } from "./motion";

export function Introduction() {
  return <section id="sobre" className="introduction section-grid" aria-labelledby="intro-title">
    <div className="intro-meta eyebrow"><span>O olhar por trás do trabalho</span><span>Brasil</span></div>
    <div className="intro-title" id="intro-title"><Display lines={["Design com","propósito."]}/></div>
    <div className="intro-story"><WordReveal className="uppercase-copy" text="Sou Jeremias Thomaz. Conecto estratégia, direção visual e execução para transformar ideias em identidades, conteúdos e experiências que fazem sentido."/><a className="text-link" href="#servicos">Conheça meu trabalho <Arrow/></a></div>
    <Reveal className="intro-photo"><Image src="/images/jeremias-about.webp" alt="Jeremias Thomaz sorrindo, com óculos e suéter escuro" width={896} height={896} sizes="(max-width: 700px) 52vw, 25vw"/><span className="photo-caption">Jeremias Thomaz / Designer</span></Reveal>
    <div className="intro-stat"><Counter value={5}/><p>Anos transformando ideias<br/>em soluções visuais.</p></div>
  </section>;
}

export function WorkIntroduction() {
  return <section id="projetos" className="work-intro section-grid" aria-labelledby="work-heading">
    <div className="work-title"><span className="eyebrow">Portfólio selecionado</span><div id="work-heading"><Display lines={["Ideias que","ganham","forma."]}/></div></div>
    <div className="work-copy"><span className="eyebrow">Design / Branding / Digital</span><Reveal><p>Cada projeto, uma nova forma de comunicar. Uma seleção do meu universo criativo.</p></Reveal><a className="text-link" href="#galeria">Explore os trabalhos <Arrow direction="down"/></a></div>
    <Reveal className="visual-intro">
      {site.showreel ? <video controls preload="none" playsInline poster={site.showreel.poster}><source src={site.showreel.src}/><p>Seu navegador não suporta este vídeo.</p></video> : <a href="#galeria" aria-label="Explorar os projetos selecionados"><div className="visual-collage"><Image src="/images/naturalle.webp" width={1080} height={1080} alt="Aplicação de marca Naturalle"/><Image src="/images/konekta.webp" width={1080} height={1080} alt="Identidade visual Konekta"/><Image src="/images/design-360.webp" width={1080} height={1080} alt="Web design para Design 360"/></div><div className="visual-caption"><span>Do conceito à experiência.</span><span>Ver seleção <Arrow direction="down"/></span></div></a>}
    </Reveal>
  </section>;
}

export function Experience() {
  return <section className="experience section-grid" aria-labelledby="experience-title">
    <p className="eyebrow experience-label">Repertório que se constrói</p>
    <div className="experience-title" id="experience-title"><Display lines={["Experiência","em cada","detalhe."]}/></div>
    <div className="experience-number"><p>Clientes atendidos em<br/>diferentes segmentos.</p><Counter value={500}/><a className="text-link" href="#contato">Seu projeto pode ser o próximo <Arrow/></a></div>
    <div className="experience-copy"><p>Mais de cinco anos entre ideias, marcas e diferentes formas de comunicar.</p><p>Versatilidade para explorar possibilidades. Estratégia para encontrar o caminho. Cuidado para executar cada detalhe.</p></div>
  </section>;
}

export function Approach() {
  return <section className="approach section-grid" aria-labelledby="approach-title">
    <p className="eyebrow approach-label">Meu jeito de criar</p>
    <div className="approach-statement" id="approach-title"><Display lines={["Além da","estética."]}/><WordReveal className="approach-copy" text="Design é transformar ideias em algo que as pessoas entendam, reconheçam e lembrem."/><p>Meu trabalho conecta estratégia, direção visual e execução. Diferentes linguagens, o mesmo cuidado com o que cada marca precisa comunicar.</p></div>
    <div className="tools"><p className="eyebrow">Ferramentas do meu processo</p><ul aria-label="Ferramentas criativas">{tools.map(tool=><li key={tool}>{tool}<span aria-hidden="true">↗</span></li>)}</ul></div>
    <div className="approach-signature"><span>Jeremias Thomaz</span><p>Uma ideia.<br/>Muitas possibilidades.</p></div>
  </section>;
}
