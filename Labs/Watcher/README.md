# Watcher

### Idéia base

Criar um container Docker base pré configurado para coletar métricas de monitoramento, após isso, usar essa imagem para criar imagens filhas com as aplicações, desta forma conseguimos monitorar as aplicações atuais e futuras de forma automática e transparente para o desenvolvedor.

### Utilização

Para utilizar a imagem base basta extender a partir da imagem `alevato/watcher:version`, instalar sua aplicação e os runtimes necessários para executar. É recomendado criar uma imagem de runtime separada da sua imagem de aplicação, como no exemplo contido na pasta `nodejs` que instalar o runtime do `node` e `npm`. Para executar sua aplicação basta chamar o script `/watcher/scripts/run.sh` e passar os comandos para executar sua aplicação. A imagem base ira expor a porta `9100` para exibir as métricas coletadas no container. Exemplo de imagem base de runtime `nodejs` a partir do `watcher`: 

```Dockerfile
FROM alevato/watcher:beta
COPY ./ /app
WORKDIR /app
RUN apk update \
    && apk add nodejs nodejs-npm \
    && npm i
CMD [ "/watcher/scripts/run.sh", "npm", "start" ]
```

### Coletando com o Prometheus

Para coletar as métricas com o Prometheus, basta apenas adicionar o endereço do container como target no seu arquivo de configurações do Prometheus. O arquivo `docker-compose.yaml` possui um exemplo de stack com Watcher coletando informações, Prometheus armazenando e Grafana consumindo. Exemplo de target no Prometheus: 

```YAML
  - job_name: "nome_do_job_ou_app"
    scrape_interval: 5s
    static_configs:
      - targets: ['endereco_do_container:9100']
```

### Imagens Base com o Watcher instalado

* [NodeJS Watcher](nodejs)
* [Redis Watcher](redis)

### Estrutura e herança das imagens

[![](https://mermaid.ink/img/eyJjb2RlIjoiZ3JhcGggVERcbiAgICBCW1wiYWxldmF0by93YXRjaGVyOmJldGFcIl1cbiAgICBCLS0-Q1tcImFsZXZhdG8vbm9kZWpzLXdhdGNoZXI6YmV0YVwiXVxuICAgIEMtLT5IW1wic21lL3N0b3J5Ym9va1wiXVxuICAgIEItLT5EW1wiYWxldmF0by9uZXRjb3JlLXdhdGNoZXI6YmV0YVwiXVxuICAgIEItLT5FW1wiYWxldmF0by9weXRob24td2F0Y2hlcjoyLjctYmV0YVwiXVxuICAgIEQtLT5GW1wic21lL25vdm8tc2dwXCJdXG4gICAgRC0tPkdbXCJzbWUvYXBsaWNhdGl2by1hbHVuby1hcGlcIl1cbiAgICBCLS0-cmVkaXNfd2F0Y2hlcltcImFsZXZhdG8vcmVkaXMtd2F0Y2hlcjpiZXRhXCJdXG4gICAgcmVkaXNfd2F0Y2hlci0tPnJlZGlzX3NncFtcInNtZS9yZWRpcy1zZ3A6YmV0YVwiXTtcbiIsIm1lcm1haWQiOnsidGhlbWUiOiJkZWZhdWx0In0sInVwZGF0ZUVkaXRvciI6ZmFsc2V9)](https://mermaid-js.github.io/mermaid-live-editor/#/edit/eyJjb2RlIjoiZ3JhcGggVERcbiAgICBCW1wiYWxldmF0by93YXRjaGVyOmJldGFcIl1cbiAgICBCLS0-Q1tcImFsZXZhdG8vbm9kZWpzLXdhdGNoZXI6YmV0YVwiXVxuICAgIEMtLT5IW1wic21lL3N0b3J5Ym9va1wiXVxuICAgIEItLT5EW1wiYWxldmF0by9uZXRjb3JlLXdhdGNoZXI6YmV0YVwiXVxuICAgIEItLT5FW1wiYWxldmF0by9weXRob24td2F0Y2hlcjoyLjctYmV0YVwiXVxuICAgIEQtLT5GW1wic21lL25vdm8tc2dwXCJdXG4gICAgRC0tPkdbXCJzbWUvYXBsaWNhdGl2by1hbHVuby1hcGlcIl1cbiAgICBCLS0-cmVkaXNfd2F0Y2hlcltcImFsZXZhdG8vcmVkaXMtd2F0Y2hlcjpiZXRhXCJdXG4gICAgcmVkaXNfd2F0Y2hlci0tPnJlZGlzX3NncFtcInNtZS9yZWRpcy1zZ3A6YmV0YVwiXTtcbiIsIm1lcm1haWQiOnsidGhlbWUiOiJkZWZhdWx0In0sInVwZGF0ZUVkaXRvciI6ZmFsc2V9)


