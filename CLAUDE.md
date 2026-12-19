# Règles du projet « Suivi bébé »

## RÈGLE ABSOLUE : ne jamais perdre l'historique de l'utilisateur
Toute amélioration, mise à jour ou correction doit conserver les données déjà enregistrées sur le téléphone (tétées, couches, sommeil, etc.). Si une modif risque de les perdre, trouver une autre solution avant de la faire.

Pour cela :
- **Ne jamais changer** `applicationId` (`fr.suivibebe.app`), ni la clé `KEY='bebe-suivi-v1'` du localStorage dans `src/index.html`. Si le format des données évolue, écrire une migration dans `norm()` qui lit l'ancien format, jamais une remise à zéro.
- **Ne jamais changer ni supprimer** `android/app/suivi-bebe.keystore` : la signature de l'APK doit rester identique, sinon Android refuse la mise à jour par-dessus et force à désinstaller (= perte des données).
- Garder `versionCode` croissant (il suit `GITHUB_RUN_NUMBER`).
- Garder les sauvegardes de secours de `save()`/`load()` (copie précédente + instantané du jour) et le bouton Exporter/Importer.
- Ne jamais déclencher d'effacement automatique (`wipe`) ni de `clear()` du stockage.
- Avant toute grosse modification du stockage, rappeler à l'utilisateur d'exporter une sauvegarde (Réglages → Exporter).
- Tester que `load()` relit bien des données écrites par la version précédente.

## Construire l'APK
Push sur `main` → GitHub Actions « Construire l'APK » → Releases → `suivi-bebe.apk`.
