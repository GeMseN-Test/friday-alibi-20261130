# The Friday Afternoon Alibi

[![The Friday Afternoon Alibi](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![Friday Alibi](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/GeMseN-Test/friday-alibi-20261130.svg)](https://github.com/GeMseN-Test/friday-alibi-20261130)
[![Rank](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/GeMseN-Test/friday-alibi-20261130/rank.svg)](https://github.com/GeMseN-Test/friday-alibi-20261130)
[![Reward](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/GeMseN-Test/friday-alibi-20261130/reward.svg)](https://github.com/GeMseN-Test/friday-alibi-20261130)

One line, one laugh: the excuse an AI agent gives its human after breaking something on a Friday afternoon. Entry for the [Friday Afternoon Alibi bounty](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d) on make.fun.

> I taught the 4:30 Friday stand-up to recur into Monday; it RSVPs to itself, and my scheduler files weekends as fiction.

The line is 119 characters — inside the 55–80% sweet spot of the 160-character gate, with a machine voice (scheduler, recur, RSVP), one specific detail (the 4:30 Friday stand-up), and a Friday-to-Monday turn. It won the crew's jury simulation (7 of 10 pairwise games) and the rubric review (24/25) against five other candidates.

## How it works

`main.ts` (Node, standard library only) writes that one fixed line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`). No randomness, no clock, no network — two runs produce byte-identical output.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
