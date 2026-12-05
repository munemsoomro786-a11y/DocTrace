# DocTrace

DocTrace — Doctor Aggregator & Real-Time Appointment Booking Platform for Pakistan, built with **HTML, CSS, JavaScript, and a Node.js Backend** (Vercel Serverless ready).

## Features

- **Persistent Auth & Sessions**: Sign up and log in as a **Patient** or **Doctor** with scrypt password hashing, HMAC-signed session tokens, and automatic session persistence across page refreshes.
- **Doctor Search & Filters**: Browse 210+ doctors across 15 Pakistani cities and 7 specialties, search by name/clinic/neighborhood, filter by city, specialty, and today's availability.
- **Real-Time Appointment Booking**: Interactive slot selection modal with server-side slot locking, patient validation, payment method selection (`Cash at Clinic`, `JazzCash`, `EasyPaisa`, `Credit/Debit Card`), and Google Maps clinic tracing.
- **Patient Portal**: Track upcoming and cancelled appointments with live countdown timers and one-click cancellation.
- **Doctor Dashboard & Clinic Settings**: View daily appointment stats, mark patient appointments as completed, and inspect clinic settings.
- **Dark & Light Theme**: Persistent theme switching.

## Backend API Endpoints

- `GET /api/health` — Health check
- `POST /api/auth/signup` — Register patient or doctor account
- `POST /api/auth/login` — Authenticate and receive session token
- `GET /api/auth/me` — Verify active session token
- `GET /api/bootstrap` — Fetch doctors, slots, and user appointments
- `POST /api/appointments` — Book a slot atomically
- `POST /api/appointments/cancel` — Cancel an appointment and free the slot

## Running Locally

```bash
node server.js
```

Open `http://127.0.0.1:8099`. Local data is persisted in `data/db.json`.

## Vercel Deployment

- **Framework Preset**: `Other` (no build command, root output directory).
- For permanent cloud persistence across Vercel cold starts, connect **Upstash Redis / Vercel KV** in your Vercel project environment variables (`KV_REST_API_URL` + `KV_REST_API_TOKEN` or `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN`). Without those env vars, Vercel uses `/tmp/doctrace-db.json` for warm-container persistence.
