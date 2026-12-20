# pvmarcon.github.io

Portfólio pessoal focado em **DevOps & Java Development**, construído em HTML/CSS/JS puro (zero bloat), com estética dark minimalista inspirada em [lanjoni.dev](https://lanjoni.dev/), suporte bilíngue (**PT-BR / EN**), terminal Linux interativo e esteira de **CI/CD automatizada no GitHub Actions**.

## Destaques

- **Curadoria focada em DevOps & Java:** `RotaSegura`, `cam`, `cabeleleila`, `MoodleTracker` e `axis`.
- **Terminal Linux interativo:** comandos `help`, `neofetch`, `ls projects`, `cat <projeto>`, `cat stack.yml`, `cat pipeline.yml`, `lang pt|en`, `open <projeto>`, autocomplete com `Tab` e histórico com `↑`/`↓`.
- **Arquitetura em camadas:** Linux & Sistemas, Java & Backend, Containers & CI/CD e Dados/Mensageria/Observabilidade.
- **CI/CD sem deploy manual:** qualquer `push` na branch `main` executa `node scripts/validate.mjs` (validação de sintaxe JS, HTML semântico, assets locais e paridade PT/EN) e publica automaticamente em `https://pvmarcon.github.io/`.

## Como personalizar seus dados

Edite [`js/data.js`](./js/data.js):

- **`PROFILE.links`**: adicione seu `linkedin` e `email` (`mailto:...`).
- **`PROFILE.experiences`**: adicione experiências anteriores (`past: true` aplica o estilo riscado minimalista) e atuais.
- **`PROJECTS`**: adicione ou reordene projetos em destaque.

Depois de editar, basta fazer commit e `git push origin main` — o GitHub Actions valida e publica o site automaticamente em ~20 segundos.

## Rodando e validando localmente

```bash
# Validar sintaxe, HTML, assets e traduções PT/EN (mesmo check do CI)
node scripts/validate.mjs

# Subir servidor local para pré-visualizar
python3 -m http.server 8080
```
