import express from "express";
import path from "node:path";


const info = {
  version: process.env.APP_VERSION ?? "dev", // lis la variable d'environnement qui n'existe pas en local mais sera créée par la CI
  commit: process.env.GIT_SHA ?? "local", // lis la variable d'environnement qui n'existe pas en local mais sera créée par la CI
  buildDate: process.env.BUILD_DATE ?? new Date().toISOString(), // lis la variable d'environnement qui n'existe pas en local mais seront créée par la CI
};

export const app = express();


// on met une route health qui renvoie : 
// le status ok pour dire que l'app tourne bien
// les infos des variables d'environnements définies plus haut
// le temps (en secondes) depuis le début du démarrage 
app.get("/health", (_req, res) => {
  res.json({ status: "ok", ...info, uptime: Math.round(process.uptime()) });
});

// on envoie les fichiers de public/ (donc le html, le css et le script)
app.use(express.static(path.join(import.meta.dirname, "..", "public")));

// Ne démarre pas le serveur pendant les tests (Vitest définit NODE_ENV=test)
if (process.env.NODE_ENV !== "test") {
  const port = Number(process.env.PORT ?? 8000);
  app.listen(port, () => console.log(`Serveur démarré sur http://localhost:${port}`));
}
