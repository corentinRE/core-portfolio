FROM node:24-alpine AS build

WORKDIR /app

ENV NG_CLI_ANALYTICS=false

RUN npm install -g npm@11.11.1

COPY package*.json ./
RUN npm install

COPY . .

# Compilation du Design System
RUN npm run build -- core-ui --configuration production

# Compilation du portfolio
RUN npm run build -- core-portfolio --configuration production --output-path=dist/site

# Serveur Nginx
FROM nginx:stable-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/site/browser/ /usr/share/nginx/html/

EXPOSE 80