Instructions to Build and Run Docker Image

Build the image

docker build -t auth-service:latest .


Run the container

docker run -d -p 4000:4000 --name auth-service auth-service:latest


Verify

Open http://localhost:4000 to check the microservice is running.


---

## **3️⃣ `linux-hosting.md`**

```markdown
# Linux Hosting Considerations for Microservices

## Task:
Describe deployment of microservices on a Linux server.

---

## Key Considerations:

1. **Process Management**
   - Use **PM2** or **systemd** to keep Node.js microservices running and restart on failure.

2. **Reverse Proxy**
   - Use **Nginx** to route requests to multiple microservices.
   - Enable SSL termination and load balancing.

3. **Environment Variables**
   - Store secrets and configuration in `.env` files or **Linux environment variables**.
   - Avoid hardcoding credentials.

---

## Strategies for Managing Multiple Microservices

- **Single Server**
  - Run multiple Docker containers, each hosting one microservice.
  - Use **docker-compose** to orchestrate containers and network.

- **Multiple Servers**
  - Deploy microservices in separate servers or VM instances.
  - Use **Kubernetes** for orchestration across clusters.
  - Centralized logging and monitoring for all microservices.