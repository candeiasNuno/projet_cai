import { AuthUtil } from "../types/auth.js";

const utils: AuthUtil[] = [];

export function trouveUtilParEmail(email: string): AuthUtil | undefied{
    const normalise = email.trim().toLowerCase();
    return utils.find((u) => u.email.toLowerCase === normalise);
}

export function trouveUtilParId(id: number): AuthUtil | undefied{
    return utils.find((u) => u.id === id);
}

export function creeUtil(util: AuthUtil): AuthUtil{
    utils.push(util);
    return util;
}