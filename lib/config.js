// Les 10 segments sont affichés sur la roue (dans cet ordre). Seule la probabilité décide du gagnant :
// un produit à 0 % est visible mais ne sort jamais. Le total doit faire exactement 100.
export const PRODUCTS = [
  { id: "cire-aisselles", name: "Cire Aisselles", imageUrl: "/products/cire-aisselles.jpg", probability: 32 },
  { id: "remise-20", name: "Remise -20 %", imageUrl: "/products/remise-20.jpg", probability: 0 },
  { id: "cire-duvet", name: "Cire Duvet", imageUrl: "/products/cire-duvet.jpg", probability: 32 },
  { id: "bon-achat", name: "Bon d'achat", imageUrl: "/products/bon-achat.jpg", probability: 0 },
  { id: "manucure", name: "Manucure", imageUrl: "/products/manucure.jpg", probability: 32 },
  { id: "try-again", name: "Try again", imageUrl: "/products/try-again.svg", probability: 0 },
  { id: "eucerin-ph5", name: "Eucerin pH5", imageUrl: "/products/eucerin-ph5.jpg", probability: 0 },
  { id: "modelage", name: "Modelage", imageUrl: "/products/modelage-visage.jpg", probability: 4 },
  { id: "merci", name: "Merci", imageUrl: "/products/merci.svg", probability: 0 },
  { id: "produit-gratuit", name: "Produit gratuit", imageUrl: "/products/produit-gratuit.jpg", probability: 0 },
];
