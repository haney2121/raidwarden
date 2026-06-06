import { Router } from "express";

const router: Router = Router();

// Return session info
router.get("/session", (req, res) => {
  console.log({req: req.session})
  if (!req.session.guilds) {
    return res.status(401).json({ error: "Not logged in" });
  }

  res.json({
    user: req.session.user ?? null,   // optionally save user info in session
    guilds: req.session.guilds,
  });
});

router.get("/callback", async (req, res) => {
  const code = req.query.code as string;
  if (!code) return res.status(400).json({ error: "Missing code" });

  const params = new URLSearchParams({
    client_id: process.env.DISCORD_CLIENT_ID!,
    client_secret: process.env.DISCORD_CLIENT_SECRET!,
    grant_type: "authorization_code",
    code,
    redirect_uri: process.env.DISCORD_REDIRECT_URI!,
    scope: "identify guilds"
  });

  const tokenRes = await fetch("https://discord.com/api/oauth2/token", {
    method: "POST",
    body: params,
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });
  const tokenData = await tokenRes.json();
  const accessToken = tokenData.access_token;

  // Get user guilds
  const guildsRes = await fetch("https://discord.com/api/users/@me/guilds", {
    headers: { Authorization: `Bearer ${accessToken}` }
  });
  const guilds = await guildsRes.json();

  // Return guilds & access token
  res.json({ guilds, accessToken });
});


export default router;
