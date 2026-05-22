import { Link } from "react-router-dom";
import { useMe } from "@/hooks/useUser";
import { useBookings } from "@/hooks/useBookings";
import { Card, CardBody, CardHeader } from "@/components/Card";
import Badge from "@/components/Badge";
import Button from "@/components/Button";
import Spinner from "@/components/Spinner";
import { formatDate } from "@/utils";

export default function DashboardPage() {
  const { data: user, isLoading: userLoading } = useMe();
  const { data: bookings, isLoading: bookingsLoading } = useBookings();

  const activeBookings = bookings?.filter((b) => b.status === "active") ?? [];
  const upcomingBookings = activeBookings
    .filter((b) => new Date(b.date) >= new Date(new Date().toDateString()))
    .slice(0, 3);

  if (userLoading) return <Spinner />;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Welcome back, {user?.username} 👋
        </h1>
        <p className="mt-1 text-slate-500">
          {user?.office
            ? `You're based at ${user.office.name}, ${user.office.city}.`
            : "Set your office location to start booking lunches."}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <StatCard
          label="Active Bookings"
          value={activeBookings.length}
          color="text-brand-600"
        />
        <StatCard
          label="Office"
          value={user?.office?.code ?? "—"}
          color="text-emerald-600"
        />
        <StatCard
          label="Total Lunches"
          value={bookings?.length ?? 0}
          color="text-violet-600"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-slate-800">Upcoming Lunches</h2>
              <Link to="/bookings" className="text-sm text-brand-600 hover:underline">
                View all
              </Link>
            </div>
          </CardHeader>
          <CardBody className="p-0">
            {bookingsLoading ? (
              <div className="py-8">
                <Spinner />
              </div>
            ) : upcomingBookings.length === 0 ? (
              <div className="py-10 text-center text-slate-500 text-sm">No upcoming bookings.</div>
            ) : (
              <ul className="divide-y divide-slate-100">
                {upcomingBookings.map((booking) => {
                  const isRequester = booking.requester.username === user?.username;
                  const partner = isRequester ? booking.buddy : booking.requester;
                  return (
                    <li key={booking.id} className="flex items-center justify-between px-6 py-4">
                      <div>
                        <p className="text-sm font-medium text-slate-800">{partner.username}</p>
                        <p className="text-xs text-slate-500">{formatDate(booking.date)} · {booking.office.name}</p>
                      </div>
                      <Badge status={booking.status} />
                    </li>
                  );
                })}
              </ul>
            )}
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="text-base font-semibold text-slate-800">Quick Actions</h2>
          </CardHeader>
          <CardBody className="flex flex-col gap-3">
            <Link to="/bookings/new">
              <Button className="w-full" size="lg">
                🍽️ Request a Lunch Buddy
              </Button>
            </Link>
            <Link to="/bookings">
              <Button variant="secondary" className="w-full" size="lg">
                📅 View My Bookings
              </Button>
            </Link>
            <Link to="/settings/location">
              <Button variant="ghost" className="w-full" size="lg">
                📍 Update Office Location
              </Button>
            </Link>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ label, value, color }: { label: string; value: string | number; color: string }) {
  return (
    <Card>
      <CardBody>
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
        <p className={`mt-2 text-3xl font-bold ${color}`}>{value}</p>
      </CardBody>
    </Card>
  );
}
