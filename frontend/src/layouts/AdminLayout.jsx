import { useEffect, useState } from "react";
import { BarChart3, ClipboardList, FileText, UsersRound } from "lucide-react";
import { classNames } from "../utils/helpers";

const items = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "donations", label: "Donations", icon: ClipboardList },
  { id: "volunteers", label: "Volunteers", icon: UsersRound },
  { id: "reports", label: "Reports", icon: FileText }
];

export default function AdminLayout({ children }) {
  const [active, setActive] = useState("overview");

  useEffect(() => {
    const onScroll = () => {
      const current = items.findLast((item) => {
        const section = document.getElementById(item.id);
        return section && section.getBoundingClientRect().top <= 140;
      });
      if (current) {
        setActive(current.id);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (id) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <section className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[260px_1fr] lg:px-8">
      <aside className="h-fit rounded-soft border border-care-200 bg-white/92 p-4 shadow-lift lg:sticky lg:top-24">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-navy-500">Admin</p>
        <nav className="mt-4 grid gap-2 text-sm font-semibold text-navy-700" aria-label="Admin navigation">
          {items.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={classNames("flex items-center gap-3 rounded-soft px-3 py-2 text-left transition", active === id ? "bg-navy-900 text-white shadow-lift" : "hover:bg-care-100")}
              onClick={() => goTo(id)}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {label}
            </button>
          ))}
        </nav>
      </aside>
      <div>{children}</div>
    </section>
  );
}
