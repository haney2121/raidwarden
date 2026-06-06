import { fetchGuildConfig } from "@/lib/api";
import GuildCard from "./components/GuildBotConfigCard";

export default async function GuildPage({
  params,
}: {
  params: Promise<{ guildId: string }>;
}) {
  const par = await params; // 👈 await the params

  const config = await fetchGuildConfig(par.guildId);

  return (
    <GuildCard guildId={par.guildId} config={config} />
  );
}
