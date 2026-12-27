# 3D Printing Club

Comunidade de impressão 3D do Dante Testa. Do primeiro filamento ao primeiro faturamento.

Site de dicas: https://dantetesta.github.io/3DPrintingClub

## O que é este repositório

Arquivo vivo do grupo 3D Printing Club no WhatsApp. Toda dica e todo artigo postados no grupo ficam salvos e catalogados aqui, para qualquer pessoa consultar, reler e aprender a qualquer momento.

## Rotina

- 3 imagens por dia com dicas úteis de impressão 3D em filamento, manhã, tarde e noite, seguindo a trilha do iniciante ao profissional, sem repetir tema já catalogado.
- 1 artigo por dia sobre o universo 3D: tecnologia, mercado, materiais, modelagem, negócios e tendências.
- Em 2026-12-27 o grupo começou com as 10 dicas principais da trilha inicial. A partir de 2026-12-28 vale a rotina de 3 dicas mais 1 artigo por dia.

## Estrutura

- `docs/` site publicado no GitHub Pages, HTML, CSS e JS puro, com busca e filtro por tema.
- `docs/dicas/NNN-slug/` uma pasta por dica, com `index.html` do artigo ilustrado, `arte.svg` da imagem postada e `meta.json` com título, tema, palavras-chave e data.
- `docs/artigos/AAAA-MM-DD-slug/` artigos diários do universo 3D, mesma organização.
- `catalogo.json` e `catalogo.md` índice consultável de tudo que já foi postado.
- `docs/catalogo.json` cópia do catálogo servida ao site para busca e filtros.

## Regra de links no grupo

No grupo do WhatsApp, postar somente links das páginas HTML publicadas do site, conferidas respondendo 200 antes da postagem. Nunca postar link de arquivo do repositório, blob do GitHub, catálogo ou caminho interno como link de leitura para os membros. Se a página ainda não responder 200, segurar o link e postar sem link quebrado ou aguardar a publicação.

## Regra de repostagem

Se um membro pedir no grupo um tema já ensinado, consulte o catálogo pelas palavras-chave e reposte a arte correspondente, em vez de gerar uma nova sobre o mesmo tema. Limite: no máximo 3 repostagens por dia, somando manhã, tarde e noite. Cada repostagem é registrada no campo `repostagens` do `meta.json` da dica.

## Como adicionar uma dica nova

1. Confira o catálogo para não repetir tema.
2. Crie a pasta `docs/dicas/NNN-slug/` com o próximo número sequencial.
3. Gere a arte quadrada legível, o artigo ilustrado e o `meta.json`.
4. Atualize `catalogo.json`, `catalogo.md` e `docs/catalogo.json`.
5. Poste no grupo com legenda curta e link da página da dica.

## Administradores do grupo

Dante Testa, Eric Bomfim e Fernando Lisboa.
