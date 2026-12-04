# OK Parapharmacie · Roue de la fortune

Roue publique (Next.js 14), sans QR code, sans admin, sans base de données, sans variable d'environnement.

- Produits et probabilités : `lib/config.js` (Cire Aisselles 32 %, Cire Duvet 32 %, Manucure 32 %, Modelage 4 %). Total = 100 % obligatoire, sinon la roue est bloquée.
- Le gagnant est tiré côté serveur (`app/api/wheel/spin`) ; l'animation s'arrête sur ce résultat.
- Pour modifier un produit ou un %, éditer `lib/config.js`, puis redéployer.

## Lancer
`npm install` puis `npm run dev` (http://localhost:3000). Tests : `npm test`.

## Déployer sur Vercel
Pousser sur GitHub et importer dans Vercel (ou `npx vercel --prod`). Aucune configuration nécessaire.
