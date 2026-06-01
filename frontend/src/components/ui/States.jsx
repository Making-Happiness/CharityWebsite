import { Inbox, Loader2 } from "lucide-react";
import Card from "./Card";

export function Spinner({ label = "Loading" }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm font-medium text-navy-700" role="status">
      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      {label}
    </span>
  );
}

export function Skeleton({ className = "h-4 w-full" }) {
  return <div className={`animate-pulse rounded bg-care-200 ${className}`} aria-hidden="true" />;
}

export function EmptyState({ title = "Nothing to show yet", message = "New activity will appear here as soon as it is available." }) {
  return (
    <Card className="text-center">
      <Inbox className="mx-auto h-8 w-8 text-navy-500" aria-hidden="true" />
      <p className="mt-3 font-semibold text-navy-900">{title}</p>
      <p className="mt-1 text-sm leading-6 text-navy-500">{message}</p>
    </Card>
  );
}
