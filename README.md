# Simple Task Manager (Docker + Kubernetes)

A beginner-friendly two-container application:
- Frontend: HTML, CSS, JavaScript, Nginx
- Backend: Node.js + Express
- No database: tasks are stored in backend memory.

## 1. Run with Docker Compose

From this project folder:

```bash
docker compose up -d --build
docker compose ps
```

Open: http://localhost:8080

Useful commands:

```bash
docker compose logs -f
docker compose down
```

Tasks disappear when the backend container restarts because this learning version stores data in memory.

## 2. Build images for Kubernetes

Build both images from the project root:

```bash
docker build -t task-backend:1.0 ./backend
docker build -t task-frontend:1.0 ./frontend
```

For a local Minikube cluster, load the images:

```bash
minikube image load task-backend:1.0
minikube image load task-frontend:1.0
```

## 3. Deploy to Kubernetes

Apply backend first, then frontend:

```bash
kubectl apply -f kubernetes/backend.yaml
kubectl apply -f kubernetes/frontend.yaml
```

Check resources:

```bash
kubectl get deployments
kubectl get pods
kubectl get services
```

Open the application:

```bash
minikube service frontend
```

Or, if using NodePort and a reachable node IP, open:
`http://<NODE-IP>:30080`

Delete the application:

```bash
kubectl delete -f kubernetes/frontend.yaml
kubectl delete -f kubernetes/backend.yaml
```

## 4. Important learning points

- `frontend` and `backend` are Compose service names and Kubernetes Service names.
- Nginx serves the frontend and proxies `/api/...` requests to `backend:5000`.
- In Kubernetes, the backend Service provides the stable DNS name `backend`.
- The frontend is exposed with NodePort `30080`; the backend stays internal with ClusterIP.
- Keep backend replicas at 1 for this in-memory version. Multiple replicas would each have separate task lists.
- For a remote Kubernetes cluster, build and push both images to a registry, then replace the image names in the YAML files with your registry image names.
