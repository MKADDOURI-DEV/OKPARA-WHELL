// Les 10 segments sont affichés sur la roue (dans cet ordre). Seule la probabilité décide du gagnant :
// un produit à 0 % est visible mais ne sort jamais. Le total doit faire exactement 100.
// card: true + description = carte affichée sous la roue (textes à adapter).
export const PRODUCTS = [
  { id: "cire-aisselles", name: "Cire Aisselles", imageUrl: "/products/cire-aisselles.jpg", probability: 32, card: true, description: "Épilation des aisselles à la cire, pour une peau lisse et nette." },
  { id: "remise-20", name: "Remise -20 %", imageUrl: "/products/remise-20.jpg", probability: 0, card: true, description: "Une remise de 20 % à utiliser en boutique." },
  { id: "cire-duvet", name: "Cire Duvet", imageUrl: "/products/cire-duvet.jpg", probability: 32, card: true, description: "Épilation du duvet du visage à la cire, rapide et précise." },
  { id: "bon-achat", name: "Bon d'achat", imageUrl: "/products/bon-achat.jpg", probability: 0, card: true, description: "Un bon d'achat à utiliser en boutique." },
  { id: "manucure", name: "Manucure", imageUrl: "/products/manucure.jpg", probability: 32, card: true, description: "Soin des mains et des ongles, avec une finition soignée." },
  { id: "try-again", name: "Try again", imageUrl: "/products/try-again.svg", probability: 0 },
  { id: "eucerin-ph5", name: "Eucerin pH5", imageUrl: "/products/eucerin-ph5.jpg", probability: 0, card: true, description: "Un produit de la gamme Eucerin pH5, pensée pour les peaux sensibles." },
  { id: "modelage", name: "Modelage", imageUrl: "/products/modelage-visage.jpg", probability: 4, card: true, description: "Modelage du visage relaxant pour un vrai moment de détente." },
  { id: "merci", name: "Merci", imageUrl: "/products/merci.svg", probability: 0 },
  { id: "produit-gratuit", name: "Produit gratuit", imageUrl: "/products/produit-gratuit.jpg", probability: 0, card: true, description: "Un produit offert par OK Parapharmacie." },
];
