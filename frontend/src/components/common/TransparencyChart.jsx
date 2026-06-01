import Card from "../ui/Card";

const rows = [
  ["Medical Supplies", 45, "Medication support, dressings, basic clinical supplies"],
  ["Daily Nutrition", 35, "Meals, hydration, and predictable pantry planning"],
  ["Emergency Care", 20, "Urgent transport and time-sensitive operational needs"]
];

export default function TransparencyChart() {
  return (
    <Card>
      <h3 className="text-lg font-bold text-navy-900">Program allocation model</h3>
      <div className="mt-5 grid gap-5">
        {rows.map(([label, value, detail]) => (
          <div key={label}>
            <div className="flex items-center justify-between gap-4 text-sm">
              <span className="font-semibold text-navy-900">{label}</span>
              <span className="font-bold text-emeraldwarm-700">{value}%</span>
            </div>
            <div className="mt-2 h-3 overflow-hidden rounded-full bg-care-100" aria-label={`${label} receives ${value}% of allocated funds`}>
              <div className="h-full rounded-full bg-emeraldwarm-600" style={{ width: `${value}%` }} />
            </div>
            <p className="mt-2 text-sm leading-6 text-navy-500">{detail}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
