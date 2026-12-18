---
title: mc-recup-inventaire
date: 2026-11-05
tag: Python
summary: When a server closes, you can download its world and play it alone, but you spawn with an empty inventory. This script (its output is in French) reads the server backup, finds your player files and puts them back, after showing you what it found.
repo: https://github.com/glime32/mc-recup-inventaire
snippet: |
  $ python recup_inventaire.py --archive sauvegarde.tar.gz --monde-nom survie --pseudo Steve
  Trouvé :
    playerdata/8667ba71-….dat  (14 Ko)
      inventaire : 31 emplacements, équipement : 5, ender chest : 27
      position : -412 71 1288 (minecraft:overworld)
  Restauré. Joueur vide retiré de level.dat.
---
