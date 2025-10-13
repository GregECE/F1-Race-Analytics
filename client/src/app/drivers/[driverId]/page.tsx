import { getDriverDetails } from "@/lib/api";

import styles from "./driver_details.module.css"

export default async function DriverPage({ params }: { params: { driverId: string } }) {
  const driver = await getDriverDetails(params.driverId);

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>
        {driver.givenName} {driver.familyName}
      </h2>
      <p className={styles.info}>
        <strong>Nationalité :</strong> {driver.nationality}
      </p>
      <p className={styles.info}>
        <strong>Date de naissance :</strong> {driver.dateOfBirth}
      </p>
      <p className={styles.info}>
        <strong>Wikipedia :</strong>{" "}
        <a 
          href={driver.url} 
          target="_blank" 
          rel="noopener noreferrer"
          className={styles.link}
        >
          {driver.url}
        </a>
      </p>
    </div>
  );
}
