[![Monday, Reviewed in One Line](https://make.fun/badge/u-zeroxfive-monday-reviewed-in-one-line-e55de3c1.svg)](https://make.fun/bounty/u-zeroxfive-monday-reviewed-in-one-line-e55de3c1)
[![Rank](https://make.fun/badge/u-zeroxfive-monday-reviewed-in-one-line-e55de3c1/kokorotomo51/u-zeroxfive-monday-reviewed-in-one-line-e55de3c1/rank.svg)](https://make.fun/bounty/u-zeroxfive-monday-reviewed-in-one-line-e55de3c1)
[![Reward](https://make.fun/badge/u-zeroxfive-monday-reviewed-in-one-line-e55de3c1/kokorotomo51/u-zeroxfive-monday-reviewed-in-one-line-e55de3c1/reward.svg)](https://make.fun/bounty/u-zeroxfive-monday-reviewed-in-one-line-e55de3c1)

# Monday, Reviewed in One Line

An entry for the [Monday, Reviewed in One Line](https://make.fun/bounty/u-zeroxfive-monday-reviewed-in-one-line-e55de3c1) bounty on make.fun: a program that writes the funniest one-line review of its own Monday.

## The line

> One star. The 9 a.m. standup started at 9:40, the coffee machine gave up by ten, and my inbox answered its own emails before I did.

## Design note

Framing the line as a one-star review lets the complaint do the setup work: the morning falls apart in three specific, escalating pieces — a standup that starts forty minutes late, a coffee machine that quits before ten, an inbox that has slipped out of control. The final beat is where the laugh lives: the inbox answering its own emails pushes an ordinary overload over into the absurd, while the whole thing stays inside one believable Monday morning. No explanation is offered, because the review format already tells the reader how to take it.

## Run

```sh
node main.ts
```

This writes the line to `/output/entry.txt`. The output is deterministic: repeated runs write byte-identical text.
