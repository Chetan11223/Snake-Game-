# 🐍 Snake Game

A classic arcade Snake Game built with vanilla HTML, CSS, and JavaScript — with background music, smooth animations, and keyboard/WASD controls.

**Live Demo:** https://snakegame-six-orcin.vercel.app

---

## 📁 Project Structure

```
snakegame-deployment/
├── snake/
│   ├── index.html              # Game HTML
│   ├── style.css               # Styles & animations
│   ├── script.js               # Game logic
│   └── Tell-Me-Talwiinder.mp3  # Background music
├── Dockerfile                  # Docker image (nginx serving static files)
├── nginx.conf                  # Nginx configuration
├── .dockerignore               # Docker ignore rules
├── vercel.json                 # Vercel deployment config
├── render.yaml                 # Render Blueprint config
└── README.md
```

---

## 🚀 Deployment

### Option 1 — Vercel (Recommended for static sites)

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project** → import the repo
3. Vercel auto-detects `vercel.json` — no extra config needed
4. Click **Deploy**

Or via CLI:
```bash
npm i -g vercel
vercel --prod
```

---

### Option 2 — Render (Docker)

#### Via Render Dashboard
1. Push this repo to GitHub
2. Go to [render.com](https://render.com) → **New** → **Web Service**
3. Connect your GitHub repo
4. Set:
   - **Environment:** Docker
   - **Dockerfile Path:** `./Dockerfile`
5. Click **Create Web Service**

#### Via Render Blueprint (`render.yaml`)
1. Go to [render.com](https://render.com) → **Blueprints**
2. Connect your repo — Render reads `render.yaml` automatically and provisions the service

---

### Option 3 — Run Locally with Docker

```bash
# Build the image
docker build -t snakegame .

# Run the container
docker run -p 8080:80 snakegame

# Open in browser
open http://localhost:8080
```

---

### Option 4 — Run Locally (no Docker)

Just open `snake/index.html` directly in your browser — no build step required.

---

## 🎮 How to Play

- **Arrow Keys** or **WASD** to control the snake
- Eat the red food to grow and score points
- Avoid hitting walls or yourself
- Use the **🔊 Music** button to toggle background music

---

## 🛠 Tech Stack

- Vanilla HTML5, CSS3, JavaScript (ES6 class syntax)
- Nginx (Docker serving)
- No build tools or dependencies required
