export const site = {
  name: "Jeremias Thomaz",
  title: "Jeremias Thomaz — Designer, Motion Designer e Web Designer",
  description: "Conheça o portfólio de Jeremias Thomaz, designer multidisciplinar com mais de 5 anos de experiência em branding, design gráfico, motion design, edição de vídeo e web design.",
  // Business contacts verified on the existing portfolio. Use null to hide a channel.
  email: "contato@jeremiasthomaz.com" as string | null,
  whatsapp: "5511958172367" as string | null,
  whatsappLabel: "+55 (11) 95817-2367",
  instagram: null as string | null,
  behance: "https://www.behance.net/jeremiastmz",
  originalPortfolio: "https://www.jeremiasthomaz.com/",
  // Optional genuine reel. Null renders the project-image introduction.
  showreel: null as { src: string; poster: string } | null,
};

export const whatsappUrl = site.whatsapp && /^\d{10,15}$/.test(site.whatsapp)
  ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá, Jeremias! Gostaria de conversar sobre um projeto.")}`
  : null;
export const emailUrl = site.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(site.email) ? `mailto:${site.email}` : null;
export const primaryContact = whatsappUrl ?? emailUrl ?? site.behance;

export const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Projetos", href: "#projetos" },
  { label: "Serviços", href: "#servicos" },
  { label: "Contato", href: "#contato" },
];

export type Project = {
  id: string; name: string; category: string; image: string; alt: string;
  description: string; disciplines: string[]; background: string; ink: string;
  year?: string; url?: string;
};

export const projects: Project[] = [
  {id:"naturalle",name:"Naturalle",category:"Rebranding",image:"/images/naturalle.webp",alt:"Aplicação da marca Naturalle em uma bolsa de tecido",description:"Rebranding e aplicações de marca. Uma seleção de identidade visual apresentada no portfólio de Jeremias Thomaz.",disciplines:["Rebranding","Identidade visual"],background:"#b18b70",ink:"#0b0b0b"},
  {id:"design-360",name:"Design 360",category:"Web Design",image:"/images/design-360.webp",alt:"Site Design 360 apresentado em um notebook com iluminação verde",description:"Web design e apresentação de interface digital. Um projeto que conecta composição, conteúdo e experiência na web.",disciplines:["Web design","Interface digital"],background:"#172c20",ink:"#ffffff"},
  {id:"sajotur",name:"Sajotur",category:"Identidade Visual",image:"/images/sajotur.webp",alt:"Identidade visual Sajotur com símbolo de avião branco em fundo verde",description:"Identidade visual para Sajotur. Marca e linguagem gráfica apresentadas em uma composição de seu sistema visual.",disciplines:["Identidade visual","Branding"],background:"#176c10",ink:"#ffffff"},
  {id:"konekta",name:"Konekta",category:"Identidade Visual",image:"/images/konekta.webp",alt:"Marca Konekta em branco e verde sobre fundo escuro",description:"Identidade visual para Konekta. Uma apresentação da marca e de sua linguagem gráfica.",disciplines:["Identidade visual","Branding"],background:"#240939",ink:"#ffffff"},
  {id:"mes-portal",name:"Mês Portal",category:"Design Gráfico",image:"/images/mes-portal.webp",alt:"Peça visual do congresso Portal em azul, verde e branco",description:"Design gráfico e comunicação visual para o congresso Portal. Uma peça da seleção de trabalhos de Jeremias Thomaz.",disciplines:["Design gráfico","Comunicação visual"],background:"#1136b2",ink:"#ffffff"},
  {id:"leatto",name:"Leatto",category:"Identidade Visual",image:"/images/leatto.webp",alt:"Marca Leatto Consultoria Imobiliária sobre fundo verde escuro",description:"Identidade visual para Leatto Consultoria Imobiliária. Uma apresentação da marca e de seu sistema visual.",disciplines:["Identidade visual","Branding"],background:"#2d4545",ink:"#ffffff"},
];

export const services = [
  {title:"Identidade Visual e Branding",description:"Desenvolvimento de identidades visuais que traduzem o posicionamento de uma marca em um sistema visual consistente, reconhecível e profissional.",detail:"Do conceito às aplicações, cada escolha de cor, tipografia e composição ajuda a construir uma presença com personalidade.",tags:["Identidade visual","Direção de arte","Aplicações de marca"],image:"/images/naturalle.webp",alt:"Aplicação da identidade Naturalle em uma bolsa"},
  {title:"Design Gráfico e Social Media",description:"Criação de peças gráficas, campanhas e conteúdos visuais pensados para comunicar com clareza e fortalecer a presença das marcas.",detail:"Uma linguagem visual que se adapta a diferentes formatos e pontos de contato, mantendo a comunicação consistente.",tags:["Campanhas","Peças gráficas","Conteúdo digital"],image:"/images/mes-portal.webp",alt:"Peça gráfica do congresso Portal"},
  {title:"Motion Design",description:"Animação gráfica, tipografia em movimento e composições animadas para tornar a comunicação mais dinâmica e expressiva.",detail:"Movimento com intenção: ritmo, transições e narrativa visual a serviço da mensagem.",tags:["Motion graphics","Tipografia animada","Animação gráfica"],image:null,alt:""},
  {title:"Edição de Vídeo e Video Maker",description:"Edição, ritmo, narrativa visual e finalização de vídeos para campanhas, redes sociais, conteúdos digitais e comunicação de marcas.",detail:"Da produção à finalização, o cuidado com os detalhes constrói uma história clara e envolvente.",tags:["Produção","Edição","Finalização"],image:null,alt:""},
  {title:"Web Design e Desenvolvimento",description:"Criação de interfaces e websites responsivos com atenção à estética, experiência do usuário, estrutura de conteúdo e objetivos do negócio.",detail:"Design e desenvolvimento com WordPress e Elementor para transformar uma ideia em uma experiência digital funcional.",tags:["Interfaces","WordPress","Elementor"],image:"/images/design-360.webp",alt:"Interface do site Design 360 em um notebook"},
];

export const tools = ["Photoshop","Illustrator","Premiere Pro","After Effects","CapCut","Figma","CorelDRAW"];

// Exact wording and labels from the testimonials visible on the existing site.
export const testimonials = [
  {quote:"Entrega impecável, com uma identidade visual moderna, estratégica e pronta para escalar.",client:"Nextage",project:"Identidade visual completa"},
  {quote:"Resultado leve, harmônico e fiel à essência da marca, com alto nível de acabamento e entrega 100% profissional.",client:"Naturalle",project:"Rebranding"},
  {quote:"Resultado extremamente profissional, com uma marca sofisticada e alinhada ao nosso posicionamento.",client:"Leatto",project:"Identidade visual completa"},
];
