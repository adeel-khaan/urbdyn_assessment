import { useParams, Link, useNavigate } from "react-router-dom";
import { useBookings, useCancelBooking } from "@/hooks/useBookings";
import { useMe } from "@/hooks/useUser";
import { Card, CardBody, CardHeader } from "@/components/Card";
import Badge from "@/components/Badge";
import Button from "@/components/Button";
import Spinner from "@/components/Spinner";
import { formatDate } from "@/utils";

export default function BookingDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: bookings, isLoading } = useBookings();
  const { data: user } = useMe();
  const cancelMutation = useCancelBooking();
  const navigate = useNavigate();

  if (isLoading) return <Spinner />;

  const booking = bookings?.find((b) => b.id === Number(id));

  if (!booking) {
    return (
      <div className="text-center py-20">
        <p className="text-slate-500">Booking not found.</p>
        <Link to="/bookings" className="mt-4 inline-block text-brand-600 hover:underline text-sm">
          Back to bookings
        </Link>
      </div>
    );
  }

  const isRequester = booking.requester.username === user?.username;
  const partner = isRequester ? booking.buddy : booking.requester;

  const handleCancel = async () => {
    await cancelMutation.mutateAsync(booking.id, {
      onSuccess: () => navigate("/bookings"),
    });
  };

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div className="flex items-center gap-3">
        <Link to="/bookings" className="text-sm text-brand-600 hover:underline">
          ← Bookings
        </Link>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <h1 className="text-base font-semibold text-slate-800">Booking Details</h1>
            <Badge status={booking.status} />
          </div>
        </CardHeader>
        <CardBody className="space-y-4">
          <DetailRow label="Date" value={formatDate(booking.date)} />
          <DetailRow label="Office" value={`${booking.office.name}, ${booking.office.city}`} />
          <DetailRow label="Your Buddy" value={partner.username} />
          <DetailRow label="Buddy Email" value={partner.email} />
          <DetailRow label="Booked On" value={new Date(booking.created_at).toLocaleString()} />

          {booking.status === "active" && (
            <div className="pt-2">
              <Button
                variant="danger"
                className="w-full"
                loading={cancelMutation.isPending}
                onClick={handleCancel}
              >
                Cancel Booking
              </Button>
            </div>
          )}
        </CardBody>
      </Card>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b border-slate-100 pb-3 last:border-0 last:pb-0">
      <span className="text-sm text-slate-500">{label}</span>
      <span className="text-sm font-medium text-slate-800">{value}</span>
    </div>
  );
}
