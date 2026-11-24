---
title: "Jellyfin Media Server"
description: "Privater Medienserver mit Docker, DDNS und Reverse Proxy."
date: 2026-04-05
tags: ["Hardware", "System Engineering"]
image: "./images/jellyfin-logo.png"
draft: false
---

## Überblick

Für mein Synology-NAS habe ich einen Jellyfin-Medienserver eingerichtet. Die Nutzung über Docker vereinfacht Updates, Konfiguration und Migration.

## Installation

Jellyfin läuft in einem Docker Container. Die Konfiguration umfasst dauerhafte Volumes für Daten, Konfiguration und Cache sowie eine sichere Verbindung über einen bestehenden Reverse Proxy.

```yaml
services:
  jellyfin:
    image: jellyfin/jellyfin:latest
    container_name: jellyfin
    restart: unless-stopped
    network_mode: bridge
```

## Fazit

Jellyfin ist eine übersichtliche Möglichkeit, Medien zentral zu verwalten und auf mehreren Geräten bereitzustellen.
