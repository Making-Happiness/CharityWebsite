import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-care-200 bg-navy-900 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.2fr_.8fr_.8fr] lg:px-8">
        <div>
          <div className="flex items-center gap-2 font-semibold"><ShieldCheck className="h-5 w-5 text-emeraldwarm-500" aria-hidden="true" /> Privacy-first care platform</div>
          <p className="mt-4 max-w-md text-sm leading-6 text-white/72">We share program outcomes without exposing resident identities, medical histories, or precise private locations.</p>
        </div>
        <div>
          <p className="font-semibold">Support</p>
          <div className="mt-3 grid gap-2 text-sm text-white/72">
            <Link to="/donate">Donate</Link>
            <Link to="/volunteer">Volunteer</Link>
            <Link to="/transparency">Transparency</Link>
          </div>
        </div>
        <div>
          <p className="font-semibold">Trust</p>
          <div className="mt-3 grid gap-2 text-sm text-white/72">
            <Link to="/faq">FAQ</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/admin">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
