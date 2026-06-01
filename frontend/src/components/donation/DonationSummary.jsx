import { CreditCard, Heart, LockKeyhole } from "lucide-react";
import Card from "../ui/Card";
import Badge from "../ui/Badge";
import { formatCurrency } from "../../utils/currencyFormatter";
import { PAYMENT_METHODS } from "../../utils/constants";

export default function DonationSummary({ amount = 50, currency = "USD", recurring = false, provider = "stripe" }) {
  const method = PAYMENT_METHODS.find((item) => item.value === provider);

  return (
    <Card className="sticky top-24">
      <Badge variant="navy">Checkout summary</Badge>
      <div className="mt-5 rounded-soft bg-care-50 p-4">
        <p className="text-sm font-medium text-navy-500">Your gift</p>
        <p className="mt-2 text-4xl font-bold text-navy-900">{formatCurrency(Number(amount || 0) * 100, currency)}</p>
        <p className="mt-1 text-sm text-navy-500">{recurring ? "Monthly recurring support" : "One-time donation"}</p>
      </div>
      <div className="mt-5 grid gap-4 text-sm text-navy-600">
        <div className="flex gap-3"><LockKeyhole className="h-5 w-5 text-emeraldwarm-600" aria-hidden="true" /> Card details stay with PCI-compliant processors.</div>
        <div className="flex gap-3"><CreditCard className="h-5 w-5 text-emeraldwarm-600" aria-hidden="true" /> Payment method: {method?.label || "Manual payment"}.</div>
        <div className="flex gap-3"><Heart className="h-5 w-5 text-emeraldwarm-600" aria-hidden="true" /> Public recognition can remain fully anonymous.</div>
      </div>
    </Card>
  );
}
