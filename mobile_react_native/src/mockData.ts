export const USER_DEMO = {
  pseudo: 'CyberDev',
  email: 'cyberdev@clavierdor.fr',
  parties: 8,
  claviersDor: 1,
  record: 3760,
};

export const ETAPES = [
  { id: 1, tag: 'ÉTAPE 01', titre: 'Web & Algo', meta: '4 Q & +120 pts', type: 'standard' },
  { id: 2, tag: 'ÉTAPE 02', titre: 'POO, MVC & SQL', meta: '4 Q & +160 pts', type: 'standard' },
  { id: 3, tag: 'BOSS', titre: 'Gardien du Legacy', meta: '3 PV & +220 pts', type: 'boss' },
  { id: 4, tag: 'ÉTAPE 03', titre: 'Sécurité & API', meta: '4 Q & +250 pts', type: 'standard' },
  { id: 5, tag: 'FINALE', titre: "Clavier d'Or", meta: '4 PV & +300 pts', type: 'finale' },
] as const;

export const ROLES = [
  { code: 'cyber-architecte', nom: 'Cyber-Architecte', bonus: '+25% POO/MVC/SQL', pv: 3 },
  { code: 'speed-coder', nom: 'Speed-Coder', bonus: '+25% Web/Algo', pv: 3 },
  { code: 'bug-hunter', nom: 'Bug-Hunter', bonus: '+25% Sécu & 4 PV', pv: 4 },
  { code: 'fullstack-master', nom: 'Fullstack Master', bonus: '+10% Partout', pv: 3 },
] as const;

export const QUESTION_DEMO = {
  etape: 'ÉTAPE 01',
  numero: 2,
  total: 4,
  categorie: 'CSS3',
  texte: 'Que produit cette déclaration CSS Grid ?',
  code: '.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n}',
  reponses: [
    { id: 1, texte: '3 lignes fixes de 1px espacées de 16px', correcte: false },
    { id: 2, texte: '3 colonnes égales espacées de 16px', correcte: true },
    { id: 3, texte: 'Un défilement horizontal de 3 cartes', correcte: false },
    { id: 4, texte: 'Une colonne répétée 3 fois', correcte: false },
  ],
};

export const HISTORIQUE_DEMO = [
  { id: 1, joueur: 'CyberDev', role: 'Fullstack Master', etape: '2/5', score: 590, statut: 'en_cours', date: '05/12/2026' },
  { id: 2, joueur: 'CyberDev', role: 'Cyber-Architecte', etape: '5/5', score: 3760, statut: 'victoire', date: '04/12/2026' },
  { id: 3, joueur: 'CyberDev', role: 'Bug-Hunter', etape: '3/5', score: 1560, statut: 'defaite', date: '03/12/2026' },
] as const;

export const SCORES_DEMO = [
  { rang: 1, joueur: 'Ada_Byte', etape: "Clavier d'Or", score: 4240, moi: false },
  { rang: 2, joueur: 'NullPointer', etape: "Clavier d'Or", score: 3920, moi: false },
  { rang: 3, joueur: 'CyberDev', etape: "Clavier d'Or", score: 3760, moi: true },
  { rang: 4, joueur: 'segfault42', etape: 'Boss Final', score: 3450, moi: false },
  { rang: 5, joueur: 'RegexQueen', etape: 'Étape 3', score: 2280, moi: false },
] as const;
