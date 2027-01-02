import type {
  DemandeReparation,
  Devis,
  ProfilReparateur,
  QuestionDemande,
} from "../types/models";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";

export interface ApiError extends Error {
  status: number;
  details?: unknown;
}

/* ---------- FONCTION FETCH ---------- */
async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });

  const text = await response.text();
  let data: unknown = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }

  if (!response.ok) {
    const message =
      typeof data === "object" && data !== null
        ? "erreur" in data
          ? String((data as { erreur: unknown }).erreur)
          : "error" in data
            ? String((data as { error: unknown }).error)
            : "erreurs" in data &&
                Array.isArray((data as { erreurs: unknown[] }).erreurs)
              ? (data as { erreurs: string[] }).erreurs.join(", ")
              : `Erreur HTTP ${response.status}`
        : `Erreur HTTP ${response.status}`;

    const err = new Error(message) as ApiError;
    err.status = response.status;
    err.details = data;
    throw err;
  }

  return data as T;
}

/* ---------- DEMANDES ---------- */
export function listerDemandes(query = "") {
  const suffix = query ? `?${query}` : "";
  return apiFetch<DemandeReparation[]>(`/demandes${suffix}`);
}

export function getDemande(demandeId: number) {
  return apiFetch<DemandeReparation>(`/demandes/${demandeId}`);
}

export function creerDemande(payload: Record<string, unknown>) {
  return apiFetch<DemandeReparation>("/demandes", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function modifierDemandeApi(
  demandeId: number,
  payload: Record<string, unknown>,
) {
  return apiFetch<DemandeReparation>(`/demandes/${demandeId}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export function supprimerDemandeApi(demandeId: number) {
  return apiFetch<void>(`/demandes/${demandeId}`, {
    method: "DELETE",
  });
}

/* ---------- Q&A ---------- */
export function listerQuestions(demandeId: number) {
  return apiFetch<QuestionDemande[]>(`/demandes/${demandeId}/questions`);
}

export function poserQuestion(
  demandeId: number,
  payload: { auteur_id: number; question: string },
) {
  return apiFetch<QuestionDemande>(`/demandes/${demandeId}/questions`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function repondreQuestionApi(
  demandeId: number,
  questionId: number,
  reponse: string,
) {
  return apiFetch<QuestionDemande>(
    `/demandes/${demandeId}/questions/${questionId}/reponse`,
    {
      method: "PATCH",
      body: JSON.stringify({ reponse }),
    },
  );
}

/* ---------- DEVIS ---------- */
export function listerDevis(demandeId: number) {
  return apiFetch<Devis[]>(`/demandes/${demandeId}/devis`);
}

export function creerDevisApi(
  demandeId: number,
  payload: {
    reparateur_id: number;
    travaux_proposes: string;
    prix_estime: number;
    duree_estimee: string;
    date_validite: string;
  },
) {
  return apiFetch<Devis>(`/demandes/${demandeId}/devis`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function modifierDevisApi(
  demandeId: number,
  devisId: number,
  payload: {
    travaux_proposes?: string;
    prix_estime?: number;
    duree_estimee?: string;
    date_validite?: string;
  },
) {
  return apiFetch<Devis>(`/demandes/${demandeId}/devis/${devisId}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export function accepterDevisApi(demandeId: number, devisId: number) {
  return apiFetch<Devis>(`/demandes/${demandeId}/devis/${devisId}/accepter`, {
    method: "PATCH",
  });
}

export function retirerDevisApi(demandeId: number, devisId: number) {
  return apiFetch<Devis>(`/demandes/${demandeId}/devis/${devisId}/retirer`, {
    method: "PATCH",
  });
}

/* ---------- AUTH ---------- */
export interface RegisterPayload {
  role: "proprietaire" | "reparateur";
  nom: string;
  email: string;
  mot_de_passe: string;
  presentation?: string;
  zone_desservie?: string;
  disponibilites?: string;
}

export interface LoginPayload {
  email: string;
  mot_de_passe: string;
}

export interface AuthUser {
  id: number;
  nom?: string;
  email: string;
  role: "proprietaire" | "reparateur" | "admin";
  actif?: 0 | 1;
}

export function inscrireUtilisateurApi(payload: RegisterPayload) {
  return apiFetch<{ user: AuthUser }>("/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function connexionUtilisateurApi(payload: LoginPayload) {
  return apiFetch<{ user: AuthUser }>("/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function getMeApi(userId: number) {
  return apiFetch<{ user: AuthUser }>(`/auth/me?userId=${userId}`);
}

export function deconnexionApi() {
  return apiFetch<{ ok: boolean }>("/auth/logout", {
    method: "POST",
  });
}

/* ---------- PROFIL RÉPARATEUR ---------- */
export function getProfilReparateurApi(userId: number) {
  return apiFetch<{ profil: ProfilReparateur }>(`/users/${userId}/reparateur`);
}

export function upsertProfilReparateurApi(
  userId: number,
  payload: {
    presentation: string;
    zone_desservie: string;
    disponibilites: string;
    categories?: string[];
  },
) {
  return apiFetch<{ profil: ProfilReparateur }>(`/users/${userId}/reparateur`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

/* ---------- ADMIN ---------- */
export function listerUtilisateursApi() {
  return apiFetch<{ utilisateurs: AuthUser[] }>("/admin/users");
}

export function setUtilisateurActifApi(userId: number, actif: 0 | 1) {
  return apiFetch<{ utilisateur: AuthUser }>(`/admin/users/${userId}/actif`, {
    method: "PATCH",
    body: JSON.stringify({ actif }),
  });
}