import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="container-page py-20 text-center">
      <p className="text-sm font-semibold" style={{ color: "var(--primary)" }}>404</p>
      <h1 className="mt-2 text-4xl font-bold">Page not found</h1>
      <p className="mt-4 text-sm" style={{ color: "var(--fg-muted)" }}>The page you’re looking for doesn’t exist.</p>
      <Link to="/" className="mt-6 inline-flex rounded-xl px-5 py-3 text-sm font-semibold text-white" style={{ background: "var(--primary)" }}>Go home</Link>
    </div>
  );
}
