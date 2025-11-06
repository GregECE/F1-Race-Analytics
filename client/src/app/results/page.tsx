"use client";

import ProtectedRoute from '../../../components/ProtectedRoute'
import { useEffect, useState } from "react";
import { getRaceResults } from "@/lib/api";

export default function ResultsPage() {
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

      <div className="min-h-screen bg-[#0f0f0f] text-gray-100 px-6 py-12">
        <h1 className="text-3xl md:text-4xl font-[Orbitron,sans-serif] text-[#e10600] text-center mb-8 uppercase tracking-wide">
          Résultats de la saison {year}
        </h1>

        {/* Sélecteur d’année */}
        <div className="flex justify-center mb-8">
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

        {/* États */}
        {loading && <p className="text-center text-gray-400">Chargement...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}

        {!loading && !error && (
          <div className="overflow-x-auto mt-6">
            <table className="w-full border border-[#333] bg-[#1a1a1a] text-[#f5f5f5] rounded-lg shadow-md font-[Orbitron,sans-serif] text-sm md:text-base">
              <thead>
                <tr className="bg-[#222] text-[#e10600] uppercase tracking-wider border-b-2 border-[#e10600]">
                  <th className="p-3 text-left">Grand Prix</th>
                  <th className="p-3 text-left">Date</th>
                  <th className="p-3 text-left">Vainqueur</th>
                  <th className="p-3 text-left">Écurie</th>
                  <th className="p-3 text-left">Circuit</th>
                </tr>
              </thead>
              <tbody>
                {races.map((race) => (
                  <tr
                    key={race.round}
                    className="hover:bg-[#2c2c2c] transition-colors duration-200"
                  >
                    <td className="p-3">{race.raceName}</td>
                    <td className="p-3">{race.date}</td>
                    <td className="p-3">
                      {race.Results[0].Driver.givenName}{" "}
                      {race.Results[0].Driver.familyName}
                    </td>
                    <td className="p-3">{race.Results[0].Constructor.name}</td>
                    <td className="p-3">{race.Circuit.circuitName}</td>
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
