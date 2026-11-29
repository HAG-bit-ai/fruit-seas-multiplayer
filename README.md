# Fruit Seas multiplayer server starter

1. Upload these extracted files to your GitHub repository (keep the `rooms` folder).
2. In Render, choose **New + → Web Service** and connect this repository.
3. Set Build Command to `npm install` and Start Command to `npm start`.
4. Choose a free instance if one is offered, then deploy.

The root URL returns a status message; `/health` returns `ok`.

Room name: `fruit_seas`. This is only the backend starter; it is not yet connected to the browser game. The game still needs client-side Colyseus integration, authentication, secure owner/admin checks, persistence, and additional server-side validation before public launch. Never upload passwords or API keys to this public repository.
