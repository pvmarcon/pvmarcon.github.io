# pvmarcon.github.io

Portfólio pessoal focado em **DevOps & Java Development**, construído em HTML/CSS/JS puro, com estética dark minimalista, arte ASCII do Tux (Linux) no background, suporte bilíngue (**PT-BR / EN**) e deploy contínuo via **GitHub Actions**.

## Destaques

- **Curadoria focada em DevOps & Java:** `RotaSegura`, `cam`, `cabeleleila`, `MoodleTracker` e `axis`.
- **Arquitetura em camadas:** Linux & Sistemas, Java & Backend, Containers & CI/CD e Dados/Mensageria/Observabilidade.
- **Identidade Linux:** arte ASCII do Tux integrada ao background da página.
- **Deploy automatizado:** qualquer `push` na branch `main` executa `node scripts/validate.mjs` e publica automaticamente em `https://pvmarcon.github.io/`.

## Como personalizar seus dados

Edite [`js/data.js`](./js/data.js):

- **`PROFILE.links`**: adicione seu `linkedin` e `email` (`mailto:...`).
- **`PROFILE.experiences`**: adicione experiências anteriores (`past: true` aplica texto riscado) e atuais.
- **`PROJECTS`**: adicione ou reordene projetos em destaque.

## Rodando e validando localmente

```bash
# Validar sintaxe, HTML, assets e traduções PT/EN (mesmo check do CI)
node scripts/validate.mjs

# Subir servidor local para pré-visualizar
python3 -m http.server 8080
```
