# Site da MMindex

Site estático (HTML + CSS), pronto para o GitHub Pages.

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | Landing page |
| `privacidade.html` | Política de privacidade do app (link exigido pela Play Store e pelo AdMob) |
| `marca.html` | Guia de identidade visual |
| `config.js` | **Contatos** (Instagram, WhatsApp, e-mail). Edite só aqui. |
| `logo.svg`, `logo-mark.svg` | Logotipo e símbolo |
| `app-ads.txt` | Autorização de anúncios do AdMob (preencher depois) |

## Publicar no GitHub Pages

1. Crie um repositório chamado **exatamente** `mmindexdev-creator.github.io` (público).
   Isso é importante: o AdMob procura o `app-ads.txt` na raiz do domínio,
   e só o repositório com esse nome fica em `https://mmindexdev-creator.github.io/`.
2. Envie **os 9 arquivos** desta pasta para a raiz do repositório
   (no site: *Add file › Upload files*, selecione todos com Ctrl+A e arraste).
   Todos ficam soltos, sem subpasta: index.html, privacidade.html, marca.html,
   styles.css, config.js, logo.svg, logo-mark.svg, app-ads.txt, README.md.
3. Em *Settings › Pages*, escolha *Deploy from a branch*, branch `main`, pasta `/ (root)`.
4. Em 1–2 minutos o site abre em `https://mmindexdev-creator.github.io/`.

## Depois de publicar

- Na Play Console, use `https://mmindexdev-creator.github.io/privacidade.html` como política de privacidade
  e `https://mmindexdev-creator.github.io` como site do desenvolvedor.
- Quando tiver o ID de editor do AdMob, edite o `app-ads.txt`.
- Domínio próprio (ex.: mmindex.com.br) pode ser ligado depois em *Settings › Pages › Custom domain*.
