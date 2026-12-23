---
title: Astrolabe
date: 2026-12-19
tag: Paper 26.3
summary: Un menu pour changer de monde sans taper de commande. Une roue tourne jusqu'au monde choisi, son objet pivote en 3D au centre du cadran. Aucun mod à installer côté joueur.
caseStudy: true
status: in-progress
repo: https://github.com/glime32/astrolabe
cover: /media/astrolabe/mondes.png
coverAlt: Le menu Astrolabe en jeu. Un cadran doré au centre, la liste des mondes à droite, la fiche du monde choisi à gauche, devant un lac de nuit.
video: /media/astrolabe/film.mp4
gallery:
  - src: /media/astrolabe/homes.png
    alt: L'onglet Homes. Le joueur choisit une de ses maisons, voit sa distance, et peut la renommer, y aller ou la supprimer.
facts:
  - label: Serveur
    value: Paper 26.3
  - label: Côté joueur
    value: Minecraft sans mod
  - label: Code
    value: Java 25, licence MIT
  - label: État
    value: Version 0.1, en développement
---

La plupart des menus de serveur sont des coffres remplis d'objets renommés. Ça marche, mais un nouveau joueur voit tout de suite que personne n'y a passé de temps.

Astrolabe dessine son propre menu en pixel art et l'anime. On tourne la roue à la molette, en cliquant dessus ou avec les touches 1 à 9. Un clic sur l'objet du centre fait rejoindre le monde. Un second onglet montre les homes du joueur.

Les noms de mondes et les nombres de joueurs des images sont inventés.

## Comment ça marche

Le plugin fabrique un pack de ressources et le sert lui-même : le propriétaire du serveur n'a rien d'autre à héberger. Le menu est un écran d'inventaire normal. Son titre est une ligne de caractères d'une police maison, et chaque caractère est un morceau du dessin.

## Trois limites contournées

Un caractère de police ne peut pas dépasser 256 pixels. Le décor est plus grand, alors le pack le découpe en tuiles et le plugin les recolle à l'écran.

Il n'existe pas d'animation pour les menus. Rouvrir le menu à chaque tick avec l'image suivante marche, et dans mes essais sur un vrai client ça ne clignote pas.

Le jeu n'envoie pas la molette au serveur. Il prévient quand même quand on la tourne au-dessus d'un sac : chaque case en contient un, invisible.

## Où en est le projet

Il tourne sur un serveur Paper local, essayé dans un vrai client. Le code est public, les textes du menu sont pour l'instant en français.
