export default function HomePage() {
  return (
    <div className="text-center py-20 px-4">
      <h1
        className="text-[3.5rem] font-extrabold mb-6 text-[#e10600] font-[Orbitron,sans-serif]
                   uppercase tracking-[2px] -skew-x-[10deg]
                   [text-shadow:2px_2px_0_#000,0_0_15px_rgba(225,6,0,0.8)]"
      >
        Bienvenue sur F1 Race Analytics
      </h1>

      <p className="text-[1.2rem] text-[#f5f5f5] max-w-[700px] mx-auto mb-10 leading-[1.8]">
        Explorez les données historiques des courses de Formule 1 depuis 1950.
        Comparez les performances des pilotes, des écuries et découvrez les
        tendances à travers des graphiques interactifs.
      </p>

      <div className="flex justify-center flex-wrap gap-5 mb-8">
        <a
          href="/drivers"
          className="px-6 py-3.5 rounded-lg font-bold no-underline transition-all duration-300 
                     shadow-[0_0_10px_rgba(0,0,0,0.4)] tracking-[1px]
                     bg-[#e10600] text-white hover:bg-[#ff1a1a]
                     hover:shadow-[0_0_15px_rgba(225,6,0,0.7)]"
        >
          Voir les pilotes
        </a>

        <a
          href="/results"
          className="px-6 py-3.5 rounded-lg font-bold no-underline transition-all duration-300 
                     shadow-[0_0_10px_rgba(0,0,0,0.4)] tracking-[1px]
                     bg-[#222] text-white hover:bg-black
                     hover:shadow-[0_0_15px_rgba(255,255,255,0.4)]"
        >
          Voir les résultats des courses
        </a>

        <a
          href="/stats"
          className="px-6 py-3.5 rounded-lg font-bold no-underline transition-all duration-300 
                     shadow-[0_0_10px_rgba(0,0,0,0.4)] tracking-[1px]
                     bg-[#0055a4] text-white hover:bg-[#0077ff]
                     hover:shadow-[0_0_15px_rgba(0,119,255,0.6)]"
        >
          Statistiques & Graphiques
        </a>
      </div>

      <div className="mt-12">
        <img
          src="/f1.jpg"
          alt="F1"
          className="w-full max-w-[700px] h-auto rounded-xl shadow-[0_0_25px_rgba(225,6,0,0.5)] mx-auto"
        />
      </div>
    </div>
  );
}
