"use client";
import { useState } from "react";
import { StatutDemande } from "@/types/models";
import "./FiltresDemandes.css";

export interface FiltresDemandesParams {
  proprietaire_id?: number;
  statut?: StatutDemande;
  categorie_id?: number;
}

interface FiltresDemandesProps {
  onFiltrer: (filtres: FiltresDemandesParams) => void;
  masquerProprietaire?: boolean;
  masquerStatut?: boolean;
}

export function FiltresDemandes({
  onFiltrer,
  masquerProprietaire = false,
  masquerStatut = false,
}: FiltresDemandesProps) {
  const [proprietaireId, setProprietaireId] = useState("");
  const [statut, setStatut] = useState("");
  const [categorieId, setCategorieId] = useState("");

  function construireFiltres(): FiltresDemandesParams {
    const filtres: FiltresDemandesParams = {};
    if (!masquerProprietaire && proprietaireId.trim() !== "") {
      const parsed = Number(proprietaireId);
      if (!Number.isNaN(parsed)) {
        filtres.proprietaire_id = parsed;
      }
    }

    if (!masquerStatut && statut !== "") {
      filtres.statut = statut as StatutDemande;
    }

    if (categorieId !== "") {
      const parsed = Number(categorieId);
      if (!Number.isNaN(parsed)) {
        filtres.categorie_id = parsed;
      }
    }
    return filtres;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onFiltrer(construireFiltres());
  }

  function handleReset() {
    setProprietaireId("");
    setStatut("");
    setCategorieId("");
    onFiltrer({});
  }

  return (
    <form onSubmit={handleSubmit}>
      {!masquerProprietaire && (
        <div>
          <label htmlFor="filtreProprietaire">ID propriétaire</label>
          <input
            type="number"
            id="filtreProprietaire"
            min={1}
            placeholder="Ex. 12"
            value={proprietaireId}
            onChange={(event) => setProprietaireId(event.target.value)}
          />
        </div>
      )}

      {!masquerStatut && (
        <div>
          <label htmlFor="filtreStatut">Statut</label>
          <select
            id="filtreStatut"
            value={statut}
            onChange={(event) => setStatut(event.target.value)}
          >
            <option value="">Tous</option>
            <option value="brouillon">Brouillon</option>
            <option value="soumise">Soumise</option>
            <option value="planifiee">Planifiée</option>
            <option value="terminee">Terminée</option>
            <option value="annulee">Annulée</option>
          </select>
        </div>
      )}

      <div>
        <label htmlFor="filtreCategorie">Catégorie</label>
        <select
          value={categorieId}
          id="filtreCategorie"
          onChange={(event) => setCategorieId(event.target.value)}
        >
          <option value="">Toutes</option>
          <option value="1">Informatique</option>
          <option value="2">Électroménager</option>
          <option value="3">Vélo</option>
        </select>
      </div>

      <button type="submit">Recherche</button>
      <button type="button" onClick={handleReset}>
        Réinitialiser
      </button>
    </form>
  );
}
