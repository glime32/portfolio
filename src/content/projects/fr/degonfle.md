---
title: degonfle
date: 2026-11-07
tag: Rust
summary: gzip réécrit de zéro en Rust, sans aucune dépendance. Ses fichiers s'ouvrent avec le vrai gzip et inversement, et au niveau 6 il fait 2 octets de moins que gzip sur 7,7 Mo de texte.
repo: https://github.com/glime32/degonfle
snippet: |
  $ degonfle -v gros-fichier.txt
  gros-fichier.txt : 7.7 Mo -> 1.2 Mo (15.7 %), 31.9 Mo/s
  $ gzip -t gros-fichier.txt.gz && echo ok
  ok
---
