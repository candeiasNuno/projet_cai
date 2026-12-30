import type { NouvelleQuestionInput } from "../repositories/qa.repo.js";

/* FUNCTION UTILS */
function estEntierPositif(valeur: unknown): valeur is number {
  return typeof valeur === "number" && Number.isInteger(valeur) && valeur > 0;
}

function texteNonVide(valeur: unknown): valeur is string {
  return typeof valeur === "string" && valeur.trim().length > 0;
}

/* ------ FUNCTION DE VALIDATION ------ */

/* SERT A VERIFIER LES ERREURS POSSIBLES DANS CREATEQUESTION */
export function validerCreateQuestion(
  body: unknown,
):
  | { ok: true; data: Omit<NouvelleQuestionInput, "demande_id"> }
  | { ok: false; erreurs: string[] } {
  if (!body || typeof body !== "object") {
    return { ok: false, erreurs: ["Corps de requête invalide"] };
  }

  const b = body as Record<string, unknown>;
  const erreurs: string[] = [];

  if (!estEntierPositif(b.auteur_id)) {
    erreurs.push("auteur_id doit être un entier positif");
  }
  if (!texteNonVide(b.question)) {
    erreurs.push("question est obligatoire");
  }

  if (erreurs.length > 0) {
    return { ok: false, erreurs };
  }

  return {
    ok: true,
    data: {
      auteur_id: b.auteur_id as number,
      question: (b.question as string).trim(),
    },
  };
}

/* SERT A VERIFIER LES ERREURS POSSIBLES DANS REPONSEQUESTION */
export function validerReponseQuestion(
  body: unknown,
): { ok: true; data: { reponse: string } } | { ok: false; erreurs: string[] } {
  if (!body || typeof body !== "object") {
    return { ok: false, erreurs: ["Corps de requête invalide"] };
  }

  const b = body as Record<string, unknown>;
  const erreurs: string[] = [];

  if (!texteNonVide(b.reponse)) {
    erreurs.push("reponse est obligatoire");
  }

  if (erreurs.length > 0) {
    return { ok: false, erreurs };
  }

  return {
    ok: true,
    data: {
      reponse: (b.reponse as string).trim(),
    },
  };
}
