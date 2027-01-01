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
const demandes: DemandeReparation[] = [
  {
    id: 1,
    proprietaire_id: 12,
    categorie_id: 1,
    titre: "Écran fissuré sur iPhone 13",
    description:
      "La vitre avant est cassée en bas à droite suite à une chute. Le tactile fonctionne encore mais l'affichage a une ligne verte.",
    localisation: "Pau",
    disponibilites: "Soirs en semaine après 18h",
    statut: "soumise",
    cree_le: "2026-12-28T10:15:00.000Z",
  },
  {
    id: 2,
    proprietaire_id: 7,
    categorie_id: 2,
    titre: "Machine à café qui fuit par le dessous",
    description:
      "De l'eau s'écoule sous le réservoir dès que je lance un café. Probablement un joint usé à remplacer.",
    localisation: "Lons",
    disponibilites: "Samedi toute la journée",
    statut: "brouillon",
    cree_le: "2026-12-29T14:30:00.000Z",
  },
  {
    id: 3,
    proprietaire_id: 12,
    categorie_id: 3,
    titre: "Déraillement fréquent sur vélo de route",
    description:
      "La chaîne saute régulièrement sur les petits pignons en côte. Un réglage du dérailleur arrière et une vérification du câble sont nécessaires.",
    localisation: "Billère",
    disponibilites: "Mercredi après-midi ou week-end",
    statut: "brouillon",
    cree_le: "2026-12-30T09:00:00.000Z",
  },
  {
    id: 4,
    proprietaire_id: 4,
    categorie_id: 1,
    titre: "Ventilateur bruyant sur PC portable",
    description:
      "Le PC chauffe vite et fait un bruit de frottement dès qu'il tourne un peu fort. Besoin d'un nettoyage et d'un changement de pâte thermique.",
    localisation: "Pau",
    disponibilites: "Flexible en fin de journée",
    statut: "soumise",
    cree_le: "2027-01-01T16:45:00.000Z",
  },
];
let nextDemandeId = 5;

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
