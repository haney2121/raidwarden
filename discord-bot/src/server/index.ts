import cors from 'cors';

import express from 'express';
import session from 'express-session';
import axios from 'axios';
import cookieParser from 'cookie-parser';
// import { configManager } from '../config/manager.ts';

import guildConfigRoutes from './routes/guildConfig.ts';
import guildsRoutes from './routes/guilds.ts';
import authRoutes from './routes/auth.ts';
// import { isAdmin } from "./utils/discord.ts";
import { Client } from 'discord.js';

export function startApi(bot: Client) {
  const app = express();

  app.use(
    cors({
      origin: 'http://localhost:3000', // your Next.js dashboard
      credentials: true, // allow cookies/session headers
    })
  );

  app.use(express.json());
  app.use(cookieParser());
  app.use(
    session({
      secret: process.env.SESSION_SECRET!,
      resave: false,
      saveUninitialized: false,
      cookie: {
        httpOnly: true,
        secure: false, // ✅ still false for localhost (must be true in prod w/ HTTPS)
        sameSite: 'lax', // try "none" here if lax still blocks it
      },
    })
  );

  const PORT = 3001;

  // Discord OAuth URL
  app.get('/api/discord/login', (req, res) => {
    const params = new URLSearchParams({
      client_id: process.env.DISCORD_CLIENT_ID!,
      redirect_uri: process.env.DISCORD_REDIRECT_URI!,
      response_type: 'code',
      scope: 'identify guilds',
      prompt: 'consent',
    });
    res.redirect(
      `https://discord.com/api/oauth2/authorize?${params.toString()}`
    );
  });

  // Discord callback
  app.get('/api/discord/callback', async (req, res) => {
    const code = req.query.code as string;
    if (!code) return res.status(400).send('No code provided');

    try {
      // Exchange code for token
      const tokenResponse = await axios.post(
        'https://discord.com/api/oauth2/token',
        new URLSearchParams({
          client_id: process.env.DISCORD_CLIENT_ID!,
          client_secret: process.env.DISCORD_CLIENT_SECRET!,
          grant_type: 'authorization_code',
          code,
          redirect_uri: process.env.DISCORD_REDIRECT_URI!,
        }).toString(),
        {
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        }
      );

      const access_token = tokenResponse.data.access_token;
      console.log({ access_token });

      const userRes = await axios.get('https://discord.com/api/users/@me', {
        headers: { Authorization: `Bearer ${access_token}` },
      });

      const user = userRes.data;

      // Fetch user guilds
      const guildsRes = await axios.get(
        'https://discord.com/api/users/@me/guilds',
        {
          headers: { Authorization: `Bearer ${access_token}` },
        }
      );

      // Save guilds in session
      req.session.user = user;
      req.session.guilds = guildsRes.data;

      req.session.save((err) => {
        if (err) return res.status(500).send('Session save failed');
        res.redirect('http://localhost:3000');
      });
    } catch (err) {
      console.error(err);
      res.status(500).send('Discord OAuth failed');
    }
  });

  app.use('/api/guildConfig', guildConfigRoutes);
  app.use('/api/auth/discord', authRoutes);
  app.use('/api/guilds', guildsRoutes);

  app.listen(PORT, () =>
    console.log(`Bot API running on http://localhost:${PORT}`)
  );
}
