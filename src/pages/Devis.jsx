import { useState } from "react";
import { Link } from "react-router-dom";
import {
  User,
  Building2,
  Mail,
  Phone,
  MapPin,
  Gauge,
  CalendarClock,
  MessageSquare,
  ChevronDown,
  ClipboardList,
  FileSearch,
  FileCheck2,
} from "lucide-react";
import Banner from "../components/Banner.jsx";

const domains = [
  "Traitement des eaux usées",
  "Traitement des eaux de process",
  "Station de pompage eau potable",
  "Station de relevage/refoulement",
  "Osmose inverse & Dessalement",
  "Négoce d'équipements",
  "Autre / Non défini",
];
const projectTypes = [
  "Nouvelle installation",
  "Extension d'une installation",
  "Rénovation / Remise en état",
  "Maintenance / Exploitation",
  "Fourniture d'équipements",
];
const delays = [
  "Urgent (moins d'1 mois)",
  "1 à 3 mois",
  "3 à 6 mois",
  "Plus de 6 mois",
  "À définir",
];

const steps = [
  [
    ClipboardList,
    "Décrivez votre projet",
    "Remplissez le formulaire avec les informations clés de votre besoin.",
  ],
  [
    FileSearch,
    "Étude technique",
    "Un ingénieur analyse votre demande et vous contacte sous 24 heures.",
  ],
  [
    FileCheck2,
    "Offre détaillée",
    "Vous recevez une proposition technique et chiffrée, sans engagement.",
  ],
];

const empty = {
  nom: "",
  societe: "",
  email: "",
  tel: "",
  domaine: "",
  type: "",
  lieu: "",
  capacite: "",
  delai: "",
  message: "",
};

const inputCls =
  "w-full h-[60px] rounded-2xl border border-gray-200 bg-white pl-14 pr-4 text-[15px] text-[#0A2540] " +
  "placeholder:text-gray-400 focus:outline-none focus:border-[#00A859] focus:ring-4 focus:ring-[#00A859]/10 transition";
const selectCls =
  inputCls.replace("pl-14", "pl-6").replace("pr-4", "pr-12") +
  " appearance-none cursor-pointer";
const labelCls =
  "block mb-3 text-xs font-extrabold uppercase tracking-[0.12em] text-[#0A2540]";
const iconCls = "absolute left-5 text-gray-400 pointer-events-none";

function Field({ label, id, icon: Icon, children }) {
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label}
      </label>
      <div className="relative flex items-center">
        {Icon && <Icon size={18} className={iconCls} />}
        {children}
      </div>
    </div>
  );
}

function Select({ id, value, onChange, placeholder, options, required }) {
  return (
    <div className="relative flex items-center">
      <select
        id={id}
        required={required}
        value={value}
        onChange={onChange}
        className={selectCls}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <ChevronDown
        size={18}
        className="absolute right-5 text-[#0A2540] pointer-events-none"
      />
    </div>
  );
}

