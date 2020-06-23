# 17831 - Estudo de Relatórios Independentes com JSON e API

### Objetivo

A intenção do teste com o relatório dinâmico utilizando JSON, é verificar como podemos tornar flexível a fonte de dados desses relatórios evitando o acoplamento a uma fonte específica, como exemplo solicitar uma fonte de dados externa e que o servidor de relatórios não precise saber detalhes desde que retorne um JSON. 

### Cenário de Estudo

A imagem abaixo representa os dois casos testados e validados junto ao modelo que foi anexado anteriormente:

![Cenário de Estudo](cenario_estudo.png?raw=true)

### Conclusão

O relatório anexado executou com sucesso nos dois cenários. Apenas com ressalva de que a API precisa estar exposta e sem autenticação, gerando a necessidade de estudo futuro (na etapa de implantação do API gateway) para adicionar segurança.
