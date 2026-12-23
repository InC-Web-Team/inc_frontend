// The website forwards /api to the backend (vercel.json), so both share one address and sign-in cookies work in every browser.
// Set VITE_API_BASE in .env.local to point at a local backend
export const API_BASE = import.meta.env.VITE_API_BASE || '/api';
