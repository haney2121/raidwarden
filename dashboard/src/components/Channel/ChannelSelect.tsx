"use client";

import { useEffect, useState } from "react";
import { Select } from "@/components/form/Select";

interface Channel {
  id: string;
  name: string;
}

interface ChannelSelectProps {
  guildId: string;
  value?: string;
  onChange: (channelId: string) => void;
}

export default function ChannelSelect({ guildId, value, onChange }: ChannelSelectProps) {
  const [channels, setChannels] = useState<Channel[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchChannels = async () => {
      try {
        const res = await fetch(`/api/guilds/${guildId}/channels`);
        const data = await res.json();
        setChannels(data);
      } catch (err) {
        console.error("Failed to fetch channels:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchChannels();
  }, [guildId]);

  if (loading) return <p>Loading channels...</p>;

  const options = channels.map((c) => ({
    value: c.id,
    label: `#${c.name}`,
  }));

  return (
    <Select
      id="announcement-channel"
      label="Select Bot Channel for Announcements"
      value={value ?? ""}
      options={options}
      onChange={onChange}
    />
  );
}
