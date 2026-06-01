import { useEffect } from "react";
import PageContainer from "../components/common/PageContainer";
import SectionHeader from "../components/common/SectionHeader";
import Card from "../components/ui/Card";
import { setDocumentMeta } from "../utils/helpers";

const faqs = [
  ["Do you store card details?", "No. Stripe and PayPal handle payment details through their secure checkout systems."],
  ["Can my donation be anonymous?", "Yes. Public listings can show Anonymous while private receipt records remain available for administration."],
  ["Are stories about real children?", "Stories are program-level examples and are intentionally anonymized to avoid exposing identities or sensitive histories."],
  ["How are funds categorized?", "The reporting model maps donations to medical supplies, daily nutrition, and emergency care categories."]
];

export default function FAQ() {
  useEffect(() => {
    setDocumentMeta("FAQ", "Common questions about donations, privacy, and reporting.");
  }, []);

  return (
    <main className="page-enter">
      <PageContainer size="narrow" className="space-y-8">
        <SectionHeader eyebrow="FAQ" title="Clear answers build trust" description="Practical answers about payments, anonymity, privacy, and reporting." />
        <div className="grid gap-4">
          {faqs.map(([question, answer]) => <Card key={question}><h2 className="text-lg font-bold">{question}</h2><p className="mt-2 text-sm leading-6 text-navy-500">{answer}</p></Card>)}
        </div>
      </PageContainer>
    </main>
  );
}
