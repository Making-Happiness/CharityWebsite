import { useEffect } from "react";
import PageContainer from "../components/common/PageContainer";
import SectionHeader from "../components/common/SectionHeader";
import VolunteerApplicationForm from "../components/volunteer/VolunteerApplicationForm";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import { setDocumentMeta } from "../utils/helpers";

export default function Volunteer() {
  useEffect(() => {
    setDocumentMeta("Volunteer", "Apply to volunteer through a respectful review workflow.");
  }, []);

  return (
    <main className="page-enter">
      <PageContainer className="grid gap-8 lg:grid-cols-[.85fr_1.15fr]">
        <div>
          <SectionHeader eyebrow="Volunteer" title="Offer time and skills with a clear review process" description="Applications move through Pending, Reviewed, Approved, or Deferred states so staff can coordinate support thoughtfully." />
          <Card className="mt-6">
            <Badge variant="navy">Review pipeline</Badge>
            <ol className="mt-5 grid gap-4 text-sm leading-6 text-navy-600">
              <li><strong className="text-navy-900">1. Pending:</strong> application received.</li>
              <li><strong className="text-navy-900">2. Reviewed:</strong> staff checks fit and timing.</li>
              <li><strong className="text-navy-900">3. Approved:</strong> scheduling begins.</li>
              <li><strong className="text-navy-900">4. Deferred:</strong> saved for a later opportunity.</li>
            </ol>
          </Card>
        </div>
        <VolunteerApplicationForm />
      </PageContainer>
    </main>
  );
}
