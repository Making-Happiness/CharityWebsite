import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { HeartHandshake, Menu, X } from "lucide-react";
import Button from "../ui/Button";
import { classNames } from "../../utils/helpers";

const links = [
  ["Donate", "/donate"],
  ["Volunteer", "/volunteer"],
  ["Transparency", "/transparency"],
  ["Stories", "/stories"],
  ["About", "/about"],
  ["FAQ", "/faq"]
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navLink = ({ isActive }) => classNames("rounded-soft px-3 py-2 text-sm font-semibold transition", isActive ? "bg-care-100 text-navy-900" : "text-navy-700 hover:bg-care-100");

  return (
    <header className="sticky top-0 z-30 border-b border-care-200/80 bg-white/92 shadow-sm backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8" aria-label="Primary navigation">
        <Link to="/" className="flex min-w-0 items-center gap-3 font-bold text-navy-900" onClick={() => setOpen(false)}>
          <span className="rounded-soft bg-gradient-to-br from-emeraldwarm-50 to-care-50 p-2 text-emeraldwarm-700 ring-1 ring-emeraldwarm-100"><HeartHandshake className="h-5 w-5" aria-hidden="true" /></span>
          <span className="truncate">Mother Theresa Home</span>
        </Link>
        <div className="hidden items-center gap-1 lg:flex">
          {links.map(([label, href]) => <NavLink key={href} to={href} className={navLink}>{label}</NavLink>)}
        </div>
        <div className="hidden items-center gap-3 lg:flex">
          <Button as="link" to="/contact" variant="secondary">Contact</Button>
          <Button as="link" to="/donate">Donate</Button>
        </div>
        <button className="rounded-soft p-2 text-navy-900 hover:bg-care-100 lg:hidden" type="button" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </nav>
      {open ? (
        <div className="border-t border-care-200 bg-white px-4 py-4 shadow-lift lg:hidden">
          <div className="grid gap-2">
            {links.map(([label, href]) => <NavLink key={href} to={href} className={navLink} onClick={() => setOpen(false)}>{label}</NavLink>)}
            <Button as="link" to="/donate" className="mt-2" onClick={() => setOpen(false)}>Donate securely</Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
