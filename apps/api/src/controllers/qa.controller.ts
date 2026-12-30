import type { Request, Response } from "express";
import { getDemandeParId } from "../repositories/demandes.repo.js";
import {
  creerQuestion,
  listerQuestionsParDemande,
  getQuestionParId,
  repondreQuestion,
} from "../repositories/qa.repo.js";
import {
  validerCreateQuestion,
  validerReponseQuestion,
} from "../validation/qa.validation.js";

/* Verification de l id */
function parseIdPositif(valeur: unknown): number | null {
  const n = Number(valeur);
  if (!Number.isInteger(n) || n <= 0) {
    return null;
  }
  return n;
}

/* ---------- FONCTION ---------- */
export function listQuestionsByDemandeHandler(req: Request, res: Response) {
  const demandeId = parseIdPositif(req.params.id);
  if (!demandeId) {
    return res.status(400).json({ erreur: "ID de demande invalide" });
  }

  const demande = getDemandeParId(demandeId);
  if (!demande) {
    return res.status(404).json({ erreur: "Demande introuvable" });
  }

  const questions = listerQuestionsParDemande(demandeId);
  return res.status(200).json(questions);
}

export function createQuestionHandler(req: Request, res: Response) {
  const demandeId = parseIdPositif(req.params.id);
  if (!demandeId) {
    return res.status(400).json({ erreur: "ID de demande invalide" });
  }

  const demande = getDemandeParId(demandeId);
  if (!demande) {
    return res.status(404).json({ erreur: "Demande introuvable" });
  }

  if (demande.statut === "brouillon") {
    return res
      .status(409)
      .json({ erreur: "Impossible de poser une question sur un brouillon" });
  }

  const validation = validerCreateQuestion(req.body);
  if (!validation.ok) {
    return res.status(400).json({ erreurs: validation.erreurs });
  }

  const question = creerQuestion({
    demande_id: demandeId,
    auteur_id: validation.data.auteur_id,
    question: validation.data.question,
  });

  return res.status(201).json(question);
}

export function repondreQuestionHandler(req: Request, res: Response) {
  const demandeId = parseIdPositif(req.params.id);
  const questionId = parseIdPositif(req.params.questionId);
  if (!demandeId || !questionId) {
    return res.status(400).json({ erreur: "ID invalide" });
  }

  const demande = getDemandeParId(demandeId);
  if (!demande) {
    return res.status(404).json({ erreur: "Demande introuvable" });
  }

  const existante = getQuestionParId(questionId);
  if (!existante || existante.demande_id !== demandeId) {
    return res.status(404).json({ erreur: "Question introuvable pour cette demande" });
  }

  const validation = validerReponseQuestion(req.body);
  if (!validation.ok) {
    return res.status(400).json({ erreurs: validation.erreurs });
  }

  const maj = repondreQuestion(questionId, validation.data.reponse);
  return res.status(200).json(maj);
}