---
title: degonfle
date: 2026-11-07
tag: Rust
summary: gzip written from scratch in Rust with no dependencies. Its files open with the real gzip and the other way round, and at level 6 it lands 2 bytes under gzip on 7.7 MB of text.
repo: https://github.com/glime32/degonfle
snippet: |
  $ degonfle -v gros-fichier.txt
  gros-fichier.txt : 7.7 Mo -> 1.2 Mo (15.7 %), 31.9 Mo/s
  $ gzip -t gros-fichier.txt.gz && echo ok
  ok
---
