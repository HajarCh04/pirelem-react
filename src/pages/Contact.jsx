import { useState } from "react";
import Banner from "../components/Banner.jsx";
import {
  User,
  Building2,
  Mail,
  Phone,
  MessageSquare,
  ChevronDown,
} from "lucide-react";

const domains = [
  "Traitement des eaux usées",
  "Traitement des eaux de process",
  "Station de pompage eau potable",
  "Station de relevage/refoulement",
  "Osmose inverse & Dessalement",
  "Négoce d'équipements",
  "Autre / Non défini",
];
const empty = {
  nom: "",
  societe: "",
  email: "",
  tel: "",
  domaine: "",
  message: "",
};
const inputCls =
  "w-full h-[60px] rounded-2xl border border-gray-200 bg-white pl-14 pr-4 text-[15px] text-[#0A2540] " +
  "placeholder:text-gray-400 focus:outline-none focus:border-[#00A859] focus:ring-4 focus:ring-[#00A859]/10 transition";
const labelCls =
  "block mb-3 text-xs font-extrabold uppercase tracking-[0.12em] text-[#0A2540]";
const iconCls = "absolute left-5 text-gray-400 pointer-events-none";

export default function Contact() {
  const [f, setF] = useState(empty);
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  // Temporary: opens the visitor's mail app. Replace with a fetch() to your backend / Formspree.
  const submit = (e) => {
    e.preventDefault();
    const body = [
      "Nom: " + f.nom,
      "Société: " + f.societe,
      "Email: " + f.email,
      "Téléphone: " + f.tel,
      "Domaine: " + f.domaine,
      "",
      f.message,
    ].join("\n");
    setSent(true);
    window.location.href =
      "mailto:contact@pirelem.com?subject=" +
      encodeURIComponent("Demande de devis - " + f.domaine) +
      "&body=" +
      encodeURIComponent(body);
  };

  return (
    <>
      <Banner
        tag="Nous joindre"
        title="Contact"
        strong="Prêt à démarrer votre projet ?"
      >
        Nos experts hydrauliques sont à votre disposition pour vous accompagner
        de l'étude préliminaire jusqu'à la mise en service.
      </Banner>
      <section className="page bg-[#F8FAFC]">
        <div className="container contact-grid">
          <div>
            <span className="inline-flex items-center gap-2 bg-[#00A859]/10 text-[#00A859] text-xs font-bold px-4 py-2 rounded-full mb-5 tracking-widest uppercase border border-[#00A859]/20">
              Contact & Devis
            </span>
            <h2 className="section-title">Décrivez votre Projet</h2>
            <p style={{ marginBottom: 24 }}>
              Un ingénieur spécialisé vous contactera dans les 24 heures pour
              analyser votre besoin et vous proposer une solution technique
              adaptée.
            </p>
            <div className="space-y-6 bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
              <div class="flex items-start gap-4">
                <div class="w-10 h-10 bg-[#00A859]/10 rounded-lg flex-shrink-0 flex items-center justify-center mt-0.5">
                  <div class="w-3 h-3 rounded-full bg-[#00A859]"></div>
                </div>
                <div>
                  <div class="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1">
                    Email
                  </div>
                  <a
                    href="mailto:contact@pirelem.com"
                    class="text-[#0A2540] font-semibold hover:text-[#00A859] transition-colors"
                  >
                    contact@pirelem.com
                  </a>
                </div>
              </div>
              <div class="flex items-start gap-4">
                <div class="w-10 h-10 bg-[#00A859]/10 rounded-lg flex-shrink-0 flex items-center justify-center mt-0.5">
                  <div class="w-3 h-3 rounded-full bg-[#00A859]"></div>
                </div>
                <div>
                  <div class="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1">
                    Téléphone / GSM
                  </div>
                  <a
                    href="tel:+212660654484"
                    class="text-[#0A2540] font-semibold hover:text-[#00A859] transition-colors"
                  >
                    (+212) 6.60.65.44.84
                  </a>
                </div>
              </div>
              <div class="flex items-start gap-4">
                <div class="w-10 h-10 bg-[#00A859]/10 rounded-lg flex-shrink-0 flex items-center justify-center mt-0.5">
                  <div class="w-3 h-3 rounded-full bg-[#00A859]"></div>
                </div>
                <div>
                  <div class="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1">
                    Adresse
                  </div>
                  <a
                    href="https://maps.google.com/?q=Casablanca,Maroc"
                    class="text-[#0A2540] font-semibold hover:text-[#00A859] transition-colors"
                  >
                    N°85 Rue Nakhla, Angle Rue Prince Moulay Abdellah, 1er étage
                    Appt 1, Hay El Houria – Casablanca, Maroc
                  </a>
                </div>
              </div>
              <div class="flex items-start gap-4">
                <div class="w-10 h-10 bg-[#00A859]/10 rounded-lg flex-shrink-0 flex items-center justify-center mt-0.5">
                  <div class="w-3 h-3 rounded-full bg-[#00A859]"></div>
                </div>
                <div>
                  <div class="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1">
                    Horaires
                  </div>
                  <a
                    href="#"
                    class="text-[#0A2540] font-semibold hover:text-[#00A859] transition-colors"
                  >
                    Lun–Ven : 08h00 – 18h00
                  </a>
                </div>
              </div>
            </div>
          </div>
          <form
            onSubmit={submit}
            className="self-start bg-white rounded-3xl border border-gray-100 shadow-xl shadow-[#0A2540]/5 p-8 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-7"
          >
            <div>
              <label htmlFor="nom" className={labelCls}>
                Nom complet *
              </label>
              <div className="relative flex items-center">
                <User size={18} className={iconCls} />
                <input
                  id="nom"
                  required
                  value={f.nom}
                  onChange={set("nom")}
                  placeholder="Jean Martin"
                  className={inputCls}
                />
              </div>
            </div>

            <div>
              <label htmlFor="societe" className={labelCls}>
                Société *
              </label>
              <div className="relative flex items-center">
                <Building2 size={18} className={iconCls} />
                <input
                  id="societe"
                  required
                  value={f.societe}
                  onChange={set("societe")}
                  placeholder="Votre Entreprise SARL"
                  className={inputCls}
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className={labelCls}>
                Email professionnel *
              </label>
              <div className="relative flex items-center">
                <Mail size={18} className={iconCls} />
                <input
                  id="email"
                  type="email"
                  required
                  value={f.email}
                  onChange={set("email")}
                  placeholder="vous@entreprise.com"
                  className={inputCls}
                />
              </div>
            </div>

            <div>
              <label htmlFor="tel" className={labelCls}>
                Téléphone
              </label>
              <div className="relative flex items-center">
                <Phone size={18} className={iconCls} />
                <input
                  id="tel"
                  type="tel"
                  value={f.tel}
                  onChange={set("tel")}
                  placeholder="+212 XXXXXXXXX"
                  className={inputCls}
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <label htmlFor="domaine" className={labelCls}>
                Domaine concerné
              </label>
              <div className="relative flex items-center">
                <select
                  id="domaine"
                  value={f.domaine}
                  onChange={set("domaine")}
                  className={
                    inputCls.replace("pl-14", "pl-6").replace("pr-4", "pr-12") +
                    " appearance-none cursor-pointer"
                  }
                >
                  <option value="">Sélectionnez un domaine...</option>
                  {domains.map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
                <ChevronDown
                  size={18}
                  className="absolute right-5 text-[#0A2540] pointer-events-none"
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <label htmlFor="message" className={labelCls}>
                Description du projet *
              </label>
              <div className="relative">
                <MessageSquare size={18} className={iconCls + " top-5"} />
                <textarea
                  id="message"
                  required
                  value={f.message}
                  onChange={set("message")}
                  placeholder="Décrivez votre besoin, capacités de traitement, contraintes techniques..."
                  className={
                    inputCls
                      .replace("h-[60px]", "h-[170px]")
                      .replace("pr-4", "pr-5") + " py-4 resize-none"
                  }
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full rounded-2xl bg-gradient-to-r from-[#00A859] to-[#20B2AA] text-white font-bold text-lg py-4 shadow-lg shadow-[#00A859]/20 hover:shadow-xl hover:brightness-105 transition-all"
              >
                Envoyer ma Demande
              </button>
              <p className="text-center text-sm text-gray-400 mt-4">
                Réponse garantie sous 24h · Aucun engagement
              </p>
              {sent && (
                <div className="mt-4 rounded-xl bg-emerald-50 text-emerald-800 font-semibold text-sm px-4 py-3 text-center">
                  Merci ! Votre messagerie s'ouvre pour envoyer la demande.
                </div>
              )}
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
