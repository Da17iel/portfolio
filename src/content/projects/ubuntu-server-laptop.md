---
title: "Eigener Ubuntu-Server aus kaputtem Laptop"
description: "Ubuntu Server aus kaputtem Laptop"
date: 2026-04-05
tags: ["Linux", "Hardware", "Self-Hosting"]
image: "/images/projects/laptop-ubuntu-server/title-image.jpg"
draft: false
---

## Überblick

Für dieses Projekt habe ich den alten Laptop von einer Bekannten verwendet. Sie hat mir den Laptop vor einiger Zeit übergeben und seitdem stand er bei mir im Lager.

Nachdem ich für mehrere Wochen aktiv den [Ubuntu-Server](https://ubuntu.com/download/server) in Form von [virtuellen Maschinen](https://www.virtualbox.org/) ausprobiert hatte, wollte ich Ubuntu-Server mal auf echter Hardware installieren.

## Laptop Ausgangslage
Der Laptop war schon praktisch weggeschmissen. Ich habe der Bekannten geholfen, die Daten von einem Laptop auf ihren neuen Laptop zu migrieren. Deswegen hatte der Laptop anfangs keine SSD-Festplatte eingebaut.

Unten ist ein Bild zu sehen, nachdem ich dem Laptop die Scharniere komplett abmontiert habe.

![Laptop Kaputt](/images/projects/laptop-ubuntu-server/laptop-kaputt.jpg)

Ebenfalls war die Ecke unten rechts auf dem Bildschirm beschädigt. Der Laptop ist wohl mal heruntergefallen. Das bedeutet, dass das Scharnier des Laptops auch defekt war und das Öffnen und Schliessen des Laptops schwierig gemacht hat. Leider habe ich von dem kein Foto.

## Reparatur
Für die Reparatur habe ich den Laptop zuerst mal aufgemacht. Hier habe ich die Scharniere herausgeschraubt und die SSD eingebaut. 
![Laptop von unten](/images/projects/laptop-ubuntu-server/laptop-von-unten.jpg)


![Laptop mit Schraubenzieher](/images/projects/laptop-ubuntu-server/schraubenzieher.jpg)
Die SSD hatte bereits eine frische Instanz von Ubuntu Desktop gespeichert. Diese Instanz habe ich von einem separaten Computer auf die SSD geschrieben.
Hier ein unscharfes Bild von diesem Prozess.


![Laptop Installation](/images/projects/laptop-ubuntu-server/installation.jpg)

Nun habe ich geschaut, ob die Linux-Server darauf laufen, indem ich den Laptop schnell eingeschaltet habe.

Und tatsächlich, der Laptop läuft noch und bootet korrekt in den Linux-Ubuntu-Server.

![Laptop Installation von oben](/images/projects/laptop-ubuntu-server/installation-von-oben.jpg)

Da ich bereits den SSH-Server auf dem Laptop installiert habe, bräuchte ich in der Theorie den Monitor überhaupt nicht mehr. Ich könnte den Laptop komplett über SSH steuern. Das würde mehr Strom sparen und ehrlich gesagt cooler aussehen.

## Fazit
Nun habe ich Ubuntu-Server auf den Laptop installiert. Der Laptop verbindet sich via WLAN mit meinem Heimnetzwerk und lässt Verbindungen via SSH zu.

Im Moment weiss ich nicht genau, wofür ich den Server einsetzen möchte, es war aber trotzdem ein cooles Experiment.

Ich könnte einen Webserver oder einen Jellyfin-Server drauf laufen lassen. Letzteres ist aber nicht mehr nötig, da ich das bereits [hier gemacht](/projects/jellyfin-media-server/) habe.