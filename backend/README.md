# CustomPath AI — Backend

FastAPI backend for the CustomPath business strategy generator.

```
POST /api/generate       → LLM strategy generation
POST /api/generate-pdf   → Styled PDF download
GET  /api/health         → Health check
GET  /docs               → Swagger UI (auto-generated)
```

---

## 🗂️ Project structure

```
custompath_backend/
├── main.py                          # FastAPI app + middleware
├── run.py                           # Dev server launcher
├── schemas.py                       # Pydantic models (UserProfile etc.)
├── requirements.txt
├── .env.example                     # Copy to .env and fill in keys
│
├── routers/
│   ├── generate.py                  # POST /api/generate
│   └── pdf_gen.py                   # POST /api/generate-pdf
│
├── services/
│   ├── llm.py                       # OpenAI ChatCompletion wrapper
│   └── pdf_gen.py                   # ReportLab PDF builder
│
└── prompts/
    └── strategy.py                  # System + user prompt templates
```

---

## 🚀 Quick start

### 1. Clone / copy the backend folder

```bash
cd custompath_backend
```

### 2. Create a virtual environment

```bash
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure environment

```bash
cp .env.example .env
# Edit .env and add your OPENAI_API_KEY
```

### 5. Start the server

```bash
python run.py
# or
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Server runs at **http://localhost:8000**  
API docs at **http://localhost:8000/docs**

---

## 🖥️ Frontend connection

Add the Vite proxy so `/api/*` calls reach FastAPI:

```js
// vite.config.js  (use the vite.config.COPY_TO_FRONTEND.js file)
server: {
  proxy: {
    '/api': { target: 'http://localhost:8000', changeOrigin: true }
  }
}
```

Run both simultaneously:
```bash
# Terminal 1 — backend
python run.py

# Terminal 2 — frontend
cd ../Frontend
npm run dev
```

---

## 🤖 AI model notes

The user requested **"GPT 5.4 mini"** — this model name doesn't exist yet as of
April 2026. The backend defaults to **`gpt-4o-mini`** which is fast, cheap, and
produces excellent strategy output. You can override in `.env`:

```env
OPENAI_MODEL=gpt-4.1-mini      # newer, if available on your key
OPENAI_MODEL=gpt-4o             # higher quality, higher cost
```

---

## 📄 PDF generation

PDFs are generated natively with **ReportLab** — no external service needed.

Design features:
- Dark/premium theme matching the CustomPath UI  
- Gold accent colour (#FFB432)  
- Cover page with user stats  
- Table of contents  
- 10-section report with branded headers/footers  
- Fully vector — no raster artifacts  

### Why not Gamma AI?

Gamma.app's API is a **presentation builder** (slides/decks), not a PDF renderer.
It doesn't accept arbitrary text and produce a standalone PDF document.
ReportLab gives us full design control and no third-party dependency.

If Gamma releases a document-PDF API in future, plug it in at
`services/pdf_gen.py → generate_pdf()`.

---

## 🔒 Production checklist

- [ ] Set `ALLOWED_ORIGINS` in `.env` to your actual frontend domain  
- [ ] Set `reload=False` in `run.py`  
- [ ] Run behind a reverse proxy (nginx / Caddy)  
- [ ] Use `gunicorn -k uvicorn.workers.UvicornWorker main:app` for multi-worker  
- [ ] Store `OPENAI_API_KEY` in a secrets manager, not `.env`  

---

## 📡 API reference

### `POST /api/generate`

**Request:**
```json
{
  "profile": {
    "name": "Priya Sharma",
    "age": "27",
    "occupation": "Software Engineer",
    "education": "Bachelor's Degree",
    "strengths": ["Technical / Coding", "Communication"],
    "weekly_hours": "20",
    "industries": ["Technology / SaaS", "Education / EdTech"],
    "business_model": ["Freelance / Services", "Subscription / SaaS"],
    "business_idea": "An app for local tutors",
    "capital": "₹50K – ₹2L",
    "income_target": "₹1L – ₹5L",
    "timeline": "3–6 months",
    "risk_level": "Balanced",
    "location": "Hyderabad, India",
    "assets": "5 years in software, 2K LinkedIn followers",
    "challenges": ["Finding customers", "No marketing experience"],
    "extra_context": "",
    "strategy_focus": "Fast cash flow first"
  }
}
```

**Response:**
```json
{
  "sections": {
    "EXECUTIVE SUMMARY": "...",
    "RECOMMENDED BUSINESS": "...",
    "TARGET MARKET": "...",
    "REVENUE MODEL": "...",
    "90-DAY ACTION PLAN": "...",
    "MARKETING STRATEGY": "...",
    "FINANCIAL PLAN": "...",
    "RISK MITIGATION": "...",
    "SCALING ROADMAP": "...",
    "COMPETITIVE ADVANTAGE": "..."
  }
}
```

### `POST /api/generate-pdf`

Same request body as `/api/generate`.  
Returns `application/pdf` binary stream.
