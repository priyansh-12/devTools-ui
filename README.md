# DevDeck UI

Frontend for **DevDeck**: a workspace for developers to bulk-test APIs and design ER diagrams.

The backend lives in a separate repository. The endpoints this UI expects are listed in
[`API_CONTRACT.md`](./API_CONTRACT.md).

## Getting started

```bash
npm install
npm run dev
```

The app runs at http://localhost:5173. API calls go to `/api/...`, and the Vite dev server
forwards them to the backend at http://localhost:8082 (see `vite.config.js`). To use a
different backend URL, copy `.env.example` to `.env.local` and set `BACKEND_URL`.

Call the backend through `apiUrl()` from `src/api/client.js`, never with a hardcoded URL.

## Scripts

| Command           | What it does                     |
| ----------------- | -------------------------------- |
| `npm run dev`     | Start the dev server with HMR    |
| `npm run build`   | Production build into `dist/`    |
| `npm run preview` | Serve the production build       |
| `npm run lint`    | Run ESLint                       |

## Stack

React 19, Vite, React Router, Bootstrap, CSS Modules, react-icons.
