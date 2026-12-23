---
title: Bolide
date: 2026-12-23
tag: Paper and Folia 26.3
summary: A meteorite falls near the players, digs a crater and leaves a core to mine. Ten minutes later, the server's map is exactly as it was.
caseStudy: true
status: released
repo: https://github.com/glime32/bolide
cover: /media/bolide/chute.webp
coverAlt: A burning rock comes down towards a meadow, in front of the sun, with a long trail of flames and smoke behind it.
video: /media/bolide/film.mp4
facts:
  - label: Server
    value: Paper and Folia 26.3
  - label: Players need
    value: Plain Minecraft, no mod
  - label: Languages
    value: English and French, following each player's game
  - label: Code
    value: Java 25, MIT licence
---

Server owners want events that bring players together. What they do not want is a plugin that leaves holes in their map. Bolide is built around that second sentence.

## The ground always comes back

Before it touches the first block, the plugin writes the state of the ground to disk. If the server crashes with the crater open, it closes it at the next start. It keeps that file for fifteen minutes after the repair, long enough for the game to save the world itself. Without this, a crash at the wrong moment would bring the hole back.

Inside the crater, only the core can be broken. Nothing can be placed there, pushed in or poured in. Nothing gets lost, nothing gets duplicated.

## It chooses where to land

The plugin looks for open, natural ground, away from trees, water and builds, then asks whether that ground is protected. A single protected block is enough: it looks elsewhere.

My first idea was to ask every protection plugin at once, by announcing an explosion. Trying it with the real ones proved it wrong twice: WorldGuard let it through, and GriefPrevention refused everywhere, even in the wild. The plugin now talks to those two in their own terms, and keeps the explosion for the others. It asks again right before the fall, in case somebody claimed the land in the meantime.

## A crater that belongs in the landscape

The middle is burnt, the rim is made of what the impact tore out. The plugin looks two blocks below the surface: earth in a meadow, sandstone in a desert, stone on a mountain. One ready-made crater would have looked pasted onto half of the landscapes.

## A fall that moves no entity

Folia splits the world into regions, each on its own thread. A rock crossing the sky would change region on the way. Here, the blocks of the bolide never leave the impact point: the server only changes their display offset, and each player's game slides the picture.

## Checked block by block

Before publishing it, I had eight simulated players go through whole events on Paper and on Folia, and compared 27,225 blocks before and after each one: not a single one had changed. I also killed the server in the middle of an event, and the crater closed at the next start. The longest the plugin holds the server is 14 milliseconds, once, on the first bolide. It used to be 97: the first use of some parts of the server is slow, so the plugin does it at startup, before players arrive.

The pictures come from the real game, as a French player sees it. The players in them are those simulated players, and their names are made up.
