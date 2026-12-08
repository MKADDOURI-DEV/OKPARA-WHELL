# OK Parapharmacie · Roue de la fortune

Roue publique (Next.js 14), sans QR code, sans admin, sans base de données.

- Segments, poids et textes : `lib/config.js`. Pourcentage = `weight` / somme des poids.
  Actuel : Merci 20 %, Try again 20 %, Cire Duvet + Cire Aisselles + Manucure 55 % (18,33 % chacun), Modelage 5 %. Les 4 autres (poids 0) sont visibles mais ne sortent jamais.
- Le gagnant est tiré côté serveur (`app/api/wheel/spin`), l'animation s'arrête sur ce résultat.
- Un même visiteur ne tombe jamais deux fois de suite sur le même résultat (cookie signé), sans changer les pourcentages à long terme.
- Facultatif : variable Vercel `SPIN_SECRET` (texte aléatoire) pour le secret de signature du cookie.

## Lancer
`npm install` puis `npm run dev`. Tests : `npm test`. Déploiement : Vercel (aucune configuration obligatoire).
