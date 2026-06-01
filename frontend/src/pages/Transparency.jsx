import { useEffect } from "react";
import { Download, FileText, TrendingUp } from "lucide-react";
import PageContainer from "../components/common/PageContainer";
import SectionHeader from "../components/common/SectionHeader";
import StatCard from "../components/common/StatCard";
import TransparencyChart from "../components/common/TransparencyChart";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { setDocumentMeta } from "../utils/helpers";

export default function Transparency() {
  useEffect(() => {
    setDocumentMeta("Transparency", "Review program allocation and reporting practices.");
  }, []);

  return (
    <main className="page-enter">
      <PageContainer className="space-y-8">
        <SectionHeader eyebrow="Transparency" title="Readable reporting for donors and administrators" description="Allocation data is presented by program category so supporters can understand priorities without compromising privacy." />
        <div className="grid gap-4 md:grid-cols-3">
          <StatCard label="Medical Supplies" value="45%" detail="Basic clinical and care materials" icon={FileText} />
          <StatCard label="Daily Nutrition" value="35%" detail="Meals and pantry planning" icon={TrendingUp} />
          <StatCard label="Emergency Care" value="20%" detail="Urgent operational needs" icon={Download} />
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
          <TransparencyChart />
          <Card>
            <h3 className="text-lg font-bold">Report exports</h3>
            <p className="mt-2 text-sm leading-6 text-navy-500">Administrators can export donation CSV data from the secured dashboard endpoint for reconciliation and monthly reports.</p>
            <Button as="link" to="/admin" variant="navy" className="mt-5">Open admin dashboard</Button>
          </Card>
        </div>
      </PageContainer>
    </main>
  );
}