export default function Devis() {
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
      "Type de projet: " + f.type,
      "Localisation: " + f.lieu,
      "Capacité / débit estimé: " + f.capacite,
      "Délai souhaité: " + f.delai,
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
        tag="Devis gratuit"
        title="Demander un Devis"
        strong="Une solution technique sur mesure"
      >
        Décrivez-nous votre projet de traitement des eaux ou d'ingénierie
        hydraulique. Nos ingénieurs étudient votre demande et vous répondent
        sous 24 heures, sans engagement.
      </Banner>

      <section className="page bg-[#F8FAFC]">
        <div className="container mx-auto px-8">
          <div className="grid lg:grid-cols-[1fr_1.7fr] gap-12 items-start">
            {/* ---------- Left: steps + contact ---------- */}
            <div>
              <span className="inline-flex items-center gap-2 bg-[#00A859]/10 text-[#00A859] text-xs font-bold px-4 py-2 rounded-full mb-5 tracking-widest uppercase border border-[#00A859]/20">
                Comment ça marche
              </span>
              <h2 className="section-title">Votre devis en 3 étapes</h2>
              <div className="space-y-5 mt-8">
                {steps.map(([Icon, title, text], k) => (
                  <div
                    key={title}
                    className="flex items-start gap-4 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
                  >
                    <div className="w-12 h-12 bg-[#00A859]/10 rounded-xl flex-shrink-0 flex items-center justify-center">
                      <Icon
                        size={22}
                        strokeWidth={1.5}
                        className="text-[#00A859]"
                      />
                    </div>
                    <div>
                      <div className="text-[#00A859] text-xs font-bold tracking-widest uppercase mb-1">
                        Étape {k + 1}
                      </div>
                      <h3 className="text-[#0A2540] font-bold mb-1">{title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">
                        {text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-2xl bg-[#0A2540] text-white p-8">
                <h3 className="font-bold text-lg mb-2">
                  Besoin d'une réponse rapide ?
                </h3>
                <p className="text-gray-400 text-sm mb-5">
                  Appelez-nous directement ou écrivez-nous.
                </p>
                <a
                  href="tel:+212660654484"
                  className="block text-[#00A859] font-bold text-lg mb-1"
                >
                  (+212) 6.60.65.44.84
                </a>
                <a
                  href="mailto:contact@pirelem.com"
                  className="block text-gray-300 hover:text-[#00A859] transition-colors"
                >
                  contact@pirelem.com
                </a>
                <Link
                  to="/contact"
                  className="inline-block mt-5 text-sm font-semibold text-white/80 hover:text-[#00A859] transition-colors"
                >
                  Une simple question ? Page Contact →
                </Link>
              </div>
            </div>

            {/* ---------- Right: form ---------- */}
            <form
              onSubmit={submit}
              className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-[#0A2540]/5 p-8 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-7"
            >
              <Field label="Nom complet *" id="nom" icon={User}>
                <input
                  id="nom"
                  required
                  value={f.nom}
                  onChange={set("nom")}
                  placeholder="Jean Martin"
                  className={inputCls}
                />
              </Field>
              <Field label="Société *" id="societe" icon={Building2}>
                <input
                  id="societe"
                  required
                  value={f.societe}
                  onChange={set("societe")}
                  placeholder="Votre Entreprise SARL"
                  className={inputCls}
                />
              </Field>
              <Field label="Email professionnel *" id="email" icon={Mail}>
                <input
                  id="email"
                  type="email"
                  required
                  value={f.email}
                  onChange={set("email")}
                  placeholder="vous@entreprise.com"
                  className={inputCls}
                />
              </Field>
              <Field label="Téléphone *" id="tel" icon={Phone}>
                <input
                  id="tel"
                  type="tel"
                  required
                  value={f.tel}
                  onChange={set("tel")}
                  placeholder="+212 XXXXXXXXX"
                  className={inputCls}
                />
              </Field>

              <div className="md:col-span-2">
                <label htmlFor="domaine" className={labelCls}>
                  Domaine concerné *
                </label>
                <Select
                  id="domaine"
                  required
                  value={f.domaine}
                  onChange={set("domaine")}
                  placeholder="Sélectionnez un domaine..."
                  options={domains}
                />
              </div>

              {/* <div>
                <label htmlFor="type" className={labelCls}>
                  Type de projet
                </label>
                <Select
                  id="type"
                  value={f.type}
                  onChange={set("type")}
                  placeholder="Sélectionnez un type..."
                  options={projectTypes}
                />
              </div>
              <div>
                <label htmlFor="delai" className={labelCls}>
                  Délai souhaité
                </label>
                <Select
                  id="delai"
                  value={f.delai}
                  onChange={set("delai")}
                  placeholder="Sélectionnez un délai..."
                  options={delays}
                />
              </div> */}

              <Field label="Localisation du projet" id="lieu" icon={MapPin}>
                <input
                  id="lieu"
                  value={f.lieu}
                  onChange={set("lieu")}
                  placeholder="Ville / Région"
                  className={inputCls}
                />
              </Field>
              {/* <Field label="Capacité / débit estimé" id="capacite" icon={Gauge}>
                <input
                  id="capacite"
                  value={f.capacite}
                  onChange={set("capacite")}
                  placeholder="Ex : 500 m³/jour"
                  className={inputCls}
                />
              </Field> */}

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
                  Envoyer ma demande de devis
                </button>
                <p className="text-center text-sm text-gray-400 mt-4">
                  Réponse garantie sous 24h · Gratuit et sans engagement
                </p>
                {sent && (
                  <div className="mt-4 rounded-xl bg-emerald-50 text-emerald-800 font-semibold text-sm px-4 py-3 text-center">
                    Merci ! Votre messagerie s'ouvre pour envoyer la demande.
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
