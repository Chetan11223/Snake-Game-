# 🐍 Snake Game

A classic arcade Snake Game built with vanilla HTML, CSS, and JavaScript — with background music, smooth animations, and keyboard/WASD controls.

---

## 📁 Project Structure

```
snakegame-deployment/
├── snake/
│   ├── index.html                  # Game HTML
│   ├── style.css                   # Styles & animations
│   ├── script.js                   # Game logic
│   └── Tell-Me-Talwiinder.mp3      # Background music
├── Dockerfile                      # nginx:alpine Docker image
├── nginx.conf.template             # Nginx config with $PORT substitution
├── docker-entrypoint.sh            # Startup script (envsubst + nginx)
├── .dockerignore                   # Keeps image lean
├── vercel.json                     # Vercel static deploy config
├── render.yaml                     # Render Blueprint (Docker)
└── README.md
```

---

## 🚀 Deploy on Render (Docker)

### Via Render Dashboard

1. Push this repo to GitHub
2. Go to [render.com](https://render.com) → **New** → **Web Service**
3. Connect your GitHub repo (`Chetan11223/snakegame-`)
4. Set these fields:
   - **Environment:** `Docker`
   - **Dockerfile Path:** `./Dockerfile`
   - **Health Check Path:** `/`
5. Click **Create Web Service**

Render injects a `$PORT` environment variable automatically. The `docker-entrypoint.sh` script substitutes it into the nginx config at startup — no manual configuration needed.

### Via Render Blueprint (render.yaml)

1. Go to [render.com](https://render.com) → **Blueprints**
2. Connect your repo — Render reads `render.yaml` and provisions the service automatically

---

## 🚀 Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) → **New Project** → import the repo
2. Vercel reads `vercel.json` automatically
3. Click **Deploy**

Or via CLI:
```bash
npm i -g vercel
vercel --prod
```

---

## 🐳 Run Locally with Docker

```bash
# Build
docker build -t snakegame .

# Run on port 8080
docker run -p 8080:80 -e PORT=80 snakegame

# Open in browser
open http://localhost:8080
```

---

## ▶️ Run Locally (no Docker)

Open `snake/index.html` directly in your browser — no build step required.

---

## 🎮 How to Play

- **Arrow Keys** or **WASD** to move the snake
- Eat the red food to grow and score points
- Avoid hitting walls or yourself
- Toggle background music with the **🔊** button

---

## 🛠 Tech Stack

- Vanilla HTML5, CSS3, JavaScript (ES6)
- Nginx 1.27 Alpine (Docker)
- No build tools or npm dependencies
