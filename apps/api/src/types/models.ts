export type RoleUtilisateur = "proprietaire" | "reparateur" | "admin";

export type StatutDemande =
  | "brouillon"
  | "soumise"
  | "en_discussion"
  | "devis_recus"
  | "planifiee"
  | "en_reparation"
  | "terminee"
  | "irreparable"
  | "annulee";

export type StatutDevis =
  | "en_attente"
  | "accepte"
  | "refuse"
  | "retire"
  | "expire";

export type StatutRendezVous = "propose" | "confirme" | "annule";

export type ResultatReparation = "terminee" | "irreparable";

export interface Utilisateur {
  id: number;
  email: string;
  mot_de_passe: string;
  nom: string;
  role: RoleUtilisateur;
  actif: 0 | 1;
  cree_le: string;
}

export type PublicUser = Omit<Utilisateur, "mot_de_passe">; // Donnees a affiche en public  

export interface ProfilReparateur {
  id: number;
  utilisateur_id: number;
  presentation: string;
  zone_desservie: string;
  disponibilites: string;
  verifie: 0 | 1;
  reparations_terminees: number;
}

export interface Categorie {
  id: number;
  nom: string;
  description: string;
}

export interface ReparateurCategorie {
  reparateur_id: number;
  categorie_id: number;
}

export interface DemandeReparation {
  id: number;
  proprietaire_id: number;
  categorie_id: number;
  titre: string;
  description: string;
  localisation: string;
  disponibilites: string;
  statut: StatutDemande;
  cree_le: string;
}

export interface PhotoDemande {
  id: number;
  demande_id: number;
  url: string;
  ordre: number;
}

export interface QuestionDemande {
  id: number;
  demande_id: number;
  auteur_id: number;
  question: string;
  reponse: string | null;
  cree_le: string;
}

export interface Devis {
  id: number;
  demande_id: number;
  reparateur_id: number;
  travaux_proposes: string;
  prix_estime: number;
  duree_estimee: string;
  date_validite: string;
  statut: StatutDevis;
  cree_le: string;
}

export interface RendezVous {
  id: number;
  demande_id: number;
  devis_id: number;
  creneau_propose: string;
  confirme_par_proprietaire: 0 | 1;
  statut: StatutRendezVous;
}

export interface RapportReparation {
  id: number;
  demande_id: number;
  reparateur_id: number;
  diagnostic: string;
  travaux_realises: string;
  pieces_utilisees: string;
  resultat: ResultatReparation;
  cree_le: string;
}

export interface Avis {
  id: number;
  demande_id: number;
  auteur_id: number;
  reparateur_id: number;
  note: 1 | 2 | 3 | 4 | 5;
  commentaire: string;
  cree_le: string;
}
