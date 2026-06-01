import { useEffect } from "react";
import PageContainer from "../components/common/PageContainer";
import SectionHeader from "../components/common/SectionHeader";
import StoryCard from "../components/common/StoryCard";
import Alert from "../components/ui/Alert";
import { setDocumentMeta } from "../utils/helpers";

const stories = [
  { title: "A safer recovery rhythm", program: "Emergency Care", summary: "A resident received timely operational support and follow-up coordination, described only at a program level to protect identity." },
  { title: "Reliable meals during a hard month", program: "Daily Nutrition", summary: "Nutrition support helped staff keep care routines steady while preserving the privacy of everyone served." },
  { title: "Prepared supplies for daily care", program: "Medical Supplies", summary: "Donations helped restock basic supplies used across care programs, with reporting focused on categories rather than personal histories." }
];

export default function Stories() {
  useEffect(() => {
    setDocumentMeta("Stories", "Read anonymized program-level impact stories.");
  }, []);

  return (
    <main className="page-enter">
      <PageContainer className="space-y-8">
        <SectionHeader eyebrow="Stories" title="Impact stories without exposing private lives" description="These examples describe care outcomes at a respectful, non-identifying level." />
        <Alert title="Privacy standard">No names, exact medical histories, identifiable imagery, or precise private locations are shown.</Alert>
        <div className="grid gap-4 lg:grid-cols-3">
          {stories.map((story) => <StoryCard key={story.title} {...story} />)}
        </div>
      </PageContainer>
    </main>
  );
}
