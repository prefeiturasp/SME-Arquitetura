# Registro de Decisão Arquitetura para ferramenta de

# teste de interface

```
Data: 02 /0 3 /202 2
Elaborado por: Raphael Dias
Revisão: 01
```
## 1. Introdução

O presente documento tem como objetivo explicar e registrar a tomada de decisão sobre a ferramenta
escolhida para testes de interface na Secretaria Municipal de Educação de São Paulo.

## 2. Problema

Testes manuais podem ser caros, repetitivos e propensos a erros, portanto, sugere-se a automatização
dos testes visando melhorar sua capacidade de detecção de problemas _(SCHROEDER et al, 2013)._

## 3. Requisitos

- Possibilidade de execução em esteira de entrega, como Jenkins
- Baixa curva de aprendizagem
- Solução opensource com reconhecimento pela comunidade
- Código fonte responsável pelo teste versionável

## 4. Opções consideradas

- Robot Framework
- Cypress

## 5. Decisão

Foi o escolhido o Cypress, pois atendeu a todos os requisitos propostos, com uma curva de
aprendizado bem inferior e flexibilidade maior para testes


## 6. Prós e contras

### Robot Framework

Bom: pode ser executado em esteira de publicação
Bom: código versionável e de boa legibilidade
Ruim: Comunidade pouco ativa
Ruim: Curva de aprendizado alta
Ruim: Padrão de codificação diferente de qualquer outra ferramenta similar
Ruim: Não considerado pelo Gartner em pesquisas ou PeerInsights

### Cypress

Bom: pode ser executado em esteira de publicação
Bom: código versionável e de boa legibilidade
Bom: Comunidade ativa
Bom: Baixa curva de aprendizagem
Bom: Padrão de codificação parecido com outras ferramentas de mercado
Bom: 4.6 estrelas na ferramenta PeerInsights do Gartner
Bom: Ferramenta para acompanhar as mudanças de estado de cada etapa do teste


## 7. Metodologia utilizada

Foram coletados dados publicados em portais comparativos e PeerInsights do Gartner, também foi feito
um laboratório com um profissional de testes da AMCom que já tinha conhecimento no Robot
Framework, mas nenhum conhecimento em Cypress, visando colher sua opinião sobre a ferramenta e
validar as informações obtidas nos comparativos de portais.

## 7.1. StackShare

```
Ferramenta de apoio a tomada de decisão permitindo a comparação de forma customizada
```
![Screenshot](comparacao1.png)

## 7.2. Gartner PeerInsights

![Screenshot](comparacao2.png)

```
Até 23/02/2022 não existia menção ao Robot Framework na plataforma do Gartner
```

## 7.3. Experiência do profissional de QA

```
O profissional Flávio Silva de Andrade Junior, durante um dia de trabalho com o Cypress, foi
solicitado que automatizasse as mesmas funcionalidades já existentes em Robot Framework
para medir a curva. Após esse tempo, foi relatado que em um dia conseguiu automatizar o
que demoraria uma semana para fazer com o Robot Framework e ainda conseguiu fazer mais
testes que não era possível fazer em Robot por limitação da ferramenta.
```

