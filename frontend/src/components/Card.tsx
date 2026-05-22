import { cn } from "@/utils";

interface CardProps {
  className?: string;
  children: React.ReactNode;
}

export function Card({ className, children }: CardProps) {
  return (
    <div className={cn("bg-white rounded-xl border border-slate-200 shadow-sm", className)}>
      {children}
    </div>
  );
}

export function CardHeader({ className, children }: CardProps) {
  return <div className={cn("px-6 py-5 border-b border-slate-100", className)}>{children}</div>;
}

export function CardBody({ className, children }: CardProps) {
  return <div className={cn("px-6 py-5", className)}>{children}</div>;
}
