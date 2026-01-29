FROM node:20

WORKDIR /app

COPY .env ./
COPY bigquery_read_only_service_account.json ./
COPY firebase_admin_service_account.json ./
COPY package.json ./
COPY server.js ./
COPY config/ ./config/
COPY middlewares/ ./middlewares/

RUN yarn install

EXPOSE 8080

CMD [ "yarn", "start" ] 
