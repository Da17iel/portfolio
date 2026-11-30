---
title: "Homelab"
description: "Mein Homelab zu Hause stand Januar 2026"
date: 2026-01-08
tags: ["Software", "System Engineering"]
image: "/images/projects/homelab/synology.jpeg"
draft: false
---

Meiner Meinung nach sind Homelab und Self-Hosting ein sehr spannendes Thema. Mein Homelab Projekt hat mit einem Synology NAS DS718+ angefangen.

## WordPress Hosting
Mithilfe von folgendem Video habe ich diese Website auf meinem Synology NAS gehostet.

::youtube[8sa9KeBH38g]

Zusammengefasst, musste ich dafür Folgendes auf meinem NAS und meiner Domain machen.

- DDNS Name für Website erstellen
- Synology NAS WP Website aufsetzten
- Ports auf dem Router öffnen
- Domain kaufen
- Domain per CNAME auf meine DDNS koppeln
- Domain Weiterleitungen hinzufügen
- Zertifikat für Domain ausstellen

## .onion Domain über Tor
Dieses Projekt habe ich in Verbindung mit meiner Website realisiert.

![Tor Link in Browser](/images/projects/site-as-onion/Tor-Onion-Link.png)

Hierfür habe ich eine Docker Instanz mit dem Tor-Netzwerk aufgesetzt und konnte so durch eine .onion Domain für diese Website erhalten.  
[Mehr dazu](/projects/this-site-as-dot-onion-domain). 

## N8n Hosting
Ebenfalls habe ich auf meinem Synology-NAS eine n8n-Automatisationsinstanz installiert.

Im privaten Bereich habe ich aber leider noch nicht sehr viel damit machen können. Ich finde n8n an sich aber sehr spannend.

## Pi-Hole
Pi-Hole ist ein netzwerkweiter AD-Blocker. Pi-Hole habe ich auf einem Raspberry Pi Zero 2 W installiert.  
Ebenfalls benutzte ich Pi-Hole als lokalen DNS Server. 

![Raspberry pi zero 2 W](/images/projects/homelab/Raspberry-pi-zero.jpeg)

Mehr dazu finden Sie ebenfalls in [diesem Artikel](/projects/pi-hole).

## Synology Drive
Ähnlich wie Google Drive oder Microsoft OneDrive ist [Synology Drive](https://www.synology.com/de-de/dsm/feature/drive) ein Cloud Speicher für persönliche Dateien.

Mithilfe des Synology NAS konnte ich eine Synology Drive Instanz erstellen und somit meinen eigenen Cloud Speicher auf meinem NAS bei mir zu Hause hosten.

![Synology Drive](/images/projects/homelab/Synology-Drive.png)

Diesen Cloud Speicher kann ich nun auf allen meinen Geräten verknüpfen und mit gutem Gewissen sensible Daten wie Bankdaten oder Passwort-Manager darauf hosten speichern.

## Synology Photos
Meine eigenen Fotos sind mir sehr wichtig. Deswegen habe ich Synology Photos auf meinem Synology NAS installiert.

![Synology Photos](/images/projects/homelab/Synology-Photos.png)

Synology Photos kann man mit Google Fotos vergleichen. Mit dem Unterschied, dass die Fotos effektiv auf dem NAS Speicher gespeichert sind.

Dieses Setup ermöglicht es mir, meine eigenen Fotos jederzeit zu sichern. So sind meine Fotos sicher, falls ich mal mein Handy in den Ferien verlieren sollte. Ebenfalls ermöglicht es eine Unabhängigkeit von bezahlten Diensten wie Google Fotos oder ähnliches.

In Zukunft möchte ich noch [Inmich](https://immich.app/) probieren.

