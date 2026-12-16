// Single place that knows where the backend lives.
//
// In development, requests go to "/api/..." on the Vite dev server, which proxies them
// to the backend (see vite.config.js). Same origin = no CORS preflight (OPTIONS) request.
//
// For a deployed build, set VITE_API_BASE_URL (e.g. https://api.devdeck.dev) in a .env file.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "/api";

export const apiUrl = (path) => `${API_BASE_URL}${path}`;
