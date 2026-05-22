interface BadgeProps {
  status: "active" | "cancelled";
}

export default function Badge({ status }: BadgeProps) {
  const styles = {
    active: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
    cancelled: "bg-slate-100 text-slate-500 ring-1 ring-slate-200",
  };

  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${styles[status]}`}>
      {status}
    </span>
  );
}
