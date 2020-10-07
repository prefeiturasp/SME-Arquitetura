# SME-Arquitetura

## Seções

[Tasks, Estudos e Evoluções](Tasks)

[PoCs: Testes de idéias ou viabilidade de produtos](PoCs)

[Labs: Testes de idéias ou estudos adicionais fora da sprint](Labs)

[Docs: Documentações da Arquitetura e de ferramentas úteis](Docs)

## Padrões de branchs

As branchs deste repositório saem sempre da master, por não possuir um ciclo de entrega normal, e possui o seguinte padrão:

`poc/numero-da-estoria` Para PoCs acordada com a SME e que já possuem uma estória definida

`poc/nome-produto` Para PoCs que ainda não foram aprovadas ou propostas

`labs/nome-produto` Para testes de novas idéias ou tecnologias que não estão em uso. Normalmente feita fora do horário

`story/numero-da-estoria` Para tasks/estórias já definidas e no backlog da arquitetura

`docs/nome-documento` Para documentação sobre arquitetura ou informações gerais dos projetos, e infraestrutra, da SME


## Estrutura de pastas

* Root (Esta pasta)
  * Docs - Documentações
    * Subpasta - Grupo da documentação, e.x: Network: armazena documentações sobre a rede da SME
  * Labs - Laboratorio de estudo
    * Subpasta - Pasta do teste específico, 1 para cada teste efetuado
  * PoCs - PoCs solicitadas ou propostas
    * Subpasta - Numero da estoria ou nome do produto
  * Tasks - Tarefas/Estorias no backlog da arquitetura
    * Subpasta - Numero da estoria/task

## Critérios de Entrega

Todas alterações devem ser documentadas e necessitam de ao menos um `README.md` na pasta raiz da task ou poc contendo um modelo de [MADR](https://github.com/adr/madr) e instruções de uso dos artefatos gerados.
No caso de PoCs e Labs é recomendado criar um `docker-compose` pronto para subir.
