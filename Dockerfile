# The site as an image: Node builds the static files, nginx serves them. Nothing of Node reaches the final image.

FROM node:26.14.0-alpine AS build
WORKDIR /site
COPY package.json package-lock.json ./
# Without scripts: the postinstall (nuxt prepare) needs the source, and the build prepares anyway.
RUN npm ci --ignore-scripts
COPY . .
# Public values baked into the files (see .env.example). Not secrets.
ARG VITE_BOOKING_URL=""
ARG VITE_GA_ID=""
ARG VITE_KEVIN_URL=""
ARG VITE_WHATSAPP=""
ENV VITE_BOOKING_URL=$VITE_BOOKING_URL VITE_GA_ID=$VITE_GA_ID VITE_KEVIN_URL=$VITE_KEVIN_URL VITE_WHATSAPP=$VITE_WHATSAPP
RUN npm run build

# Runs as a non-root user and listens on 8080. HTTPS and the www redirect belong to the proxy in front.
FROM nginxinc/nginx-unprivileged:1.30.6-alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /site/.output/public /usr/share/nginx/html
EXPOSE 8080
