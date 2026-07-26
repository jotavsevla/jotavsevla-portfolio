# Portfólio · João Victor Araújo

Portfólio bilíngue sobre desenvolvimento backend, automação, bancos relacionais, testes e infraestrutura de entrega.

**Site:** [portfolio.jvapa.com.br](https://portfolio.jvapa.com.br/)

**Perfil:** [github.com/jotavsevla](https://github.com/jotavsevla)

## Objetivo

O site foi construído para apresentar projetos como evidências de engenharia, não como uma lista automática de tecnologias. Cada case explicita:

- o problema e o recorte do projeto;
- as decisões técnicas demonstradas;
- a relação entre produto privado, protótipo público e repositórios auxiliares;
- links verificáveis para código, documentação ou demonstração.

O inventário completo e a decisão editorial de cada repositório estão em [`docs/PROJECT_CATALOG.md`](docs/PROJECT_CATALOG.md).

## Projetos correlacionados

| Case no portfólio | Evidência no GitHub | Relação |
| --- | --- | --- |
| Água Viva OOP | [`aguaVIVA`](https://github.com/jotavsevla/aguaVIVA) | O produto Java/Python atual é privado; o repositório público é o protótipo anterior em Next.js e PostgreSQL. |
| CVRP Solver — Metaheurísticas | [`tec_heuristica`](https://github.com/jotavsevla/tec_heuristica) | Implementações de Physarum, Algoritmo Genético, busca local e Tabu Search em C++17. |
| Algoritmos & Estruturas de Dados | [`algoritmos_e_estrutura_de_dados_em_C`](https://github.com/jotavsevla/algoritmos_e_estrutura_de_dados_em_C) | Laboratórios em C sobre estruturas encadeadas, backtracking, paralelismo, mochila e hashing. |
| OSA — Sistemas de Arquivos | [`OSA-projects`](https://github.com/jotavsevla/OSA-projects) | Hub auditado que conecta packing, arquivo binário, BST, Árvore B e recuperação de informação; o mapa corrige descrições históricas dos LAB05/LAB07. |
| TBO — Busca e Ordenação | [`tbo`](https://github.com/jotavsevla/tbo) | Projetos aplicados de busca, correção ortográfica, árvores, hash e análise de ordenação. |
| Retinopatia Diabética — IC | [`projetoIC`](https://github.com/jotavsevla/projetoIC) | Notebook de pesquisa com MLP, ResNet50, processamento de imagens e métricas de classificação. |
| Portfólio | [`jotavsevla-portfolio`](https://github.com/jotavsevla/jotavsevla-portfolio) | O próprio site, seu conteúdo bilíngue, sistema visual e documentação semântica. |

## Arquitetura

- React 19, TypeScript e Vite;
- conteúdo bilíngue tipado em `src/i18n/locales`;
- CSS próprio, responsivo e compatível com `prefers-reduced-motion`;
- navegação por teclado e drawers de projeto acessíveis;
- metadados Open Graph, X/Twitter, URL canônica e JSON-LD;
- Vitest, Testing Library e Playwright.

## Fonte de verdade do conteúdo

O campo `code` identifica o case internamente; ele não é usado para fabricar uma URL do GitHub. Cada projeto declara explicitamente:

- `source`: o que é público, privado ou relacionado;
- `links`: URLs verificadas de repositório, documentação ou demo;
- `bullets`: capacidades demonstradas pelo projeto.

Essa separação evita links 404 e impede que características do produto privado sejam atribuídas ao protótipo público.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Verificação

```bash
npm run lint
npm run test
npm run build
npm run test:e2e
```

## Deploy

O build de produção gera `dist/`.

- comando de build: `npm run build`;
- diretório de saída: `dist`;
- domínio canônico: `https://portfolio.jvapa.com.br/`.

## Manutenção editorial

Ao incluir um projeto:

1. confirme que o repositório e a branch existem;
2. diferencie produto atual, protótipo e material acadêmico;
3. descreva resultado e decisão, não só a stack;
4. adicione links explícitos em português e inglês;
5. atualize o catálogo e os dados estruturados quando o projeto for público e selecionado;
6. valide lint, build e o fluxo de abertura do drawer.
