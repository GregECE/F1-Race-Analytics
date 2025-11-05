"use client";

import { useEffect, useState } from "react";
import { getDriverStandings, getConstructorStandings } from "@/lib/api";
import ProtectedRoute from "../../../components/ProtectedRoute";

type Mode = "drivers" | "constructors";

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
        const years = Array.from({ length: endYear - startYear + 1 }, (_, i) => startYear + i);
        const results: Record<string, any> = {};
        const batchSize = 5;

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
                if (!results[name]) results[name] = { name, wins: 0, seasons: 0 };
                results[name].wins += parseInt(item.wins);
                results[name].seasons += 1;
              });
            }
          });
          setProgress(Math.round(((i + batch.length) / years.length) * 100));
        }

        const sorted = Object.values(results).sort((a: any, b: any) => b.wins - a.wins);
        setData(sorted.slice(0, 10));
      } catch {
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
      <div className="min-h-screen bg-neutral-950 text-gray-100 p-6 font-[Orbitron]">
        <h1 className="text-3xl font-bold text-center text-red-600 uppercase mb-8">
          Bilan des victoires
        </h1>

        {/* Contrôles */}
        <div className="flex flex-col items-center gap-6 mb-8">
          <div className="flex justify-center gap-4">
            <button
              className={`px-4 py-2 rounded-lg font-semibold border transition-all duration-200 ${
                mode === "drivers"
                  ? "bg-red-600 border-red-700 text-white shadow-lg"
                  : "bg-neutral-800 border-neutral-600 hover:bg-neutral-700"
              }`}
              onClick={() => setMode("drivers")}
            >
              Pilotes
            </button>
            <button
              className={`px-4 py-2 rounded-lg font-semibold border transition-all duration-200 ${
                mode === "constructors"
                  ? "bg-red-600 border-red-700 text-white shadow-lg"
                  : "bg-neutral-800 border-neutral-600 hover:bg-neutral-700"
              }`}
              onClick={() => setMode("constructors")}
            >
              Écuries
            </button>
          </div>

          <div className="flex gap-4 items-center">
            <label>
              De :
              <select
                value={startYear}
                onChange={(e) => setStartYear(parseInt(e.target.value))}
                className="ml-2 bg-neutral-800 text-gray-100 border border-neutral-600 rounded-md px-2 py-1"
              >
                {Array.from({ length: 76 }, (_, i) => 2025 - i).map((y) => (
                  <option key={y}>{y}</option>
                ))}
              </select>
            </label>
            <label>
              à :
              <select
                value={endYear}
                onChange={(e) => setEndYear(parseInt(e.target.value))}
                className="ml-2 bg-neutral-800 text-gray-100 border border-neutral-600 rounded-md px-2 py-1"
              >
                {Array.from({ length: 76 }, (_, i) => 2025 - i).map((y) => (
                  <option key={y}>{y}</option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* Chargement / erreur */}
        {loading && <p className="text-center text-gray-300">Chargement des données...</p>}
        {error && <p className="text-center text-red-600 font-semibold">{error}</p>}

        {/* Tableau des résultats */}
        {!loading && !error && data.length > 0 && (
          <>
            <div className="overflow-x-auto mt-6">
              <table className="w-full border border-neutral-700 bg-neutral-900 text-gray-100 rounded-lg shadow-lg">
                <thead>
                  <tr className="bg-neutral-800 text-red-600 uppercase text-sm">
                    <th className="py-3 px-4 text-left border-b border-red-600">Nom</th>
                    <th className="py-3 px-4 text-left border-b border-red-600">Victoires</th>
                    <th className="py-3 px-4 text-left border-b border-red-600">Saisons</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((row) => (
                    <tr
                      key={row.name}
                      className="hover:bg-neutral-800 transition-colors duration-150"
                    >
                      <td className="py-2 px-4">{row.name}</td>
                      <td className="py-2 px-4">{row.wins}</td>
                      <td className="py-2 px-4">{row.seasons}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Graphique */}
            <h2 className="text-2xl text-center text-red-600 uppercase mt-12 mb-6">
              Graphique des victoires
            </h2>

            <div className="flex flex-col gap-3 w-full max-w-3xl mx-auto">
              {data.map((row) => (
                <div key={row.name} className="flex items-center gap-4">
                  <span className="flex-[0_0_150px] text-right text-sm truncate">{row.name}</span>
                  <div className="flex-1 bg-neutral-700 h-6 rounded-md overflow-hidden">
                    <div
                      className="bg-red-600 h-full flex items-center justify-end text-xs text-white pr-2 transition-all duration-500"
                      style={{ width: `${(row.wins / maxWins) * 100}%` }}
                    >
                      {row.wins}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </ProtectedRoute>
  );
}
