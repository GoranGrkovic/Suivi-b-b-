# Suivi bébé (Android)

App de suivi de nourrisson : tétées (sein gauche/droit avec chrono), biberons, couches, sommeil, tire-lait, bain, température, médicaments, croissance, notes. Tout est enregistré sur le téléphone, hors ligne.

## Obtenir l'APK sans rien installer (GitHub)

1. Sur github.com, créer un dépôt (privé si tu veux), par ex. `suivi-bebe`.
2. Envoyer le contenu de ce dossier dans le dépôt :
   ```bash
   git init && git add . && git commit -m "Suivi bébé"
   git branch -M main
   git remote add origin https://github.com/TON_COMPTE/suivi-bebe.git
   git push -u origin main
   ```
3. L'onglet **Actions** lance « Construire l'APK » tout seul (5 à 8 min).
4. Onglet **Releases** → dernière release → `suivi-bebe.apk`. Ouvre ce lien depuis le téléphone, télécharge, installe (autoriser « sources inconnues » pour le navigateur).

Pour une nouvelle version : modifier `src/index.html`, commit, push → nouvel APK.

## Compiler soi-même (Android Studio)

Prérequis : Node 24, JDK 21, Android Studio (SDK 37).
```bash
npm ci
npm run sync          # copie l'app dans android/
cd android && ./gradlew assembleDebug
# APK : android/app/build/outputs/apk/debug/app-debug.apk
```
Ou `npx cap open android` puis Run ▶ avec le téléphone branché.

## Notes
- APK « debug » : signé avec une clé de test, parfait pour un usage perso. Pour le Play Store il faudra une clé de release.
- Les mises à jour s'installent par-dessus sans perdre les données (même clé). Si Android refuse, exporte d'abord ta sauvegarde (Réglages → Exporter).
- Bouton retour Android : ferme la fenêtre ouverte, puis revient à l'accueil.

## Ne jamais perdre l'historique
- L'APK est signé avec une clé fixe (`android/app/suivi-bebe.keystore`) : les mises à jour s'installent par-dessus sans désinstaller, donc sans perdre les données.
- L'app garde en plus une copie de secours (version précédente + instantané du jour) dans le téléphone.
- Exporter une sauvegarde de temps en temps (Réglages → Exporter) reste la meilleure protection.
