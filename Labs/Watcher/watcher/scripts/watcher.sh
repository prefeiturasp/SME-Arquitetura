#!/bin/sh

SCRIPT_NAME=$0

NODE_EXPORTER_VERSION=1.0.1
NODE_EXPORTER_DOWNLOAD_URL=https://github.com/prometheus/node_exporter/releases/download

################################################################################
# Install sub command tree
################################################################################
function install() {
    case $2 in
        node_exporter)
            install_node_exporter;
        ;;

        help | *)
            echo "Usage ${SCRIPT_NAME} install [node_exporter, help]";
        ;;
    esac
}

function install_node_exporter() {
    apk update && \
    apk add curl openrc --no-cache && \
    curl -LO ${NODE_EXPORTER_DOWNLOAD_URL}/v${NODE_EXPORTER_VERSION}/node_exporter-${NODE_EXPORTER_VERSION}.linux-amd64.tar.gz && \
    tar -xvzf node_exporter-${NODE_EXPORTER_VERSION}.linux-amd64.tar.gz && \
    cp node_exporter-${NODE_EXPORTER_VERSION}.linux-amd64/node_exporter /usr/local/bin && \
    rm -Rf node_exporter-${NODE_EXPORTER_VERSION}.linux-amd64 && \
    rm node_exporter-${NODE_EXPORTER_VERSION}.linux-amd64.tar.gz;
}

################################################################################
# Services sub command tree
################################################################################
function services() {
    case $2 in 
        start_all)
            services_start_all;
        ;;

        help | *)
            echo "Usage ${SCRIPT_NAME} services [start_all, help]"
        ;;
    esac
}

function services_start_all() {
    exec /usr/local/bin/node_exporter;
}

################################################################################
# Main menu processing
################################################################################
case $1 in
    install)
        install $@;
    ;;

    services)
        services $@;
    ;;

    help | *)
        echo "Usage ${SCRIPT_NAME} [install, services, help]";
    ;;
esac
