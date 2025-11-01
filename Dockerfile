FROM node:20-alpine


WORKDIR /app


COPY package*.json ./
RUN npm install -g @angular/cli && npm install


COPY . .


RUN npm run build -- --configuration production


RUN npm install -g http-server


EXPOSE 8080


CMD ["http-server", "dist/greenhouse-emissions-ui/browser", "-p", "8080", "-a", "0.0.0.0"]

