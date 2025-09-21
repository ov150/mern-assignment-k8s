# Dockerization of a Backend Microservice

## Task:
Dockerize one of your backend microservices (Authentication or Course Management).

---

## Example: Authentication Microservice Dockerfile

```dockerfile
# Use Node.js LTS
FROM node:18-alpine
WORKDIR /app

# Install dependencies
COPY package.json package-lock.json ./
RUN npm ci --omit=dev || npm install

# Copy app code
COPY . .

# Expose port
EXPOSE 4000

# Start the app
CMD ["npm", "start"]

