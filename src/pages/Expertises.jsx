import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight, CircleCheck } from "lucide-react";
import Banner from "../components/Banner.jsx";
import Arrow from "../components/Arrow.jsx";
import { expertises } from "../data/expertises.js";

export default function Expertises() {
  const [params, setParams] = useSearchParams();
  const current =
    expertises.find((e) => e.id === params.get("tab")) || expertises[0];

  return (
    <>
      <Banner
        tag="Savoir-faire"
        title="Pôles d'Expertise"
        strong="L'excellence au service de l'eau"
      >
        De l'ingénierie préliminaire jusqu'à la mise en service, nos différents
        pôles d'expertise couvrent l'intégralité du cycle de l'eau pour répondre
        aux défis de demain.
      </Banner>

      <section className="bg-white">
        <div className="container mx-auto px-8">
          <div className="grid lg:grid-cols-[380px_1fr]">
            {/* ---------- Left menu ---------- */}
            <aside className="py-12 lg:pr-12 lg:border-r border-gray-100">
              <div role="tablist" className="flex flex-col">
                {expertises.map((e) => {
                  const active = e.id === current.id;
                  return (
                    <button
                      key={e.id}
                      role="tab"
                      aria-selected={active}
                      onClick={() => setParams({ tab: e.id })}
                      className={
                        "group w-full flex items-center justify-between gap-4 px-8 py-6 text-left text-sm font-bold uppercase tracking-wide border-l-4 transition-all duration-200 " +
                        (active
                          ? "bg-white border-[#00A859] text-[#0A2540] shadow-sm"
                          : "border-transparent text-gray-500 hover:bg-[#F8FAFC] hover:text-[#0A2540]")
                      }
                    >
                      {e.label}
                      <ChevronRight
                        size={18}
                        className={
                          active
                            ? "text-[#00A859]"
                            : "text-gray-300 group-hover:text-[#00A859] transition-colors"
                        }
                      />
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* ---------- Right content ---------- */}
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="py-12 lg:pl-14"
            >
              <div className="flex items-center gap-5 mb-5">
                <span className="w-14 h-[2px] bg-[#00A859]" />
                <span className="text-[#00A859] text-xs font-bold tracking-[0.3em] uppercase">
                  {current.title}
                </span>
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-[2.6rem] font-black text-[#0A2540] leading-tight tracking-tight mb-6">
                {current.heading}
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-10 max-w-3xl">
                {current.intro}
              </p>

              <h4 className="flex items-center gap-3 text-sm font-bold uppercase tracking-wide text-[#0A2540] mb-6">
                <span className="w-2 h-2 rounded-full bg-[#00A859]" />
                Compétences clés
              </h4>
              <div className="grid sm:grid-cols-2 gap-x-12 gap-y-4 mb-12">
                {current.skills.map((s) => (
                  <div key={s} className="flex items-start gap-3">
                    <CircleCheck
                      size={20}
                      strokeWidth={1.5}
                      className="text-[#00A859] flex-shrink-0 mt-0.5"
                    />
                    <span className="text-[#0A2540]/90 font-medium">{s}</span>
                  </div>
                ))}
              </div>

              <img
                src={current.image}
                alt={current.heading}
                className="w-full h-[280px] md:h-[420px] object-cover rounded-2xl shadow-lg"
              />

              <Link
                to="/contact"
                className="inline-flex items-center gap-3 bg-[#00A859] hover:bg-[#009049] text-white px-8 py-4 font-semibold tracking-wide transition-all text-sm mt-10"
              >
                En savoir plus & Demander un Devis <Arrow />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
