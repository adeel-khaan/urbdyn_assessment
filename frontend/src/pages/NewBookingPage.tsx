import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { useOffices } from "@/hooks/useOffices";
import { useCreateBooking } from "@/hooks/useBookings";
import { Card, CardBody, CardHeader } from "@/components/Card";
import Button from "@/components/Button";
import Select from "@/components/Select";
import Input from "@/components/Input";
import { getNextMonday } from "@/utils";

const schema = z.object({
  office_code: z.string().min(1, "Please select an office."),
  date: z
    .string()
    .min(1, "Please select a date.")
    .refine((val) => {
      const d = new Date(val + "T00:00:00");
      return d >= new Date(new Date().toDateString());
    }, "Date cannot be in the past.")
    .refine((val) => {
      const day = new Date(val + "T00:00:00").getDay();
      return day !== 0 && day !== 6;
    }, "Bookings can only be made Monday through Friday."),
});

type FormValues = z.infer<typeof schema>;

export default function NewBookingPage() {
  const navigate = useNavigate();
  const { data: offices, isLoading: officesLoading } = useOffices();
  const createMutation = useCreateBooking();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { office_code: "", date: getNextMonday() },
  });

  const onSubmit = async (values: FormValues) => {
    await createMutation.mutateAsync(values, {
      onSuccess: () => navigate("/bookings"),
    });
  };

  const officeOptions = (offices ?? []).map((o) => ({
    value: o.code,
    label: `${o.name} (${o.code})`,
  }));

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Request a Lunch Buddy</h1>
        <p className="mt-1 text-slate-500">
          Pick an office and date. We'll match you with a random colleague.
        </p>
      </div>

      <Card>
        <CardHeader>
          <h2 className="text-sm font-semibold text-slate-700">Booking Details</h2>
        </CardHeader>
        <CardBody>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <Select
              id="office_code"
              label="Office"
              placeholder={officesLoading ? "Loading offices..." : "Select an office"}
              options={officeOptions}
              error={errors.office_code?.message}
              disabled={officesLoading}
              {...register("office_code")}
            />

            <Input
              id="date"
              type="date"
              label="Date"
              error={errors.date?.message}
              {...register("date")}
            />

            <div className="rounded-lg bg-blue-50 p-4 text-sm text-blue-700">
              <p className="font-medium">How it works</p>
              <p className="mt-1">
                We'll randomly select an available colleague at the selected office who doesn't already have a
                booking on that day.
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <Button type="submit" loading={createMutation.isPending} className="flex-1">
                Find My Lunch Buddy
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => navigate(-1)}
              >
                Cancel
              </Button>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
