import type { Request, Response } from "express";
import {
  listUtilisateurs,
  setUtilisateurActive,
} from "../repositories/utilisateurs.repo.js";

function parseUserId(rawId: string | string[] | undefined): number | null {
  const value = Array.isArray(rawId) ? rawId[0] : rawId;
  const userId = Number(value);
  if (!Number.isInteger(userId) || userId <= 0) {
    return null;
  }
  return userId;
}

function sanitizeUser<T extends Record<string, unknown>>(user: T) {
  const { mot_de_passe, mot_de_passe_hash, ...safeUser } = user;
  return safeUser;
}

export function listUsersController(_req: Request, res: Response) {
  const users = listUtilisateurs().map((u) =>
    sanitizeUser(u as unknown as Record<string, unknown>),
  );
  return res.status(200).json({ utilisateurs: users });
}

export function setUserActiveController(req: Request, res: Response) {
  const userId = parseUserId(req.params.id);
  if (userId === null) {
    return res.status(400).json({ error: "Identifiant utilisateur invalide." });
  }

  const { actif } = req.body ?? {};
  if (actif !== 0 && actif !== 1) {
    return res.status(400).json({
      error: "Le champ actif doit être égal à 0 ou 1.",
    });
  }

  try {
    const updated = setUtilisateurActive(userId, actif);
    if (!updated) {
      return res.status(404).json({ error: "Utilisateur introuvable." });
    }

    return res.status(200).json({
      utilisateur: sanitizeUser(updated as unknown as Record<string, unknown>),
    });
  } catch {
    return res.status(500).json({ error: "Erreur serveur." });
  }
}
