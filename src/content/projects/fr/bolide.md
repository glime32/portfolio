---
title: Bolide
date: 2026-12-23
tag: Paper et Folia 26.3
summary: Une météorite tombe près des joueurs, creuse un cratère et laisse un noyau à miner. Dix minutes plus tard, la carte du serveur est redevenue exactement comme avant.
caseStudy: true
status: released
repo: https://github.com/glime32/bolide
cover: /media/bolide/chute.webp
coverAlt: Un rocher en feu descend vers une prairie, devant le soleil. Une longue traînée de flammes et de fumée le suit.
video: /media/bolide/film.mp4
facts:
  - label: Serveur
    value: Paper et Folia 26.3
  - label: Côté joueur
    value: Minecraft sans mod
  - label: Langues
    value: Français et anglais, selon le jeu de chacun
  - label: Code
    value: Java 25, licence MIT
---

Un propriétaire de serveur veut des événements qui rassemblent les joueurs. Il ne veut surtout pas qu'un plugin troue sa carte. Bolide est construit autour de cette deuxième phrase.

## Le terrain revient toujours

Avant de toucher au premier bloc, le plugin écrit l'état du sol sur le disque. Si le serveur plante avec le cratère ouvert, il le referme au démarrage suivant. Il garde ce fichier un quart d'heure après la réparation, le temps que le jeu enregistre lui-même le monde : sans ça, un plantage au mauvais moment ferait revenir le trou.

Dans le cratère, seul le noyau se casse. On ne peut rien y poser, y pousser ni y faire couler. Rien ne se perd, rien ne se duplique.

## Il choisit où tomber

Le plugin cherche un terrain naturel et dégagé, loin des arbres, de l'eau et des constructions, puis il demande si ce terrain est protégé. Un seul bloc protégé suffit : il va voir ailleurs.

Ma première idée était de poser la question à tous les plugins de protection d'un coup, en leur annonçant une explosion. En l'essayant avec les vrais, j'ai vu que c'était faux deux fois : WorldGuard laissait passer, et GriefPrevention refusait partout, même en pleine nature. Le plugin leur parle maintenant dans leur langue, et garde l'explosion pour les autres. Il repose la question juste avant la chute, au cas où un joueur aurait protégé le terrain entre-temps.

## Un cratère qui va avec le paysage

Le centre est brûlé, le bord est fait de ce que le choc a arraché. Le plugin regarde ce qu'il y a deux blocs sous la surface : de la terre dans une prairie, du grès dans un désert, de la pierre sur une montagne. Un seul cratère tout fait aurait eu l'air collé sur la moitié des paysages.

## La chute, sans déplacer une seule entité

Folia découpe le monde en régions qui tournent chacune sur leur fil. Un rocher qui traverse le ciel changerait de région en route. Ici, les blocs du bolide ne quittent jamais le point d'impact : le serveur ne change que leur décalage à l'affichage, et le jeu du joueur fait glisser l'image.

## Vérifié bloc par bloc

Avant de le publier, j'ai fait jouer des parties entières à huit joueurs simulés, sur Paper et sur Folia, et j'ai comparé 27 225 blocs avant et après chacune : aucun n'avait changé. J'ai aussi tué le serveur en plein événement, le cratère s'est refermé au redémarrage. Le plus long passage du plugin dure 14 millisecondes, une seule fois, au premier bolide. C'était 97 au départ : la première utilisation de certaines parties du serveur est lente, le plugin la fait donc au démarrage, avant l'arrivée des joueurs.

Les images viennent du vrai jeu. Les joueurs qu'on y voit sont ces joueurs simulés, leurs prénoms sont inventés.
