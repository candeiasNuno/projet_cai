import { Utilisateur, ProfilReparateur } from "../types/models.js"
import { dataUtilisateurs } from "../data/utilisateur.data.js";
import { dataReparateurs, id } from "../data/reparateurs.data.js";

/* ------ Interface necessaire a la creation des function ------ */
export type RepairerProfileInput = {
  presentation: string;
  categories?: string[];
  zone_desservie: string;
  disponibilites: string;
};

/* VARIABLES */
const utils: Utilisateur[] = [...dataUtilisateurs]; // Tableau qui stock tous les utilisateurs
const reparateurs: ProfilReparateur[] = [...dataReparateurs]; // Tableau qui stock tous les reparateurs
let nextReparateurId = id; // id de depart que l on va incremente a chaque fois

/*
    Chaque role aura des function associe 
    Les role plus specifique ( reparateur, admin) aurons les function de base (utilisateur) + le leurs 
*/

/* ------------------ UTILISATEURS FUNCTIONS ------------------------- */
export function trouveUtilParEmail(email: string): Utilisateur | undefined {
  const normalise = email.trim().toLowerCase();
  return utils.find((u) => u.email.toLowerCase() === normalise);
}

export function trouveUtilParId(id: number): Utilisateur | undefined {
  return utils.find((u) => u.id === id);
}

export function creeUtil(util: Utilisateur): Utilisateur {
  utils.push(util);
  return util;
}

/* ------------------ REPARATEUR FUNCTIONS ------------------------- */
export function getProfilReparateur(
  userId: number,
): ProfilReparateur | undefined {
  const user = utils.find((u) => u.id === userId);
  if (!user || user.role !== "reparateur") {
    return undefined;
  }
  return reparateurs.find((p) => p.utilisateur_id === userId);
}

/* 
    Cette fonction sera utilise pour mettre a jour les infos du reparateur dasn  upSertRepaireProfile
    Je l ai cree pour allege un peu la fonction
*/
export function upsertProfilReparateur(
  profil: ProfilReparateur,
): ProfilReparateur {
  const index = reparateurs.findIndex(
    (p) => p.utilisateur_id === profil.utilisateur_id,
  );
  if (index === -1) {
    reparateurs.push(profil);
  } else {
    reparateurs[index] = profil;
  }
  return profil;
}

export function upSertRepaireProfile(
  userId: number,
  data: RepairerProfileInput,
): ProfilReparateur {
  const user = trouveUtilParId(userId);
  if (!user) {
    throw new Error("USER_NOT_FOUND");
  }
  if (user.role !== "reparateur") {
    throw new Error("USER_IS_NOT_REPAIRER");
  }

  const existant = getProfilReparateur(userId);

  const profil: ProfilReparateur = {
    id: existant?.id ?? nextReparateurId++,
    utilisateur_id: userId,
    presentation: data.presentation.trim(),
    zone_desservie: data.zone_desservie.trim(),
    disponibilites: data.disponibilites.trim(),
    verifie: existant?.verifie ?? 0,
    reparations_terminees: existant?.reparations_terminees ?? 0,
  };

  return upsertProfilReparateur(profil);
}

/* ------------------ ADMIN FUNCTIONS ------------------------- */
export function listUtilisateurs(): Utilisateur[] {
  return utils;
}

export function setUtilisateurActive(
  userId: number,
  actif: 0 | 1,
): Utilisateur | undefined {
  const user = utils.find((u) => u.id === userId);
  if (!user) {
    return undefined;
  }
  if (actif !== 0 && actif !== 1) {
    throw new Error("Pas la bonne variable dans actif");
  }
  user.actif = actif;
  return user;
}
