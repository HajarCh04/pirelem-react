import { Link } from "react-router-dom";
import { CircleCheckBig } from "lucide-react";
import Reveal from "./Reveal.jsx";
import Arrow from "./Arrow.jsx";

const points = [
  "Études & Ingénierie sur mesure", "Fourniture & Installation clés en main", "Travaux & Génie civil",
  "Mise en marche & Formation des équipes", "Exploitation & Maintenance longue durée",
];

export default function AboutIntro({ id = "apropos" }) {
  return (
    <section
      id={id}
      className="py-28 bg-[#F8FAFC] border-t-[3px] border-[#00A859] overflow-hidden"
    >
      <div className="container mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <Reveal x={-40} className="relative">
            <div className="relative pr-12">
              <img
                src="/images/about1.png"
                alt="Installation industrielle PIRELEM"
                className="w-full h-[480px] object-cover shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/30 to-transparent" />
            </div>
            <div className="absolute top-8 -right-0 bg-[#00A859] text-white p-7 text-center shadow-2xl">
              <div className="text-5xl font-black leading-none">20</div>
              <div className="text-xs font-bold tracking-widest uppercase mt-1.5 opacity-90">
                Ans
                <br />
                d'expertise
              </div>
            </div>
            <div className="absolute -bottom-6 left-0 w-24 h-1 bg-[#00A859]" />
          </Reveal>

          <Reveal x={40}>
            <span className="line-separator mb-6" />
            <h2 className="text-4xl md:text-5xl font-black text-[#0A2540] leading-tight mb-8">
              L'ingénierie de
              <br />
              l'eau au service
              <br />
              <span className="gradient-text">de votre industrie</span>
            </h2>
            <p className="text-gray-500 leading-relaxed mb-5">
              Depuis plus de 20 ans,{" "}
              <strong className="text-[#0A2540]">PIRELEM</strong> s'impose comme
              un acteur de référence dans le secteur de l'ingénierie hydraulique
              et du traitement des eaux, au service des industriels et des
              collectivités.
            </p>
            <p className="text-gray-500 leading-relaxed mb-10">
              Notre approche globale garantit des solutions pérennes,
              performantes et conformes aux normes environnementales les plus
              exigeantes.
            </p>
            <div className="space-y-3.5 mb-10">
              {points.map((p) => (
                <div key={p} className="flex items-start gap-3">
                  <CircleCheckBig
                    size={18}
                    className="text-[#00A859] flex-shrink-0 mt-0.5"
                  />
                  <span className="text-[#0A2540] font-semibold">{p}</span>
                </div>
              ))}
            </div>
            <Link
              to="/expertises"
              className="inline-flex items-center gap-3 bg-[#0A2540] hover:bg-[#00A859] text-white px-8 py-4 font-semibold tracking-wide transition-all duration-300 text-sm"
            >
              Découvrir notre approche <Arrow />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
