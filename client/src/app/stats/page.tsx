"use client";

import { useEffect, useState } from "react";
import { getDriverStandings, getConstructorStandings } from "@/lib/api";
import styles from "./stats.module.css";
import ProtectedRoute from "../../../components/ProtectedRoute";

type Mode = "drivers" | "constructors"; // création d'un type personnalisé pour choisir le mode entre pilotes et écuries

/* Creation des différents états pour stocker les différentes données nécessaires au fonctionnement de la page */
export default function StatistiquePage() {
  const [mode, setMode] = useState<Mode>("drivers");
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [startYear, setStartYear] = useState(2021);
  const [endYear, setEndYear] = useState(2024);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);

        const years = Array.from(
          { length: endYear - startYear + 1 },
          (_, i) => startYear + i
        );

        const results: Record<string, any> = {}; // Stocke les résultats des pilotes ou écuries
        const batchSize = 5; // Va permettre d'accelerer les requêtes en les groupant par 5

        /* Divise les années en lots pour limiter le nombre de requêtes simultanées, pour eviter de surcharger l'API */
        for (let i = 0; i < years.length; i += batchSize) {
          const batch = years.slice(i, i + batchSize);

          const responses = await Promise.allSettled(
            batch.map((year) =>
              mode === "drivers"
                ? getDriverStandings(String(year))
                : getConstructorStandings(String(year))
            )
          );

          responses.forEach((res) => {
            if (res.status === "fulfilled") {
              res.value.forEach((item: any) => {
                const name =
                  mode === "drivers"
                    ? `${item.Driver.givenName} ${item.Driver.familyName}`
                    : item.Constructor.name;

                if (!results[name]) {
                  results[name] = { name, wins: 0, seasons: 0 };
                }

                results[name].wins += parseInt(item.wins);
                results[name].seasons += 1;
              });
            }
          });

          setProgress(Math.round(((i + batch.length) / years.length) * 100));
        }

        const sorted = Object.values(results).sort(
          (a: any, b: any) => b.wins - a.wins
        );
        setData(sorted.slice(0, 10));
      } catch (e) {
        console.error(e);
        setError("Impossible de charger les statistiques globales.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [mode, startYear, endYear]);

  const maxWins = Math.max(...data.map((d) => d.wins || 0), 1);

  return (
    <ProtectedRoute>
    <div className="page">
      <h1>Bilan des victoires</h1>

      {/* Choix de l'utilisateur entre Pilote et Écurie et sur les saisons qu'il souhaite pour le bilan */}
      <div className={styles.controls}>
        <div className={styles.modeSwitch}>
          <button
            className={`${styles.switchBtn} ${mode === "drivers" ? styles.active : ""}`}
            onClick={() => setMode("drivers")}
          >
            Pilotes
          </button>
          <button
            className={`${styles.switchBtn} ${mode === "constructors" ? styles.active : ""}`}
            onClick={() => setMode("constructors")}
          >
            Écuries
          </button>
        </div>

        <div className="select-year">
          <label>
            De :
            <select
              value={startYear}
              onChange={(e) => setStartYear(parseInt(e.target.value))}
            >
              {Array.from({ length: 76 }, (_, i) => 2025 - i).map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </label>
          <label>
            à :
            <select
              value={endYear}
              onChange={(e) => setEndYear(parseInt(e.target.value))}
            >
              {Array.from({ length: 76 }, (_, i) => 2025 - i).map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {/* Chargement */}
      {loading && (
        <div className={styles.loadingBox}>
          <p className={styles.info}>Chargement des données...</p>
        </div>
      )}

      {error && <p className={styles.error}>{error}</p>}

      {/* Affichage des résultats une fois le chargement terminé */}
      {!loading && !error && data.length > 0 && (
        <>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Nom</th>
                  <th>Victoires</th>
                  <th>Saisons</th>
                </tr>
              </thead>
              <tbody>
                {data.map((row) => (
                  <tr key={row.name}>
                    <td>{row.name}</td>
                    <td>{row.wins}</td>
                    <td>{row.seasons}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className={styles.chartTitle}>
            Graphique de comparaison en fonction du nombre de victoires
          </h2>

          <div className={styles.chartContainer}>
            <div className={styles.barChart}>
              {data.map((row) => (
                <div key={row.name} className={styles.barRow}>
                  <span className={styles.barLabel}>{row.name}</span>
                  <div className={styles.barOuter}>
                    <div
                      className={styles.barFill}
                      style={{ width: `${(row.wins / maxWins) * 100}%` }}
                    >
                      <span className={styles.barValue}>{row.wins}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
    </ProtectedRoute>
  );
}