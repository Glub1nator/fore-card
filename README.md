# Fore Card

A local scorecard and handicap book for an indoor golf league on a Foresight simulator.

You enter a round hole by hole. When you post it, each player’s score becomes a handicap differential and the index rebuilds from the scores already in the book. The games settle themselves as you go, so the running totals are readable from across the room.

This repository does not include anyone’s scores. A new install starts with an empty book. Your rounds stay on your computer.

## What you can play

The game list follows how many people are on the card.

| Players | Games |
|---|---|
| 2 | Skins |
| 3 | Skins and 9s |
| 4 | Wolf and skins |
| 5 | Skins and 5-man |

**Skins.** Best net on the hole is +1. Everyone else is −1. If several players tie for best, each of them gets the point. Money is the points times the stake.

**9s.** Three players. Lowest net is 5, second is 3, last is 1. A tie splits the points those places cover. The settlement is how far each player sits from 3 points a hole, times the stake.

**Wolf.** Four players. The wolf rotates. Before the hole you pick a partner or go alone. A partner hole is +1 for the winning side and −1 for the other. A lone wolf who wins is +3 and the other three are −1. A lone wolf who loses is −3 and the other three are +1. A tie scores nothing. There is no push and no blind double. Money is the points times the stake.

**5-man.** Five players. The hole is worth 5, 4, 3, 2, and 1, and a tie splits the places it covers. Every six holes the top two each win the stake, the bottom two each lose the stake, and the middle player is even. A complete tie for the six holes pays nothing.

Strokes for the game come off the lowest course handicap in the group. The player who is getting shots receives them on the men’s stroke-index holes.

## The handicap

Posting uses the [World Handicap System](https://www.whs.com/), with one indoor house rule for pin position.

- The score that is posted is the gross after **net double bogey**. A hole cannot count for more than par + 2 + the strokes that hole receives. The card you played still shows the number you entered. The index uses the capped score.
- Differential = (adjusted score − course rating + pin) × 113 / slope, rounded to the nearest tenth.
- **Medium** pins add nothing. **Easy** adds one stroke. **Hard** takes one off. A simulator has no official playing-conditions number, so this pin tweak stands in for it. The old 0.96 bonus is not used.
- The index needs 3 scores. It uses the best differentials in the last 20: 8 of 20, 7 of 19, and so on down to the best of 3. Three scores subtract 2. Four scores subtract 1. Six through 8 scores average the best two, then subtract 1.
- A score 7.0 or more better than the index that day takes another 1.0 off while it is in the last 20, or 2.0 off if it was 10.0 better.
- A rise of more than 3 above the low index of the past year is cut in half. The index cannot finish more than 5 above that low, and it cannot finish above 54.0.
- Course handicap = index × (slope / 113) + (rating − par), rounded to a whole number. You can override it on the card if you need to.

Open a player to see the index, the counting scores, and the advanced stats: scoring on par 3s, 4s, and 5s, and wolf records for going alone, picking a partner, and being picked.

## Courses

The built-in list is Foresight’s premier courses, with men’s stroke indexes and the tee slope and rating for each deck. Fantasy courses are labeled and are not treated as real cards.

If a stroke index is wrong, change it on the card. That correction stays on this computer and is used the next time you play the course.

You can also add a course that is not in the list. Give it a name and at least one tee.

## Run it

You need [Node.js 22](https://nodejs.org/).

```bash
npm install
npm run dev
```

Open [http://localhost:8080](http://localhost:8080).

On Windows, if `npm run dev` fails to start, use Command Prompt in this folder:

```bat
set VITE_AUTH_ENABLED=false
npx vite
```

Stop the app with Ctrl+C in that window.

## Play a round

1. Open **Round**.
2. Pick the date, the course, and the pins.
3. Add the players. Two to five can be on a card. Choose a game from the ones that match that number.
4. Set the stake and each player’s tee. The course handicap fills in from the index. Leave the override blank unless you want a different number.
5. Open the card. Move between holes with the arrows or the hole numbers.
6. Use **−** and **+** to enter the score. In wolf, mark the wolf’s row, then pick the partner or **Lone**. The wolf is gold until the call. The partner, or a lone wolf, is blue.
7. Switch between the hole and the full scorecard whenever you want. The scorecard shows the men’s stroke index, and you can edit it.
8. The running board is the game, not the handicap. Green is up and red is down, in the stake. The 5-man board shows points until a six-hole press pays, then it shows the money.
9. When every hole has a score, post the round. The indexes update immediately.

**Abandon round** throws the card away. It asks you to confirm. Nothing is posted.

A quick score, without a hole-by-hole card, can be added from a player’s page. That still posts a differential. It does not keep a card or a wolf record.

## Where the scores live

The book in the browser is the working copy. Three other places can hold it, from the home page under **Where the book is kept**.

- **This browser.** Fine until the browser data is cleared.
- **A file the app writes.** Every posted round, and every removed round, is written to `data/forecard-book.json` in this folder. The next time the app opens, it reads that file. The file is ignored by git. Copy it if you move computers, and put it in the `data` folder of the new copy.
- **A file you pick.** In Chrome or Edge you can create or open a JSON file and the app will keep saving into it.
- **A Google Sheet.** Paste the link to a sheet you control. The **Handicap Input** tab needs the columns Date, Player, Course, Tee, Slope, Rating, Pin, Score, and Differential. Sign in to Google in that browser. Every computer that uses the link reads the same handicaps. Hole-by-hole cards are not on the sheet. **Copy scores for the sheet** puts the new rows on the clipboard so you can paste them into Handicap Input.

Do not commit `data/forecard-book.json`. That file is the private book.

## What a posted card keeps

A round posted on this computer keeps the eighteen scores, the tees, the format, the stake, and the wolf calls. Open the player, then the round, to see the card. Those hole scores are only on the computers that posted them, unless you copy the book file.

## House notes

The game uses the gross you type. The handicap uses the net double bogey score. Those two numbers are allowed to differ, and the receipt says so when they do.

Dark mode follows the same light-and-dark treatment as a club site: a paper card in the light, a deep green room in the dark. The type is Poppins.
