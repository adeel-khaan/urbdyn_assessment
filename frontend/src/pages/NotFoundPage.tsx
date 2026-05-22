import { Link } from "react-router-dom";
import Button from "@/components/Button";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <p className="text-7xl font-bold text-slate-200">404</p>
      <h1 className="mt-4 text-2xl font-bold text-slate-800">Page Not Found</h1>
      <p className="mt-2 text-slate-500">The page you're looking for doesn't exist.</p>
      <Link to="/" className="mt-6">
        <Button>Go to Dashboard</Button>
      </Link>
    </div>
  );
}
