"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "../../../components/ProtectedRoute";

export default function DriversPage() {
  const [year, setYear] = useState("2025");
  const [drivers, setDrivers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function fetchDrivers(selectedYear: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`https://api.jolpi.ca/ergast/f1/${selectedYear}/drivers.json`);
      if (!res.ok) throw new Error("Erreur lors du chargement des pilotes");
      const data = await res.json();
      setDrivers(data.MRData.DriverTable.Drivers);
    } catch {
      setError("Impossible de récupérer les données de l'API.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchDrivers(year);
  }, [year]);

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#0f0f0f] text-gray-100 px-6 py-12">
        <h1 className="text-3xl md:text-4xl font-[Orbitron,sans-serif] text-[#e10600] text-center mb-8 uppercase tracking-wide">
          Liste des pilotes – Saison {year}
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
        {loading && <p className="text-center text-gray-400">Chargement des pilotes...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}

        {/* Liste des pilotes */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mt-6">
          {drivers.map((driver) => (
            <li
              key={driver.driverId}
              className="bg-[#1a1a1a] p-4 rounded-lg shadow-md hover:shadow-[#e10600]/30 hover:-translate-y-1 transition-all duration-300"
            >
              <a
                href={`/drivers/${driver.driverId}`}
                className="text-gray-100 no-underline"
              >
                <h3 className="text-xl font-semibold mb-2 text-[#e10600]">
                  {driver.givenName} {driver.familyName}
                </h3>
                <p className="text-gray-300">Nationalité : {driver.nationality}</p>
                <p className="text-gray-400 text-sm">
                  Code : {driver.code || "N/A"}
                </p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </ProtectedRoute>
  );
}
