import type { Request, Response } from 'express';
import { getMe, loginUser, enregistrementUtilisateur } from '../services/auth.service.js';

export function register(req: Request, res: Response) {
    const { email, mot_de_passe, role, nom} = req.body ?? {};
    if(!email || !mot_de_passe) {
        return res.status(400).json({error: 'EMAIL ET MOT DE PASSE NECESSAIRE'})
    }

    try{
        const user = enregistrementUtilisateur({ nom, email, mot_de_passe, role});
        return res.status(201).json({user});
    } catch (err){
        const message = err instanceof Error ? err.message : 'REGISTER_ERROR';
        if (message === 'EMAIL ET MOT DE PASSE NECESSAIRE') {
            return res.status(409).json({ error: message });
        }
        return res.status(400).json({ error: message });
    }
}

export function login(req: Request, res: Response){
    const { email, mot_de_passe} = req.body ?? {};
    if(!email || !mot_de_passe){
        return res.status(400).json({error: 'EMAIL ET MOT DE PASSE NECESSAIRE'});
    }

    try{
        const user = loginUser({email, mot_de_passe});
        return res.status(200).json({user});
    } catch{
        return res.status(401).json({ error: 'INVALID_CREDENTIALS' });
    }
}

export function me(req: Request, res: Response){
    const stringId = String(req.query.userId ?? '');
    const id = Number(stringId);
    if(!stringId.trim() || !Number.isInteger(id) || id <= 0){
        return res.status(400).json({error: 'Mauvais Id Utilisateur'});
    }
    const user = getMe(id);
    if (!user) {
        return res.status(404).json({ error: 'USER_NOT_FOUND' });
    }
    return res.status(200).json({ user });
}

export function logout(_req: Request, res: Response) {
  return res.status(200).json({ ok: true });
}