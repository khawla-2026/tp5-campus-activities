export type Activite = {
  id: string;
  titre: string;
  categorie: string;
  lieu: string;
  description: string;
  capacite: number;
  inscrits: number;
};

export const activites: Activite[] = [
  {
    id: 'a1',
    titre: 'Atelier Expo',
    categorie: 'atelier',
    lieu: 'Campus FSA',
    description: 'Atelier de découverte et de pratique avec Expo.',
    capacite: 12,
    inscrits: 9,
  },
  {
    id: 'a2',
    titre: 'Initiation Git',
    categorie: 'atelier',
    lieu: 'Campus FSA',
    description: 'Initiation à la gestion des versions avec Git.',
    capacite: 18,
    inscrits: 18,
  },
  {
    id: 'a3',
    titre: 'Conférence IA',
    categorie: 'conférence',
    lieu: 'Campus FSA',
    description: 'Conférence autour de l’intelligence artificielle.',
    capacite: 60,
    inscrits: 45,
  },
  {
    id: 'a4',
    titre: 'Visite laboratoire',
    categorie: 'visite',
    lieu: 'Laboratoire FSA',
    description: 'Visite et découverte du laboratoire.',
    capacite: 15,
    inscrits: 12,
  },
  {
    id: 'a5',
    titre: 'UX mobile',
    categorie: 'atelier',
    lieu: 'Campus FSA',
    description: 'Atelier consacré à la conception UX mobile.',
    capacite: 20,
    inscrits: 11,
  },
  {
    id: 'a6',
    titre: 'Forum stages',
    categorie: 'forum',
    lieu: 'Campus FSA',
    description: 'Forum consacré aux stages.',
    capacite: 80,
    inscrits: 70,
  },
];