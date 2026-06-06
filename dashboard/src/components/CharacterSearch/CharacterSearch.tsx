import { useState } from "react";
import styles from "./CharacterSearch.module.css";

interface CharacterSearchProps {
  onSearch: (query: string) => void;
  isLoading?: boolean;
}

export default function CharacterSearch({ onSearch, isLoading }: CharacterSearchProps) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search your character..."
        className={styles.input}
        disabled={isLoading}
      />
      <button type="submit" className={styles.button} disabled={isLoading}>
        {isLoading ? "Searching..." : "Search"}
      </button>
    </form>
  );
}
