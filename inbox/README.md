# Inbox

Drop raw Code Stitch exports here: paste the stitch's HTML and CSS into one file (or two)
named after the stitch, e.g. `1866-hero.html` + `1866-hero.css`, or a single `1866-hero.txt`.

Then ask Claude to "convert the inbox". It follows the rules in `CLAUDE.md`, turns each one
into `src/components/stitch/*.astro`, adds it to the gallery and deletes the raw file.

Commit and push raw files too if you want a cloud Claude session to convert them. They get deleted once converted.
