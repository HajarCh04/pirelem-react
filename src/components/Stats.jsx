import Reveal from "./Reveal.jsx";

const items = [["20+", "Années d'expertise"], ["150+", "Installations réalisées"], ["300+", "Clients industriels"], ["100%", "Clés en main"]];

export default function Stats() {
  return (
    <section className="py-0 bg-[#0A2540] border-t-[3px] border-[#00A859]">
      <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
        {items.map(([n, l], i) => (
          <Reveal key={l} y={20} delay={i * 0.1} className="py-16 px-8 text-center">
            <div className="text-5xl md:text-6xl font-black text-[#00A859] mb-2 tracking-tight">{n}</div>
            <div className="text-gray-400 text-xs tracking-[0.15em] uppercase font-medium">{l}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
