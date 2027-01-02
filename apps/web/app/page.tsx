"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { DemandeReparation, StatutDemande } from "@/types/models";
import { listerDemandes, type AuthUser } from "@/lib/api";
import { DemandeCard } from "@/features/demandes/DemandeCard";
import { NavBar } from "@/components/navBar/NavBar";
import {
  FiltresDemandes,
  type FiltresDemandesParams,
} from "@/features/demandes/FiltresDemandes";
import "./styles/home.css";

const STATUTS_CLOTURES = new Set<StatutDemande>([
  "terminee",
  "irreparable",
  "annulee",
]);

export default function HomePage() {
  /* Chargement du profil connecte si connecte */
  const [user, setUser] = useState<AuthUser | null>(null);
  const [authPret, setAuthPret] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("repairloop_user");
    if (saved) {
      try {
        setUser(JSON.parse(saved) as AuthUser);
      } catch {
        localStorage.removeItem("repairloop_user");
      }
    }
    setAuthPret(true);
  }, []);

  /* Chargement des demande dependant du role */
  const [demandes, setDemandes] = useState<DemandeReparation[]>([]);
  const [actives, setActives] = useState<DemandeReparation[]>([]);
  const [cloturees, setCloturees] = useState<DemandeReparation[]>([]);
  const [filtres, setFiltres] = useState<FiltresDemandesParams>({});

  useEffect(() => {
    if (!authPret) return;

    let actif = true;

    async function chargerDonnees() {
      if (user?.role === "proprietaire") {
        const params = new URLSearchParams({
          proprietaire_id: String(user.id),
        });

        const mesDemandes = (await listerDemandes(
          params.toString(),
        )) as DemandeReparation[];

        if (actif) {
          const demandesCloturees = mesDemandes.filter((d) =>
            STATUTS_CLOTURES.has(d.statut),
          );
          const demandesActives = mesDemandes.filter(
            (d) => !STATUTS_CLOTURES.has(d.statut),
          );

          setActives(demandesActives);
          setCloturees(demandesCloturees);
        }
        return;
      }
      const params = new URLSearchParams();
      if (filtres.categorie_id !== undefined) {
        params.set("categorie_id", String(filtres.categorie_id));
      }

      if (!user || user.role === "reparateur") {
        params.set("statut", "soumise");
      }

      const data = (await listerDemandes(
        params.toString(),
      )) as DemandeReparation[];

      if (actif) {
        setDemandes(data);
      }
    }
    chargerDonnees();
    return () => {
      actif = false;
    };
  }, [authPret, user, filtres.categorie_id]);

  function handleDeconnexion() {
    setUser(null);
    setActives([]);
    setCloturees([]);
    setFiltres({});
  }

  return (
    <>
      <NavBar onDeconnexion={handleDeconnexion} />
      <main>
        {!authPret ? null : !user ? (
          <>
            <section className="section1">
              <h1>Faites réparer vos équipements en toute simplicité.</h1>
              <p>
                Publiez votre besoin de réparation, échangez en direct et
                choisissez le meilleur devis parmi nos réparateurs qualifiés.
              </p>
              <div className="section1Links">
                <Link href="/#nouvelleDemande">Déposer une demande</Link>
                <Link href="/#comment-ca-marche">
                  Découvrir comment ça marche
                </Link>
              </div>
            </section>

            <section>
              <h2>Rechercher une demande</h2>
              <FiltresDemandes onFiltrer={setFiltres} />
            </section>

            <section>
              <h2>Liste des demandes</h2>
              <div>
                {demandes.map((demande) => (
                  <DemandeCard key={demande.id} demande={demande} />
                ))}
              </div>
            </section>
          </>
        ) : user.role === "proprietaire" ? (
          <>
            <section className="section1">
              <h1>Bonjour {user.nom}</h1>
              <p>Suivez vos demandes de réparation actives et clôturées.</p>
              <div className="section1Links">
                <Link href="/#nouvelleDemande">Déposer une demande</Link>
              </div>
            </section>

            <section>
              <h2>Demandes actives ({actives.length})</h2>
              <div>
                {actives.length === 0 ? (
                  <p>Aucune demande active pour le moment.</p>
                ) : (
                  actives.map((demande) => (
                    <DemandeCard key={demande.id} demande={demande} />
                  ))
                )}
              </div>
            </section>

            <section>
              <h2>Demandes clôturées ({cloturees.length})</h2>
              <div>
                {cloturees.length === 0 ? (
                  <p>Aucune demande clôturée pour le moment.</p>
                ) : (
                  cloturees.map((demande) => (
                    <DemandeCard key={demande.id} demande={demande} />
                  ))
                )}
              </div>
            </section>
          </>
        ) : (
          <>
            <section className="section1">
              <h1>Bonjour {user.nom}</h1>
              <p>
                Parcourez les demandes soumises et filtrez-les par catégorie
                pour proposer vos devis.
              </p>
            </section>

            <section>
              <h2>Filtrer par catégorie</h2>
              <FiltresDemandes
                masquerProprietaire
                masquerStatut
                onFiltrer={setFiltres}
              />
            </section>

            <section>
              <h2>Demandes soumises ({demandes.length})</h2>
              <div>
                {demandes.length === 0 ? (
                  <p>Aucune demande soumise dans cette catégorie.</p>
                ) : (
                  demandes.map((demande) => (
                    <DemandeCard key={demande.id} demande={demande} />
                  ))
                )}
              </div>
            </section>
          </>
        )}
      </main>
    </>
  );
}
