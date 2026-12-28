# Frontend — Vite production build served by Nginx.
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install
COPY . .
ARG VITE_API_BASE_URL=http://localhost:8000
ARG VITE_DEV_AUTH=true
ENV VITE_API_BASE_URL=${VITE_API_BASE_URL}
ENV VITE_DEV_AUTH=${VITE_DEV_AUTH}
RUN npm run build

FROM nginx:1.27-alpine AS runtime
ENV PORT=80
ENV API_UPSTREAM=https://sagardrishti-api-production.up.railway.app
ENV API_HOST=sagardrishti-api-production.up.railway.app
ENV NGINX_ENVSUBST_FILTER="^(PORT|API_UPSTREAM|API_HOST)$"
COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
