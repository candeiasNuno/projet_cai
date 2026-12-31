import type { Devis, StatutDevis } from "../types/models.js";

/* ------ Interface necessaire a la creation des function ------ */
export interface CreateDevisInput {
  demande_id: number;
  reparateur_id: number;
  travaux_proposes: string;
  prix_estime: number;
  duree_estimee: string;
  date_validite: string;
}

export interface UpdateDevisInput {
  travaux_proposes?: string;
  prix_estime?: number;
  duree_estimee?: string;
  date_validite?: string;
}

/* VARIABLES */
const devis: Devis[] = [];
let nextIdDevis = 1;

/* ---------- FUNCTION  ---------- */
export function creerDevis(input: CreateDevisInput): Devis {
  const nouveauDevis: Devis = {
    ...input,
    id: nextIdDevis++,
    statut: "en_attente",
    cree_le: new Date().toISOString(),
  };
  devis.push(nouveauDevis);
  return nouveauDevis;
}

export function listerDevisParDemande(demandeId: number): Devis[] {
  return devis.filter((d) => d.demande_id === demandeId);
}

export function getDevisById(id: number): Devis | undefined {
  return devis.find((d) => d.id === id);
}

export function modifierDevis(
  id: number,
  input: UpdateDevisInput,
): Devis | undefined {
  const index = devis.findIndex((d) => d.id === id);
  if (index === -1) {
    return undefined;
  }
  const courant = devis[index];
  if (!courant) {
    return undefined;
  }
  const miseAJour: Devis = {
    ...courant,
    ...input,
  };
  devis[index] = miseAJour;
  return miseAJour;
}

export function modifierStatutDevis(
  id: number,
  statut: StatutDevis,
): Devis | undefined {
  const courant = devis.find((d) => d.id === id);
  if (!courant) {
    return undefined;
  }
  courant.statut = statut;
  return courant;
}

export function refuserAutresDevis(
  demandeId: number,
  devisAccepteId: number,
): void {
  for (const dev of devis) {
    if (
      dev.demande_id === demandeId &&
      dev.id !== devisAccepteId &&
      dev.statut === "en_attente"
    ) {
      dev.statut = "refuse";
    }
  }
}
