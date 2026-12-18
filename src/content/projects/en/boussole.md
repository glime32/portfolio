---
title: Boussole
date: 2026-12-18
tag: Paper 26.3
summary: A menu to switch worlds without typing a command. The dial turns to the world you pick, with a spring and a small click on each step. Players don't install any mod.
caseStudy: true
status: in-progress
cover: /media/boussole/mondes.png
coverAlt: The Boussole menu in game. A gold dial on the left lists the worlds, a panel on the right describes the selected one.
video: /media/boussole/demo.mp4
gallery:
  - src: /media/boussole/maisons.png
    alt: The Homes tab. The compass needle points to the selected home and shows its distance.
facts:
  - label: Server
    value: Paper 26.3 and later
  - label: Player side
    value: Vanilla Minecraft, no mod
  - label: Code
    value: Java 25, Gradle
  - label: Status
    value: In development
---

Most server menus are chests full of renamed items. They work, but a new player can tell nobody spent time on them.

Boussole draws its own menu in pixel art and animates it. The Worlds tab turns a dial to the world you pick. The Homes tab points a needle at the home you select and shows how far it is, in metres.

## How it works

The plugin builds a resource pack and serves it itself, so the server owner has nothing else to host. The menu is a normal inventory screen. Its title is a line of custom font characters, and each character is a piece of the drawing.

## Three limits I had to work around

A font character can't be bigger than 256 pixels. The dial is larger than that, so the pack builder cuts it into tiles and the plugin puts them back together on screen.

The client draws the title before the items in the slots. Anything that has to sit above an item has to be an item itself.

There is no animation API for menus. Reopening the menu every tick with the next frame works, and in my tests on a real client it doesn't flicker.

## Status

Working on a local Paper server, tested in a real client. I'm reworking the visual design before the public release.
