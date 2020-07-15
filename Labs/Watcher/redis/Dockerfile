FROM alpine:edge as build

RUN apk update \ 
    && apk add go git curl --no-cache \ 
    && git clone https://github.com/brunoalevatoamcom/redis_exporter.git \ 
    && cd redis_exporter \ 
    && go build . \ 
    && cp ./redis_exporter /usr/local/bin

FROM alevato/watcher:beta as final

RUN apk update \
    && apk add redis --no-cache \ 
    && mkdir -p /etc/redis \ 
    && echo vm.overcommit_memory=1 >> /etc/sysctl.conf \ 
    && echo net_core_somaxconn=4096 >> /etc/sysctl.conf \ 
    && echo 'sysctl -w net.core.somaxconn=4096' >> /etc/rc.local

COPY --from=build /usr/local/bin /usr/local/bin
COPY ./redis.conf /etc/redis/redis.conf

EXPOSE 6379
EXPOSE 9121
CMD ["/watcher/scripts/run.sh", "nohup", "redis_exporter", "&", "redis-server", "/etc/redis/redis.conf"]
