import { AuthUtil } from "../types/auth.js";
import { ProfilReparateur } from "../types/models.js";

export type RepairerProfileInput = {
    presentation: string;
    categories?: string[];
    zone_desservie: string;
    disponibilites: string;
};

const utils: AuthUtil[] = [];
const reparateurs: ProfilReparateur[] = [];
let nextReparateurId = 1;

export function trouveUtilParEmail(email: string): AuthUtil | undefined {
    const normalise = email.trim().toLowerCase();
    return utils.find((u) => u.email.toLowerCase() === normalise);
}

export function trouveUtilParId(id: number): AuthUtil | undefined {
    return utils.find((u) => u.id === id);
}

export function creeUtil(util: AuthUtil): AuthUtil {
    utils.push(util);
    return util;
}

/* ------------------ REPARATEUR FUNCTIONS ------------------------- */
export function getProfilReparateur(userId: number): ProfilReparateur | undefined {
    const user = utils.find((u) => u.id === userId);
    if (!user || user.role !== "reparateur") {
        return undefined;
    }
    return reparateurs.find((p) => p.utilisateur_id === userId);
}

export function upsertProfilReparateur(profil: ProfilReparateur): ProfilReparateur {
    const index = reparateurs.findIndex((p) => p.utilisateur_id === profil.utilisateur_id);
    if (index === -1) {
        reparateurs.push(profil);
    } else {
        reparateurs[index] = profil;
    }
    return profil;
}

export function upSertRepaireProfile(
    userId: number,
    data: RepairerProfileInput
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
export function listUtilisateurs(): AuthUtil[] {
    return utils;
}

export function setUtilisateurActive(userId: number, actif: 0 | 1): AuthUtil | undefined {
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