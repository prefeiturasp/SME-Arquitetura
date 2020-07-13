FROM alpine:3.12.0

ENV NODE_EXPORTER_VERSION=1.0.1

COPY . /watcher
WORKDIR /watcher
RUN chmod -R a+x ./scripts/ \ 
    && ./scripts/watcher.sh install node_exporter

EXPOSE "9100"
CMD [ "/watcher/scripts/watcher.sh", "services", "start_all" ]
