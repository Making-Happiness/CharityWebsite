import { BookOpen } from "lucide-react";
import Card from "../ui/Card";
import Badge from "../ui/Badge";

export default function StoryCard({ title, program, summary }) {
  return (
    <Card>
      <div className="flex items-start gap-4">
        <span className="rounded-soft bg-navy-50 p-3 text-navy-700"><BookOpen className="h-5 w-5" aria-hidden="true" /></span>
        <div>
          <Badge variant="slate">{program}</Badge>
          <h3 className="mt-3 text-lg font-bold text-navy-900">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-navy-500">{summary}</p>
        </div>
      </div>
    </Card>
  );
}
