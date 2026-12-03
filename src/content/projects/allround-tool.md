---
title: "Allround Tool"
description: "Eine vollständige Webanwendung für Kunden-, Auftrags-, Produkt- und Finanzverwaltung."
date: 2025-12-17
tags: ["Webentwicklung", "Automatisierung"]
image: "/images/projects/allround/AllroundHomepage.png"
draft: false
---

## Überblick

Das Allround Tool ist eine eigenständige Weiterentwicklung auf Basis des [WV-Tools](/projects/wv-tool). Der Code des WV-Tools diente als Grundstruktur für dieses Projekt, der Code selbst wurde aber beinahe komplett umgeschrieben und optimiert. Das Allround ist ein selbst programmiertes Tool, welches derzeit meiner Firma bei der Kundenverwaltung, Auftragsverwaltung, Produktverwaltung und Finanzverwaltung hilft. Deswegen der Name ‚Allround‘.

Das Allround Tool ist mit den folgenden Frameworks programmiert.

- Laravel
- VueJs
- InteriaJs
- TailwindCSS

## Aussehen und verhalten
Das Allround Tool ist eine umfangreiche Webapp.

> Achtung: Benutzte Kundendaten auf den nachfolgenden Bildern sind strikt künstlich und stellen strikt fiktive Kunden dar. Für die Bilder wurden keine echten Kundendaten verwendet.

![Allround Homepage](/images/projects/allround/AllroundHomepage.png)
Kundensuche. Hier können Benutzer mit mehren Filtern gefunden werden.

![Allround Statistiken](/images/projects/allround/AllroundStatistiken.png)
Die Analyse-Seite. Hier kann ein Zeitraum ausgewählt werden und es werden alle relevanten Daten von diesem Zeitraum angezeigt.

![Allround Kunde](/images/projects/allround/AllroundKunde.png)
Die Kundenübersicht. Hier hat der Nutzer eine Übersicht über alle Kundendaten inkl. welche Produkte, der Kunde besitzt. Ebenfalls können Dokumente hochgeladen oder E-Mails direkt an den Kunden verschickt werden.

![Allround E-Mail](/images/projects/allround/AllroundEmail.png)
Die Maske für den Direkten E-Mail verstand. Der Nutzer kann zwischen verschiedenen Vorlagen wählen und so eine schnelle E-Mail an den Kunden senden.

![Allround Produktsuche](/images/projects/allround/AllroundProduktIndex.png)
Detaillierte Produktsuche. Hier sucht ein Kunde nach eine Art von Produkt. Als Resultat bekommt er eine Liste von jeder Instanz in der das Produkt vorkommt.

![Allround Produktvorlagen](/images/projects/allround/Allround-Produktvorlagen.png)
Hier kann ein Benutzer die verschiedenen Produktvorlagen erstellen.

![Benutzer verwalten](/images/projects/allround/AllroundBenutzerverwaltung.png)
Hier kann ein Benutzer die verschiedenen Produktvorlagen erstellen.

## CI / CD mit GitHub
CI / CD steht für Continuous Integration und Continuous Deployment und beschreibt das automatische Testen und Veröffentlichen von Code.

In diesem Projekt wurde für die CI / CD Lösung GitHub gewählt. Dies aus den Gründen, dass es für die Nutzergrösse und das gegebene Budget am besten passt.

Zentral für die CI / CD Lösung ist GitHub Actions und ein Deployment-Script, welches auf dem Ziel-Webserver platziert wurde.

Bei jeder Aktualisierung des main-Branchs auf dem GitHub-Repository wird automatisch eine Reihe von [Tests](https://laravel.com/docs/12.x/testing) gestartet, welche unter anderem die Erreichbarkeit aller Seiten testet. Ebenfalls werden noch mehrere andere Hauptfunktionalitäten der Applikation getestet.

Nachdem die Tests erfolgreich beendet wurden, wird auf dem Webserver ein selbstgeschriebenes Deploymentscript ausgeführt.

Dieses Script löst unter anderem folgende Aufgaben:

- Den Wartungsstatus auf der Website aktivieren
- Die neuste Version von GitHub auf den Webserver downloaden
- Aktualisieren von allen NodeJs und Composer Paketen
- Neuerstellung der Website auf dem Webserver
- Neustarten von allen nötigen Diensten
