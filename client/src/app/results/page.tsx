"use client"; 

import { useEffect, useState } from "react";
import { getRaceResults } from "@/lib/api";
import ProtectedRoute from "../../../components/ProtectedRoute";

import styles from "./results.module.css"; // Importation des styles spécifiques à cette page

export default function StatsPage() {
  const [year, setYear] = useState("2025");
  const [races, setRaces] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchRaces() {
      try {
        setLoading(true);
        setError(null);
        const data = await getRaceResults(year);
        setRaces(data);
      } catch {
        setError("Impossible de récupérer les données de l’API.");
      } finally {
        setLoading(false);
      }
    }
    fetchRaces();
  }, [year]);

  return (
    <ProtectedRoute>
    <div className="page">
      <h1>Résultats de la saison {year}</h1>

      {/* Sélecteur d'année */}
      <div className="select-year">
        <label>Choisir une année :
          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
          >
            {Array.from({ length: 76 }, (_, i) => 2025 - i).map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* États de chargement / erreur */}
      {loading && <p>Chargement...</p>}
      {error && <p>{error}</p>}

      {/* Tableau des résultats */}
      {!loading && !error && (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Grand Prix</th>
                <th>Date</th>
                <th>Vainqueur</th>
                <th>Écurie</th>
                <th>Circuit</th>
              </tr>
            </thead>
            <tbody>
              {races.map((race) => (
                <tr key={race.round}>
                  <td>{race.raceName}</td>
                  <td>{race.date}</td>
                  <td>
                    {race.Results[0].Driver.givenName}{" "}
                    {race.Results[0].Driver.familyName}
                  </td>
                  <td>{race.Results[0].Constructor.name}</td>
                  <td>{race.Circuit.circuitName}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
    </ProtectedRoute>
  );
}
