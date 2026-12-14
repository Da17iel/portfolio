---
title: "DNS, Domains und HTTPS Zertifikat"
description: "HTTPS für meine Internen Dienste mit validem DNS-Namen"
date: 2026-12-07
tags: ["Linux", "Self-Hosting", "Netzwerk"]
image: "/images/projects/dns-and-ssl-cert/SSL-title-image.png"
draft: false
---

## Überblick
Ein Ziel in meinem Homelab war es, alle meine internen Weboberflächen mithilfe von HTTPS zu verschlüsseln 
und mit einem validen Zertifikat auszustatten. 

So könnte ich meine Dienste immer mit gutem Gewissen und ohne störende Meldung besuchen. 

![HTTPS domain example](/images/projects/dns-and-ssl-cert/https-domain-example.png)
Anstatt sie so zu besuchen:
![HTTP domain example](/images/projects/dns-and-ssl-cert/http-domain-bad-example.png)

Hierfür gibt es verschiedene Möglichkeiten.  
Ich hatte beispielsweise die Möglichkeit, ein internes Zertifikat zu erstellen und dieses Zertifikat auf alle meine Geräte innerhalb des Netzwerkes zu verteilen. Dies war mir aber zu aufwändig. 

Schlussendlich entschied ich mich mithilfe des Nginx Proxy Managers, meine bereits vorhandene `danielgreil.ch` Domain zu verwenden, um meine internen Dienste zu erreichen. 

## Domain-Hoster
Damit Zertifikate korrekt von Let's Encrypt validiert werden, muss die gewählte Domain auf mein internes Netzwerk zeigen.  
Hierfür habe ich einen `CNAME` Eintrag für `*.home.danielgreil.ch` erstellt und dieser zeigt auf meine [Synology DDNS Domain](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/connection_ddns?version=7). 

![Hoster DNS Settings](/images/projects/dns-and-ssl-cert/hoster-dns-settings.png)

Da meine Synology DDNS Domain bereits auf mein Netzwerk zeigt, kann ich mir sicher sein, dass meine Dienste nicht plötzlich kaputtgehen, falls meine Public-IP sich ändern sollte. 

## Internes weiterleiten
Nachdem die Ports auf dem Router geöffnet wurden, kann die Anfrage nun von innerhalb des Netzwerkes bearbeitet werden.  
Hierfür habe ich meinen DNS‑Server [Pi-Hole](/projects/pi-hole) verwendet. 

![Pi-Hole DNS Settings](/images/projects/dns-and-ssl-cert/pi-hole-dns-setting.png)

Die Anfragen kann ich jetzt vom lokalen DNS auf meine Nginx Proxy Manager Instanz zeigen. 

![Nginx proxy manager](/images/projects/dns-and-ssl-cert/nginx-proxy-manager.png)

Unter Access-Lists kann ich jetzt eine Regel hinzufügen, welche es nur Computern innerhalb meines Netzwerkes erlaubt, diese Website zu erreichen. 
Dies ermöglicht es mir, meine internen Dienste von innerhalb meines Netzwerks mit einem validen DNS‑Namen und HTTPS‑Zertifikat zu erreichen. 

### DNS über die VPN Verbindung
Da ich mich oft mit meinem eigenen Open-VPN-Server verbinde, war es mir auch wichtig, dass die internen Domainnamen auch über die VPN-Verbindung erreichbar sind.  

![OpenVPN Verbindung](/images/projects/dns-and-ssl-cert/openvpn-connection.png)

Die Lösung dafür ist eigentlich recht simpel.  

Hierfür muss nur die OpenVPN‑Konfigurationsdatei (*.ovpn) bearbeitet werden.  
Die Nutzer des VPNs verbinden sich mithilfe dieser Datei mit dem Netzwerk.

Folgende Zeile muss dafür bearbeitet werden. 

```
dev tun
tls-client

remote <openvpn-adresse> <port>

dhcp-option DNS <internal-dns-server>  <---- Diese Zeile

...

<ca>
-----BEGIN CERTIFICATE-----
...
-----END CERTIFICATE-----
-----BEGIN CERTIFICATE-----
...
-----END CERTIFICATE-----

</ca>

```

Hier wird die IP-Adresse des DNS‑Servers in die `<internal-dns-server>` Variable geschrieben.  

Jetzt laufen die Anfragen auch über den internen DNS‑Server. Dies ermöglicht es den VPN-Nutzern, alle internen Adressen zu erreichen. 

## Sicherheitsbedenken
Die internen Dienste nur mit einer Nginx Proxy Manager Regel abzusichern, wäre in einem grösseren Unternehmen **keine** Option.  

In Zukunft möchte ich eine Firewall zwischen dem Netz und meinen internen Diensten stellen, welche es mir erlaubt, unerwünschte Anfragen zu blockieren.  
Falls möglich, möchte ich auch Geoblocking für mein Netzwerk hinzufügen. 
Mit dem Synology-NAS ging das zum Glück sehr einfach. 