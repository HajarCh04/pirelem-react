import Banner from "../components/Banner.jsx";
import AboutIntro from "../components/AboutIntro.jsx";
import Stats from "../components/Stats.jsx";
import Reveal from "../components/Reveal.jsx";
import { ShieldCheck, Target, Lightbulb, Leaf, Users } from "lucide-react";

const values = [
  [
    "Exigence & Qualité",
    "Nous ne faisons aucun compromis sur la qualité de nos installations. Chaque projet est exécuté avec une rigueur absolue pour garantir une durabilité maximale.",
    ShieldCheck,
  ],
  [
    "Performance",
    "L'optimisation des rendements hydrauliques et énergétiques est au cœur de nos conceptions pour maximiser la rentabilité de vos investissements.",
    Target,
  ],
  [
    "Innovation",
    "Nous intégrons les dernières technologies (membranes, IoT, automatisation SCADA) pour anticiper les défis de demain.",
    Lightbulb,
  ],
  [
    "Éco-responsabilité",
    "Le traitement de l'eau est intrinsèquement lié à la préservation de l'environnement. Nous concevons des solutions minimisant l'impact écologique.",
    Leaf,
  ],
  [
    "Partenariat de confiance",
    "Nous nous positionnons comme un véritable partenaire stratégique, engagé sur le long terme aux côtés de nos clients industriels.",
    Users,
  ],
];

export default function About() {
  return (
    <>
      <Banner
        tag="Le Groupe"
        title="Qui sommes-nous"
        strong="L'expertise au fil de l'eau"
      >
        Découvrez l'histoire, la mission et les valeurs fondamentales qui
        guident notre action depuis plus de deux décennies.
      </Banner>

      <AboutIntro id="qui-sommes-nous" />
      <Stats />

      <section className="mission page" id="mission">
        <div className="container mx-auto px-8 text-center max-w-3xl">
          <span className="inline-flex items-center gap-2 bg-[#00A859]/10 text-[#00A859] text-xs font-bold px-4 py-2 rounded-full mb-6 tracking-widest uppercase border border-[#00A859]/20">
            Notre Mission
          </span>
          <h2 class="text-3xl md:text-5xl font-black text-[#0A2540] mb-10 leading-tight">
            Garantir l'accès à une eau{" "}
            <span class="text-[#00A859]">pure, sûre</span> et{" "}
            <span class="text-[#00A859]">durable</span> pour les industries et
            les territoires.
          </h2>
          <p>
            La ressource en eau n'a jamais été aussi stratégique et sous
            tension. Notre mission est d'apporter notre maîtrise technique
            absolue pour traiter, valoriser et distribuer chaque goutte d'eau
            avec la plus grande efficience. Nous transformons les contraintes
            environnementales de nos clients en avantages compétitifs.
          </p>
        </div>
      </section>

      {/* ---------- NOS VALEURS ---------- */}
      <section className="py-28 bg-[#0A2540] overflow-hidden" id="valeurs">
        <div className="container mx-auto px-8">
          <Reveal
            y={30}
            className="flex flex-col md:flex-row md:items-center gap-8 md:gap-12 mb-16"
          >
            <div>
              <div className="flex items-center gap-5 mb-4">
                <span className="w-14 h-[2px] bg-[#00A859]" />
                <span className="text-[#00A859] text-xs font-bold tracking-[0.3em] uppercase">
                  ADN de l'entreprise
                </span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-white leading-none tracking-tight">
                Nos valeurs
              </h2>
            </div>
            <p className="md:border-l md:border-white/10 md:pl-8 md:py-4 max-w-xl text-gray-400 text-lg leading-relaxed">
              Plus que de simples mots, ces principes dictent nos choix
              technologiques, nos méthodes de travail et notre relation avec nos
              partenaires.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map(([title, text, Icon], k) => (
              <Reveal
                key={title}
                y={20}
                delay={(k % 3) * 0.1}
                className="h-full"
              >
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] hover:bg-white/10 hover:-translate-y-1 transition-all duration-300 p-10">
                  <div className="w-16 h-16 rounded-xl bg-[#00A859]/20 flex items-center justify-center mb-8">
                    <Icon
                      size={28}
                      strokeWidth={1.5}
                      className="text-[#00A859]"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
