'use client';

import { useEffect, useState } from 'react';
import {
  DiscordGuild,
  GuildConfig,
  GuildConfigForm,
  ChannelConfig,
} from '@/lib/types';
import ChannelSelect from '../Channel/ChannelSelect';
import Button from '../elements/Button';
import styles from './GuildDetails.module.css';

interface Props {
  guild: DiscordGuild;
  onBack: () => void;
}

export default function GuildDetails({ guild, onBack }: Props) {
  const [config, setConfig] = useState<GuildConfig | null>(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<GuildConfigForm>({
    realm: null,
    namespace: null,
    announcementChannelId: null,
  });

  useEffect(() => {
    fetch(`/api/guildConfig/${guild.id}/config`)
      .then((res) => res.json())
      .then((data) => {
        setConfig(data);

        // Prepopulate form with default
        if (data?.default) {
          setForm({
            realm: data.default.realm,
            namespace: data.default.namespace,
            announcementChannelId: data.default.announcementChannelId ?? null,
          });
        }
      })
      .catch(console.error);
  }, [guild]);

  const handleUpdate = async () => {
    if (!form.realm || !form.namespace) return;

    await fetch(`/api/guildConfig/${guild.id}/config`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    setEditing(false);
    // Reload updated config
    const updated = await fetch(`/api/guildConfig/${guild.id}/config`).then(
      (res) => res.json()
    );
    setConfig(updated);
  };

  const handleChange = (field: keyof GuildConfigForm, value: string) => {
    setForm({ ...form, [field]: value });
  };

  const iconUrl = guild.icon
    ? `https://cdn.discordapp.com/icons/${guild.id}/${guild.icon}.png`
    : 'https://placehold.co/64x64?text=No+Icon';

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <img src={iconUrl} alt={guild.name} className={styles.icon} />
        <div>
          <p className={styles.name}>{guild.name} Config</p>
        </div>
      </div>

      {!editing && config && (
        <div className={styles.configDisplay}>
          <p>Realm: {config.default.realm}</p>
          <p>Game Edition: {config.default.namespace}</p>
          <p>
            Announcement Channel:{' '}
            {config.default.announcementChannelId || 'Current channel'}
          </p>
          <Button type='secondary' onClick={() => setEditing(true)}>
            Edit Config
          </Button>
        </div>
      )}

      {editing && (
        <div className={styles.configForm}>
          <label>Realm</label>
          <input
            type='text'
            value={form.realm ?? ''}
            onChange={(e) => handleChange('realm', e.target.value)}
          />
          <label>Game Edition</label>
          <select
            value={form.namespace ?? ''}
            onChange={(e) => handleChange('namespace', e.target.value)}>
            <option value=''>Select...</option>
            <option value='profile-us'>Retail</option>
            <option value='profile-classic-us'>Mists of Pandaria</option>
            <option value='profile-classic1x-us'>
              Classic Era/Anniversary
            </option>
            <option value='profile-tbc-us'>The Burning Crusade</option>
            <option value='profile-wotlk-us'>Wrath of the Lich King</option>
          </select>

          <ChannelSelect
            guildId={guild.id}
            value={form.announcementChannelId ?? ''}
            onChange={(channelId) =>
              handleChange('announcementChannelId', channelId)
            }
          />

          <Button type='primary' onClick={handleUpdate}>
            Save
          </Button>
          <Button type='secondary' onClick={() => setEditing(false)}>
            Cancel
          </Button>
        </div>
      )}

      <Button type='secondary' onClick={onBack}>
        ← Back to Servers
      </Button>
    </div>
  );
}
