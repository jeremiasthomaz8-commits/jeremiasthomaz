# Material de navegação

O portfólio preserva a composição, a tipografia Geist e as cores existentes: preto `#0b0b0b`, papel `#e9e9e9`, branco `#ffffff`, laranja `#ff4500` e cinza `#a0a0a0`. O material se limita ao cabeçalho flutuante, à navegação expandida, aos botões principais e aos controles de navegação. Projetos e seções editoriais não recebem vidro.

O cabeçalho mantém logo à esquerda, navegação ao centro/direita e contato à direita dentro de uma cápsula suspensa. No mobile, mantém logo, contato e menu; a seta do contato é omitida para preservar o texto. A navegação fixa reserva espaço nas âncoras, sem alterar a composição das seções.

## Construção óptica

- Uma superfície independente reúne sombra de contato, sombra difusa, borda especular mascarada, reflexo interno e uma reflexão larga de baixa intensidade.
- Um mapa de normais descreve a borda convexa de cada retângulo arredondado. `feDisplacementMap` desloca o backdrop nas bordas; o centro permanece neutro para não deformar texto. Não há ruído ou turbulência animada.
- A difusão central usa blur de 6–8px e saturação moderada; o painel de navegação usa 12px. Ela é independente da lente SVG para oferecer uma alternativa quando filtros SVG de backdrop não são renderizados pelo navegador.
- Reflexos respondem ao ponteiro fino com atualizações por `requestAnimationFrame`; não há loop de animação ocioso. O toque recebe apenas resposta de pressão.
- O cabeçalho e o menu flutuante escolhem tinta clara ou escura pela luminância da cor da seção em três pontos sob sua posição. Fotografias e cenários mistos recebem uma variante escura mais protetora, sem tentar adivinhar a luminância de seus pixels.

## Custo e acessibilidade

Mapas são gerados apenas ao mudar a dimensão, limitados a 512×160px e compartilhados por um cache de até 24 geometrias. O contraste é amostrado por um único listener passivo, com atualização limitada a cada 80ms. Controles dentro do cabeçalho reutilizam sua superfície e não adicionam outro blur.

Os controles continuam sendo links e botões semânticos; decorações têm `aria-hidden` e não recebem eventos. Foco, Escape, rótulos acessíveis e restauração de foco dos diálogos são preservados. `prefers-reduced-motion` remove resposta elástica e movimento dos reflexos. `prefers-reduced-transparency`, maior contraste e forced colors recebem superfícies legíveis sem filtros. Sem backdrop-filter, o sistema conserva cor, relevo e foco com preenchimentos sólidos.

A web não fornece o renderizador nativo da Apple. A refração SVG é um aprimoramento progressivo: sua aparência depende do navegador; a difusão, o relevo, o contraste e os controles funcionam de forma independente.

Referências: [Apple — Materials](https://developer.apple.com/design/human-interface-guidelines/materials), [Apple — Meet Liquid Glass](https://developer.apple.com/videos/play/wwdc2025/219/), [MDN — backdrop-filter](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/backdrop-filter), [MDN — feDisplacementMap](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/feDisplacementMap).
