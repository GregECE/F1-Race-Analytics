{/*l'objectif de cette fonction est de récupérer la liste des pilotes pour une année donnée*/}
export async function getDrivers(year: string) {
  const res = await fetch(`https://api.jolpi.ca/ergast/f1/${year}/drivers.json`);
  if (!res.ok) {
    throw new Error("Erreur lors du chargement des pilotes");
  }
  const data = await res.json();
  return data.MRData.DriverTable.Drivers;
}

{/*Cette fonction récupère les détails d'un seul pilote en utilisant son ID en paramètre*/}
export async function getDriverDetails(driverId: string) {
  const res = await fetch(`https://api.jolpi.ca/ergast/f1/drivers/${driverId}.json`);
  if (!res.ok) {
    throw new Error("Erreur lors du chargement du pilote");
  }
  const data = await res.json();
  return data.MRData.DriverTable.Drivers[0];
}

{/*Cette fonction récupère les résultats chaque course pour une année donnée*/}
export async function getRaceResults(year: string ) {
  const res = await fetch(`https://api.jolpi.ca/ergast/f1/${year}/results/1.json`);
  if (!res.ok) {
    throw new Error("Erreur lors du chargement des résultats de course");
  }

  const data = await res.json();
  return data.MRData.RaceTable.Races;
}

{/*On charge le classement des pilotes pour une année donnée*/}
export async function getDriverStandings(year: string) {
  const res = await fetch(`https://api.jolpi.ca/ergast/f1/${year}/driverStandings.json`);
  if (!res.ok) {
    throw new Error(`Erreur lors du chargement du classement pilotes ${year}`);
  }
  const data = await res.json();
  return data.MRData.StandingsTable.StandingsLists[0]?.DriverStandings || [];
}

{/*La fonction récupère le classement des écuries pour la saison demandée*/}
export async function getConstructorStandings(year: string) {
  const res = await fetch(`https://api.jolpi.ca/ergast/f1/${year}/constructorStandings.json`);
  if (!res.ok) {
    throw new Error(`Erreur lors du chargement du classement écuries ${year}`);
  }
  const data = await res.json();
  return data.MRData.StandingsTable.StandingsLists[0]?.ConstructorStandings || [];
}

{/*Cette fonction récupère la liste des écuries pour une année donnée*/}
export async function fetchConstructors(year = "current") {
  const res = await fetch(`https://api.jolpi.ca/ergast/f1/${year}/constructors.json`);
  if (!res.ok) throw new Error("Erreur lors du chargement des constructors");
  const data = await res.json();
  return data.MRData;
}

{/*Cette fonction récupère le classement des écuries pour une année donnée*/}
export async function fetchConstructorStandings(year = "current") {
  const res = await fetch(`https://api.jolpi.ca/ergast/f1/${year}/constructorStandings.json`);
  if (!res.ok) throw new Error("Erreur lors du chargement des constructorStandings");
  const data = await res.json();
  return data.MRData;
}