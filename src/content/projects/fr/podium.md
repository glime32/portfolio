---
title: Podium
date: 2026-12-23
tag: Paper et Folia 26.3
summary: Les trois meilleurs joueurs de la semaine, en statues au spawn, avec leur skin. Elles suivent des yeux ceux qui passent, et laissent leur place quand quelqu'un les dépasse.
caseStudy: true
status: released
repo: https://github.com/glime32/podium
cover: /media/podium/podium.webp
coverAlt: Trois statues de joueurs sur des marches d'or, de fer et de cuivre. Chacune porte une pioche, son nom et son score sont écrits sur sa marche.
video: /media/podium/film.mp4
facts:
  - label: Serveur
    value: Paper et Folia 26.3
  - label: Côté joueur
    value: Minecraft sans mod
  - label: Classements
    value: Statistiques du jeu ou PlaceholderAPI
  - label: Code
    value: Java 25, licence MIT
---

Pour avoir des statues des meilleurs joueurs, il fallait jusqu'ici un plugin de personnages, un plugin de classements et un plugin de textes flottants, réglés pour se parler. Depuis peu, le jeu contient une entité faite pour ça, le mannequin. Podium s'en sert : une commande, et le podium est là.

## Un score qui repart chaque semaine

Le jeu ne garde que des totaux depuis toujours. Le plugin note donc le total de chaque joueur au début de la période et le soustrait. Quelqu'un qui joue depuis trois ans ne gagne pas d'office, et celui qui arrive un jeudi a sa chance.

Un joueur absent n'a pas besoin d'être suivi : son total ne peut pas bouger sans lui. Le fichier ne contient que ceux qui ont joué pendant la période.

## Deux langues sur la même pancarte

Les plaques sont écrites pour chaque lecteur. Devant la même statue, un joueur lit « 12 blocs » et son voisin « 12 blocks ». Je l'ai vérifié avec des joueurs simulés qui notent tout ce que le serveur leur envoie.

## Le score qui ne bougeait pas

Tous mes essais passaient, et pourtant, en filmant le plugin, j'ai vu une plaque rester à 96 blocs alors que la joueuse en était à 97. Le serveur n'envoie un texte que s'il le croit différent du précédent, et il compare les phrases traduites sans regarder les nombres qu'elles contiennent. Pour lui, rien n'avait changé. Le plugin efface maintenant le texte avant de le réécrire, et un essai vérifie qu'un seul bloc de plus arrive bien sur la plaque.

## Le gagnant qui n'est pas là

La période se termine à minuit et le premier dort. Son prix l'attend, et lui est remis quelques secondes après son retour, même si le serveur a redémarré entre-temps.

Les images viennent du vrai jeu. Les joueurs qu'on y voit sont simulés : leurs prénoms sont inventés, et ils portent les skins de base.
