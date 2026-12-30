import { DemandeReparation, StatutDemande } from "../types/models.js";

/* ------ Interface necessaire a la creation des function ------ */

export interface CreateDemandeInput {
  proprietaire_id: number;
  categorie_id: number;
  titre: string;
  description: string;
  localisation: string;
  disponibilites: string;
}

export interface FiltresDemandes {
  proprietaire_id?: number;
  statut?: StatutDemande;
  categorie_id?: number;
}

export interface UpdateDemandeInput {
  categorie_id?: number;
  titre?: string;
  description?: string;
  localisation?: string;
  disponibilites?: string;
  statut?: StatutDemande;
}

/* VARIABLES */
const demandes: DemandeReparation[] = [];
let nextDemandeId = 1;

/* ---------- FUNCTION  ---------- */
export function creerDemande(input: CreateDemandeInput): DemandeReparation {
  const demande: DemandeReparation = {
    ...input,
    id: nextDemandeId++,
    statut: "brouillon",
    cree_le: new Date().toISOString(),
  };

  demandes.push(demande);
  return demande;
}

export function listerDemandes(filtres?: FiltresDemandes): DemandeReparation[] {
  let resultat = [...demandes];
  if (!filtres) {
    return resultat;
  }
  if (filtres.proprietaire_id !== undefined) {
    resultat = resultat.filter(
      (d) => d.proprietaire_id === filtres.proprietaire_id,
    );
  }
  if (filtres.statut !== undefined) {
    resultat = resultat.filter((d) => d.statut === filtres.statut);
  }
  if (filtres.categorie_id !== undefined) {
    resultat = resultat.filter((d) => d.categorie_id === filtres.categorie_id);
  }
  return resultat;
}

export function getDemandeParId(id: number): DemandeReparation | undefined {
  return demandes.find((d) => d.id === id);
}

export function modifierDemande(
  id: number,
  data: UpdateDemandeInput,
): DemandeReparation | undefined {
  const index = demandes.findIndex((d) => d.id === id);
  if (index === -1) {
    return undefined;
  }
  const courante = demandes[index];
  if (!courante) {
    return undefined;
  }
  const miseAJour: DemandeReparation = {
    ...courante,
    ...data,
    id: courante.id,
    proprietaire_id: courante.proprietaire_id,
    cree_le: courante.cree_le,
  };
  demandes[index] = miseAJour;
  return miseAJour;
}

export function supprimerDemande(id: number): boolean {
  const index = demandes.findIndex((d) => d.id === id);
  if (index === -1) {
    return false;
  }
  demandes.splice(index, 1);
  return true;
}
