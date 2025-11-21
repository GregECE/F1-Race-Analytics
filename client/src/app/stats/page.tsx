"use client";

import ProtectedRoute from '../../../components/ProtectedRoute'
import { useEffect, useState } from "react";
import { getDriverStandings, getConstructorStandings } from "@/lib/api";

type Mode = "drivers" | "constructors";

export default function StatistiquePage() {
  const [mode, setMode] = useState<Mode>("drivers");
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [startYear, setStartYear] = useState(1950);
  const [endYear, setEndYear] = useState(2025);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);
        const years = Array.from({ length: endYear - startYear + 1 }, (_, i) => startYear + i);
        const results: Record<string, any> = {};
        const batchSize = 10;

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
      <div className="min-h-screen bg-[#0f0f0f] text-gray-100 px-6 py-12">
        <h1 className="text-3xl md:text-4xl font-[Orbitron,sans-serif] text-[#e10600] text-center mb-8 uppercase tracking-wide">
          Bilan des victoires
        </h1>

        {/* Contrôles */}
        <div className="flex flex-col items-center gap-6 mb-8">
          <div className="flex justify-center gap-4">
            <button
              className={`px-4 py-2 rounded-lg font-semibold border transition-all duration-200 ${mode === "drivers"
                ? "bg-[#e10600] border-[#e10600] text-white shadow-lg shadow-[#e10600]/50"
                : "bg-[#1a1a1a] border-gray-700 hover:bg-[#252525]"
                }`}
              onClick={() => setMode("drivers")}
            >
              Pilotes
            </button>
            <button
              className={`px-4 py-2 rounded-lg font-semibold border transition-all duration-200 ${mode === "constructors"
                ? "bg-[#e10600] border-[#e10600] text-white shadow-lg shadow-[#e10600]/50"
                : "bg-[#1a1a1a] border-gray-700 hover:bg-[#252525]"
                }`}
              onClick={() => setMode("constructors")}
            >
              Écuries
            </button>
          </div>

          <div className="flex gap-4 items-center flex-wrap justify-center">
            <label className="text-gray-200">
              De :
              <select
                value={startYear}
                onChange={(e) => setStartYear(parseInt(e.target.value))}
                className="ml-2 bg-[#1a1a1a] border border-gray-700 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#e10600]"
              >
                {Array.from({ length: 76 }, (_, i) => 2025 - i).map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </label>
            <label className="text-gray-200">
              à :
              <select
                value={endYear}
                onChange={(e) => setEndYear(parseInt(e.target.value))}
                className="ml-2 bg-[#1a1a1a] border border-gray-700 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#e10600]"
              >
                {Array.from({ length: 76 }, (_, i) => 2025 - i).map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* Chargement / erreur */}
        {loading && <p className="text-center text-gray-400">Chargement des données...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}

        {/* Tableau des résultats */}
        {!loading && !error && data.length > 0 && (
          <>
            <div className="overflow-x-auto mt-8 max-w-4xl mx-auto">
              <table className="w-full border border-gray-700 bg-[#1a1a1a] text-gray-100 rounded-lg shadow-lg">
                <thead>
                  <tr className="bg-[#0f0f0f] text-[#e10600] uppercase text-sm">
                    <th className="py-3 px-4 text-left border-b border-[#e10600]">Nom</th>
                    <th className="py-3 px-4 text-left border-b border-[#e10600]">Victoires</th>
                    <th className="py-3 px-4 text-left border-b border-[#e10600]">Saisons</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((row) => (
                    <tr
                      key={row.name}
                      className="hover:bg-[#252525] transition-colors duration-150 border-b border-gray-700"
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
            <h2 className="text-2xl md:text-3xl text-[#e10600] text-center uppercase mt-12 mb-8 tracking-wide">
              Graphique des victoires
            </h2>

            <div className="flex flex-col gap-4 w-full max-w-3xl mx-auto">
              {data.map((row) => (
                <div key={row.name} className="flex items-center gap-4">
                  <span className="flex-[0_0_150px] text-right text-sm truncate text-gray-300">{row.name}</span>
                  <div className="flex-1 bg-gray-700 h-6 rounded-md overflow-hidden">
                    <div
                      className="bg-[#e10600] h-full flex items-center justify-end text-xs text-white pr-2 transition-all duration-500"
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