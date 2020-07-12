FROM alpine:3.12.0

ENV NODE_EXPORTER_VERSION=1.0.1

ADD . /watcher
WORKDIR /watcher
RUN apk update \  
    && apk add curl openrc --no-cache \ 
    && curl -LO https://github.com/prometheus/node_exporter/releases/download/v${NODE_EXPORTER_VERSION}/node_exporter-${NODE_EXPORTER_VERSION}.linux-amd64.tar.gz \ 
    && tar -xvzf node_exporter-${NODE_EXPORTER_VERSION}.linux-amd64.tar.gz \ 
    && cp node_exporter-${NODE_EXPORTER_VERSION}.linux-amd64/node_exporter /usr/local/bin \ 
    && rm -Rf node_exporter-${NODE_EXPORTER_VERSION}.linux-amd64 \ 
    && rm node_exporter-${NODE_EXPORTER_VERSION}.linux-amd64.tar.gz \ 
    && cp /watcher/node_exporter/node_exporter /etc/init.d/node_exporter \ 
    && rc-update add node_exporter default

EXPOSE "9100"
ENTRYPOINT [ "/watcher/scripts/start_watcher.sh" ]
