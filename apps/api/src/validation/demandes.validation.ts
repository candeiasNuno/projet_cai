import type {
  CreateDemandeInput,
  UpdateDemandeInput,
} from "../repositories/demandes.repo.js";
import type { StatutDemande } from "../types/models.js";

/* FUNCTION UTILS */
const STATUTS_VALIDES: ReadonlySet<StatutDemande> = new Set([
  "brouillon",
  "soumise",
  "en_discussion",
  "devis_recus",
  "planifiee",
  "en_reparation",
  "terminee",
  "irreparable",
  "annulee",
]);

function estEntierPositif(valeur: unknown): valeur is number {
  return typeof valeur === "number" && Number.isInteger(valeur) && valeur > 0;
}

function texteNonVide(valeur: unknown): valeur is string {
  return typeof valeur === "string" && valeur.trim().length > 0;
}

/* ------ FUNCTION DE VALIDATION ------ */

/* SERT A VERIFIER LES ERREURS POSSIBLES DANS CREATEDEMANDE */
export function validerCreateDemande(
  body: unknown,
): { ok: true; data: CreateDemandeInput } | { ok: false; erreurs: string[] } {
  if (!body || typeof body !== "object") {
    return { ok: false, erreurs: ["Corps de requête invalide"] };
  }

  const b = body as Record<string, unknown>;
  const erreurs: string[] = [];

  if (!estEntierPositif(b.proprietaire_id)) {
    erreurs.push("proprietaire_id doit être un entier positif");
  }
  if (!estEntierPositif(b.categorie_id)) {
    erreurs.push("categorie_id doit être un entier positif");
  }
  if (!texteNonVide(b.titre)) {
    erreurs.push("titre est obligatoire");
  }
  if (!texteNonVide(b.description)) {
    erreurs.push("description est obligatoire");
  }
  if (!texteNonVide(b.localisation)) {
    erreurs.push("localisation est obligatoire");
  }
  if (!texteNonVide(b.disponibilites)) {
    erreurs.push("disponibilites est obligatoire");
  }

  if (erreurs.length > 0) {
    return { ok: false, erreurs };
  }

  return {
    ok: true,
    data: {
      proprietaire_id: b.proprietaire_id as number,
      categorie_id: b.categorie_id as number,
      titre: (b.titre as string).trim(),
      description: (b.description as string).trim(),
      localisation: (b.localisation as string).trim(),
      disponibilites: (b.disponibilites as string).trim(),
    },
  };
}

/* SERT A VERIFIER LES ERREURS POSSIBLES DANS UPDATEDEMANDE */
export function validerUpdateDemande(
  body: unknown,
): { ok: true; data: UpdateDemandeInput } | { ok: false; erreurs: string[] } {
  if (!body || typeof body !== "object") {
    return { ok: false, erreurs: ["Corps de requête invalide"] };
  }

  const b = body as Record<string, unknown>;
  const erreurs: string[] = [];
  const data: UpdateDemandeInput = {};

  if (b.categorie_id !== undefined) {
    if (!estEntierPositif(b.categorie_id)) {
      erreurs.push("categorie_id doit être un entier positif");
    } else {
      data.categorie_id = b.categorie_id;
    }
  }
  if (b.titre !== undefined) {
    if (!texteNonVide(b.titre)) {
      erreurs.push("titre ne peut pas être vide");
    } else {
      data.titre = b.titre.trim();
    }
  }
  if (b.description !== undefined) {
    if (!texteNonVide(b.description)) {
      erreurs.push("description ne peut pas être vide");
    } else {
      data.description = b.description.trim();
    }
  }
  if (b.localisation !== undefined) {
    if (!texteNonVide(b.localisation)) {
      erreurs.push("localisation ne peut pas être vide");
    } else {
      data.localisation = b.localisation.trim();
    }
  }
  if (b.disponibilites !== undefined) {
    if (!texteNonVide(b.disponibilites)) {
      erreurs.push("disponibilites ne peut pas être vide");
    } else {
      data.disponibilites = b.disponibilites.trim();
    }
  }
  if (b.statut !== undefined) {
    if (
      typeof b.statut !== "string" ||
      !STATUTS_VALIDES.has(b.statut as StatutDemande)
    ) {
      erreurs.push("statut invalide");
    } else {
      data.statut = b.statut as StatutDemande;
    }
  }

  if (erreurs.length > 0) {
    return { ok: false, erreurs };
  }

  return { ok: true, data };
}
