# Stremio add-on starter (hosting test only)

This is a minimal Node.js/Express server that exposes a valid Stremio `/manifest.json` endpoint and CORS headers. It is intended to verify deployment and Stremio manifest retrieval.

**Important:** This starter has no catalogs, search, source integrations, or playable streams. It is not the finished add-on for any third-party website.

## Run locally (optional)

Requirements: Node.js 20 or newer.

```bash
npm install
npm start
```

Open `http://localhost:10000/manifest.json` and confirm that JSON is displayed.

## Deploy on Render

1. Create a GitHub account (if needed) and sign in.
2. Create a new GitHub repository named `stremio-addon-starter`.
3. Upload `package.json`, `server.js`, and this `README.md` to the repository root.
4. On Render, choose **New +** -> **Web Service**.
5. Connect GitHub and select `stremio-addon-starter`.
6. Enter:
   - Runtime / Language: `Node`
   - Build command: `npm install`
   - Start command: `npm start`
   - Instance type: `Free` (for testing)
7. Click **Deploy Web Service** and wait until the deployment status is **Live**.
8. Copy the public URL Render assigns, for example `https://your-service-name.onrender.com`.
9. Open `https://your-service-name.onrender.com/manifest.json`. It must display JSON, not an HTML error page.
10. In Stremio, choose **Add-ons** -> **Install via URL** (wording may vary) and enter `https://your-service-name.onrender.com/manifest.json`.

The free Render service sleeps after 15 minutes without inbound traffic and may take about a minute to wake. Use it for testing, not guaranteed always-on service.
