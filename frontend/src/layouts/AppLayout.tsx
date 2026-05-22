import { Link, useLocation } from "react-router-dom";
import { cn } from "@/utils";
import { useMe } from "@/hooks/useUser";

const navItems = [
  { label: "Dashboard", path: "/" },
  { label: "My Bookings", path: "/bookings" },
  { label: "Request Lunch", path: "/bookings/new" },
  { label: "My Office", path: "/settings/location" },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const { data: user } = useMe();

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white shadow-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl">🥗</span>
            <span className="text-lg font-semibold text-slate-900">Lunch Buddies</span>
          </Link>
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  location.pathname === item.path
                    ? "bg-brand-50 text-brand-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          {user && (
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-slate-800">{user.username}</p>
                <p className="text-xs text-slate-500">{user.office?.name || "No office set"}</p>
              </div>
              <div className="h-9 w-9 rounded-full bg-brand-600 text-white flex items-center justify-center text-sm font-semibold uppercase">
                {user.username.charAt(0)}
              </div>
            </div>
          )}
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
    </div>
  );
}
