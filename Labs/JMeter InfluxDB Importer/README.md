# JMeter InfluxDB Importer

### Rodando o InfluxDB no Docker para testes

```bash
docker run -p 8086:8086 -p 2003:2003 \ 
    -e INFLUX_GRAPHITE_ENABLED=true \ 
    -e INFLUX_ADMIN_USER=admin \ 
    -e INFLUX_ADMIN_PASSWORD=influxdb \ 
    -e INFLUX_DB=jmeter \ 
    influxdb
```
