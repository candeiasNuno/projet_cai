import type { Request, Response } from "express";
import {
  getDemandeParId,
  modifierDemande,
} from "../repositories/demandes.repo.js";
import {
  creerDevis,
  getDevisById,
  listerDevisParDemande,
  modifierDevis,
  modifierStatutDevis,
  refuserAutresDevis,
} from "../repositories/devis.repo.js";
import {
  validerCreateDevis,
  validerUpdateDevis,
} from "../validation/devis.validation.js";

/* Function utils */
function parseIdPositif(valeur: unknown): number | null {
  const n = Number(valeur);
  if (!Number.isInteger(n) || n <= 0) {
    return null;
  }
  return n;
}

function estExpire(dateValidite: string): boolean {
  const timestamp = Date.parse(dateValidite);
  if (Number.isNaN(timestamp)) {
    return false;
  }
  return timestamp < Date.now();
}

/* ---------- FONCTION ---------- */
export function listDevisByDemandeHandler(req: Request, res: Response) {
  const demandeId = parseIdPositif(req.params.id);
  if (!demandeId) {
    return res.status(400).json({ erreur: "ID de demande invalide" });
  }

  const demande = getDemandeParId(demandeId);
  if (!demande) {
    return res.status(404).json({ erreur: "Demande introuvable" });
  }

  const liste = listerDevisParDemande(demandeId);
  return res.status(200).json(liste);
}

export function createDevisHandler(req: Request, res: Response) {
  const demandeId = parseIdPositif(req.params.id);
  if (!demandeId) {
    return res.status(400).json({ erreur: "ID de demande invalide" });
  }
  const demande = getDemandeParId(demandeId);
  if (!demande) {
    return res.status(404).json({ erreur: "Demande introuvable" });
  }
  if (
    demande.statut === "brouillon" ||
    demande.statut === "planifiee" ||
    demande.statut === "en_reparation" ||
    demande.statut === "terminee" ||
    demande.statut === "irreparable" ||
    demande.statut === "annulee"
  ) {
    return res
      .status(409)
      .json({ erreur: "Impossible de proposer un devis pour cette demande" });
  }
  const validation = validerCreateDevis(req.body);
  if (!validation.ok) {
    return res.status(400).json({ erreurs: validation.erreurs });
  }
  const nouveau = creerDevis({
    demande_id: demandeId,
    ...validation.data,
  });
  return res.status(201).json(nouveau);
}

export function updateDevisHandler(req: Request, res: Response) {
  const demandeId = parseIdPositif(req.params.id);
  const devisId = parseIdPositif(req.params.devisId);
  if (!demandeId || !devisId) {
    return res.status(400).json({ erreur: "ID invalide" });
  }

  const existant = getDevisById(devisId);
  if (!existant || existant.demande_id !== demandeId) {
    return res
      .status(404)
      .json({ erreur: "Devis introuvable pour cette demande" });
  }

  if (existant.statut !== "en_attente") {
    return res
      .status(409)
      .json({ erreur: "Seul un devis en attente peut être modifié" });
  }

  const validation = validerUpdateDevis(req.body);
  if (!validation.ok) {
    return res.status(400).json({ erreurs: validation.erreurs });
  }

  const maj = modifierDevis(devisId, validation.data);
  return res.status(200).json(maj);
}

export function retirerDevisHandler(req: Request, res: Response) {
  const demandeId = parseIdPositif(req.params.id);
  const devisId = parseIdPositif(req.params.devisId);
  if (!demandeId || !devisId) {
    return res.status(400).json({ erreur: "ID invalide" });
  }
  const existant = getDevisById(devisId);
  if (!existant || existant.demande_id !== demandeId) {
    return res
      .status(404)
      .json({ erreur: "Devis introuvable pour cette demande" });
  }
  if (existant.statut !== "en_attente") {
    return res
      .status(409)
      .json({ erreur: "Seul un devis en attente peut être retiré" });
  }
  const maj = modifierStatutDevis(devisId, "retire");
  return res.status(200).json(maj);
}

export function accepterDevisHandler(req: Request, res: Response) {
  const demandeId = parseIdPositif(req.params.id);
  const devisId = parseIdPositif(req.params.devisId);
  if (!demandeId || !devisId) {
    return res.status(400).json({ erreur: "ID invalide" });
  }
  const demande = getDemandeParId(demandeId);
  if (!demande) {
    return res.status(404).json({ erreur: "Demande introuvable" });
  }
  const existant = getDevisById(devisId);
  if (!existant || existant.demande_id !== demandeId) {
    return res
      .status(404)
      .json({ erreur: "Devis introuvable pour cette demande" });
  }
  if (existant.statut !== "en_attente") {
    return res
      .status(409)
      .json({ erreur: "Ce devis ne peut plus être accepté" });
  }
  if (estExpire(existant.date_validite)) {
    modifierStatutDevis(devisId, "expire");
    return res.status(409).json({ erreur: "Ce devis est expiré" });
  }
  const accepte = modifierStatutDevis(devisId, "accepte");
  refuserAutresDevis(demandeId, devisId);
  modifierDemande(demandeId, { statut: "planifiee" });
  return res.status(200).json(accepte);
}
