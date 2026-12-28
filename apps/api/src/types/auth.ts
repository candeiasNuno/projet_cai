import type { RoleUtilisateur } from './models.js';

export type { RoleUtilisateur };

export interface AuthUtil {
  id: number | string;
  email: string;
  mot_de_passe_hash: string;
  nom: string;
  role: RoleUtilisateur;
  actif: 0 | 1;
  cree_le: string;
}

export type PublicUser = Omit<AuthUtil, 'mot_de_passe_hash'>;

export interface AuthPayload {
  sub: string;
  role: RoleUtilisateur;
  exp: number;
}