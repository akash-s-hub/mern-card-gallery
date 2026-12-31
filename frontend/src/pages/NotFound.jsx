import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="px-4 py-24 text-center">
      <p className="text-indigo-600">404</p>
      <h1 className="mt-3 text-xl font-semibold">Page not found</h1>
      <Link to="/" className="btn btn-primary mt-6">Go home</Link>
    </div>
  );
}