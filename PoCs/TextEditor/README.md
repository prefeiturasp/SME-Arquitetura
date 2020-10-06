# [SGP Infantil] Incluir imagens e vídeos nos planejamentos

- Situação: Proposto
- Contribuintes: Bruno Alevato e Everton Nogueira
- Data:

História Técnica: 20965

## Problema

Como professor da educação infantil quero incluir fotos e vídeos nos meus planejamentos (carta de intensões e diário de bordo) para complementar as informações inseridas no texto e tornar o planejamento mais visual.

## Requisitos

 - Os vídeos e gifs poderão ser reproduzidos diretamente na tela de consulta (de qualquer tela que utilize o componente) do sistema para qualquer usuário.
 - Os vídeos e imagens poderão ser baixados pelos usuários.
 - O tamanho limite dos arquivos para upload é de 100MB.
 - O armazenamento será no mesmo storage que já temos os demais arquivos do SGP (Rabbit, relatórios, etc.).

## Opções Consideradas

- [CKEditor](https://ckeditor.com/)
- [Jodit](https://github.com/jodit/jodit-react/)
- [DraftJS](https://github.com/facebook/draft-js)

## Decisão

Foi escolhida a library Jodit pois se mostrou bem documentada, de fácil utilização, e foi a única que suportou o envio e reprodução de videos sem problemas:


![Jodit Editor](editor.png)


## Prós e Contras

### CKEditor

- Bom: Boa documentação
- Bom: Já temos implementado no SGP
- Ruim: Não suporta reprodução de videos
- Ruim: Não suporta controle de arquivos removidos

### Jodit

- Bom: Boa documentação
- Bom: Possui suporte a reprodução de videos
- Bom: Muitas opções de componentes para personalização do texto
- Neutro: Suporta um controle simples sobre arquivos removidos mas não se o usuário excluir utilizando backspace

### DraftJS

- Bom: Open source
- Bom: Simples de implementar
- Bom: 19 mil stars no github, ou seja muito utilizado pela comunidade
- Ruim: O suporte a upload de arquivos é todo manual
- Ruim: Documentação escassa
