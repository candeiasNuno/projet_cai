"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { NavBar } from "@/components/navBar/NavBar";
import { inscrireUtilisateurApi } from "@/lib/api";
import type { RoleUtilisateur } from "@/types/models";
import "../styles/auth.css";

export default function InscriptionPage() {
  const router = useRouter();

  /* CHAMPS COMMUNS */
  const [role, setRole] = useState<RoleUtilisateur>("proprietaire");
  const [nomComplet, setNomComplet] = useState("");
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");

  /* CHAMPS REPARATEUR */
  const [presentation, setPresentation] = useState("");
  const [zoneDesservie, setZoneDesservie] = useState("");
  const [disponibilites, setDisponibilites] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      await inscrireUtilisateurApi({
        role: role === "reparateur" ? "reparateur" : "proprietaire",
        nom: nomComplet.trim(),
        email: email.trim(),
        mot_de_passe: motDePasse,
        ...(role === "reparateur"
          ? {
              presentation: presentation.trim(),
              zone_desservie: zoneDesservie.trim(),
              disponibilites: disponibilites.trim(),
            }
          : {}),
      });

      router.push("/connexion");
    } catch (err) {
      console.error("Erreur inscription :", err);
    }
  }

  return (
    <>
      <NavBar />
      <main className="auth-page">
        <section className="auth-card">
          <h1>Créer un compte</h1>
          <p>
            Rejoignez RepairLoop pour réparer ou proposer vos services de
            réparation.
          </p>

          <form onSubmit={handleSubmit}>
            <fieldset>
              <legend>Vous êtes :</legend>
              <button
                type="button"
                aria-pressed={role === "proprietaire"}
                onClick={() => setRole("proprietaire")}
              >
                Propriétaire d&apos;objets
              </button>
              <button
                type="button"
                aria-pressed={role === "reparateur"}
                onClick={() => setRole("reparateur")}
              >
                Réparateur
              </button>
            </fieldset>

            <div>
              <label htmlFor="nomComplet">Nom complet</label>
              <input
                id="nomComplet"
                type="text"
                required
                placeholder="Jean Dupont"
                value={nomComplet}
                onChange={(e) => setNomComplet(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="email">Adresse email</label>
              <input
                id="email"
                type="email"
                required
                placeholder="jean.dupont@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="motDePasse">Mot de passe</label>
              <input
                id="motDePasse"
                type="password"
                required
                value={motDePasse}
                onChange={(e) => setMotDePasse(e.target.value)}
              />
            </div>

            {role === "reparateur" && (
              <>
                <div>
                  <label htmlFor="presentation">Présentation</label>
                  <textarea
                    id="presentation"
                    rows={3}
                    placeholder="Expérience, spécialités..."
                    value={presentation}
                    onChange={(e) => setPresentation(e.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="zoneDesservie">Zone desservie</label>
                  <input
                    id="zoneDesservie"
                    type="text"
                    placeholder="Ex. Pau, Billère, Lons"
                    value={zoneDesservie}
                    onChange={(e) => setZoneDesservie(e.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="disponibilites">Disponibilités</label>
                  <input
                    id="disponibilites"
                    type="text"
                    placeholder="Ex. Soirs en semaine, samedi matin"
                    value={disponibilites}
                    onChange={(e) => setDisponibilites(e.target.value)}
                  />
                </div>
              </>
            )}

            <button type="submit">Créer mon compte</button>
          </form>

          <p>
            Déjà un compte ? <Link href="/connexion">Se connecter</Link>
          </p>
        </section>
      </main>
    </>
  );
}
