import { useEffect } from "react";
import PageContainer from "../components/common/PageContainer";
import SectionHeader from "../components/common/SectionHeader";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import { setDocumentMeta } from "../utils/helpers";

export default function About() {
  useEffect(() => {
    setDocumentMeta("About", "Learn how the platform supports privacy-first care operations.");
  }, []);

  return (
    <main className="page-enter">
      <PageContainer className="space-y-10" size="narrow">
        <SectionHeader eyebrow="About" title="Built for care work that deserves calm, clear systems" description="The platform supports donations, volunteer coordination, and reporting without turning vulnerable lives into public spectacle." />
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            ["Dignity first", "Public content stays high-level and anonymized."],
            ["Operational clarity", "Funds, applications, and exports have explicit workflows."],
            ["Security minded", "Secrets stay in environment variables and card data stays with payment providers."],
            ["Responsive access", "The experience is designed for phones, tablets, and desktops."]
          ].map(([title, body]) => <Card key={title}><Badge variant="slate">{title}</Badge><p className="mt-3 text-sm leading-6 text-navy-500">{body}</p></Card>)}
        </div>
      </PageContainer>
    </main>
  );
}
