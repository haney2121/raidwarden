"use client";
import { fetchUserSessionClient } from "@/lib/session";
import InviteButton from "../InviteButton/InviteButton";
import styles from "./Header.module.css";
import { Crown, LogOut, ChevronDown, User } from "lucide-react";
import { useState, useEffect, useRef } from "react";

export default function Header() {
  const [user, setUser] = useState<any>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const sessionData = await fetchUserSessionClient();
        if (sessionData && sessionData.user) {
          setUser(sessionData.user);
        }
      } catch (error) {
        console.error("Failed to load user session:", error);
        // User is not logged in or session is invalid
        setUser(null);
      }
    };
    loadUser();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen]);

  if (!user) {
    return (
      <header className={styles.header}>
        <div className={styles.container}>
          <div className={styles.left}>
            <Crown className={styles.icon} />
            <h1 className={styles.title}>WoW Dashboard</h1>
          </div>
          <div className={styles.right}>
            <InviteButton />
          </div>
        </div>
      </header>
    );
  }

  let avatarSrc = "";
  if (user.avatar) {
    avatarSrc = `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=256`;
  } else {
    // Fallback for environments that do not support BigInt literals
    let defaultAvatarIndex = 0;
    try {
      // Try to use BigInt if available
      // Discord snowflake: (user id >> 22) % 6
      defaultAvatarIndex = Number(
        typeof BigInt !== "undefined"
          ? (BigInt(user.id) >> BigInt(22)) % BigInt(6)
          : parseInt(user.id, 10) // fallback, not perfect for large ids
      );
      if (
        isNaN(defaultAvatarIndex) ||
        defaultAvatarIndex < 0 ||
        defaultAvatarIndex > 5
      ) {
        defaultAvatarIndex = 0;
      }
    } catch {
      defaultAvatarIndex = 0;
    }
    avatarSrc = `https://cdn.discordapp.com/embed/avatars/${defaultAvatarIndex}.png`;
  }

  const username = user.global_name ?? `${user.username}#${user.discriminator}`;

  const handleSignOut = () => {
    console.log("logout");
    setIsDropdownOpen(false);
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.left}>
          <Crown className={styles.icon} />
          <h1 className={styles.title}>WoW Dashboard</h1>
        </div>
        <div className={styles.right}>
          <InviteButton />

          {username && (
            <div className={styles.userDropdown} ref={dropdownRef}>
              <button
                className={styles.userInfo}
                onClick={toggleDropdown}
                aria-expanded={isDropdownOpen}
                aria-haspopup="true"
              >
                {avatarSrc && (
                  <img
                    src={avatarSrc}
                    alt="Profile"
                    className={styles.avatar}
                  />
                )}
                <div className={styles.userText}>
                  <p>{username}</p>
                  <p>Discord Account</p>
                </div>
                <ChevronDown
                  className={`${styles.chevron} ${
                    isDropdownOpen ? styles.chevronOpen : ""
                  }`}
                />
              </button>

              {isDropdownOpen && (
                <div className={styles.dropdown}>
                  <div className={styles.dropdownItem}>
                    <User className={styles.dropdownIcon} />
                    <span>Account Settings</span>
                  </div>
                  <div className={styles.dropdownDivider}></div>
                  <button
                    className={styles.dropdownItem}
                    onClick={handleSignOut}
                  >
                    <LogOut className={styles.dropdownIcon} />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
