---
title: Podium
date: 2026-12-23
tag: Paper and Folia 26.3
summary: The three best players of the week, as statues at spawn, with their own skin. They look at whoever walks by, and give up their place when somebody overtakes them.
caseStudy: true
status: released
repo: https://github.com/glime32/podium
cover: /media/podium/podium.webp
coverAlt: Three player statues on steps of gold, iron and copper. Each holds a pickaxe, with its name and score written on its step.
video: /media/podium/film.mp4
facts:
  - label: Server
    value: Paper and Folia 26.3
  - label: Players need
    value: Plain Minecraft, no mod
  - label: Rankings
    value: The game's statistics, or PlaceholderAPI
  - label: Code
    value: Java 25, MIT licence
---

Statues of the best players used to take an NPC plugin, a leaderboard plugin and a hologram plugin, set up to talk to each other. The game now has an entity made for this, the mannequin. Podium uses it: one command, and the podium stands there.

## A score that starts again every week

The game only keeps lifetime totals. So the plugin notes each player's total at the start of the period and takes it away. Somebody who has played for three years does not win by default, and somebody who arrives on a Thursday has a chance.

Players who are away need no tracking: their total cannot move without them. The file only holds those who played during the period.

## Two languages on the same plaque

Plaques are written for each reader. In front of the same statue, one player reads "12 blocks" and the next one "12 blocs". I checked it with simulated players that write down everything the server sends them.

## The score that did not move

All my tests passed, and yet, while filming the plugin, I saw a plaque stay at 96 blocks when the player was at 97. The server only sends a text it believes to be different from the last one, and it compares translated sentences without looking at the numbers inside them. As far as it knew, nothing had changed. The plugin now clears the text before writing it again, and a test checks that a single extra block does reach the plaque.

## The winner who is not there

The period ends at midnight and the winner is asleep. Their prize waits, and is given a few seconds after they come back, even if the server restarted in between.

The pictures come from the real game, as a French player sees it. The players in them are simulated: their names are made up, and they wear the default skins.
