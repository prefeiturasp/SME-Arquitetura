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

### Certificados

```bash
cd certificates
openssl genrsa -aes256 -passout pass:gsahdg -out server.pass.key 4096
openssl rsa -passin pass:gsahdg -in server.pass.key -out server.key
openssl req -new -key server.key -out server.csr
openssl x509 -req -sha256 -days 365 -in server.csr -signkey server.key -out server.crt
```

### Testing

```bash
curl -v -X POST -H "Content-Type: application/json" -d '{"usuario": "7777777", "senha": "Sgp@1234"}' https://localhost:8443/novosgp/api/v1/autenticacao --insecure
```
