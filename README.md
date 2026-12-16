# DevDeck UI

Frontend for **DevDeck**: a workspace for developers to bulk-test APIs and design ER diagrams.

The backend lives in a separate repository. The endpoints this UI expects are listed in
[`API_CONTRACT.md`](./API_CONTRACT.md).

## Getting started

```bash
npm install
npm run dev
```

The app runs at http://localhost:5173 and currently expects the backend at http://localhost:8082.

## Scripts

| Command           | What it does                     |
| ----------------- | -------------------------------- |
| `npm run dev`     | Start the dev server with HMR    |
| `npm run build`   | Production build into `dist/`    |
| `npm run preview` | Serve the production build       |
| `npm run lint`    | Run ESLint                       |

## Stack

React 19, Vite, React Router, Bootstrap, CSS Modules, react-icons.
