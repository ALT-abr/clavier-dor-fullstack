export type User = {
  id: number;
  pseudo: string;
  email: string;
};

export type UserStats = {
  parties_jouees: number;
  claviers_dor: number;
  meilleur_score: number;
};

export type Etape = {
  id: number;
  tag: string;
  type: 'standard' | 'boss' | 'finale';
  titre: string;
  nb_questions: number;
  points_par_question: number;
  boss_pv: number | null;
};

export type Role = {
  code: string;
  nom: string;
  bonus_categories: string;
  bonus_points_pct: number;
  pv_depart: number;
};

export type PartieItem = {
  id: number;
  nom_joueur: string;
  role_nom: string;
  etape_progression: string;
  score: number;
  statut: 'en_cours' | 'victoire' | 'defaite' | 'abandonnee';
  updated_at: string;
  finished_at: string | null;
};

export type PartieEtat = {
  id: number;
  nom_joueur: string;
  score: number;
  pv_actuels: number;
  pv_max: number;
  jokers_restants: number;
  statut: 'en_cours' | 'victoire' | 'defaite' | 'abandonnee';
  role: { nom: string };
  etape: {
    tag: string;
    type: 'standard' | 'boss' | 'finale';
    titre: string;
    boss_nom: string | null;
    boss_pv_max: number | null;
    boss_pv_actuels: number | null;
  };
  question_courante: {
    categorie: string;
    texte: string;
    code_snippet: string | null;
    numero: number;
    total_etape: number;
    joker_deja_utilise: boolean;
    reponses: { id: number; position: number; texte: string; eliminee: boolean }[];
  } | null;
};

export type QuizFeedback = {
  est_correcte: boolean;
  bonne_reponse_texte: string | null;
  explication: string;
  points_gagnes: number;
  bonus_role_applique: boolean;
  bonus_pct: number;
  etape_terminee: boolean;
  boss_vaincu: boolean;
};

export type ScoreItem = {
  rang: number;
  partie_id: number;
  joueur: string;
  etape: string;
  score: number;
  est_moi: boolean;
};
