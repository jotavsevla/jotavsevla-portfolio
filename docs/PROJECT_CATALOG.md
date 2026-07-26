# Catálogo semântico dos repositórios

Inventário revisado em 25 de julho de 2026 a partir dos repositórios públicos de [`jotavsevla`](https://github.com/jotavsevla).

Este documento define a função editorial de cada repositório. O objetivo é manter alinhados o perfil do GitHub, o website e as descrições dos projetos sem confundir estudo, protótipo, produto privado e trabalho concluído.

## Núcleo do portfólio

| Repositório | Descrição editorial | Uso recomendado |
| --- | --- | --- |
| [`jotavsevla-portfolio`](https://github.com/jotavsevla/jotavsevla-portfolio) | Portfólio bilíngue em React e TypeScript sobre backend, automação, TDD, bancos relacionais e CI/CD. | Fixar no perfil e usar como URL principal. |
| [`aguaVIVA`](https://github.com/jotavsevla/aguaVIVA) | Protótipo público do sistema Água Viva, com Next.js, PostgreSQL, migrations, Docker e testes Jest. É uma fundação anterior, não o código do produto Java/Python atual. | Manter como evidência pública relacionada ao case privado Água Viva OOP. |
| [`tec_heuristica`](https://github.com/jotavsevla/tec_heuristica) | Solver acadêmico de CVRP em C++17 com Physarum, Algoritmo Genético, busca local e Tabu Search, avaliado nas instâncias CMT. | Destacar como projeto de otimização e análise algorítmica. |
| [`OSA-projects`](https://github.com/jotavsevla/OSA-projects) | Hub auditado da disciplina de Organização de Sistemas de Arquivos que conecta packing, arquivo binário, BST, Árvore B e motor de busca. | Usar como porta de entrada; não duplicar seis cards no portfólio. |
| [`tbo`](https://github.com/jotavsevla/tbo) | Coleção em C++ de projetos de busca e ordenação: cinema, dicionário com corretor e comparação experimental de algoritmos. | Destacar como aplicação prática de estruturas clássicas. |
| [`algoritmos_e_estrutura_de_dados_em_C`](https://github.com/jotavsevla/algoritmos_e_estrutura_de_dados_em_C) | Laboratórios em C sobre listas, polinômios, backtracking, bitmasks, threads, mochila e tabelas hash. | Manter como evidência de fundamentos e gerenciamento de memória. |
| [`projetoIC`](https://github.com/jotavsevla/projetoIC) | Pesquisa de classificação de retinopatia diabética com MLP, transfer learning em ResNet50, OpenCV e métricas de classificação. | Destacar como projeto de pesquisa e machine learning aplicado. |

## Módulos correlacionados ao hub OSA

| Repositório | Papel no encadeamento |
| --- | --- |
| [`LAB04_osa`](https://github.com/jotavsevla/LAB04_osa) | Arquivo binário de livros com índice `id → offset` em uma BST em memória. |
| [`LAB05_osa`](https://github.com/jotavsevla/LAB05_osa) | Motor de busca com arquivo binário, índice primário e índice invertido. |
| [`LAB06_osa`](https://github.com/jotavsevla/LAB06_osa) | Árvore B de ordem configurável para indexação por chave e endereço. |
| [`LAB07_osa`](https://github.com/jotavsevla/LAB07_osa) | Segunda iteração/cópia da Árvore B; não contém o motor de busca atribuído por descrições antigas. |
| [`tpI_osa`](https://github.com/jotavsevla/tpI_osa) | Packing binário de registro de tamanho fixo. |
| [`tpII_osa`](https://github.com/jotavsevla/tpII_osa) | Registros variáveis por delimitador ou descritor de tamanho. |

O fluxo conceitual é:

`registro → packing → arquivo + offset → BST/Árvore B → índice primário/invertido → busca`

Essa correlação é mais valiosa para recrutamento do que apresentar cada laboratório como projeto independente.

## Projetos complementares

| Repositório | Descrição editorial | Decisão |
| --- | --- | --- |
| [`clone-tabnews`](https://github.com/jotavsevla/clone-tabnews) | Projeto de estudo full-stack com Next.js 13 e Jest, criado para integrar conhecimentos e serviços em um sistema de notícias. | Melhorar o README antes de promover; hoje a documentação pública contém apenas o título. |
| [`jijipatisserie`](https://github.com/jotavsevla/jijipatisserie) | Landing page estática para uma confeitaria, com catálogo visual e direcionamento para WhatsApp. | Manter como trabalho de frontend, fora do foco principal de backend. |
| [`trab-r-probabilidade`](https://github.com/jotavsevla/trab-r-probabilidade) | Análise em R sobre agricultura familiar e seus desafios. | Manter como trabalho acadêmico complementar de dados. |
| [`testes`](https://github.com/jotavsevla/testes) | Laboratório geral de exercícios em C. | Não fixar; nome e documentação são genéricos. |
| [`poo`](https://github.com/jotavsevla/poo) | Repositório declarado para exercícios de POO em Java, atualmente sem conteúdo público relevante. | Arquivar ou adicionar conteúdo e README antes de divulgar. |
| [`IFNMG-Monitoria`](https://github.com/jotavsevla/IFNMG-Monitoria) | Fork com códigos produzidos durante monitoria no IFNMG. | Manter como histórico, sem destaque principal. |
| [`jotavsevla`](https://github.com/jotavsevla/jotavsevla) | README do perfil profissional, com posicionamento backend/plataforma e projetos selecionados. | Alinhar periodicamente com este catálogo e com o website. |

## Seleção recomendada para o perfil

Seis repositórios representam melhor o posicionamento atual:

1. `jotavsevla-portfolio`;
2. `aguaVIVA`;
3. `tec_heuristica`;
4. `OSA-projects`;
5. `projetoIC`;
6. `tbo` ou `algoritmos_e_estrutura_de_dados_em_C`.

`tbo` mostra aplicações completas; `algoritmos_e_estrutura_de_dados_em_C` evidencia melhor os fundamentos. A escolha depende da vaga.

## Regras de documentação

- O título diz qual sistema ou problema foi trabalhado.
- A primeira frase registra objetivo, contexto e estado do projeto.
- A stack sustenta a história, mas não substitui resultado e decisão.
- Claims de desempenho devem apontar método, dataset ou relatório reproduzível.
- Projetos privados nunca recebem URL fabricada a partir de um identificador interno.
- Repositórios agregadores devem explicar e vincular seus módulos.
- READMEs precisam incluir estado, escopo, como executar, estrutura, decisões e limitações.
- Descrições do GitHub devem ser curtas, específicas e coerentes com o README.

## Resultado da auditoria de documentação

- `clone-tabnews` e `jijipatisserie` agora têm README com estado, arquitetura, execução e limitações;
- `poo` ganhou README inicial sem fingir conteúdo ainda inexistente;
- os seis módulos OSA têm documentação própria e o mapa do hub foi corrigido;
- LAB06/LAB07 registram defeitos conhecidos de propriedade de memória e invariantes antes de qualquer claim de uso;
- o endereço `jotavsevla-portfolio.vercel.app` permanece protegido; o domínio público canônico é `portfolio.jvapa.com.br`.
