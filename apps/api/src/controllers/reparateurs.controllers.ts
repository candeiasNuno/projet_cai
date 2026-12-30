import type { Request, Response } from "express";
import {
  getProfilReparateur,
  upSertRepaireProfile,
} from "../repositories/utilisateurs.repo.js";

function parseUserId(rawId: string | string[] | undefined): number | null {
  const value = Array.isArray(rawId) ? rawId[0] : rawId;
  const userId = Number(value);
  if (!Number.isInteger(userId) || userId <= 0) {
    return null;
  }
  return userId;
}

export function getReparateurProfileController(req: Request, res: Response) {
  const userId = parseUserId(req.params.id);
  if (userId === null) {
    return res.status(400).json({ error: "Identifiant utilisateur invalide." });
  }

  const profil = getProfilReparateur(userId);
  if (!profil) {
    return res.status(404).json({ error: "Profil réparateur introuvable." });
  }

  return res.status(200).json({ profil });
}

export function upSertRepaireProfileController(req: Request, res: Response) {
  const userId = parseUserId(req.params.id);
  if (userId === null) {
    return res.status(400).json({ error: "Identifiant utilisateur invalide." });
  }

  const { presentation, zone_desservie, disponibilites, categories } =
    req.body ?? {};

  if (
    typeof presentation !== "string" ||
    presentation.trim() === "" ||
    typeof zone_desservie !== "string" ||
    zone_desservie.trim() === "" ||
    typeof disponibilites !== "string" ||
    disponibilites.trim() === ""
  ) {
    return res.status(400).json({
      error:
        "Les champs presentation, zone_desservie et disponibilites sont requis.",
    });
  }

  if (
    categories !== undefined &&
    (!Array.isArray(categories) ||
      !categories.every((c) => typeof c === "string"))
  ) {
    return res.status(400).json({
      error:
        "Le champ categories doit être un tableau de chaînes de caractères.",
    });
  }

  try {
    const profil = upSertRepaireProfile(userId, {
      presentation,
      zone_desservie,
      disponibilites,
      categories,
    });
    return res.status(200).json({ profil });
  } catch (err) {
    const message = err instanceof Error ? err.message : "";
    if (message === "USER_NOT_FOUND") {
      return res.status(404).json({ error: "Utilisateur introuvable." });
    }
    if (message === "USER_IS_NOT_REPAIRER") {
      return res
        .status(403)
        .json({ error: "Cet utilisateur n'est pas un réparateur." });
    }
    return res.status(500).json({ error: "Erreur serveur." });
  }
}
