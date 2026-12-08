// Roue : 10 segments, dans l'ordre d'affichage (les cadeaux gagnants sont espacés).
// `weight` = poids du tirage (entier). Le pourcentage réel = weight / somme des poids.
//   Merci 60 + Try again 60 + Cire Duvet 55 + Cire Aisselles 55 + Manucure 55 + Modelage 15 = 300
//   => Merci 20 %, Try again 20 %, Cire Duvet / Cire Aisselles / Manucure 18,33 % chacun (55 % au total), Modelage 5 %.
// weight: 0 = visible sur la roue mais ne sort jamais.
// kind: "prize" (défaut) | "thanks" (Merci) | "retry" (Try again).
// card + description = carte affichée sous la roue.
export const PRODUCTS = [
  { id: "cire-aisselles", name: "Cire Aisselles", imageUrl: "/products/cire-aisselles.jpg", weight: 55, card: true, description: "Épilation des aisselles à la cire, pour une peau lisse et nette." },
  { id: "remise-20", name: "Remise -20 %", imageUrl: "/products/remise-20.jpg", weight: 0, card: true, description: "Une remise de 20 % à utiliser en boutique." },
  { id: "cire-duvet", name: "Cire Duvet", imageUrl: "/products/cire-duvet.jpg", weight: 55, card: true, description: "Épilation du duvet du visage à la cire, rapide et précise." },
  { id: "merci", name: "Merci", imageUrl: "/products/merci.svg", weight: 60, kind: "thanks" },
  { id: "manucure", name: "Manucure", imageUrl: "/products/manucure.jpg", weight: 55, card: true, description: "Soin des mains et des ongles, avec une finition soignée." },
  { id: "eucerin-ph5", name: "Eucerin pH5", imageUrl: "/products/eucerin-ph5.jpg", weight: 0, card: true, description: "Un produit de la gamme Eucerin pH5, pensée pour les peaux sensibles." },
  { id: "modelage", name: "Modelage", imageUrl: "/products/modelage-visage.jpg", weight: 15, card: true, description: "Modelage du visage relaxant pour un vrai moment de détente." },
  { id: "try-again", name: "Try again", imageUrl: "/products/try-again.svg", weight: 60, kind: "retry" },
  { id: "bon-achat", name: "Bon d'achat", imageUrl: "/products/bon-achat.jpg", weight: 0, card: true, description: "Un bon d'achat à utiliser en boutique." },
  { id: "produit-gratuit", name: "Produit gratuit", imageUrl: "/products/produit-gratuit.jpg", weight: 0, card: true, description: "Un produit offert par OK Parapharmacie." },
];
