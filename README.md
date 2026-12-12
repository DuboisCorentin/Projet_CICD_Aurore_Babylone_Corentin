# Projet_CICD_Aurore_Babylone_Corentin

Lien de l'application : https://projet-cicd.ildevertapps.com/ 
État de l'application : https://projet-cicd.ildevertapps.com/health

Cette application Node.js avec Express et TypeScript permet d'afficher son état, sa version, son commit et sa date de construction. Elle tourne dans Docker sur un VPS, avec Nginx pour l'accès HTTPS

# Pour le lancement de l'application en local

Depuis la racine du dépôt, avec Docker et Docker Compose installés :

```bash
docker compose up -d
docker compose exec app npm ci
docker compose exec app npm run dev
```

# Pour Publier et déployer une version

Le workflow CI teste le code et construit l'image Docker. Le workflow Release quan à lui exécute les tests, publie l'image versionnée sur GitHub Container Registry, puis lance le déploiement avec Docker Compose sur le VPS. Il vérifie ensuite sur `/health` que le site répond avec la version et le commit attendus.

Depuis le commit à publier, choisissez un tag inédit au format `vX.Y.Z` Exemple :

```bash
git tag v1.0.2
git push origin v1.0.2
```

Dans GitHub Actions, ouvrir l'exécution Release du tag et vérifier les jobs `test`, `publish` et `deploy`. Sur la page de statut, vérifier que le numéro et le commit correspondent également

# Pour revenir à une version précédente

Depuis le terminal de la personne qui dispose de la clé SSH de déploiement qui demandera au VPS de démarrer une image déjà publiée. 
Exemple pour revenir à `v1.0.0` on lance cette commande :

```bash
ssh -i ~/.ssh/projet-cicd-deploy -o IdentitiesOnly=yes \
  root@13.140.182.143 "deploy v1.0.0"
```

Vérifier sur la page de statut que la version est revenue à `v1.0.0` et que le commit affiché est `ef6c4a2`. Pour rétablir `v1.0.1`, refaire la même commande avec `deploy v1.0.1` et vérifier le commit `a53b174`.

# Accès au déploiement

GitHub Actions utilise `SSH_PRIVATE_KEY` et `SSH_KNOWN_HOSTS` depuis les secrets du dépôt. Le VPS associe la clé de déploiement à une commande dédiée au projet. La clé privée reste dans les accès autorisés et dans le secret GitHub.
