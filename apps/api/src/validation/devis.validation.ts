import type {
  CreateDevisInput,
  UpdateDevisInput,
} from "../repositories/devis.repo.js";

/* FUNCTION UTILS */
function estEntierPositif(valeur: unknown): valeur is number {
  return typeof valeur === "number" && Number.isInteger(valeur) && valeur > 0;
}

function estNombrePositif(valeur: unknown): valeur is number {
  return typeof valeur === "number" && Number.isFinite(valeur) && valeur > 0;
}

function texteNonVide(valeur: unknown): valeur is string {
  return typeof valeur === "string" && valeur.trim().length > 0;
}

function estDateValide(valeur: unknown): valeur is string {
  if (!texteNonVide(valeur)) {
    return false;
  }
  return !Number.isNaN(Date.parse(valeur.trim()));
}

/* ------ FUNCTION DE VALIDATION ------ */
export function validerCreateDevis(
  body: unknown,
):
  | { ok: true; data: Omit<CreateDevisInput, "demande_id"> }
  | { ok: false; erreurs: string[] } {
  if (!body || typeof body !== "object") {
    return { ok: false, erreurs: ["Corps de requête invalide"] };
  }

  const b = body as Record<string, unknown>;
  const erreurs: string[] = [];

  if (!estEntierPositif(b.reparateur_id)) {
    erreurs.push("reparateur_id doit être un entier positif");
  }
  if (!texteNonVide(b.travaux_proposes)) {
    erreurs.push("travaux_proposes est obligatoire");
  }
  if (!estNombrePositif(b.prix_estime)) {
    erreurs.push("prix_estime doit être un nombre supérieur à 0");
  }
  if (!texteNonVide(b.duree_estimee)) {
    erreurs.push("duree_estimee est obligatoire");
  }
  if (!estDateValide(b.date_validite)) {
    erreurs.push("date_validite doit être une date valide");
  }

  if (erreurs.length > 0) {
    return { ok: false, erreurs };
  }

  return {
    ok: true,
    data: {
      reparateur_id: b.reparateur_id as number,
      travaux_proposes: (b.travaux_proposes as string).trim(),
      prix_estime: b.prix_estime as number,
      duree_estimee: (b.duree_estimee as string).trim(),
      date_validite: (b.date_validite as string).trim(),
    },
  };
}

export function validerUpdateDevis(
  body: unknown,
): { ok: true; data: UpdateDevisInput } | { ok: false; erreurs: string[] } {
  if (!body || typeof body !== "object") {
    return { ok: false, erreurs: ["Corps de requête invalide"] };
  }

  const b = body as Record<string, unknown>;
  const erreurs: string[] = [];
  const data: UpdateDevisInput = {};

  if (b.travaux_proposes !== undefined) {
    if (!texteNonVide(b.travaux_proposes)) {
      erreurs.push("travaux_proposes ne peut pas être vide");
    } else {
      data.travaux_proposes = b.travaux_proposes.trim();
    }
  }
  if (b.prix_estime !== undefined) {
    if (!estNombrePositif(b.prix_estime)) {
      erreurs.push("prix_estime doit être un nombre supérieur à 0");
    } else {
      data.prix_estime = b.prix_estime;
    }
  }
  if (b.duree_estimee !== undefined) {
    if (!texteNonVide(b.duree_estimee)) {
      erreurs.push("duree_estimee ne peut pas être vide");
    } else {
      data.duree_estimee = b.duree_estimee.trim();
    }
  }
  if (b.date_validite !== undefined) {
    if (!estDateValide(b.date_validite)) {
      erreurs.push("date_validite doit être une date valide");
    } else {
      data.date_validite = b.date_validite.trim();
    }
  }

  if (erreurs.length > 0) {
    return { ok: false, erreurs };
  }

  return { ok: true, data };
}
