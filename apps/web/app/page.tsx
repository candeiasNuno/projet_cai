"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { DemandeReparation } from "@/types/models";
import { listerDemandes } from "@/lib/api";
import { DemandeCard } from "@/features/demandes/DemandeCard";
import { NavBar } from "@/components/navBar/NavBar";
import {
  FiltresDemandes,
  type FiltresDemandesParams,
} from "@/features/demandes/FiltresDemandes";
import "./styles/home.css";

export default function HomePage() {
  const [demandes, setDemandes] = useState<DemandeReparation[]>([]);
  const [filtres, setFiltres] = useState<FiltresDemandesParams>({});

  useEffect(() => {
    let actif = true;
    async function chargerDemandes() {
      const params = new URLSearchParams();
      if (filtres.proprietaire_id !== undefined) {
        params.set("proprietaire_id", String(filtres.proprietaire_id));
      }
      if (filtres.statut !== undefined) {
        params.set("statut", filtres.statut);
      }
      if (filtres.categorie_id !== undefined) {
        params.set("categorie_id", String(filtres.categorie_id));
      }

      const data = (await listerDemandes(
        params.toString(),
      )) as DemandeReparation[];

      if (actif) {
        setDemandes(data);
      }
    }
    chargerDemandes();

    return () => {
      actif = false;
    };
  }, [filtres]);

  return (
    <>
      <NavBar />
      <main>
        <section className="section1">
          <h1>Faites réparer vos équipements en toute simplicité.</h1>
          <p>
            Publiez votre besoin de réparation, échangez en direct et choisissez
            le meilleur devis parmi nos réparateurs qualifiés.
          </p>
          <div className="section1Links">
            <Link href="/#nouvelleDemande">Déposer une demande</Link>
            <Link href="/#comment-ca-marche">Découvrir comment ça marche</Link>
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
      </main>
    </>
  );
}