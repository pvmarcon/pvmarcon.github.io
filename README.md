# pvmarcon.github.io

Portfólio e blog técnico focado em **DevOps & Java Development**, construído em HTML/CSS/JS puro, com navegação em abas (`home`, `about`, `writing`), arte ASCII sombreada do Tux no background, suporte bilíngue (**PT-BR / EN**) e deploy contínuo via **GitHub Actions**.

## Estrutura

- **`home` (`#/`)**: apresentação concisa e direta com foco e interesses (`homelab`, `música`, `arquitetura de software`, `linux`).
- **`about` (`#/about`)**: perfil técnico aprofundado, princípios de engenharia, matriz de stack em 4 camadas e os 5 projetos curados do GitHub (`RotaSegura`, `cam`, `cabeleleila`, `MoodleTracker`, `axis`).
- **`writing` (`#/writing`)**: blog estático alimentado por arquivos Markdown em `posts/`, com filtro por tags e leitura bilíngue (`PT` / `EN`).

## Como publicar um novo artigo no blog (`writing`)

1. Crie os arquivos `posts/<slug>.pt.md` e `posts/<slug>.en.md`.
2. Registre o post no array `POSTS` em [`js/data.js`](./js/data.js) com `slug`, `publishedAt`, `tags`, `title` e `summary`.
3. Faça `git push origin main` — o GitHub Actions valida todos os arquivos automaticamente e publica em `https://pvmarcon.github.io/`.

## Rodando e validando localmente

```bash
# Validar sintaxe, HTML, assets, traduções PT/EN e arquivos .md do blog
node scripts/validate.mjs

# Subir servidor local para pré-visualizar
python3 -m http.server 8080
```
