"use client";

import { useState } from "react";
import styles from "./GuildList.module.css";
import GuildCard from "../GuildCard/GuildCard";
import { DiscordGuild } from "@/lib/types";
import GuildDetails from "../GuildDetails/GuildDetails";


export default function GuildList({ guilds }: { guilds: DiscordGuild[] }) {
  const [selectedGuild, setSelectedGuild] = useState<DiscordGuild | null>(null);

  return (
    <div>
      {!selectedGuild ? (
        <div className={styles.container}>
          {guilds.map((g) => (
            <GuildCard
              key={g.id}
              guild={g}
              onClick={() => setSelectedGuild(g)}
            />
          ))}
        </div>
      ) : (
        <GuildDetails guild={selectedGuild} onBack={() => setSelectedGuild(null)} />
      )}
    </div>
  );
}
