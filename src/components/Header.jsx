import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Phone, ChevronDown, Menu, X } from "lucide-react";
import Social from "./Social.jsx";
import Arrow from "./Arrow.jsx";

const linkCls = ({ isActive }) =>
  "flex items-center gap-1.5 px-4 py-2.5 transition-colors text-[15px] font-semibold tracking-wide rounded-md hover:bg-gray-50 " +
  (isActive ? "text-[#00A859]" : "text-[#0A2540]/80 hover:text-[#0A2540]");

const groupe = [
  ["Qui sommes-nous", "/about#qui-sommes-nous"],
  ["Notre mission", "/about#mission"],
  ["Nos valeurs", "/about#valeurs"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location]);

  return (
    <>
      {/* Top bar */}
      <div className="bg-[#0A2540] text-gray-300 text-xs py-2 md:py-2.5">
        <div className="container mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-2 md:gap-0">
          <span className="tracking-wider uppercase font-medium text-gray-400 text-center text-[10px] md:text-xs">
            Ingénierie · Travaux · Équipements Hydrauliques
          </span>
          <div className="flex items-center gap-4 md:gap-5">
            <a href="tel:+212660654484" className="flex items-center gap-2 hover:text-[#00A859] transition-colors font-semibold">
              <Phone size={12} />(+212) 6.60.65.44.84
            </a>
            <Social variant="top" />
          </div>
        </div>
      </div>

      {/* Main header */}
      <header className="sticky top-0 left-0 right-0 z-50 bg-white border-b border-gray-100">
        <div className="container mx-auto px-8">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex-shrink-0">
              <img src="/images/logo-pirelem.png" alt="PIRELEM" className="h-12 w-auto object-contain" />
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              <div className="relative group">
                <NavLink to="/about" className={linkCls}>
                  Groupe <ChevronDown size={14} className="text-[#0A2540]/60 transition-transform group-hover:rotate-180" />
                </NavLink>
                <div className="absolute left-0 top-full pt-2 hidden group-hover:block group-focus-within:block min-w-[220px]">
                  <div className="bg-white shadow-xl border-t-[3px] border-[#00A859] py-2">
                    {groupe.map(([t, to]) => (
                      <Link key={to} to={to} className="block px-5 py-2.5 text-sm font-semibold text-[#0A2540]/80 hover:text-[#00A859] hover:bg-gray-50">{t}</Link>
                    ))}
                  </div>
                </div>
              </div>
              <NavLink to="/expertises" className={linkCls}>Pôles d'Expertise</NavLink>
              <NavLink to="/realisations" className={linkCls}>Réalisations</NavLink>
              <NavLink to="/contact" className={linkCls}>Contact</NavLink>
            </nav>

            <Link to="/contact"
              className="hidden lg:inline-flex items-center gap-3 bg-[#00A859] hover:bg-[#009049] text-white px-6 py-3 font-semibold text-sm tracking-wide transition-all duration-200 hover:shadow-lg hover:shadow-emerald-900/20">
              Demander un Devis <Arrow />
            </Link>

            <button className="lg:hidden text-[#0A2540] p-2" aria-label="Menu" onClick={() => setOpen(!open)}>
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden border-t border-gray-100 bg-white px-8 py-4 space-y-1">
            <Link to="/about" className="block py-2.5 font-semibold text-[#0A2540]">Groupe</Link>
            {groupe.map(([t, to]) => (
              <Link key={to} to={to} className="block py-2 pl-4 text-sm text-[#0A2540]/70">{t}</Link>
            ))}
            <Link to="/expertises" className="block py-2.5 font-semibold text-[#0A2540]">Pôles d'Expertise</Link>
            <Link to="/realisations" className="block py-2.5 font-semibold text-[#0A2540]">Réalisations</Link>
            <Link to="/contact" className="block py-2.5 font-semibold text-[#0A2540]">Contact</Link>
            <Link to="/contact" className="inline-flex items-center gap-3 bg-[#00A859] text-white px-6 py-3 font-semibold text-sm mt-2">
              Demander un Devis <Arrow />
            </Link>
          </div>
        )}
      </header>
    </>
  );
}
