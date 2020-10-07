# 18034 - Kong API Gateway

PoC de utilização do [Kong](https://docs.konghq.com/) como API Gateway na SME.

## Docker Compose

### Resumo

A PoC foi criada utilizando um `docker-compose.yml` que sobe toda a stack para facilitar a reprodução dos testes e estudos futuros de aplicação na infra caso aprovada.

### Executando

Para subir basta ter o `docker` e `docker-compose` instalados e rodar:

```
docker-compose up
```

Se desejar subir como cluster e escalonado:

```
docker-compose kong=3
```

### Portas

Kong admin ficará disponível nas portas `8000` como gateway e `8001` como admin, a documentação do Kong pode ser encontrada em https://docs.konghq.com/


### Dashboard e Visual Admin

A versão community do kong não possui um dashboard visual de administração ou monitoramento por isso foi criado uma aplicação simples em React para acompanhar e fazer operações simples no Kong. A aplicação foi deixada para subir manualmente usado `npm start` a partir da pasta `kong-admin-ui` caso necessário pois não possui segurança e foi feita apenas para testes. 
Para mais detalhes leia o [README](kong-admin-ui) da aplicação.

