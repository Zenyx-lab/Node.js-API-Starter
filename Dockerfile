FROM node:20-alpine

WORKDIR /app

# Abhängigkeiten zuerst installieren (wird vom Docker-Cache genutzt)
COPY Frontend/package*.json Frontend/
RUN npm --prefix Frontend ci

COPY backend/package*.json backend/
RUN npm --prefix backend ci

# Restlichen Quellcode kopieren
COPY . .

ENV PORT=3000
ENV DATA_DIR=/app/data

WORKDIR /app/backend
EXPOSE 3000

# npm start baut vorher das Frontend (prestart) und startet dann den Server
CMD ["npm", "start"]
