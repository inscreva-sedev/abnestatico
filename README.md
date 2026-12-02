# ABN Static — Versão Simplificada (Single-Page Estática)

Clone estático e leve da plataforma **AfroBiz Network (ABN)** sem base de dados, sem APIs, sem autenticação e sem dashboard administrativo. Configurado com Next.js Static Export (`output: "export"`).

## Estrutura Principal

- `src/app/page.tsx` — Página única com todas as secções (`#inicio`, `#missao`, `#mensagem-presidente`, `#programas`, `#marketplace`, `#oportunidades`, `#eventos`, `#cursos`, `#especialistas`, `#artigos`, `#equipa`, `#representacoes`, `#parceiros`, `#impacto`, `#contacto`).
- `src/data/staticData.ts` — Ficheiro único com todos os textos, programas, serviços, eventos, cursos, equipa, especialistas, parceiros e contactos para edição rápida.
- `src/lib/translations.ts` — Traduções (`pt`, `en`, `fr`).
- `public/` — Imagens e logótipos estáticos.

## Como Executar e Gerar Build Estático

```bash
npm install
npm run dev     # Desenvolvimento local
npm run build   # Gera a pasta estática final em /out
```

A pasta `out/` gerada pelo `npm run build` contém apenas HTML, CSS, JS e imagens estáticas — pronta para publicar diretamente na Vercel, Netlify, Cloudflare Pages, GitHub Pages ou cPanel.
