# The World in One Day — Saturday, 5 December 2026

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/Jake0832/world-news-2026-12-05-image/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/Jake0832/world-news-2026-12-05-image/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

One image summing up the world's news of **Saturday, 5 December 2026**,
entered in the make.fun bounty
[Sum up 5 December's world news in one image](https://make.fun/bounty/news-image-20261205).

![The world in one day — 5 December 2026](entry.png)

## The day's stories

The six stories on the front page, each checked against more than one
news source on 5 December 2026:

1. **F-16 down in the Gulf — pilot rescued near the Strait of Hormuz.**
   A US F-16 fighter jet crashed near the Strait of Hormuz; its pilot was
   rescued by a US drone boat off Oman's coast. (Reuters, AP, One Turn)
2. **Tunnel fire in China — 26 killed in Fujian.** A truck caught fire in a
   highway tunnel in Fujian province; Chinese state media put the death toll
   at 26. (CCTV via Reuters, Horizon, One Turn)
3. **Hostages at Pakistan mine — militants seize the Reko Diq site.**
   Militants killed five people and took hostages, including at least two
   Australians, at the Reko Diq copper-gold mine in Balochistan; around
   950 people were rescued. (Reuters, One Turn, Horizon)
4. **Missile hits Kyiv mall — at least 4 killed.** A Russian missile struck
   the Oasis shopping centre in Kyiv, killing at least four people and
   wounding 12. (One Turn, Horizon)
5. **Nvidia delays filing — AI stocks drag Wall Street down.** Nvidia
   postponed its quarterly SEC filing amid an investigation involving CEO
   Jensen Huang; the S&P 500 fell 1.47% and the Nasdaq 2.37%.
   (Reuters, AP)
6. **Boat sinks off Tunisia — at least 23 migrants dead.** At least 23
   migrants, including four children, died when their boat sank off the
   Tunisian coast. (Horizon, Voce Mundi)

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` to the output
directory and checks it against the gate's limits first — PNG, at most
1 MiB, at most 1024 by 1024 pixels:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The copy is byte for byte, so two runs write identical output.

## Licence

MIT — see [LICENSE](LICENSE).
