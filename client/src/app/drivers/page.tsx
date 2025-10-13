"use client";

import { useEffect, useState } from "react";

import styles from "./driver.module.css"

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
    } catch (err) {
      console.error(err);
      setError("Impossible de récupérer les données de l'API.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchDrivers(year);
  }, [year]);

  return (
    <div className={styles.page}>
      <h2 className="text-3xl font-bold mb-6">Liste des pilotes - Saison {year}</h2>

      {/* Sélecteur d'année */}
      <div className={styles.yearSelect}>
        <label htmlFor="year" className="mr-3 font-medium text-gray-700">
          Choisir une année :
        </label>
        <select
          id="year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="border rounded-md px-3 py-2 text-gray-700 bg-white shadow-sm focus:outline-none focus:ring focus:ring-red-400"
        >
          {Array.from({ length: 76 }, (_, i) => 2025 - i).map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </div>

      {/* Affichage de l’état */}
      {loading && <p className="text-gray-500">Chargement des pilotes...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {/* Liste des pilotes */}
      <ul className={styles.list}>
        {drivers.map((driver) => (
          <li
            key={driver.driverId}
            className={styles.card}
          >
            <a href={`/drivers/${driver.driverId}`}>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {driver.givenName} {driver.familyName}
              </h3>
              <p className="text-gray-600">Nationalité : {driver.nationality}</p>
              <p className="text-gray-500 text-sm">
                Code : {driver.code || "N/A"}
              </p>
            </a>
          </li>
        ))}
      </ul>

      <blockquote className="quote">
        "To achieve anything in this game, you must be prepared to dabble in the boundary of disaster."
        <br />
        <span className="quote-author">— Stirling Moss</span>
      </blockquote>
    </div>
  );
}
