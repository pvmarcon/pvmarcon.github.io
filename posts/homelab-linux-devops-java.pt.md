Ler sobre redes, containers, volumes e monitoramento ajuda — mas nada substitui subir serviços reais em uma máquina Linux própria, quebrar a configuração às 23h e investigar logs até tudo voltar a ficar de pé.

## O homelab como laboratório de arquitetura

Manter serviços self-hosted em casa muda a forma como você escreve código backend, inclusive em **Java e Spring Boot**:

- **Configuração externa vira hábito:** variáveis de ambiente, perfis de execução e segredos fora do repositório deixam de ser teoria.
- **Limites de recursos importam:** rodar containers lado a lado ensina a respeitar memória (heap da JVM, conexões de pool no PostgreSQL, políticas de restart).
- **Observabilidade ganha propósito:** logs estruturados, dashboards no Grafana e métricas de saúde deixam de ser enfeite quando você realmente depende deles para diagnosticar um serviço.

## Meu checklist mínimo para qualquer serviço self-hosted

Antes de considerar um projeto pronto para rodar no meu ambiente Linux, tento responder quatro perguntas:

1. Sobe com um único `docker compose up -d` sem passos manuais ocultos?
2. Os dados persistentes estão isolados em volumes claros e fáceis de fazer backup?
3. Existe uma forma óbvia de ver logs e saber se o serviço está saudável?
4. O build e os testes rodam automaticamente em CI sem depender da minha máquina local?

> Um bom homelab não precisa de um rack caro — um único nó Linux bem organizado já ensina mais sobre operação do que dezenas de slides.
