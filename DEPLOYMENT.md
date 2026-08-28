# Deployment notes

The project is intentionally a single Node service: `server.js` serves the frontend and mock API.

## Local
`node server.js` then open `http://localhost:4173`.

## Hosting
Use any Node-compatible host. Set the start command to `node server.js`. The repository contains `render.yaml` as a starting point for Render-style deployment.

## Judge demo
Open the homepage and click **Open Judge Demo**. It bypasses external authentication and loads a seeded, deterministic financial-fraud scenario.

For a fresh account flow, click **Register a Complaint** and use any 10-digit demo mobile plus OTP `123456`.
