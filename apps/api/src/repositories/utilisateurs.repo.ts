import { AuthUtil } from "../types/auth.js";
import {ProfilReparateur } from "../types/models.js";

const utils: AuthUtil[] = [];
const reparateurs: ProfilReparateur[] = [];

export function trouveUtilParEmail(email: string): AuthUtil | undefined{
    const normalise = email.trim().toLowerCase();
    return utils.find((u) => u.email.toLowerCase() === normalise);
}

export function trouveUtilParId(id: number): AuthUtil | undefined{
    return utils.find((u) => u.id === id);
}

export function creeUtil(util: AuthUtil): AuthUtil{
    utils.push(util);
    return util;
}

export function getProfilReparateur(userId: number): ProfilReparateur | undefined{
    const user = utils.find((u) => u.id === userId);
    if (!user || user.role !== "reparateur") {
        return undefined;
    }
    return reparateurs.find((p) => p.utilisateur_id === userId);
}