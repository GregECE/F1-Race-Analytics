"use client";

import ProtectedRoute from '../../../components/ProtectedRoute'
import { useEffect, useState } from "react";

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
      <div className="min-h-screen bg-[#0f0f0f] text-gray-100 px-6 py-12">
        <h1 className="text-3xl md:text-4xl font-[Orbitron,sans-serif] text-[#e10600] text-center mb-8 uppercase tracking-wide">
          Liste des équipes – Saison {year}
        </h1>

        {/* Sélecteur d'année */}
        <div className="flex justify-center mb-10">
          <label className="text-gray-200">
            Choisir une année :
            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="ml-2 bg-[#1a1a1a] border border-gray-700 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#e10600]"
            >
              {Array.from({ length: 76 }, (_, i) => 2025 - i).map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* État de chargement / erreur */}
        {loading && <p className="text-center text-gray-400">Chargement des équipes...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}

        {/* Liste des équipes */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mt-6">
          {constructors.map((c: any) => {
            const standing = standingMap.get(c.constructorId);
            const points = Number(standing?.points ?? 0);
            const position = standing?.position ?? "-";
            const percent = Math.round((points / Math.max(1, leaderPoints)) * 100);

            return (
              <li
                key={c.constructorId}
                className="bg-[#1a1a1a] p-4 rounded-lg shadow-md hover:shadow-[#e10600]/30 hover:-translate-y-1 transition-all duration-300"
              >
                <h3 className="text-xl font-semibold mb-2 text-[#e10600]">
                  {c.name}
                </h3>
                <p className="text-gray-300">Nationalité : {c.nationality}</p>
                <div className="w-full bg-neutral-700 h-2 rounded-md mb-3 mt-3">
                  <div
                    className="bg-[#e10600] h-full rounded-md transition-all duration-300"
                    style={{ width: `${percent}%` }}
                  ></div>
                </div>
                <p className="text-gray-400 text-sm">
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