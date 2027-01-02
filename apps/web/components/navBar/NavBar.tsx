"use client";

import Link from "next/link";
import "./NavBar.css";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { AuthUser } from "@/lib/api";

interface NavbarProps {
  estConnecte?: boolean;
  onDeconnexion?: () => void;
}

export function NavBar({ estConnecte = false, onDeconnexion }: NavbarProps) {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
/* Lecture du fichier JSON qui stocke les connection */
  useEffect(() => {
    const saved = localStorage.getItem("repairloop_user");
    if (saved) {
      try {
        setUser(JSON.parse(saved) as AuthUser);
      } catch {
        localStorage.removeItem("repairloop_user");
      }
    }
  }, []);

  /* Fonction de deconnextion */
  function handleLogout() {
    localStorage.removeItem("repairloop_user");
    setUser(null);
    onDeconnexion?.();
    router.push("/");
  }
  return (
    <header className="navbar-header">
      <nav className="navbar" aria-label="Navigation principale">
        <Link href="/" id="repairLoop" className="navbar-brand">
          <svg
            className="navbar-logo-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 12a9 9 0 1 1-2.64-6.36" />
            <polyline points="21 3 21 9 15 9" />
          </svg>
          <span>RepairLoop</span>
        </Link>

        <ul className="navbar-links">
          <li>
            <Link href="/">Trouve une demande</Link>
          </li>
          <li>
            <Link href="/#comment-ca-marche">Comment ça marche</Link>
          </li>
          <li>
            <Link href="/#a-propos">À propos</Link>
          </li>
        </ul>

        <div className="navbar-actions">
          {user ? (
            <>
              <span className="navbar-user">{user.nom ?? user.email}</span>
              <button
                type="button"
                className="btn-nav-ghost"
                onClick={handleLogout}
              >
                Se déconnecter
              </button>
            </>
          ) : (
            <>
              <Link href="/connexion" className="btn-nav-ghost">
                Se connecter
              </Link>
              <Link href="/inscription" className="btn-nav-primary">
                S&apos;inscrire
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
