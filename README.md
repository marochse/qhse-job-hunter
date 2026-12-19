# Global QHSE Job Hunter AI

Private job-hunting assistant for a QHSE technician looking for international work. One owner account, no public registration.

## What it does
- Searches jobs across countries (Arbeitnow, Adzuna; more providers = one file each), removes duplicates, scores relevance, expires old offers.
- Scores every job against your master CV (explainable 0-100, five classes). Never invents experience, certificates or language levels.
- Generates tailored CV and cover letters (fr/en/es/de in PDF and DOCX; ar/zh CV in DOCX).
- Tracks applications, blocks duplicates and enforces a daily limit; assisted form filling with Playwright that stops on CAPTCHA, OTP,
  login, legal declarations and judgement questions.
- Scheduled worker, notifications (dashboard + optional e-mail), analytics, country map, salary and visa views, interview preparation,
  MFA, audit log.

## Run locally
    cd backend
    python -m venv .venv && source .venv/bin/activate
    pip install -r requirements.txt
    cp ../.env.example .env            # set SECRET_KEY (and optional keys)
    python -m scripts.create_owner     # creates your only account
    uvicorn app.main:app --reload
    # another terminal
    cd frontend && npm install && npm run dev      # http://localhost:3000
    # agent loop (optional)
    cd backend && python -m app.worker

Tests: `pip install -r requirements-dev.txt && SECRET_KEY=<40 chars> python -m pytest tests`.
Deploy on free tiers: see docs/DEPLOYMENT.md. Architecture: docs/ARCHITECTURE.md.

## First steps in the app
1. Security: enable MFA.  2. CV maître: fill your real data.  3. Paramètres: countries, titles, limits.
4. Recherche mondiale: run a search.  5. Offres: Analyser, CV + lettre, Candidater.
