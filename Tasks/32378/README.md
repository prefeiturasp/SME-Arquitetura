# Integração Google Classroom

* Situação: Proposto
* Contribuintes: Bruno Alevato
* Data: 04-02-2021

História Técnica: 32378

## Problema

Possuimos a necessidade de integrar professores, alunos e turmas ao Google Classroom.

## Requisitos

* Sincronizar todos professores, alunos e turmas ativos
* Não depender de software externo
* Ser OpenSource e de domínio da SME
* Ter controle de execução (horário e limite)
* Usar tecnologias que a equipe SGP possa dar manutenção

## Opções Consideradas

* [ApiPepe](http://git.sme.prefeitura.sp.gov.br/giusepper11/sme-gclass-api)
* Desenvolver uma API

## Decisão

Foi decidido desenvolver uma API, visto que a API do Pepe não atende algumas necessidades, sendo elas:

* A API foi escrita em Python o que limita nossos staffs para manutenção
* A API serve como uma ponte apenas, não possuindo algumas regras de de/para que necessitamos para o SGP
* Não possui controle de limite de requisições, necessário para que não exceda o limite do Google Classroom ocasionando no bloqueio da conta
* A equipe do SGP já possui knowhow e experiência com construção de API de integração e com o conceito de Worker

### Fluxos Levantados

![Importação Google ClassRoom](importacao-Gclass.png?raw=true)

## Prós e Contras

### API Pepe

* Bom: Bem estruturada
* Ruim: Não temos devs python na equipe SGP
* Ruim: Não possui controle de agendamento (execução)
* Ruim: Não possui limitador de execução
