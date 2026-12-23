---
title: Vigie
date: 2026-12-23
tag: Paper and Folia 26.3
summary: A web page that tells server owners when their new players leave, and what they were doing just before. It runs on their own server, with no account. The picture shows sample data.
caseStudy: true
status: released
repo: https://github.com/glime32/vigie
cover: /media/vigie/page-en.png
coverAlt: The Vigie page. A sentence says that 47 of 148 new players left between 5 and 10 minutes, above a staircase curve. Sample data.
video: /media/vigie/film.mp4
facts:
  - label: Server
    value: Paper and Folia 26.3
  - label: Page
    value: English and French, computer and phone
  - label: Data
    value: SQLite on the spot, no IP address, no chat
  - label: Code
    value: Java 25, MIT licence
---

People come, try the server, and do not return. Full analytics tools show dozens of curves, and you still have to find the right one. Vigie answers one question, in one sentence, at the top of the page.

The pictures show sample data.

## Just before they left

For every newcomer lost, the plugin looks at the end of their visit. Had they just died? Had they never left the spawn? Had they typed a command that does not exist? That last list is the most useful: if twenty-six people typed `/rtp`, you know what to add.

## The sentence has to be true

On the first run with simulated players, the page claimed that five players out of six had left in their first minute. Four of them were still playing. Since then, somebody who arrived less than a day ago is never counted as gone, and the page says how many are too recent to tell.

## What it does not keep

No IP address, no chat, no player name. Of an unknown command it keeps the name and drops the rest, so a typo in `/login` does not put a password in a file. The access key sits in the link, after the `#`, a part of the address browsers never send.
