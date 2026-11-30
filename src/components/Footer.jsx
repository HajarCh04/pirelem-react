import { Link } from "react-router-dom";
import { ChevronRight, MapPin, Phone, Mail } from "lucide-react";
import Social from "./Social.jsx";

const links = [["Groupe", "/about"], ["Pôles d'expertise", "/expertises"], ["Réalisations", "/realisations"], ["Contact", "/contact"]];

export default function Footer() {
  return (
    <footer className="relative pt-10 pb-12 bg-transparent border-t-4 border-[#00A859] overflow-hidden">
      {/* decorative wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] z-0 opacity-40">
        <svg className="relative block w-full h-[60px] md:h-[90px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#0A2540" />
          <path d="M0,0V46.29c47.79,22.2,103.59,32.15,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V120H0Z" fill="#00A859" opacity="0.9" />
        </svg>
      </div>

      <div className="container mx-auto px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8">
          <div className="flex flex-col items-start justify-start">
            <Link to="/" className="inline-block mb-6">
              <img src="/images/logo-pirelem.png" alt="PIRELEM" className="h-16 w-auto object-contain" />
            </Link>
            <Social variant="footer" />
          </div>

          <div className="flex flex-col">
            <ul className="space-y-3">
              {links.map(([t, to]) => (
                <li key={to}>
                  <Link to={to} className="text-[#0A2540] text-sm font-bold uppercase tracking-wide hover:text-[#00A859] transition-colors flex items-center gap-2">
                    <ChevronRight size={16} className="text-[#00A859]" /> {t}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col">
            <h4 className="text-[#0A2540] font-bold text-sm uppercase tracking-wide mb-3">Informations de contact</h4>
            <div className="text-[#0A2540]/80 text-[13px] font-medium leading-relaxed mb-4 space-y-2">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-[#00A859] mt-0.5 flex-shrink-0" />
                <span>N°85 Rue Nakhla, Angle Rue Prince Moulay Abdellah<br />1er étage Appt 1 – Hay El Houria<br />Casablanca – Maroc</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-[#00A859] flex-shrink-0" />
                <span>(+212) 6.60.65.44.84</span>
              </div>
            </div>
            <h4 className="text-[#0A2540] font-bold text-sm uppercase tracking-wide mb-4 flex items-center gap-3">
              <Mail size={16} className="text-[#00A859] flex-shrink-0" />
              <span>Nous écrire : <a href="mailto:contact@pirelem.com" className="hover:text-[#00A859] transition-colors">contact@pirelem.com</a></span>
            </h4>
          </div>
        </div>
      </div>
    </footer>
  );
}
