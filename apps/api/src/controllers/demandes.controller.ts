import type { Request, Response } from "express";
import {
  creerDemande,
  listerDemandes,
  getDemandeParId,
  modifierDemande,
  supprimerDemande,
  type FiltresDemandes,
} from "../repositories/demandes.repo.js";
import {
  validerCreateDemande,
  validerUpdateDemande,
} from "../validation/demandes.validation.js";
import type { StatutDemande } from "../types/models.js";

/* Verification de l id */
function parseIdPositif(valeur: unknown): number | null {
  if (typeof valeur === "number") {
    return Number.isInteger(valeur) && valeur > 0 ? valeur : null;
  }

  if (typeof valeur !== "string" || valeur.trim() === "") {
    return null;
  }

  const n = Number(valeur);
  return Number.isInteger(n) && n > 0 ? n : null;
}
/* ---------- FONCTION ---------- */
export function createDemandeHandler(req: Request, res: Response) {
  const validation = validerCreateDemande(req.body);
  if (!validation.ok) {
    return res.status(400).json({ erreurs: validation.erreurs });
  }
  const demande = creerDemande(validation.data);
  return res.status(201).json(demande);
}

export function listDemandesHandler(req: Request, res: Response) {
  const filtres: FiltresDemandes = {};

  if (req.query.proprietaire_id !== undefined) {
    const id = parseIdPositif(req.query.proprietaire_id);
    if (!id) {
      return res.status(400).json({ erreur: "proprietaire_id invalide" });
    }
    filtres.proprietaire_id = id;
  }
  if (req.query.categorie_id !== undefined) {
    const id = parseIdPositif(req.query.categorie_id);
    if (!id) {
      return res.status(400).json({ erreur: "categorie_id invalide" });
    }
    filtres.categorie_id = id;
  }
  if (req.query.statut !== undefined) {
    filtres.statut = req.query.statut as StatutDemande;
  }

  const demandes = listerDemandes(filtres);
  return res.status(200).json(demandes);
}

export function getDemandeByIdHandler(req: Request, res: Response) {
  const id = parseIdPositif(req.params.id);
  if (!id) {
    return res.status(400).json({ erreur: "ID de demande invalide" });
  }

  const demande = getDemandeParId(id);
  if (!demande) {
    return res.status(404).json({ erreur: "Demande introuvable" });
  }

  return res.status(200).json(demande);
}

export function updateDemandeHandler(req: Request, res: Response) {
  const id = parseIdPositif(req.params.id);
  if (!id) {
    return res.status(400).json({ erreur: "ID de demande invalide" });
  }

  const existante = getDemandeParId(id);
  if (!existante) {
    return res.status(404).json({ erreur: "Demande introuvable" });
  }

  const validation = validerUpdateDemande(req.body);
  if (!validation.ok) {
    return res.status(400).json({ erreurs: validation.erreurs });
  }

  if (
    validation.data.statut === "soumise" &&
    existante.statut !== "brouillon"
  ) {
    return res.status(409).json({
      erreur: "Seule une demande en brouillon peut être soumise",
    });
  }

  const miseAJour = modifierDemande(id, validation.data);
  return res.status(200).json(miseAJour);
}

export function deleteDemandeHandler(req: Request, res: Response) {
  const id = parseIdPositif(req.params.id);
  if (!id) {
    return res.status(400).json({ erreur: "ID de demande invalide" });
  }

  const existante = getDemandeParId(id);
  if (!existante) {
    return res.status(404).json({ erreur: "Demande introuvable" });
  }
  if (existante.statut !== "brouillon") {
    return res.status(409).json({
      erreur: "Suppression autorisée uniquement pour un brouillon",
    });
  }

  supprimerDemande(id);
  return res.status(204).send();
}
