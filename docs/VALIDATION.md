# Validação — 16 de outubro de 2026

Experiência verificada: visitante conhece o designer, navega pelas seções, explora trabalhos e seus detalhes, consulta serviços e depoimentos e encontra os contatos profissionais.

## Verificações executadas

| Área | Resultado e evidência |
| --- | --- |
| TypeScript | `npm run typecheck` passou. O build final também passou pela checagem TypeScript integrada. |
| Produção | `npm run build` passou; página inicial e 404 exportadas em `out/`. |
| Arquivos | `npm run verify` passou: 20 referências locais de assets, seis âncoras, um h1, idioma pt-BR, metadados e arquivos de publicação. |
| Servidor | Servidor de desenvolvimento respondeu HTTP 200. Exportação final também foi aberta e utilizada no navegador com o servidor estático. |
| Desktop | Inspeção visual em 1440×960; fonte Geist, grade, abertura, transição laranja, apresentação dos projetos, serviços e contato comparados à referência. |
| Responsividade | 320×740, 390×844, 768×1024 e 1440×960. `scrollWidth` igual a `clientWidth` nos quatro tamanhos: sem rolagem horizontal. |
| Imagens | Nenhuma imagem carregada retornou dimensão natural zero. Assets locais verificados no export. |
| Âncoras | Todos os links internos apontam a IDs existentes. Sobre, Projetos, Serviços e Contato utilizados no navegador. |
| Projetos | Naturalle aberto; navegação para Design 360; fechamento com Escape; foco restaurado a “Ver projeto Naturalle”; bloqueio de rolagem liberado. Teste repetido no build final. Modal também inspecionado em 390px. |
| Menu | Menu mobile e menu fixo abertos; navegação para Projetos e Serviços; diálogo fechado corretamente. |
| Serviços | Motion Design aberto; Identidade Visual fechou automaticamente. Estado observado nos elementos `details`. |
| Depoimentos | Botão de próximo depoimento exibiu o texto de Naturalle e a atribuição correta. Sem rotação automática. |
| Pausa | Controle do rodapé mudou `animation-play-state` de `running` para `paused` e de volta para `running`. |
| Teclado | Escape e restauração de foco nos projetos; Tab após recarregar alcançou “Pular para o conteúdo”, com outline visível. |
| Contatos | URLs de WhatsApp e e-mail conferidas com o portfólio anterior; link Behance fornecido no briefing. Nenhuma mensagem enviada. |
| Console | Nenhum erro ou aviso na sessão do build final. Aviso de Image/fill durante desenvolvimento corrigido com um contêiner posicionado explicitamente. |
| Conteúdo | Seis trabalhos, cinco serviços, sete ferramentas, 5+ anos e 500+ clientes; sem datas de projetos ou resultados inventados. |
| Fontes | Geist local, SIL Open Font License incluída em `public/fonts/OFL.txt` e no pacote estático. |
| Imagens fornecidas | Seis imagens PNG de 1080×1080 importadas como WebP. Todos os seis cases foram percorridos no diálogo e confirmados com dimensões naturais de 1080×1080, sem erros no console. O contêiner do detalhe foi ajustado para manter a imagem inteira visível. |
| Logo fornecido | Logo transparente original de 1844×1888 aplicado ao cabeçalho e ao rodapé, com SHA-256 idêntico ao arquivo enviado. Favicon e ícone de dispositivo derivados do mesmo arquivo. Proporções verificadas no desktop e em 390px; sem overflow ou avisos no console. |
| Ícone da hero | Caractere Unicode substituído por SVG para impedir sua apresentação como emoji no celular. Em 390×844, confirmado como SVG decorativo de 30×30px com traço laranja `rgb(255, 69, 0)`, sem overflow horizontal. Captura em `artifacts/icone-mobile-corrigido.jpg`. Build e verificação da exportação passaram após a alteração. |

## Limites e itens para melhorar

- `prefers-reduced-motion` implementado e revisado no código, incluindo conteúdo visível, remoção de transformações, loops, suavização e fixação. O controle de navegador disponível não permite emular essa preferência; não foi feita uma validação visual com a preferência do sistema alterada. O controle manual de pausa foi testado.
- Não foi realizado teste com leitor de tela real nem em aparelhos físicos; foram usados os breakpoints do navegador.
- As miniaturas anteriores foram substituídas pelas seis imagens 1080×1080px fornecidas pelo usuário em `D:/07. Site/CASES`. Os arquivos foram convertidos para WebP preservando suas dimensões. Não houve geração, redesenho ou invenção de trabalhos.
- Nenhum vídeo de showreel ou Instagram confirmado foi encontrado. Campos preparados, sem links fictícios. A introdução visual usa projetos reais.
- Não há formulário de envio nem backend. Contato funciona por links diretos; disponibilidade e resposta dos destinatários não foram testadas mediante envio de mensagens.
- Publicação no Sites não concluída: a criação retornou `slug 'jeremias-thomaz-portfolio' is already in use`. Nenhuma identidade de novo Site foi retornada. Os Sites anteriores e o domínio pessoal não foram alterados. O conteúdo de `out/` está pronto para publicação em hospedagem estática.

