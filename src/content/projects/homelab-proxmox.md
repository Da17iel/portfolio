---
title: "Homelab auf Proxmox"
description: "Proxmox mit mehreren LXC containern und automatischen Backups"
date: 2026-12-05
tags: ["Linux", "Self-Hosting", "Netzwerk"]
image: "/images/projects/homelab-proxmox/proxmox-interface.png"
draft: false
---

## Überblick
In den letzen Paar Monaten hat sich einiges in meinem Homelab getan.  
Unter anderem habe ich mithilfe von Proxmox mehere interessante Projekte realisieren können. 

Hierfür habe ich zuerst den [kaputten Laptop](/projects/ubuntu-server-laptop) als Proxmox Server umfunktioniert. 
Dies hat es mir erlaubt Proxmox auszutesten. 

## Das Setup
Im Moment fungiert ein etwas neuerer Laptop als Proxmox Server. 

![Proxmox laptop](/images/projects/homelab-proxmox/proxmox-laptop.png)

Dieser Laptop ist statioär und konstant mit dem Strom angeschlossen. Ebenfalls ist er per Ethernet direkt mit dem Router verbunden.  
Das Ethernet Kabel dazu habe ich selbst geschnitten und mit einem RJ45 Stecker verbunden. 

### Technische Daten
Der Lapopt hat folgende Technische Daten.

| Komponente | Wert |
| :--- | --- |
| Modell | HP ProBook 450 G6 |
| CPU | Intel Core i5-8265U |
| RAM | 12 GB (8 GB + 4 GB selbst eingebaut) |

## Laufende Dienste
Im Moment laufen auf dem Proxmox Laptop folgende Dienste:
![Liste der Proxmox LXC](/images/projects/homelab-proxmox/proxomx-lxc-list.png)

## Backups
