# CV Micro-APIs

Three computer vision services behind one API key: text extraction, background removal and object detection. Users sign up, receive 100 free credits, try the services in a web playground, then call them from their own code.

> **Status:** working MVP for local use. Online payment and deployment are not built yet.

## Services

| Service | Endpoint | Model | Returns |
|---|---|---|---|
| Text extraction (French, English) | `POST /api/ocr` | EasyOCR | JSON |
| Background removal | `POST /api/remove-bg` | rembg | PNG image |
| Object detection | `POST /api/detect-objects` | YOLOv8n | JSON |

Each successful call costs one credit.

## How it works

```mermaid
flowchart LR
    A[React app or your code] -->|image + x-api-key| B[FastAPI]
    B --> C{Valid key and credits left?}
    C -->|no| D[401 or 402]
    C -->|yes| E[EasyOCR, rembg or YOLOv8n]
    E --> F[Deduct 1 credit]
    F --> G[Result + remaining credits]
    B <--> H[(PostgreSQL)]
```

Passwords are hashed with bcrypt. Each account has a unique, randomly generated API key.

## Tech stack

- **Back-end:** Python, FastAPI, SQLAlchemy, PostgreSQL
- **Vision:** EasyOCR, rembg, Ultralytics YOLOv8
- **Front-end:** React 19, TypeScript, Vite, React Router

## Getting started

You need Python 3.12 or later, Node.js 20.19 or later, and a PostgreSQL database.

### 1. Back-end

```bash
git clone https://github.com/abderrahmanefrt/CV-micro-APIs-SaaS.git
cd CV-micro-APIs-SaaS/backend
python -m venv .venv
```

Activate the environment with `.venv\Scripts\activate` on Windows or `source .venv/bin/activate` on Linux and macOS, then install the dependencies:

```bash
pip install -r requirements.txt
```

The vision packages include PyTorch, so allow a few gigabytes of disk space.

Create a `backend/.env` file pointing to your database:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/cv_micro_apis
```

Start the server from the `backend` folder:

```bash
uvicorn main:app --reload
```

The API runs on `http://localhost:8000`, with interactive documentation at `http://localhost:8000/docs`. Tables are created on startup. EasyOCR and rembg download their models the first time they are used.

### 2. Front-end

In a second terminal, from the root of the repository:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. The back-end only accepts browser requests from this address; change `allow_origins` in `backend/main.py` to use another one.

## Using the API

**Create an account** to get your key:

```bash
curl -X POST http://localhost:8000/api/register \
  -H "Content-Type: application/json" \
  -d '{"email": "you@example.com", "password": "your-password"}'
```

```json
{ "email": "you@example.com", "api_key": "<your 32-character key>", "credits": 100 }
```

`POST /api/login` takes the same body and returns the same fields, with your current credits.

**Extract text:**

```bash
curl -X POST http://localhost:8000/api/ocr \
  -H "x-api-key: YOUR_API_KEY" -F "file=@invoice.jpg"
```

```json
{ "texte_extrait": "...", "credits_restants": 99 }
```

**Remove a background.** The remaining credits are in the `X-Credits-Restants` header:

```bash
curl -X POST http://localhost:8000/api/remove-bg \
  -H "x-api-key: YOUR_API_KEY" -F "file=@product.jpg" -o product.png
```

**Detect objects:**

```bash
curl -X POST http://localhost:8000/api/detect-objects \
  -H "x-api-key: YOUR_API_KEY" -F "file=@street.jpg"
```

```json
{
  "detections": [
    { "label": "person", "confidence": 0.91, "bbox": [120, 50, 380, 450] }
  ],
  "credits_restants": 97
}
```

`bbox` is `[x1, y1, x2, y2]` in pixels.

### Errors

| Status | Meaning |
|---|---|
| `400` | An account already exists for this email |
| `401` | Invalid API key, or wrong email or password |
| `402` | No credits left |
| `422` | Missing file, key or field |

## Project structure

```text
backend/
├── main.py          # Application, routes and CORS
├── database.py      # Database connection
├── models/          # User table
├── routers/         # Endpoints: auth, ocr, bg, detect
├── services/        # Vision models, accounts, key and credit checks
└── utils/           # API key generation
frontend/src/
├── pages/           # Landing, Auth, Dashboard, Playground, Docs, Pricing
├── components/      # Navigation bar, protected routes
├── context/         # Session and credits
└── services/api.ts  # API client
```

## Known limitations

- The playground lists detected objects but does not draw their boxes on the image.
- Unreadable or oversized images are not handled cleanly.
- Reloading the dashboard or playground page sends you back to the login page.
- The paid plans on the pricing page are a preview.

## Roadmap

- [ ] Credit purchases
- [ ] Docker and hosted deployment
- [ ] Rate limiting and usage logs
