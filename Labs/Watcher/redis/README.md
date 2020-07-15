# redis-watcher

### Atenção

Para melhorias de performance é recomendado desabilitar o THP porém isso deve ser feito no HOST e não é possível fazer por dentro da imagem do docker: 

```BASH
echo never > /sys/kernel/mm/transparent_hugepage/enabled
echo never > /sys/kernel/mm/transparent_hugepage/defrag
```

O mesmo ocorre com o limite de conexões que deve ser passado como parametro na hora de subir o container:

```BASH
docker run alevato/redis-watcher -p 6379:6379 --sysctl net.core.somaxconn=4096
```

Rodando o container como `privileged` permite que as alterações sejam feitas a partir do container, mas não é recomendado.
