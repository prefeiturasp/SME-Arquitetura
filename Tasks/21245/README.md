# Utilização da estrutura de dados Hash no Redis

* Situação: Em Espera
* Contribuintes: Bruno Alevato
* Data: 

História Técnica: 21245

## Problema

Hoje, ao salvar o valor de uma chave no Redis, utilizamos uma estrutura JSON (serializada em texto) e depois comprimimos para armazená-la. Esta técnica é mais fácil de ser implementada contudo consome mais recurso computacional, nas etapas de serialização e compressão, antes de ser enviada para o Redis.

## Requisitos

* Deve evitar a necessidade de compressão
* Ser uma implementação genérica e reutilizável
* Estrutura de dados deve permitir listas e sublistas de dados
* Ser mais performática que a técnica atual

## Opções Consideradas

* [Hash](https://redislabs.com/ebook/part-1-getting-started/chapter-1-getting-to-know-redis/1-2-what-redis-data-structures-look-like/1-2-4-hashes-in-redis/)
* [Sets](https://redislabs.com/ebook/part-1-getting-started/chapter-1-getting-to-know-redis/1-2-what-redis-data-structures-look-like/1-2-3-sets-in-redis/)

## Decisão

Após estudo das estruturas Hash e Sets nativas do Redis, e de sua implantação, cheguei a conclusão de que a alteração é de alto impacto e demanda muita alteração com baixo benefício, não compensando ser efetuada neste momento. Hoje a solução JSON + Compressão é implementada de forma genérica e suporta todas estruturas de dados que um JSON pode oferecer, além de possuir uma performance aceitável.
Não descarto o estudo para novas aplicações, mas tendo em mente que a implementação passa a ser específica para poder alcançar a performance correta.

## Prós e Contras

### Sets

* Bom: Ótimo para se trabalhar com listas não ordenadas (e.x.: Lista de Cargos)
* Ruim: Suporta apenas tipos primitivos forçando passar novamente pelo processo de serialização
* Ruim: Consulta é mais lenta que a metodologia atual por não conter subchaves únicas e precisar escanear antes de obter

### Hashs

* Bom: Permite uma estrutura hierarquica com propriedades filhas
* Bom: Permite atualização de apenas uma propriedade ao invés da chave inteira, tornando a escrita mais performática
* Ruim: Controle de chaves se torna inviável quando se precisa de listas do mesmo tipo (mas é possível, veja abaixo)
* Ruim: É possivel utilizar com Sets para trabalhar com listas mas a implementação fica específica por modelo de classe (e.x.: Cargos é diferente de Disciplinas)
