"use client";

import { useEffect, useState } from "react";

import styles from "./driver.module.css"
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
    <ProtectedRoute>
    <div className="page">
      <h1>Liste des pilotes - Saison {year}</h1>

      {/* Sélecteur d'année */}
      <div className="select-year">
        <label>
          Choisir une année :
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

      {/* Affichage de l’état */}
      {loading && <p>Chargement des pilotes...</p>}
      {error && <p>{error}</p>}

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
              <p>Nationalité : {driver.nationality}</p>
              <p>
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
