export type Activite = {
  id: string;
  titre: string;
  categorie: 'atelier' | 'conference' | 'visite' | 'forum';
  lieu: string;
  description: string;
  capacite: number;
  inscrits: number;
};

export const activites: Activite[] = [
  { id: 'a1', titre: 'Atelier Expo', categorie: 'atelier', lieu: 'Salle B1',
    description: 'Créer une application avec Expo.', capacite: 12, inscrits: 9 },
  { id: 'a2', titre: 'Initiation Git', categorie: 'atelier', lieu: 'Salle B2',
    description: 'Découvrir les bases de Git.', capacite: 18, inscrits: 18 },
  { id: 'a3', titre: 'Conférence IA', categorie: 'conference', lieu: 'Amphi A',
    description: "Comprendre l'intelligence artificielle.", capacite: 60, inscrits: 45 },
  { id: 'a4', titre: 'Visite laboratoire', categorie: 'visite', lieu: 'Laboratoire',
    description: 'Visiter un laboratoire de la faculté.', capacite: 15, inscrits: 12 },
  { id: 'a5', titre: 'UX mobile', categorie: 'atelier', lieu: 'Salle B3',
    description: 'Concevoir une interface mobile.', capacite: 20, inscrits: 11 },
  { id: 'a6', titre: 'Forum stages', categorie: 'forum', lieu: 'Hall central',
    description: 'Rencontrer des entreprises.', capacite: 80, inscrits: 70 },
];

export function placesRestantes(a: Activite) {
  return a.capacite - a.inscrits;
}