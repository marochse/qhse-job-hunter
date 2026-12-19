// The browser only talks to /api/*; Next forwards it to the FastAPI backend, so the session cookie stays first-party.
// BACKEND_URL is read at BUILD time: on Vercel it must be set before deploying.
const backend = process.env.BACKEND_URL || "http://localhost:8000";

if (process.env.VERCEL && !process.env.BACKEND_URL) {
  throw new Error("BACKEND_URL is not set. In Vercel: Project Settings > Environment Variables > BACKEND_URL = https://your-api-domain");
}

export default {
  reactStrictMode: true,
  poweredByHeader: false,
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${backend.replace(/\/$/, "")}/:path*` }];
  },
};
