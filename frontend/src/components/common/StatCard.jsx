import Card from "../ui/Card";

export default function StatCard({ label, value, detail, icon: Icon }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-navy-500">{label}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-navy-900">{value}</p>
          {detail ? <p className="mt-2 text-sm leading-6 text-navy-500">{detail}</p> : null}
        </div>
        {Icon ? <span className="rounded-soft bg-gradient-to-br from-emeraldwarm-50 to-care-50 p-3 text-emeraldwarm-700 ring-1 ring-emeraldwarm-100"><Icon className="h-5 w-5" aria-hidden="true" /></span> : null}
      </div>
    </Card>
  );
}
