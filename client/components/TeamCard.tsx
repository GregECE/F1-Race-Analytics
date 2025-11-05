"use client";

import Link from "next/link";
import React from "react";

interface TeamCardProps {
  id: string | number;
  name: string;
  nationality: string;
  standing?: { position?: number; points?: number };
  leaderPoints?: number;
}

export default function TeamCard({
  id,
  name,
  nationality,
  standing,
  leaderPoints = 1,
}: TeamCardProps) {
  const points = Number(standing?.points ?? 0);
  const position = standing?.position ?? "-";
  const percent = Math.round((points / Math.max(1, Number(leaderPoints))) * 100);

  return (
    <article
      className="bg-[#1a1a1a] hover:bg-[#222] transition-all duration-300
                 rounded-xl shadow-[0_0_15px_rgba(225,6,0,0.3)]
                 hover:shadow-[0_0_20px_rgba(225,6,0,0.5)]
                 overflow-hidden w-full sm:w-[300px] mx-auto"
    >
      <Link href={`/teams/${id}`} className="block no-underline text-inherit">
        <div className="p-6">
          <div className="text-center">
            <h3
              className="text-2xl font-extrabold text-[#e10600] uppercase tracking-wide
                         font-[Orbitron,sans-serif] mb-2"
            >
              {name}
            </h3>
            <p className="text-sm text-[#f5f5f5] mb-4">{nationality}</p>

            {/* Barre de progression */}
            <div className="w-full bg-[#333] rounded-full h-3 overflow-hidden mb-4">
              <div
                className="bg-[#e10600] h-full transition-all duration-500"
                style={{ width: `${percent}%` }}
              />
            </div>

            <p className="text-sm text-[#ccc]">
              Position : {position} • Points : {points}
            </p>
          </div>
        </div>
      </Link>
    </article>
  );
}
