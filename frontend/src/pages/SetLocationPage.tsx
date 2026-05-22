import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMe, useSetLocation } from "@/hooks/useUser";
import { useOffices } from "@/hooks/useOffices";
import { Card, CardBody, CardHeader } from "@/components/Card";
import Button from "@/components/Button";
import Select from "@/components/Select";
import Spinner from "@/components/Spinner";

const schema = z.object({
  office_code: z.string().min(1, "Please select an office."),
});

type FormValues = z.infer<typeof schema>;

export default function SetLocationPage() {
  const { data: user, isLoading: userLoading } = useMe();
  const { data: offices, isLoading: officesLoading } = useOffices();
  const setLocationMutation = useSetLocation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { office_code: user?.office?.code ?? "" },
  });

  if (userLoading) return <Spinner />;

  const officeOptions = (offices ?? []).map((o) => ({
    value: o.code,
    label: `${o.name} · ${o.city}, ${o.country}`,
  }));

  const onSubmit = (values: FormValues) => {
    setLocationMutation.mutate(values.office_code);
  };

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Update Office Location</h1>
        <p className="mt-1 text-slate-500">
          Set your home office so colleagues can find and book you.
        </p>
      </div>

      {user?.office && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-5 py-4">
          <p className="text-sm font-medium text-emerald-800">Current Location</p>
          <p className="text-sm text-emerald-700 mt-0.5">
            {user.office.name} · {user.office.city}, {user.office.country}
          </p>
        </div>
      )}

      <Card>
        <CardHeader>
          <h2 className="text-sm font-semibold text-slate-700">Choose Office</h2>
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

            <Button type="submit" loading={setLocationMutation.isPending} className="w-full">
              Save Location
            </Button>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
