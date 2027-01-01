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
          {estConnecte ? (
            <button
              type="button"
              className="btn-nav-ghost"
              onClick={onDeconnexion}
            >
              Se déconnecter
            </button>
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