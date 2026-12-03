---
title: "Pi-Hole"
description: "Netzwerkweites Ad-Blocking"
date: 2026-01-08
tags: ["Linux", "Netzwerk", "Self-Hosting", "Hardware"]
image: "/images/projects/homelab/Raspberry-pi-zero.jpeg"
draft: false
---

## Was ist PI-Hole?
Das [Pi-Hole](https://pi-hole.net/) ist ein netzwerkweiter Werbeblocker, welcher einfach auf einem Raspberry Pi installiert werden kann.

Pi-Hole agiert wie ein DNS-Server, welcher die DNS-Anfragen von bekannten Werbeplattformen blockiert. So können die DNS-Anfragen des Routers über den Pi-Hole geroutet werden. Das Produkt ist Netzwerktraffic, welcher Werbung blockiert.

Eine gute Alternative zum Pi-Hole wäre [AdGuard](https://adguard.com/de/welcome.html).

## Installation Pi-Hole
Für dieses Projekt, habe ich mir extra einen Raspberry Pi Zero 2 W online bestellt.  
Nachdem der Raspberry Pi angekommen war, habe ich mithilfe der SD-Karte und dem [Raspberry Pi Imager](https://www.raspberrypi.com/software/), ein Betriebssystem auf dem Raspberry Pi Zero 2 W installiert.

![Raspberry Pi ISO view](/images/projects/pi-hole/raspberry-pi-iso.jpeg)

![Raspberry Pi SD view](/images/projects/pi-hole/pi-hole-sd-card.jpeg)

Dank des WLAN-Moduls des Raspberry Pi Zero 2 W, kann ganz einfach eine SSH-Verbindung mit dem Gerät aufgebaut werden.

So konnte ich dann das Pi-Hole auf dem Raspberry installieren.

![PI-Hole Installation](/images/projects/pi-hole/PI-Hole-Installation.png)

![Pi-Hole DNS Information](/images/projects/pi-hole/Pi-Hole-DNS-Information.png)

Nach der Konfiguration kann nun auf dem Router die Pi-Hole-Installation als DNS-Server gesetzt werden.

Auf meinem Router hatte ich anfangs Probleme mit den IPv6-Anfragen. Dieses Problem konnte ich aber nach einer Zeit lösen.

Nach der Konfiguration kann nun auf dem Router die Pi-Hole-Installation als DNS-Server gesetzt werden.

Auf meinem Router hatte ich anfangs Probleme mit den IPv6-Anfragen. Dieses Problem konnte ich aber nach einer Zeit lösen.

## Meine Motivation für das Projekt
Dies ist ebenfalls ein Projekt, welches ich aus eigenem Interesse realisiert habe. Von einem Kollegen habe ich mal gehört, dass so etwas wie ein netzwerkweiter Adblocker existiert. Deswegen wollte ich mal probieren, wie schwierig die Installation werden würde und wie effektiv der Werbeblocker ist.

## Hardware
- Raspberry Pi Zero 2 W
- 32 GB SD-Karte
- 5V Netzwerkteil
- Gehäuse für Raspberry Pi
