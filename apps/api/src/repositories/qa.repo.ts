import { QuestionDemande } from "../types/models.js";

/* ------ Champs necessaire ------ */
export interface NouvelleQuestionInput {
  demande_id: number;
  auteur_id: number;
  question: string;
}
/* VARIABLES */
const questions: QuestionDemande[] = [];
let nextIdQuestions = 1;

/* ------------- FUNCTION ------------- */
export function creerQuestion(data: NouvelleQuestionInput): QuestionDemande {
  const question: QuestionDemande = {
    id: nextIdQuestions++,
    demande_id: data.demande_id,
    auteur_id: data.auteur_id,
    question: data.question,
    reponse: null,
    cree_le: new Date().toISOString(),
  };

  questions.push(question);
  return question;
}

export function listerQuestionsParDemande(
  demandeId: number,
): QuestionDemande[] {
  return questions.filter((q) => q.demande_id === demandeId);
}

export function getQuestionParId(id: number): QuestionDemande | undefined {
  return questions.find((q) => q.id === id);
}

export function repondreQuestion(
  id: number,
  reponse: string,
): QuestionDemande | undefined {
  const question = getQuestionParId(id);
  if (!question) {
    return undefined;
  }
  question.reponse = reponse;
  return question;
}
