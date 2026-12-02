# Portfolio

Statische Portfolio-Seite (HTML, CSS, JavaScript), ohne Build-Schritt.

## Ansehen

```bash
cd ~/Documents/portfolio && python3 -m http.server 8765
```

Dann http://localhost:8765 öffnen.

## Anpassen

- **Projekte:** `projects.js`. Einträge ändern, löschen oder ergänzen. Filter und Packliste zählen automatisch mit.
- **Foto:** als `foto.jpg` in diesen Ordner legen. Fehlt es, wird der Fotoplatz ausgeblendet.
- **Texte** (Über mich, Werdegang, Kenntnisse, Kontakt) stehen direkt in `index.html`. LinkedIn ist dort als Kommentar vorbereitet.

Bitte vor einer Veröffentlichung prüfen, ob die Kundennamen gezeigt werden dürfen.

## Später veröffentlichen (GitHub Pages)

Die Seite enthält `noindex`, damit Suchmaschinen sie nicht aufnehmen. Vor dem Veröffentlichen in `index.html` entfernen, falls gewünscht.

- Privates Repo + Pages: braucht GitHub Pro. Die Website ist danach trotzdem für jeden mit dem Link erreichbar.
- Oder das Repo öffentlich schalten: Settings → General → Danger Zone → Change visibility.
- Dann: Settings → Pages → Source „Deploy from a branch“, Branch `main`, Ordner `/ (root)`.
