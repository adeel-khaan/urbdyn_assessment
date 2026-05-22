import { Link } from "react-router-dom";
import { useBookings, useCancelBooking } from "@/hooks/useBookings";
import { useMe } from "@/hooks/useUser";
import { Card, CardBody, CardHeader } from "@/components/Card";
import Badge from "@/components/Badge";
import Button from "@/components/Button";
import Spinner from "@/components/Spinner";
import EmptyState from "@/components/EmptyState";
import { formatDate } from "@/utils";

export default function BookingsPage() {
  const { data: bookings, isLoading } = useBookings();
  const { data: user } = useMe();
  const cancelMutation = useCancelBooking();

  if (isLoading) return <Spinner />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Bookings</h1>
          <p className="mt-1 text-slate-500">All your lunch buddy appointments.</p>
        </div>
        <Link to="/bookings/new">
          <Button>New Booking</Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <h2 className="text-sm font-semibold text-slate-700">
            {bookings?.length ?? 0} total booking{(bookings?.length ?? 0) !== 1 ? "s" : ""}
          </h2>
        </CardHeader>
        <CardBody className="p-0">
          {!bookings || bookings.length === 0 ? (
            <EmptyState
              title="No bookings yet"
              description="Request a lunch buddy to get started."
              action={
                <Link to="/bookings/new">
                  <Button>Request Lunch</Button>
                </Link>
              }
            />
          ) : (
            <ul className="divide-y divide-slate-100">
              {bookings.map((booking) => {
                const isRequester = booking.requester.username === user?.username;
                const partner = isRequester ? booking.buddy : booking.requester;
                return (
                  <li key={booking.id} className="flex flex-wrap items-center justify-between gap-4 px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-sm font-semibold uppercase">
                        {partner.username.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800">{partner.username}</p>
                        <p className="text-xs text-slate-500">{partner.email}</p>
                      </div>
                    </div>
                    <div className="text-sm text-slate-600">
                      <p>{formatDate(booking.date)}</p>
                      <p className="text-xs text-slate-400">{booking.office.name}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge status={booking.status} />
                      {booking.status === "active" && (
                        <Button
                          variant="danger"
                          size="sm"
                          loading={cancelMutation.isPending}
                          onClick={() => cancelMutation.mutate(booking.id)}
                        >
                          Cancel
                        </Button>
                      )}
                      <Link to={`/bookings/${booking.id}`}>
                        <Button variant="ghost" size="sm">
                          Details
                        </Button>
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </CardBody>
      </Card>
    </div>
  );
}
