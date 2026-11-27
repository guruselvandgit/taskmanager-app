FROM node:20-alpine

WORKDIR /app

# Copy package files first, then install dependencies.
COPY package*.json ./
RUN npm install --omit=dev

# Copy the backend application.
COPY server.js .

EXPOSE 5000

CMD ["npm", "start"]
