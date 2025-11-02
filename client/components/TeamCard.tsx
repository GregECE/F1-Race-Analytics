"use client";
import Link from "next/link";
import React from "react";
import styles from "./teams.module.css"; // on applique ton style sombre

export default function TeamCard({ id, name, nationality, standing, leaderPoints = 1 }: any) {
  const points = Number(standing?.points ?? 0);
  const position = standing?.position ?? "-";
  const percent = Math.round((points / Math.max(1, Number(leaderPoints))) * 100);

  return (
    <article className={styles.card}>
      <Link href={`/teams/${id}`} className={styles.link}>
        <div className={styles.cardContent}>
          <div className={styles.textContent}>
            <h3 className={styles.teamName}>{name}</h3>
            <p className={styles.nationality}>{nationality}</p>

            <div className={styles.progressBar}>
              <div className={styles.progressFill} style={{ width: `${percent}%` }} />
            </div>

            <p className={styles.stats}>
              Position : {position} • Points : {points}
            </p>
          </div>
        </div>
      </Link>
    </article>
  );
}
