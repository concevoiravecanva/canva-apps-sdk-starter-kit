# Atlas — Invent games. Explore ideas.

Atlas propose douze défis hors ligne répartis entre six thèmes. Les âges et les durées sont des estimations éditoriales. Les tranches 14–15 et 16+ restent disponibles pour le futur catalogue. Aucun compte supplémentaire, stockage de progression ou serveur applicatif.

## Lancer Atlas

Utiliser Node 24 (voir .nvmrc), puis exécuter `npm ci`. Dans le portail développeur Canva, créer ou sélectionner Atlas avec l’intention Design Editor. Configurer les autorisations nécessaires à la lecture des métadonnées et à l’ajout de pages (design:content:read et design:content:write à vérifier dans le portail). Utiliser `canva apps link` avec la CLI Canva ou copier .env.template vers .env et renseigner CANVA_APP_ID. Garder .env local.

Lancer `npm start` puis ouvrir l’aperçu depuis le portail avec le serveur local sur le port 8080. Commencer par un design A4 portrait à dimensions fixes. Pour tester une version compilée, lancer `npm run build` et utiliser dist/app.js et dist/messages_en.json. Les exemples et modèles du dépôt restent indépendants de l’application.

## Fonctionnement

Dans src/intents/design_editor, app.tsx gère les filtres et les onglets. catalog.ts réunit les métadonnées, les clés descriptives et les messages anglais React Intl. Le processus Canva calcule les identifiants à l’extraction. Les identifiants éditoriaux comme LOG-001 restent stables. materials.ts partage les contours entre SVG et formes natives. documents.ts génère uniquement les pages demandées. insertion.tsx vérifie useFeatureSupport(addPage) puis getDesignMetadata. Chaque appel addPage demande 794 × 1123 px (A4 à 96 ppp) et attend la réponse avant de continuer.

L’opération n’est pas atomique. En cas d’échec, les pages confirmées restent dans le design et seules les pages restantes restent cochées. Vérifier le résultat avant de relancer. Les cartes vierges, les faces des dés et les rôles sont à personnaliser au cours de l’activité. Les dés s’assemblent avec du ruban adhésif.

## Ajouter un défi

1. Dans catalog.ts, déclarer les textes anglais dans copy via defineMessages. Donner à chaque clé le préfixe du nouveau défi et une description pour la traduction. Ne pas saisir d’identifiant FormatJS manuel.
2. Ajouter un objet Challenge dans challenges avec un code unique, le thème, la tranche d’âge, les participants, la durée, les messages, la référence facultative et les clés de matériel.
3. Pour un nouveau matériel uniquement, ajouter son libellé dans parts et son tracé dans geometry. Contrôler que tous les composants tiennent sur la feuille.
4. Exécuter `npm run lint`, `npm run lint:types`, `npm test -- --runInBand` et `npm run build`. Vérifier les messages extraits.

## Avant soumission

Les tests Jest utilisent les doublures officielles du SDK. Vérifier dans Canva les 48 pages, les sélections partielles, les contextes incompatibles, les couleurs en modes clair et sombre, le clavier et le lecteur d’écran. Contrôler les retours à la ligne avec des traductions allongées de 40 % et une langue de droite à gauche. Les hauteurs des blocs de texte imprimés sont estimées. Imprimer à taille réelle et vérifier les découpes. Valider les consignes avec des groupes pilotes.

Confirmer les autorisations minimales, l’identité visuelle, les captures, la description, le support et les liens de confidentialité dans le portail. Charger le bundle et le catalogue validés, puis demander la revue Canva.
