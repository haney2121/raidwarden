import { namespaceMap } from '@/lib/constant';
import styles from './GuildBotConfigCard.module.css'

export interface GuildBotConfig {
    realm: string;
    namespace: string;
    [key: string]: any; // optional if you might add more fields later
  }
  
interface GuildBotConfigCardProps {
    guildId: string;
    guildName?: string;
    config: GuildBotConfig;
  }
  
  export default function GuildBotConfigCard({ guildId, guildName, config }: GuildBotConfigCardProps) {
    return (
      <div className={styles.card}>
        <h2>{guildName || `Guild ${guildId}`}</h2>
        <ul>
          <li><strong>Realm:</strong> {config.realm}</li>
          <li><strong>Game Edition:</strong> {namespaceMap[config.namespace]}</li>
          <li><strong>Bot Status:</strong> ✅ Online</li>
        </ul>
      </div>
    );
  }
  