"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "../../../components/ProtectedRoute";

export default function TeamsPage() {
  const [year, setYear] = useState<string>("2025");
  const [constructors, setConstructors] = useState<any[]>([]);
  const [standings, setStandings] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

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

      setConstructors(consJson.MRData.ConstructorTable.Constructors ?? []);
      setStandings(standJson.MRData.StandingsTable.StandingsLists?.[0]?.ConstructorStandings ?? []);
    } catch {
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

  const leaderPoints = standings?.length
    ? Number(standings[0].points ?? 1)
    : Math.max(1, ...(standings.map((s: any) => Number(s.points || 0))));

  const standingMap = new Map<string, any>();
  standings.forEach((s: any) => standingMap.set(s?.Constructor?.constructorId, s));

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-neutral-950 text-gray-100 p-6 font-[Orbitron]">
        <h1 className="text-3xl font-bold text-center text-red-600 uppercase mb-8">
          Liste des équipes - Saison {year}
        </h1>

        {/* Sélecteur d’année */}
        <div className="text-center mb-6">
          <label className="font-semibold">
            Choisir une année :
            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="ml-2 bg-neutral-800 text-gray-100 border border-neutral-600 rounded-md px-2 py-1"
            >
              {Array.from({ length: 76 }, (_, i) => 2025 - i).map((y) => (
                <option key={y}>{y}</option>
              ))}
            </select>
          </label>
        </div>

        {loading && <p className="text-center text-gray-400">Chargement des équipes...</p>}
        {error && <p className="text-center text-red-600 font-semibold">{error}</p>}

        {/* Liste des équipes */}
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-6 max-w-5xl mx-auto mt-8">
          {constructors.map((c: any) => {
            const standing = standingMap.get(c.constructorId);
            const points = Number(standing?.points ?? 0);
            const position = standing?.position ?? "-";
            const percent = Math.round((points / Math.max(1, leaderPoints)) * 100);

            return (
              <li
                key={c.constructorId}
                className="bg-neutral-900 rounded-xl p-4 shadow-lg border border-neutral-700 hover:-translate-y-1 hover:shadow-red-600/20 transition-all duration-300"
              >
                <h3 className="text-lg font-semibold mb-2 text-white">{c.name}</h3>
                <p className="text-sm text-gray-400 mb-2">Nationalité : {c.nationality}</p>
                <div className="w-full bg-neutral-700 h-2 rounded-md mb-3">
                  <div
                    className="bg-red-600 h-full rounded-md transition-all duration-300"
                    style={{ width: `${percent}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-300">
                  Position : {position} • Points : {points}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </ProtectedRoute>
  );
}
