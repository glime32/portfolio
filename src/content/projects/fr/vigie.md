---
title: Vigie
date: 2026-12-23
tag: Paper et Folia 26.3
summary: Une page web qui dit au propriétaire d'un serveur à quel moment partent ses nouveaux joueurs, et ce qu'ils faisaient juste avant. Elle tourne sur son propre serveur, sans compte. L'image montre des données inventées.
caseStudy: true
status: released
repo: https://github.com/glime32/vigie
cover: /media/vigie/page-fr.png
coverAlt: La page de Vigie. Une phrase annonce que 47 des 148 nouveaux joueurs sont partis entre 5 et 10 minutes, au-dessus d'une courbe en escalier. Données inventées.
video: /media/vigie/film.mp4
facts:
  - label: Serveur
    value: Paper et Folia 26.3
  - label: Page
    value: Français et anglais, ordinateur et téléphone
  - label: Données
    value: SQLite sur place, ni adresse IP ni message
  - label: Code
    value: Java 25, licence MIT
---

Des joueurs viennent, essaient, et ne reviennent pas. Les outils complets affichent des dizaines de courbes ; il reste à trouver la bonne. Vigie répond à une seule question, en une phrase, en haut de la page.

Les images montrent des données inventées.

## Juste avant de partir

Pour chaque nouveau perdu, le plugin regarde la fin de sa visite. Il venait de mourir ? Il n'avait jamais quitté le spawn ? Il avait tapé une commande qui n'existe pas ? Cette dernière liste est la plus utile : si vingt-six personnes ont tapé `/rtp`, on sait quoi ajouter.

## La phrase doit être vraie

Au premier essai avec des joueurs simulés, la page annonçait que cinq joueurs sur six étaient partis dans la première minute. Quatre d'entre eux jouaient encore. Depuis, un joueur arrivé il y a moins d'un jour n'est jamais compté comme parti, et la page dit combien sont trop récents pour savoir.

## Ce qu'il ne garde pas

Ni adresse IP, ni message, ni pseudo. D'une commande inconnue, il garde le nom et jette le reste : une faute de frappe dans `/login` ne met pas un mot de passe dans un fichier. La clé d'accès est dans le lien, après le `#`, une partie de l'adresse que les navigateurs n'envoient jamais.
