import { useEffect, useState } from "react";
import DonationForm from "../components/donation/DonationForm";
import DonationSummary from "../components/donation/DonationSummary";
import PageContainer from "../components/common/PageContainer";
import SectionHeader from "../components/common/SectionHeader";
import Alert from "../components/ui/Alert";
import { setDocumentMeta } from "../utils/helpers";

export default function Donate() {
  const [values, setValues] = useState({ amount: 50, currency: "PHP", provider: "gcash", recurring: false });

  useEffect(() => {
    setDocumentMeta("Donate", "Make a secure one-time or monthly gift for compassionate care programs.");
  }, []);

  return (
    <main className="page-enter">
      <PageContainer className="space-y-8">
        <SectionHeader eyebrow="Donate" title="A secure gift, with a clear path from checkout to care" description="Choose an amount, decide whether to make it monthly, and keep your public listing anonymous if preferred." />
        <Alert title="Privacy and payment safety">The platform never stores raw card details. GCash, Maya, bank transfer, QR payments, PayPal, and Stripe can be used without exposing sensitive donor information.</Alert>
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <DonationForm onValuesChange={setValues} />
          <DonationSummary {...values} />
        </div>
      </PageContainer>
    </main>
  );
}