Capturas locais: `artifacts/desktop.jpg` e `artifacts/mobile.jpg`. O [estudo da referência](DESIGN.md) registra os elementos observados antes da implementação.

## Atualização do logo — 26 de novembro de 2026

- Aplicado o SVG branco original `Logo 02.svg` ao cabeçalho e ao rodapé. O favicon usa o símbolo vermelho `Ícone 01.svg`; o ícone de dispositivo deriva do símbolo branco `Ícone 02.svg`. Os três SVGs copiados têm SHA-256 idêntico aos arquivos fornecidos.
- Conferido o cabeçalho no desktop e nas larguras efetivas de 320 e 390px no navegador. SVG carregado, proporções preservadas e nenhuma sobreposição com o contato ou o menu. Em até 360px, removida a seta do botão de contato para manter “Vamos conversar” em uma linha completa. `scrollWidth` e `clientWidth` permaneceram iguais.
- Confirmados o carregamento e as dimensões do logo do rodapé pelo DOM: 150×50px no desktop e 144×48px no mobile. Favicon PNG de 64×64px, SVG e Apple Touch Icon de 180×180px atualizados; referências de metadados conferidas.
- `npm run build` e `npm run verify` passaram, com 21 assets locais verificados. Nenhum erro ou aviso no console da prévia. Captura do cabeçalho mobile: `artifacts/novo-logo-mobile.jpg`. Sem teste em aparelho físico.
- O build informou uma vulnerabilidade conhecida na versão instalada do Next.js e recomendou atualização de segurança. A compilação passou após a repetição solicitada pelo próprio CLI. Dependências não foram alteradas nesta troca de logo.

## Liquid Glass — 26 de novembro de 2026

- Implementado material reutilizável no cabeçalho fixo em cápsula, menu expandido, controle flutuante, CTAs, chamadas de projetos e controles dos diálogos/depoimentos. Layout editorial, imagens, logo, textos e cores da marca preservados.
- `npm run build`, TypeScript integrado e `npm run verify` passaram; 21 assets locais verificados. `npm run verify:glass` confirma centro sem deslocamento, bordas convexas simétricas, amostragem para dentro da lente, pixels opacos, limite de textura e classificação das cores preta, papel e laranja.
- Inspeção visual no desktop e em larguras efetivas de 320 e 390px. Sem overflow ou sobreposição no cabeçalho; contato completo em uma linha e menu com alvo de 44×44px. Menu mobile aberto e fechado, sem overflow interno horizontal.
- Confirmados filtro SVG de backdrop, mapas PNG gerados por geometria, difusão independente de 6–8px e mapa do menu criado ao abri-lo. Movimento do ponteiro alterou as coordenadas do reflexo. Fundos claros ativaram tinta escura; fotografia sobre laranja ativou a variante escura protetora.
- Foco de teclado no CTA confirmado com `:focus-visible` e contorno branco. Menu fechado com Escape e foco restaurado ao acionador. Diálogo Naturalle aberto, próximo projeto exibiu Design 360, controles de vidro carregaram mapas e mantiveram tinta escura; Escape restaurou foco ao projeto. Nenhum erro ou aviso no console da prévia final.
- As preferências de movimento reduzido, transparência reduzida, maior contraste, forced colors e ausência de backdrop-filter têm alternativas explícitas revisadas no CSS. Não houve emulação dessas preferências nem teste em Safari, Firefox ou aparelhos físicos; a inspeção visual foi feita no navegador integrado.
- A API de captura retornou quadro vazio na rolagem profunda até Contato, também observado antes desta alteração. Nessa seção, foram confirmados pelo DOM o botão, suas dimensões e as camadas de material; não foi possível concluir uma inspeção visual pela captura. A navegação e os diálogos puderam ser inspecionados normalmente.
- Capturas: `artifacts/liquid-glass-desktop.jpg`, `artifacts/liquid-glass-mobile.jpg` e `artifacts/liquid-glass-menu.jpg`. A [documentação do sistema](LIQUID_GLASS.md) registra decisões e compatibilidade progressiva. O alerta de segurança preexistente do Next.js permanece pendente; dependências não foram alteradas.
