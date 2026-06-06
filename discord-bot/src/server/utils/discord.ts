export async function checkBotInGuild(botToken: string, guildId: string) {
  const res = await fetch(`https://discord.com/api/guilds/${guildId}`, {
    headers: { Authorization: `Bot ${botToken}` }
  });
  return res.ok;
}

export function isAdmin(permissions: string | number) {
  const perms = typeof permissions === "string" ? BigInt(permissions) : BigInt(permissions);
  const ADMINISTRATOR = BigInt(0x8);
  return (perms & ADMINISTRATOR) === ADMINISTRATOR;
}
