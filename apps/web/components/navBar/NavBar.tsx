"use client";

import Link from "next/link";

interface NavbarProps {
  estConnecte?: boolean;
  onDeconnexion?: () => void;
}

export function NavBar({ estConnecte = false, onDeconnexion }: NavbarProps) {
  return (
    <header>
      <nav aria-label="Navigation principale">
        <Link href="/" id="repairLoop">
          RepairLoop
        </Link>
        <ul>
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

        <div>
          {estConnecte ? (
            <>
              <button type="button" onClick={onDeconnexion}>
                Se déconnecter
              </button>
            </>
          ) : (
            <>
              <Link href="/connexion">Se connecter</Link>
              <Link href="/inscription">S'inscrire</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
