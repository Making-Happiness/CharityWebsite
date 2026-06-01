import { BarChart3, LockKeyhole, ShieldCheck } from "lucide-react";
import StatCard from "./StatCard";

const stats = [
  { label: "Allocation categories", value: "3", detail: "Medical supplies, daily nutrition, emergency care", icon: BarChart3 },
  { label: "Privacy posture", value: "Anonymized", detail: "No public child identities or medical logs", icon: LockKeyhole },
  { label: "Secure payments", value: "PCI-ready", detail: "Stripe and PayPal integrations", icon: ShieldCheck }
];

export default function ImpactStats() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {stats.map((stat) => <StatCard key={stat.label} {...stat} />)}
    </div>
  );
}
