"use client"; // Permet d'indiquer a Next.js que ce composant doit s'utiliser dans le navigateur, et donc pas sur le serveur

import { useEffect, useState } from "react";
import { getRaceResults } from "@/lib/api";

import styles from "./stats.module.css" // Importation des styles spécifiques à cette page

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
    <div className={`${styles.page} container`}>
      <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
        Résultats de la saison {year}
      </h1>

      <div className="flex justify-center mb-6">
        <select
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 shadow-sm"
        >
          {Array.from({ length: 76 }, (_, i) => 2025 - i).map((y) => (
            <option key={y} value={y.toString()}>
              {y}
            </option>
          ))}
        </select>
      </div>

      {loading && <p className="text-center text-gray-500">Chargement...</p>}
      {error && <p className="text-center text-red-600">{error}</p>}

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
                  <td> {race.raceName}</td>
                  <td> {race.date}</td>
                  <td>
                    {race.Results[0].Driver.givenName}{" "}
                    {race.Results[0].Driver.familyName}
                  </td>
                  <td> 
                    {race.Results[0].Constructor.name}
                  </td>
                  <td> {race.Circuit.circuitName}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
