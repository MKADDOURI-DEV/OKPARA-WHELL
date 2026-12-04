import "./globals.css";

export const metadata = { title: "OK Parapharmacie · La roue de la fortune", description: "Scannez votre QR code et tournez la roue pour gagner un cadeau.", robots: { index: false } };
export const viewport = { width: "device-width", initialScale: 1, themeColor: "#FAF7F1" };

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300..700&family=Inter:wght@300;400;500;600&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
