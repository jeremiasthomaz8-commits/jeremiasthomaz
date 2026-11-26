# Jeremias Thomaz — Portfólio

Portfólio one-page em português, com Next.js App Router, TypeScript e Motion. Tipografia Geist local, exportação estática e imagens WebP locais. Sem dependências de banco de dados, formulário externo, API ou variáveis secretas.

## Executar

```powershell
npm ci
npm run dev
```

Abra http://127.0.0.1:3000. O Node.js deve ser 20.9 ou mais recente.

## Produção

```powershell
npm run typecheck
npm run build
npm run preview
```

O build exporta `out/`. Publique **o conteúdo dessa pasta** em qualquer hospedagem estática, incluindo a hospedagem atual. Não envie `node_modules` ou `.next`. O comando `preview` serve o build, sem depender do servidor Next.js. O site de produção atual não foi alterado.

## Atualizar conteúdo

Edite `src/content/portfolio.ts`:

- `site`: contatos, redes, metadados e showreel opcional. Use `null` para ocultar um contato não confirmado. WhatsApp recebe apenas dígitos, incluindo o código do país.
- `projects`: nome, categoria, descrição, disciplinas e imagens. O campo `year` é opcional; use apenas datas conhecidas. Para alterar a imagem, adicione o arquivo em `public/images/`.
- `services`: os cinco serviços, descrições e prévias.
- `testimonials`: depoimentos transcritos do portfólio anterior, com suas respectivas marcas.
- `tools`: ferramentas do processo.

Tokens visuais, proporções, breakpoints e movimento estão em `src/app/globals.css`. Componentes separados em `src/components/`. Metadados em `src/app/layout.tsx`; canonical e sitemap apontam ao domínio pessoal já existente. Ao publicar em outro domínio definitivo, atualize esses endereços.

O logo do cabeçalho e do rodapé usa `public/images/jeremias-logo.svg` (Logo 02, branco), fornecido pelo usuário em novembro de 2026. O SVG original mantém transparência, cores e formas; `BrandLogo` controla sua apresentação responsiva. O símbolo vermelho (Ícone 01) está em `public/favicon.svg`, e o branco (Ícone 02) em `public/images/jeremias-symbol.svg`. `node scripts/prepare-social.mjs` gera o favicon PNG e o ícone de dispositivo a partir desses símbolos.

O material Liquid Glass da navegação e dos controles está em `src/components/liquid-glass.tsx`, `src/lib/glass-optics.ts` e `src/app/liquid-glass.css`. A [documentação do material](docs/LIQUID_GLASS.md) registra as camadas ópticas, os limites de desempenho e as alternativas de acessibilidade. `npm run verify:glass` verifica a geometria da lente e a classificação de contraste sem dependências adicionais de teste.

## Referência e origem

O [estudo da referência](docs/DESIGN.md) registra fontes, medidas, cores, interação e decisões. A referência visual é https://mattis.framer.website/. Conteúdo e imagens são do portfólio existente https://www.jeremiasthomaz.com/, consultado no navegador. Nenhum código, marca, assinatura ou imagem da referência foi reutilizado.

Os seis cases usam as imagens de 1080×1080 pixels fornecidas pelo usuário, convertidas para WebP sem redimensionamento. As marcas Leatto, Sajotur e Konekta usam compressão sem perdas; as demais usam qualidade 94. A correspondência é 01 = Design 360, 02 = Leatto, 03 = Sajotur, 04 = Konekta, 05 = Naturalle e 06 = Mês Portal. Para importar novamente os arquivos, execute `node scripts/import-case-images.mjs "D:/07. Site/CASES"`. Não foi encontrado um vídeo de showreel nem um Instagram confirmado; esses campos estão preparados e desativados. Nenhum projeto, resultado ou depoimento foi inventado.

## Acessibilidade e movimento

- Conteúdo renderizado no HTML, legível antes do JavaScript.
- Âncoras nativas, navegação por teclado, skip link e foco visível.
- Diálogos nativos, Escape, setas para os projetos e restauração de foco.
- Serviços com `details/summary`, operáveis por teclado e utilizáveis sem JavaScript.
- Preferência `prefers-reduced-motion`: retira parallax, movimento de entrada, loops e fixação dos projetos.
- Controle no rodapé para pausar os textos em movimento.
- Sem rolagem capturada ou biblioteca de smooth scrolling.

Veja `docs/VALIDATION.md` para os testes executados e as limitações.
