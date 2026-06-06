import { fetchUserGuilds } from "@/lib/api";
import styles from "./page.module.css";
import Header from "@/components/Header/Header";
import QuickActions from "@/components/QuickActions/QuickActions";

import { DiscordGuild } from "@/lib/types";
import GuildList from "@/components/GuildList/GuildList";
import { redirect } from "next/navigation";

export default async function Home() {
  let guilds: {
    adminGuilds: DiscordGuild[];
    botGuilds: DiscordGuild[];
    manageableGuilds: DiscordGuild[];
  };
  try {
    guilds = await fetchUserGuilds<{
      adminGuilds: DiscordGuild[];
      botGuilds: DiscordGuild[];
      manageableGuilds: DiscordGuild[];
    }>();
  } catch (error) {
    redirect("/login");
  }

  return (
    <main>
      <div className={styles.page}>
        <Header />
        <main className={styles.main}>
          <QuickActions />
          {/* CharacterSearch and CharacterCard can be added similarly */}
          <GuildList guilds={guilds.manageableGuilds} />
        </main>
      </div>
    </main>
  );
}
