---
title: Boussole
date: 2026-12-18
tag: Paper 26.3
summary: Un menu pour changer de monde sans taper de commande. Le cadran tourne jusqu'au monde choisi, avec un ressort et un petit cliquetis à chaque cran. Aucun mod à installer côté joueur.
caseStudy: true
status: in-progress
cover: /media/boussole/mondes.png
coverAlt: Le menu Boussole en jeu. Un cadran doré à gauche liste les mondes, une fiche à droite décrit celui qui est choisi.
video: /media/boussole/demo.mp4
gallery:
  - src: /media/boussole/maisons.png
    alt: L'onglet Maisons. L'aiguille de la boussole pointe vers la maison choisie et donne sa distance.
facts:
  - label: Serveur
    value: Paper 26.3 et plus
  - label: Côté joueur
    value: Minecraft sans mod
  - label: Code
    value: Java 25, Gradle
  - label: État
    value: En développement
---

La plupart des menus de serveur sont des coffres remplis d'objets renommés. Ça marche, mais un nouveau joueur voit tout de suite que personne n'y a passé de temps.

Boussole dessine son propre menu en pixel art et l'anime. L'onglet Mondes fait tourner un cadran jusqu'au monde choisi. L'onglet Maisons pointe une aiguille vers la maison choisie et dit à combien de mètres elle se trouve.

## Comment ça marche

Le plugin fabrique un pack de ressources et le sert lui-même : le propriétaire du serveur n'a rien d'autre à héberger. Le menu est un écran d'inventaire normal. Son titre est une ligne de caractères d'une police maison, et chaque caractère est un morceau du dessin.

## Trois limites contournées

Un caractère de police ne peut pas dépasser 256 pixels. Le cadran est plus grand, alors le pack le découpe en tuiles et le plugin les recolle à l'écran.

Le client dessine le titre avant les objets des cases. Tout ce qui doit passer au-dessus d'un objet doit donc être un objet lui-même.

Il n'existe pas d'animation pour les menus. Rouvrir le menu à chaque tick avec l'image suivante marche, et dans mes essais sur un vrai client ça ne clignote pas.

## Où en est le projet

Il tourne sur un serveur Paper local, essayé dans un vrai client. Je reprends le design avant la sortie publique.
