import styles from './home.module.css';

export default function HomePage() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Bienvenue sur F1 Race Analytics</h1>

      <p className={styles.intro}>
        Explorez les données historiques des courses de Formule 1 depuis 1950.
        Comparez les performances des pilotes, des écuries et découvrez les tendances
        à travers des graphiques interactifs.
      </p>

      <div className={styles.buttonGroup}>
        <a href="/drivers"  className={`${styles.btn} ${styles.btnRed}`}>
          Voir les pilotes
        </a>
        <a href="/stats" className={`${styles.btn} ${styles.btnDark}`}>
          Statistiques & Graphiques
        </a>
      </div>

      <div className={styles.imageContainer}>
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
