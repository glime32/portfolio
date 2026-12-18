---
title: mc-recup-inventaire
date: 2026-11-05
tag: Python
summary: Quand un serveur ferme, on peut récupérer son monde pour y jouer seul, mais on réapparaît l'inventaire vide. Ce script lit la sauvegarde du serveur, retrouve les fichiers du joueur et les remet en place, après avoir montré ce qu'il a trouvé.
repo: https://github.com/glime32/mc-recup-inventaire
snippet: |
  $ python recup_inventaire.py --archive sauvegarde.tar.gz --monde-nom survie --pseudo Steve
  Trouvé :
    playerdata/8667ba71-….dat  (14 Ko)
      inventaire : 31 emplacements, équipement : 5, ender chest : 27
      position : -412 71 1288 (minecraft:overworld)
  Restauré. Joueur vide retiré de level.dat.
---
