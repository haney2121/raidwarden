'use client'

import { useRouter } from "next/navigation";
import { Crown, Shield, Sword, Users } from 'lucide-react'
import styles from './Login.module.css';


export default function LoginPage() {
    const router = useRouter();


    const handleLogin = () => {
      router.push("http://localhost:3001/api/discord/login");
    };
  
    
    return (
      <div className={styles.page}>
        <div className={styles.centeredCard}>
          {/* Header */}
          <div className={styles.header}>
            <div className={styles.headerIcons}>
              <Crown className="w-8 h-8 text-yellow-500" />
              <h1 className={styles.title}>WoW Dashboard</h1>
              <Crown className="w-8 h-8 text-yellow-500" />
            </div>
            <p className={styles.subText}>
              Sign in with your Discord account to access your bots configuration
            </p>
          </div>
    
          {/* Card */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h2>Welcome Back</h2>
              <p>Connect your Discord account to get started</p>
            </div>
            <button className={styles.button} onClick={handleLogin}>
              <span>Sign in with Discord</span>
            </button>
    
            {/* Features */}
            <div className="space-y-4">
              <div className={styles.feature}><Sword className="w-5 h-5 text-blue-400" />View character stats and equipment</div>
              <div className={styles.feature}><Shield className="w-5 h-5 text-green-400" />Track achievements and progress</div>
              <div className={styles.feature}><Users className="w-5 h-5 text-purple-400" />Manage guild information</div>
            </div>
          </div>
    
          {/* Footer */}
          <div className={styles.footer}>
            By signing in, you agree to our terms of service and privacy policy
          </div>
        </div>
      </div>
    );
    
  }