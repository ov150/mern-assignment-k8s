
# Microservice Application

This repository contains a **microservice-based application** with separate frontend and backend services, along with documentation. The backend consists of multiple services including authentication, courses, MongoDB, Redis, and Elasticsearch. You can run the application using **Docker Compose** or **Kubernetes**.

---

## Project Structure

```

root/
├─ backend/           # Backend services
│  ├─ auth-service/
│  ├─ course-service/
│  ├─ mongo/
│  ├─ redis/
│  ├─ elasticsearch/
│  └─ docker-compose.yml
├─ frontend/          # React frontend application
├─ devOps/              # Documentation

````

---

## Running Locally with Docker Compose

1. Navigate to the backend folder:

```bash
cd backend
````

2. Build and start all backend services:

```bash
docker-compose up --build
```

3. Navigate to the frontend folder, install dependencies, and start the frontend:

```bash
cd ../frontend
npm install
npm run dev
```

Your frontend should now be running and connected to the backend services.

---

## Running on Kubernetes

1. Start **Minikube** (or your preferred Kubernetes cluster):

```bash
minikube start
```

2. Apply all backend services:

```bash
kubectl apply -f backend/auth-service/k8s/
kubectl apply -f backend/course-service/k8s/
kubectl apply -f backend/mongo/k8s/
kubectl apply -f backend/redis/k8s/
kubectl apply -f backend/elasticsearch/k8s/
kubectl apply -f backend/infra/  # ingress configuration
```

3. Apply frontend deployment:

```bash
kubectl apply -f frontend/k8s/
```

4. Access the application through the configured ingress:

```
http://myapp.local
```

> Make sure to add `myapp.local` to your `/etc/hosts` file pointing to your Minikube IP:
>
> ```bash
> echo "$(minikube ip) myapp.local" | sudo tee -a /etc/hosts
> ```

---

## Backend Services

| Service Name   | Port  | Description                            |
| -------------- | ----- | -------------------------------------- |
| auth-service   | 4000  | Handles user authentication            |
| course-service | 4100  | Manages courses                        |
| mongo          | 27017 | MongoDB database                       |
| redis          | 6379  | Redis caching service                  |
| elasticsearch  | 9200  | Elasticsearch for search functionality |

---

## Frontend

* Port: 5173
* Connects to:

  * Auth Service: `http://auth-svc:4000`
  * Course Service: `http://course-svc:4100`

---

## Notes

* All environment variables are defined in Kubernetes manifests or Docker Compose.
* Docker Compose is recommended for **local development**.
* Kubernetes manifests are production-ready, including **Deployments, Services, ConfigMaps, Secrets, and Ingress**.
* Make sure to start your cluster (Minikube/VirtualBox) before applying manifests.

---

## License

This project is licensed under MIT License.
