"use client";
import { LogOut } from "lucide-react";
import styles from "./Header.module.css";

export default async function Logout() {
  const handleSignOut = () => {
    console.log("logout");
  };
  return (
    <button onClick={handleSignOut} className={styles.signOutButton}>
      <LogOut className={styles.signOutIcon} />
      <span>Sign Out</span>
    </button>
  );
}
