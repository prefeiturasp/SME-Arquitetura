# Exportação de XLSX a partir de uma lista de dados

* Situação: Proposto
* Contribuintes: Bruno Alevato
* Data: 

História Técnica: 18689

## Problema

Possuimos uma necessidade de exportação de dados para o formato XLSX que seja de fácil implementação, uso, suporte o framework .netcore 2+ e não dependa de softwares terceirizados ou de licensa proprietária.

## Requisitos

* Capacidade de gerar um arquivo XLSX
* Não depender de software externo
* Ser OpenSource e com comunidade ativa
* Multiplataforma

## Opções Consideradas

* [ClosedXML](https://github.com/ClosedXML/ClosedXML)
* [SpreadSheetLight](https://spreadsheetlight.com/)
* [EPPlus](https://github.com/JanKallman/EPPlus)

## Decisão

Foi escolhida a library ClosedXML pois se mostrou bem documentada, de fácil utilização, não possui dependências externas e possui a comunidade ativa (último commit a 10horas antes da publicação deste documento) completando todos os requisitos decisivos para escolha.

## Prós e Contras

### ClosedXML

* Bom: Boa documentação
* Bom: Boa performance
* Neutro: Não possui suporte a gráficos
* Ruim: Não suporta toda a especificação do OpenXML

### SpreadSheetLight

* Bom: Boa documentação
* Bom: Possui suporte a gráficos
* Ruim: Suporta apenas a especificação 2 e anteriores do OpenXML, o que limita a exportação para excel acima de 2003
* Ruim: Última atualização foi em 2013

### EPPlus

* Bom: Suporta gráficos
* Bom: Boa performance usando IDictionary
* Ruim: Projeto arquivado
* Ruim: Documentação escassa
* Ruim: Uso complexo para demandas simples visto que foi construida para atender relatórios mais complexos com imagens, gráficos e com validação de dados

