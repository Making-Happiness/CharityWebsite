import AdminLayout from "../layouts/AdminLayout.jsx";
import { useEffect } from "react";
import { Download, FileSpreadsheet, HeartHandshake, UsersRound } from "lucide-react";
import SectionHeader from "../components/common/SectionHeader";
import StatCard from "../components/common/StatCard";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import { EmptyState } from "../components/ui/States";
import { setDocumentMeta } from "../utils/helpers";
import { useAuthStore } from "../store/authStore";
import AdminAuthPanel from "../components/admin/AdminAuthPanel";

export default function AdminDashboard() {
  const { user, clear } = useAuthStore();

  useEffect(() => {
    setDocumentMeta("Admin Dashboard", "Administrative overview for donations, volunteers, and reports.");
  }, []);

  if (user?.role !== "admin") {
    return <AdminAuthPanel />;
  }

  const rows = [
    ["Donation exports", "Ready", "CSV reconciliation"],
    ["Volunteer pipeline", "Pending review", "Applications"],
    ["Monthly reports", "Draft", "PDF summary"]
  ];

  return (
    <main className="page-enter">
      <AdminLayout>
        <div className="space-y-6">
          <SectionHeader eyebrow="Admin" title="Operational dashboard" description="A concise workspace for donation reporting, volunteer review, and transparency exports." />
          <div className="flex justify-end">
            <Button variant="secondary" onClick={clear}>Sign out</Button>
          </div>
          <section id="overview" className="grid gap-4 md:grid-cols-3">
            <StatCard label="Raised this period" value="$0" detail="Connect payment webhooks for live totals" icon={HeartHandshake} />
            <StatCard label="Volunteer applications" value="0" detail="New submissions appear in the review queue" icon={UsersRound} />
            <StatCard label="Exports ready" value="CSV" detail="Donation report endpoint available" icon={FileSpreadsheet} />
          </section>
          <Card id="donations" className="overflow-hidden">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div><h2 className="text-xl font-bold">Workflow queue</h2><p className="mt-1 text-sm text-navy-500">Track the major admin actions without clutter.</p></div>
              <Button variant="navy"><Download className="h-4 w-4" aria-hidden="true" /> Export CSV</Button>
            </div>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="border-b border-care-200 text-navy-500">
                  <tr><th className="py-3 font-semibold">Area</th><th className="py-3 font-semibold">Status</th><th className="py-3 font-semibold">Type</th></tr>
                </thead>
                <tbody className="divide-y divide-care-100">
                  {rows.map(([area, status, type]) => <tr key={area}><td className="py-4 font-semibold text-navy-900">{area}</td><td className="py-4"><Badge variant="slate">{status}</Badge></td><td className="py-4 text-navy-500">{type}</td></tr>)}
                </tbody>
              </table>
            </div>
          </Card>
          <div id="volunteers">
            <EmptyState title="No live volunteer records yet" message="Submitted applications will appear here once the backend has data." />
          </div>
          <Card id="reports">
            <h2 className="text-xl font-bold">Reports and receipts</h2>
            <p className="mt-2 text-sm leading-6 text-navy-500">PDF receipts, email confirmations, QR payment verification, donation history, and transparency report exports are prepared as admin workflows. Live payment details should be added only after the charity provides verified GCash, Maya, and bank account information.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {[
                ["Medical Supplies", "45%"],
                ["Daily Nutrition", "35%"],
                ["Emergency Care", "20%"]
              ].map(([label, value]) => (
                <div className="rounded-soft bg-care-50 p-4" key={label}>
                  <p className="text-sm font-semibold text-navy-700">{label}</p>
                  <p className="mt-2 text-2xl font-bold text-emeraldwarm-700">{value}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </AdminLayout>
    </main>
  );
}
