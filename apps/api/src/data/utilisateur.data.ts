import type { Utilisateur } from "../types/models.js";

export const dataUtilisateurs: Utilisateur[] = [
  {
    id: 1,
    email: "nunocas009@gmail.com",
    mot_de_passe: "Nuno2015",
    nom: "Candeias Nuno",
    role: "proprietaire",
    actif: 1,
    cree_le: "2026-12-23T14:00:00.000Z",
  },
  {
    id: 2,
    email: "roro009@gmail.com",
    mot_de_passe: "roro2015",
    nom: "Romain Reparateur",
    role: "reparateur",
    actif: 1,
    cree_le: "2026-12-24T08:45:00.000Z",
  },
];

export const nextUtilisateurId = 3;