---
title: "Homelab auf Proxmox"
description: "Proxmox mit mehreren LXC containern und automatischen Backups"
date: 2026-12-05
tags: ["Linux", "Self-Hosting", "Netzwerk"]
image: "/images/projects/homelab-proxmox/proxmox-logo.png"
draft: false
---

## Überblick
In den letzten paar Monaten hat sich einiges in meinem Homelab getan.  
Unter anderem habe ich mithilfe von Proxmox mehrere interessante Projekte realisieren können. 
Nach und nach wurde Proxmox zu dem Herzstück von meinem Homelab. 

![Proxmox interface](/images/projects/homelab-proxmox/proxmox-interface.png)

Mithilfe von diesen Projekten konnte ich vieles Neues lernen und mehrere neue Tools ausprobieren.  
Hier ein paar Beispiele, was ich auf meinem Homelab mithilfe von Proxmox zum Laufen gebracht habe.
- Ein einfaches Proxmox Cluster
- Reverse Proxy Manager für 
    - Die Verbindung meiner Plattformen mit der *.danielgreil.ch Domain. [Mehr dazu](/projects/dns-domains-and-certs)
    - Verschlüsselte Verbindung zu allen Diensten mittels HTTPS
    - Einfache Verwaltung der Let's Encrypt Zertifikate 
- Dokumentationsplattform für das Homelab mit BookStacks
- Monitoring für meine Online-Dienste (Zabbix + Uptime Kuma)
- Diese Portfolio Website mittels Astro und CI/CD (inkl. Testing)
    - GitHub Runner für Website-Deployments und Testing innerhalb des Netzwerkes
- Netbox für Netzwerk-Dokumentation/Inventarisierung

![Liste der Proxmox LXC](/images/projects/homelab-proxmox/proxomx-lxc-list.png)

## Das Setup
Im Moment fungiert ein Laptop als Proxmox Server. 

Früher lief der Proxmox Server auf einem anderen Laptop.  
Dieser andere Laptop galt bereits als unbrauchbar und wurde fast weggeschmissen. [Mehr dazu](/projects/ubuntu-server-laptop).  

![Proxmox laptop](/images/projects/homelab-proxmox/proxmox-laptop.png)

Dieser Laptop ist stationär und konstant mit dem Strom angeschlossen. Ebenfalls ist er per Ethernet direkt mit dem Router verbunden.  
Das Ethernetkabel dazu habe ich *selbst gepatcht* und mit einem RJ‑45-Stecker verbunden. 

### Technische Daten
Der Lapopt hat die folgenden technischen Daten.

| Komponente | Wert |
| :--- | --- |
| Modell | HP ProBook 450 G6 |
| CPU | Intel Core i5-8265U |
| RAM | 12 GB (8 GB + 4 GB selbst eingebaut) |


## Backups
![Liste von Proxmox Backups](/images/projects/homelab-proxmox/proxmox-backupjob.png)

Im Moment werden täglich Backups von den wichtigsten LXC‑Containern erstellt und auf mein Synology-NAS hochgeladen.