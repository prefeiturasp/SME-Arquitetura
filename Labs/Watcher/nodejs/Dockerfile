FROM alevato/watcher:beta

COPY ./ /app
WORKDIR /app
RUN apk update \
    && apk add nodejs nodejs-npm \
    && npm i

CMD [ "/watcher/scripts/run.sh", "npm", "start" ]
