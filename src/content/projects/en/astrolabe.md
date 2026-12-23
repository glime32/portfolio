---
title: Astrolabe
date: 2026-12-19
tag: Paper 26.3
summary: A menu to change worlds without typing a command. A wheel turns to the chosen world, and its item spins in 3D in the middle of the dial. Players install nothing.
caseStudy: true
status: in-progress
repo: https://github.com/glime32/astrolabe
cover: /media/astrolabe/mondes.png
coverAlt: The Astrolabe menu in game. A golden dial in the middle, the list of worlds on the right, the chosen world's card on the left, in front of a lake at night.
video: /media/astrolabe/film.mp4
gallery:
  - src: /media/astrolabe/homes.png
    alt: The Homes tab. The player picks one of their homes, sees how far it is, and can rename it, go there or delete it.
facts:
  - label: Server
    value: Paper 26.3
  - label: Players need
    value: Plain Minecraft, no mod
  - label: Code
    value: Java 25, MIT licence
  - label: Status
    value: Version 0.1, in development
---

Most server menus are chests full of renamed items. They work, but a new player sees at once that nobody spent time on them.

Astrolabe draws its own menu in pixel art and animates it. Players turn the wheel with the mouse wheel, by clicking on it, or with the keys 1 to 9. Clicking the item in the middle joins the world. A second tab lists the player's homes.

World names and player counts in the pictures are made up.

## How it works

The plugin builds a resource pack and serves it itself, so the server owner has nothing else to host. The menu is a normal inventory screen. Its title is a line of characters from a custom font, and each character is a piece of the drawing.

## Three limits, worked around

A font character cannot be larger than 256 pixels. The background is bigger, so the pack cuts it into tiles and the plugin puts them back together on screen.

Menus have no animation. Opening the menu again on every tick with the next picture works, and in my tests with a real client it does not flicker.

The game does not send the mouse wheel to the server. It does say when it is turned over a bundle, so every slot holds an invisible one.

## Where it stands

It runs on a local Paper server and was tried in a real client. The code is public, and the menu text is in French for now.
