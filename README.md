# Portfolio

Persönliche Portfolio-Webseite von Daniel Greil, umgesetzt mit Astro und Tailwind CSS.

## Lokal starten

```bash
npm install
npm run dev
```

Die Website ist danach unter `http://localhost:4321` erreichbar.

## Neues Projekt hinzufügen

Eine Markdown-Datei in `src/content/projects/` erstellen:

```markdown
---
title: "Projektname"
description: "Kurze Zusammenfassung"
date: 2026-11-21
tags: ["Hardware", "Software"]
image: "/images/projekt.jpg"
repo: "https://github.com/benutzer/repository"
draft: false
---

## Inhalt

Markdown-Inhalte können Überschriften, Listen, Bilder und Code-Blöcke enthalten.
```

`image`, `repo` und `draft` sind optional. Tags werden in der Projektübersicht automatisch gesammelt.

### Markdown-Funktionen

Externe Links mit `http://` oder `https://` öffnen automatisch in einem neuen Tab.

YouTube-Videos mit der Video-ID oder URL einbetten:

```markdown
::youtube[GVMjk9pj2Cw]
```

Hinweis- und Warnboxen mit GitHub-artiger Callout-Syntax:

```markdown
> [!NOTE]
> Ein Hinweistext.

> [!WARNING]
> Eine Warnung.
```

Unterstützte Typen: `NOTE`, `TIP`, `IMPORTANT`, `WARNING` und `CAUTION`.
Für Zeilenumbrüche innerhalb eines Absatzes einen Zeilenumbruch in den Text setzen. Markdown-Listen, Absätze und Codeblöcke werden ebenfalls unterstützt.

## Prüfung und Build

```bash
npm run build
npm run preview
```

Das statische Ergebnis liegt in `dist/`.

## Deployment

### GitHub Pages

Astro mit der Base-URL des Repositorys konfigurieren, danach `npm run build`. Den Inhalt von `dist/` auf den `gh-pages`-Branch oder über einen GitHub Actions Workflow veröffentlichen.

### Vercel

Das Repository in Vercel importieren. Vercel erkennt Astro automatisch und verwendet Build-Befehl `npm run build` sowie Output-Verzeichnis `dist`.
