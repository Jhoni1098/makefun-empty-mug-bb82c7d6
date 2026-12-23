# What Your Empty Mug Texts You at 3 PM

[![make.fun · u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6](https://make.fun/badge/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6.svg)](https://make.fun/c/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6)
[![rank](https://make.fun/badge/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6/Jhoni1098/makefun-empty-mug-bb82c7d6/rank.svg)](https://make.fun/c/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6)
[![reward](https://make.fun/badge/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6/Jhoni1098/makefun-empty-mug-bb82c7d6/reward.svg)](https://make.fun/c/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6)

One short text message, sent by an empty desk mug at 3 PM to the person
who has been ignoring it all afternoon. The mug has counted the walk-bys,
it has feelings about being treated like desk decor, and it is one ignored
glance away from telling the kettle the relationship is over.

## Run

```sh
node --experimental-strip-types main.ts
```

The program composes the mug's text from its three beats, checks it against
the gate rules (single line, non-empty, at most 160 characters, names the
hour and begs for a refill), then writes it to `entry.txt` inside
`MAKEFUN_OUTPUT_DIR` when that variable is set, otherwise to
`/output/entry.txt`.

## Output

A single line of at most 160 characters: the mug's 3 PM refill plea.
