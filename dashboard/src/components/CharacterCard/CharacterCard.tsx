import styles from "./CharacterCard.module.css";

interface Character {
  name: string;
  level: number;
  class: string;
  race: string;
  itemLevel: number;
  spec?: string;
  guild?: string;
}

interface CharacterCardProps {
  character: Character;
}

export default function CharacterCard({ character }: CharacterCardProps) {
  return (
    <div className={styles.card}>
      <h2 className={styles.name}>{character.name}</h2>
      <p className={styles.info}>Level {character.level} {character.race} {character.class}</p>
      <p className={styles.info}>Item Level: {character.itemLevel}</p>
      {character.spec && <p className={styles.info}>Spec: {character.spec}</p>}
      {character.guild && <p className={styles.info}>Guild: {character.guild}</p>}
    </div>
  );
}
