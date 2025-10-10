export default function HomePage() {
  return (
    <div className="home">
      <h1>Bienvenue sur F1 Race Analytics</h1>

      <p className="intro">
        Explorez les données historiques des courses de Formule 1 depuis 1950.
        Comparez les performances des pilotes, des écuries et découvrez les tendances
        à travers des graphiques interactifs.
      </p>

      <div className="button-group">
        <a href="/drivers" className="btn btn-red">
          Voir les pilotes
        </a>
        <a href="/stats" className="btn btn-dark">
          Statistiques & Graphiques
        </a>
      </div>

      <div className="image-container">
        <img src="/circuit.jpg" alt="Circuit F1" />
      </div>

      <blockquote className="quote">
        "Aerodynamics are for people who can’t build engines."
        <br />
        <span className="quote-author">— Enzo Ferrari</span>
      </blockquote>

    </div>
  );
}
