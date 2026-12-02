# no Tacho · Cozinha Portuguesa

Site do **no Tacho** (Rua da Moeda, 20, 3000-282 Coimbra). React 18 + Vite + TypeScript + Tailwind CSS + Framer Motion.

Design com secções escuras e creme alternadas, cartões arredondados, botões em pílula e o dourado do logótipo; fontes **DM Serif Display** (títulos) e **Inter** (texto). Página inicial: barra de topo, menu com o logótipo ao centro, vídeo promocional em ecrã inteiro (`public/videos/hero-desktop.mp4` e `hero-mobile.mp4`, gerados por `scripts/build_hero_video.sh` a partir das fotos dos vídeos do restaurante), mosaico de pratos, carta em duas colunas com foto ao centro, faixa animada, serviços, Fim de semana do Cozido, galeria, reservas por WhatsApp, vídeos e crítica do @prato.aprato, novidades, faixa do Instagram e rodapé com subscrição. Componentes em `src/components/home/`.

## Começar

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + build de produção em dist/
npm run preview    # serve o build em http://localhost:4173
```

Duas páginas: a inicial (`index.html`) e o menu completo em `/menu/` (vista **Cartões** ou **Cardápio**, pesquisa, imprimir/PDF). O build gera `sitemap.xml`, `robots.txt`, meta tags/Open Graph e o JSON-LD `Restaurant` a partir de `src/content` (ver `seo.plugin.ts`).

## Editar conteúdo

Todo o conteúdo está em `src/content/`:

| Ficheiro | O quê |
| --- | --- |
| `restaurant.ts` | Nome, morada, telefone/WhatsApp, Instagram, horário, domínio |
| `menu.ts` | Carta: Entradas & Petiscos, Sopas, Charcutaria, Carnes, Peixe & Bacalhau, Tachos & Arrozes, Sobremesas, Vinhos. Preço em euros; sem preço = "Consultar" |
| `photos.ts` | Catálogo de fotos |
| `home.ts` | Slides do hero, pilares da casa, mosaico, carta da página inicial, serviços, Cozido, galeria, faixa do Instagram, novidades, vídeos e crítica |

## Fotos e vídeos

- As fotos vêm do Instagram @no_tacho (capturas de ecrã em `assets/instagram/` e vídeos em `assets/videos/`). Foram recortadas **sem a interface do Instagram nem a marca @no_tacho**:
  - `scripts/crop_sources.py` recorta capturas e fotogramas dos vídeos para `assets/cropped/`.
  - `scripts/build_media.py` gera `public/images/dishes/*` (512/1024 px, WebP + JPG; capas 16:9 em 800/1440 px) e o logótipo em `public/images/brand/`.
- `public/videos/no-tacho-reel.mp4`: vídeo novo feito com as fotos limpas (os vídeos 1 e 3 enviados eram slideshows com a marca do Instagram por cima).
- `public/videos/prato-aprato.mp4`: vídeo do @prato.aprato, com a marca do Instagram apagada nos momentos em que aparece (`scripts/prato-aprato-delogo.txt`) e sem o ecrã final. **Pedir autorização ao @prato.aprato antes de publicar.**
- As capturas têm no máximo 720 px de largura: as fotos originais do restaurante ficariam mais nítidas. Basta substituir os ficheiros em `assets/cropped/` e correr `python3 scripts/build_media.py`.

## Por confirmar com o restaurante

- **Telefone**: `+351 911 925 961` vem de um guia de Coimbra. O cartaz do pop-up no Somm (abril) indicava `932 858 267`. Confirmar o número de reservas (também usado no WhatsApp).
- **Horário**: terça a sábado, 12:30–15:00 e 19:00–22:00 (LifeCooler). Os fins de semana do Cozido incluem domingo: confirmar se abrem ao domingo.
- **Preços**: só estão os que apareceram publicados: croquetes 8 €, filete de sardinha 19 €, alcatra de novilho 23,50 € (vídeo do @prato.aprato), e tártaro de carapau 10,50 €, salada de polvo 10,50 €, salada de bacalhau 11 €, perdiz 11 €, pudim de gemas 6,50 € (menu do pop-up de abril). Os restantes mostram "Consultar".
- **Nomes de pratos deduzidos das fotos**: "Arroz de Fumeiro no Tacho", "Tacho de Barro à Moda Antiga", "Bacalhau da Casa", "Sopa do Dia", "Salada da Casa". Confirmar os nomes reais e a carta completa.
- **Domínio**: o site está em https://no-tacho.vercel.app (Vercel, projeto `no-tacho`, publica sozinho a cada push). Se comprar um domínio, atualizar `siteUrl` em `restaurant.ts`.
- **Facebook**: adicionar o link em `socials` se existir.
