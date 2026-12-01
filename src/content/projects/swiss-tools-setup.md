---
title: "Swiss Tools Setup"
description: "Windows Installer Setupdatei für die MegaCAD SwissTools"
date: 2026-01-08
tags: ["Software", "System Engineering"]
image: "/images/projects/swiss-tools/SwissTools-installation.png"
draft: false
---

Die MegaCAD SwissTools sind eine Ansammlung an selbst programmierten Add-Ons für das MegaCAD Zeichnungsprogramm.

Hier ein Screenshot von den SwissTools im Programm.

![SwissTools Oberfläche](/images/projects/swiss-tools/SwissTools-Oberflaeche.png)

Innerhalb der SwissTools wurde jedoch nur das [Verschraubungsmodul](/projects/verschraubungsmodul) von mir programmiert. Der Rest wurde von einem unabhängigen Entwickler programmiert.

## Setup
Diese Seite beschreibt die Windows Installer Setupdatei, welche die SwissTools mit der bestehenden MegaCAD Version verknüpft.

![SwissTools Installation](/images/projects/swiss-tools/SwissTools-installation.png)

Diese Setupdatei wurde mit C# von meinem ehemaligen Oberstift geschrieben. Seitdem er gegangen ist, habe ich die Wartung von der SwissTools Setupdatei übernommen.

## Wieso C#?
Die Programmiersprache C# wurde genommen, da die Installation der SwissTools im Hintergrund recht aufwändig ist.

Die Installation beinhaltet die Beschreibung von mehreren Dateien innerhalb des System32 Ordners. Ebenfalls müssen mehrere Konfigurationsdateien innerhalb des MegaCAD Installationsverzeichnisses verändert werden.

## Meine Aufgaben mit der Installationsdatei
Meine Aufgaben mit der Installationsdatei der SwissTools beinhalten folgende Punkte.

- Gelegentliches Hinzufügen und Dokumentieren von neuen Tools
- Updaten der internen Setup-Version
- Updaten der SwissTools mit neuen MegaCAD Versionen
- Testen der Tools auf verschiedenen Systemen
