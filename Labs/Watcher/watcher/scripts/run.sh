#!/bin/sh
set -e

eval "nohup node_exporter & $@";
