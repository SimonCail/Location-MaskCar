# === Development ===
FROM node:lts AS dev

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm install -g @angular/cli

COPY . .

RUN ng config -g cli.warnings.versionMismatch false

RUN npm ci

RUN ng build --configuration development

EXPOSE 4200

CMD ["ng", "serve", "--host", "0.0.0.0", "--port", "4200"]
