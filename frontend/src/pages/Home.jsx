import { ArrowRight, BookOpenText, CalendarHeart, HandHeart, ShieldCheck, Sparkles } from "lucide-react";
import { useEffect } from "react";
import ImpactStats from "../components/common/ImpactStats";
import PageContainer from "../components/common/PageContainer";
import SectionHeader from "../components/common/SectionHeader";
import TransparencyChart from "../components/common/TransparencyChart";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import { setDocumentMeta } from "../utils/helpers";
import charityGarden from "../assets/images/charity-garden.png";

const trustItems = [
  ["Protected checkout", "Stripe and PH wallet or bank details stay outside raw card handling.", ShieldCheck],
  ["Clear allocation", "Gifts map to medical, nutrition, and emergency support.", HandHeart],
  ["Steady planning", "Monthly giving helps schedule supplies and care coverage.", CalendarHeart]
];

export default function Home() {
  useEffect(() => {
    setDocumentMeta("Home", "Donate, volunteer, and review transparent care program reporting for Mother Theresa Home.");
  }, []);

  return (
    <main className="page-enter">
      <section className="relative overflow-hidden bg-gradient-to-br from-care-50 via-white to-emeraldwarm-50">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-emeraldwarm-100/45 blur-3xl" aria-hidden="true" />
        <div className="absolute bottom-8 right-0 h-80 w-80 rounded-full bg-navy-100/55 blur-3xl" aria-hidden="true" />

        <PageContainer size="wide" className="relative grid gap-8 py-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:py-14">
          <div className="rounded-[1.5rem] border border-white/80 bg-white/82 p-6 shadow-soft ring-1 ring-care-100 backdrop-blur-md sm:p-8">
            <Badge variant="emerald">Pray for orphans. Serve with dignity.</Badge>
            <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-navy-500">
              <Sparkles className="h-4 w-4 text-emeraldwarm-600" aria-hidden="true" />
              Compassionate care, transparent giving, respectful privacy
            </div>
            <h1 className="mt-4 max-w-2xl text-4xl font-bold leading-[1.04] tracking-tight text-navy-900 sm:text-5xl lg:text-6xl">
              A home of hope, care, and faithful compassion.
            </h1>
            <p className="mt-5 max-w-2xl text-lg font-medium leading-8 text-navy-700">
              Support Mother Theresa Home through secure donations, Philippine payment options, volunteer coordination, and clear reporting.
            </p>
            <figure className="mt-6 rounded-soft border border-care-200 bg-gradient-to-br from-white to-care-50 p-5 shadow-inset">
              <BookOpenText className="mb-3 h-6 w-6 text-emeraldwarm-700" aria-hidden="true" />
              <blockquote className="max-w-2xl text-lg font-semibold leading-8 text-navy-900 sm:text-xl">
                "The King will reply, 'Truly I tell you, whatever you did for one of the least of these brothers and sisters of mine, you did for me.'"
              </blockquote>
              <figcaption className="mt-3 text-sm font-medium text-navy-500">Matthew 25:40-45, New International Version</figcaption>
            </figure>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button as="link" to="/donate" size="lg">Donate securely <ArrowRight className="h-4 w-4" aria-hidden="true" /></Button>
              <Button as="link" to="/volunteer" size="lg" variant="navy">Become a volunteer</Button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 rounded-[1.75rem] bg-gradient-to-br from-emeraldwarm-100/70 to-navy-100/80 blur-xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[1.5rem] border border-white bg-white p-2 shadow-soft">
              <img
                src={charityGarden}
                alt="Illustrated garden scene showing compassionate care, children playing, and a welcoming home."
                className="aspect-[16/10] w-full rounded-[1rem] object-cover object-center lg:aspect-[4/3]"
                loading="eager"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:col-span-2">
            {trustItems.map(([title, text, Icon]) => (
              <Card className="p-4" key={title}>
                <Icon className="h-5 w-5 text-emeraldwarm-700" aria-hidden="true" />
                <p className="mt-3 font-semibold text-navy-900">{title}</p>
                <p className="mt-1 text-sm leading-6 text-navy-500">{text}</p>
              </Card>
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="bg-white">
        <PageContainer className="space-y-10 py-12">
          <ImpactStats />
        </PageContainer>
      </section>

      <section className="bg-gradient-to-br from-care-50 to-white">
        <PageContainer className="grid gap-8 py-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeader eyebrow="Transparency" title="A calmer way to see where support goes" description="Program allocations are designed for simple reporting and administrator exports without exposing sensitive resident information." />
          <TransparencyChart />
        </PageContainer>
      </section>

      <section className="bg-white">
        <PageContainer className="py-14">
          <SectionHeader eyebrow="Who It Serves" title="One platform for donors, volunteers, and administrators" description="Each workflow stays clear, focused, and privacy-conscious." />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              ["Donors", "Fast, secure giving with optional anonymous public recognition."],
              ["Volunteers", "A review pipeline that keeps applications organized and respectful."],
              ["Administrators", "Dashboard-ready exports, PDF receipt workflows, and concise metrics."]
            ].map(([title, text]) => <Card key={title}><h3 className="text-lg font-bold text-navy-900">{title}</h3><p className="mt-2 text-sm leading-6 text-navy-500">{text}</p></Card>)}
          </div>
        </PageContainer>
      </section>
    </main>
  );
}
