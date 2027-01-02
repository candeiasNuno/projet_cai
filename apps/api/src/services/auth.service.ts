import type {
  PublicUser,
  Utilisateur,
  RoleUtilisateur,
} from "../types/models.js";
import {
  trouveUtilParEmail,
  trouveUtilParId,
  creeUtil,
} from "../repositories/utilisateurs.repo.js";
import { nextUtilisateurId } from "../data/utilisateur.data.js";

let prochainId = nextUtilisateurId;

function toPublicUtilisateur(util: Utilisateur): PublicUser {
  const { mot_de_passe: _ignored, ...publicUser } = util;
  return publicUser;
}

/* FONCTION D INCRIPTIONS CONNECTION  */

export function enregistrementUtilisateur(input: {
  nom: string;
  email: string;
  mot_de_passe: string;
  role: RoleUtilisateur;
}): PublicUser {
  if (trouveUtilParEmail(input.email)) {
    throw new Error("Email deja utilise");
  }

  const nouveau: Utilisateur = {
    id: prochainId++,
    email: input.email,
    mot_de_passe: input.mot_de_passe,
    nom: input.nom.trim(),
    role: input.role,
    actif: 1,
    cree_le: new Date().toISOString(),
  };

  return toPublicUtilisateur(creeUtil(nouveau));
}

export function loginUser(input: {
  email: string;
  mot_de_passe: string;
}): PublicUser {
  const user = trouveUtilParEmail(input.email);
  if (!user) {
    throw new Error("Email pas trouve");
  }
  if (user.mot_de_passe !== input.mot_de_passe) {
    throw new Error("Mauvais mot de passe");
  }
  if (user.actif === 0) {
    throw new Error("Compte desactive");
  }
  return toPublicUtilisateur(user);
}

export function getMe(id: number | string): PublicUser | null {
  const user = trouveUtilParId(Number(id));
  return user ? toPublicUtilisateur(user) : null;
}
