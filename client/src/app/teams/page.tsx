"use client";

import { useEffect, useState } from "react";
import styles from "./teams.module.css";
import ProtectedRoute from "../../../components/ProtectedRoute";

export default function TeamsPage() {
  const [year, setYear] = useState<string>("2025");
  const [constructors, setConstructors] = useState<any[]>([]);
  const [standings, setStandings] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Charger les données API
  async function loadData(y: string) {
    setLoading(true);
    setError(null);
    try {
      const [consRes, standRes] = await Promise.all([
        fetch(`https://api.jolpi.ca/ergast/f1/${y}/constructors.json`),
        fetch(`https://api.jolpi.ca/ergast/f1/${y}/constructorStandings.json`)
      ]);
      if (!consRes.ok || !standRes.ok) throw new Error("Erreur API");

      const consJson = await consRes.json();
      const standJson = await standRes.json();

      const cons = consJson?.MRData?.ConstructorTable?.Constructors ?? [];
      const standList =
        standJson?.MRData?.StandingsTable?.StandingsLists?.[0]?.ConstructorStandings ?? [];

      setConstructors(cons);
      setStandings(standList);
    } catch (err) {
      console.error(err);
      setError("Impossible de charger les données des équipes.");
      setConstructors([]);
      setStandings([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData(year);
  }, [year]);

  // Points du leader pour barre de progression
  const leaderPoints = standings?.length
    ? Number(standings[0].points ?? 1)
    : Math.max(1, ...(standings.map((s: any) => Number(s.points || 0))));

  const standingMap = new Map<string, any>();
  standings.forEach((s: any) => standingMap.set(s?.Constructor?.constructorId, s));

  return (
    <ProtectedRoute>
    <div className={styles.page}>
      <h1>Liste des équipes - Saison {year}</h1>

      {/* Sélecteur d'année */}
      <div className={styles.yearSelect}>
        <label>
          Choisir une année :
          <select value={year} onChange={(e) => setYear(e.target.value)}>
            {Array.from({ length: 76 }, (_, i) => 2025 - i).map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* État de chargement / erreur */}
      {loading && <p>Chargement des équipes...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Liste des équipes */}
      <ul className={styles.list}>
        {constructors.map((c: any) => {
          const standing = standingMap.get(c.constructorId);
          const points = Number(standing?.points ?? 0);
          const position = standing?.position ?? "-";
          const percent = Math.round((points / Math.max(1, leaderPoints)) * 100);

          return (
            <li key={c.constructorId} className={styles.card}>
                <h3>
                  {c.name}
                </h3>
                <p>Nationalité : {c.nationality}</p>
                <div className={styles.progressBar}>
                  <div className={styles.progressFill} style={{ width: `${percent}%` }} />
                </div>
                <p>Position : {position} • Points : {points}</p>
            </li>
          );
        })}
      </ul>
    </div>
    </ProtectedRoute>
  );
}
