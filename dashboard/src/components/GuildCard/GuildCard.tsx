"use client";

import { Guild } from "@/lib/types";
import styles from "./GuildCard.module.css";



interface Props {
  guild: Guild;
  onClick: () => void;
}

export default function GuildCard({ guild, onClick }: Props) {
  const iconUrl = guild.icon
    ? `https://cdn.discordapp.com/icons/${guild.id}/${guild.icon}.png`
    : "https://placehold.co/64x64?text=No+Icon";

  return (
    <div className={styles.card} onClick={onClick}>
      <div className={styles.header}>
        <img src={iconUrl} alt={guild.name} className={styles.icon} />
        <div>
          <p className={styles.name}>{guild.name}</p>
          {/* {guild.owner && <p className={styles.owner}>Owner</p>} */}
        </div>
      </div>
    </div>
  );
}
