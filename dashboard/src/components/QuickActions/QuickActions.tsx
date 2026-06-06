import styles from "./QuickActions.module.css";
import { Shield, Sword, Users } from "lucide-react";

export default function QuickActions() {
  const actions = [
    {
      title: "Character Stats",
      icon: <Shield className={styles.iconBlue} />,
      description: "View detailed character information including level, class, race, and item levels.",
    },
    {
      title: "Equipment",
      icon: <Sword className={styles.iconRed} />,
      description: "Check equipped items, average item level, and character specialization.",
    },
    {
      title: "Guild Info",
      icon: <Users className={styles.iconGreen} />,
      description: "See guild membership and faction information for your characters.",
    },
  ];

  

  return (
    <>
    <div className={styles.container}>
    {actions.map((a) => (
      <div key={a.title} className={styles.card}>
        <div className={styles.cardHeader}>
          {a.icon}
          <h3 className={styles.cardHeaderTitle}>{a.title}</h3>
        </div>
        <p className={styles.textGray}>{a.description}</p>
      </div>
    ))}
  </div>
  <hr />
  </>
  );
}
