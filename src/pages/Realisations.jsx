import { useState } from "react";
import Banner from "../components/Banner.jsx";

const projects = [
  ["Station d'épuration Al Barid", "Traitement des eaux usées", "water_treatment_plant_1786389558168.jpg"],
  ["Usine de dessalement de Dakhla", "Osmose inverse & Dessalement", "desalination_facility_1786389566728.jpg"],
  ["Station de relevage Hay Riad", "Stations de relevage", "pumping_station_1786389581305.jpg"],
  ["Filtration Eaux de Process Usine X", "Traitement des eaux de process", "process_water_1786389589548.jpg"],
  ["Pompage Eau Potable Agadir", "Stations de pompage", "pumping_station_1786389581305.jpg"],
  ["Équipements Hydrauliques Tanger Med", "Négoce d'équipements", "water_treatment_plant_1786389558168.jpg"],
];
const cats = ["Tous", ...new Set(projects.map((p) => p[1]))];

export default function Realisations() {
  const [cat, setCat] = useState("Tous");
  const shown = projects.filter((p) => cat === "Tous" || p[1] === cat);

  return (
    <>
      <Banner
        tag="Portfolio"
        title="Nos Réalisations"
        strong="Construire des projets innovants et durables"
      >
        Découvrez nos projets phares, conçus avec une exigence absolue de
        qualité, d'innovation et de respect de l'environnement pour nos
        partenaires industriels et publics.
      </Banner>
      <section className="py-16 bg-white">
        <div className="container mx-auto px-8">
          {/* ---------- Filters ---------- */}
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-16">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={
                  "rounded-full py-2 px-3 transition-all duration-300 border " +
                  (c === cat
                    ? "bg-[#0A2540] border-[#0A2540] text-white shadow-xl shadow-[#0A2540]/30"
                    : "bg-white border-gray-200 text-gray-500 hover:border-[#00A859] hover:text-[#0A2540]")
                }
              >
                {c}
              </button>
            ))}
          </div>

          {/* ---------- Projects ---------- */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {shown.map(([title, category, file]) => (
              <article
                key={title}
                className="group relative h-[420px] md:h-[540px] rounded-2xl overflow-hidden shadow-xl bg-[#0A2540] transition-transform duration-500 hover:scale-[1.03] hover:z-10"
              >
                <img
                  src={"/images/realisations/" + file}
                  alt={title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050E1A] via-[#050E1A]/60 to-transparent to-60%" />

                <div className="absolute inset-x-0 bottom-0 p-8 text-center">
                  <span className="block text-[#00A859] uppercase">
                    {category}
                  </span>
                  <span className="block w-10 h-[2px] bg-[#00A859] mx-auto my-4" />
                  <h3 className="text-white uppercase">{title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
