---
title: "Jellyfin Media Server"
description: "Privater Medienserver mit Docker, DDNS und Reverse Proxy."
date: 2026-04-05
tags: ["Self-Hosting", "Docker", "Netzwerk"]
image: "/images/projects/jellyfin-on-nas/jellyfin-interface.png"
draft: false
---

## Überblick

Für mein Synology-NAS habe ich einen Jellyfin-Medienserver eingerichtet. Die Nutzung über Docker vereinfacht Updates, Konfiguration und Migration.

## Installation
Die Installation war dank Docker sehr einfach. Ich habe mich dazu entschieden, den Jellyfin-Server auf meinen Synology NAS zu hosten. Dies gibt mir einige Vorteile:

Direkter und einfacher Zugriff von Aussen dank bestehender DDNS-Infrastruktur
Einfaches ein und Ausschalten vom Docker Container
Falls nötig einfaches migrieren auf neue Systeme
Docker Compose Konfiguration
Für das Aufsetzten auf einem Docker Container habe ich einfach eine Docker Compose Datei geschrieben. Diese sieht wie folgt aus.

```yaml
version: "3.8"

services:
    jellyfin:
        image: jellyfin/jellyfin:latest
        container_name: jellyfin
        restart: unless-stopped

        ports:
        - "<http-port>:<http-port>"
        - "<https-port>:<https-port>"

        volumes:
        - /volume1/docker/jellyfin/config:/config
        - /volume1/docker/jellyfin/cache:/cache
        - /volume1/docker/jellyfin/media:/media

        environment:
        - TZ=Europe/Zurich

        network_mode: bridge
```
Die Ports habe ich hier aus Sicherheitsgründen zensiert.

### DDNS Domain
Nachdem der Docker Container gestartet wurde, habe ich die Docker Instanz Mithilfe von einem DDNS Namen mit dem Internet verbunden.

Da meine Seite bereits mit einem DDNS-Namen gekoppelt ist, musste ich Hierfür nur einen Reverse-Proxy aufsetzten.

![DDNS-Konfiguration des Jellyfin-Servers](/images/projects/jellyfin-on-nas/DDNS-config.png)

## Aufsetzten von Jellyfin
Jetzt ist Jellyfin installiert. Nun kann einfach durch einen Installer auf der Jellyfin Webapp die App eingerichtet werden. Beispielsweise verwaltet man hier auch die Benutzer.

![Konfiguration Jellyfin](/images/projects/jellyfin-on-nas/jellyfin-user-config.png)

### Hinzufügen von Medien
Nachdem Jellyfin aufgesetzt wurde, konnten auch schon die ersten Medien hinzugefügt werden. Hierfür befolgt man am besten die offizielle Jellyfin Dokumentation.

https://jellyfin.org/docs/general/server/media/movies

## Schlussgedanken
Jellyfin ist sehr Einsteigerfreundlich und sehr Intuitiv. Es ist eine gute Möglichkeit die Lieblings Medien wie Filme oder Serien auf den eigenen Geräten abzuspeichern.