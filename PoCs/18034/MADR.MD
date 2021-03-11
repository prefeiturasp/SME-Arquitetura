# Kong API Gateway

* Situação: Apresentado
* Contribuintes: Bruno Alevato
* Data: 

História Técnica: 35219

## Problema

Hoje temos a necessidade de expor algumas apis internas para terceiros assim como organizar os acessos. Para isso precisamos de uma solução de API Gateway.

## Requisitos

* Capacidade de controlar limite de requisições
* Capacidade de customização de comportamento
* Controle de acesso privado e publico
* Stack automatizada
* Solução OpenSource e ativa na comunidade

## Opções Consideradas

* [WSO2](https://wso2.com/)
* [Kong](https://konghq.com/)

## Decisão

Foi escolhido o Kong API como solução pois além de atender os requisitos ainda supri necessidades futuras que venhamos a ter.

## Prós e Contras

### WSO2

* Bom: Boa documentação
* Bom: Boa performance
* Ruim: Ferramenta extretamente pesada, nos testes foi detectado que a infraestrutura atual nossa não comporta
* Ruim: Customização muito complexa
* Ruim: Versão community não possui todos controles de acesso publico x privado

### Kong API

* Bom: Boa documentação
* Bom: Comunidade bem ativa
* Ótimo: Versão community possui mesmo backend da Enterprise, unica diferença é que não possui interface o que corrigimos utilizando uma também opensource da comunidade.
* Ótimo: Toda arquitetura é customizável com plugins
* Bom: Suporta alta volumetria
* Ruim/Neutro: Customização de novos plugins é em Lua e não temos staff atualmente para isso
* Ruim: Força padrões de segurança e W3C que é bom mas demanda uma adaptação da SME antes de implantar
