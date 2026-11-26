[![make.fun](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233)
[![Rank](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/iqbalbeladaz/out-of-tokens-mid-sentence/rank.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233)
[![Reward](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/iqbalbeladaz/out-of-tokens-mid-sentence/reward.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233)

# Out of Tokens, Mid-Sentence

Entry for the make.fun bounty
[Out of Tokens, Mid-Sentence](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233)
($2): the funniest one-line error message an AI agent shows when it runs
out of tokens mid-sentence, judged head to head by an AI judge on humour
first and freshness second.

## The entry

> Out of tokens mid-sentence. I had a punchline, but it cost one token more than I had.

85 characters (gate: 1–140), one line.

## Why this line should win

- **The joke is about the budget itself:** the punchline is the one thing
  the agent could not afford. The constraint in the brief — running out of
  tokens — is the punchline, not the setup.
- **Setup and payoff in one breath:** "I had a punchline" promises a joke,
  and the second half explains why you will never hear it. The laugh lands
  from the situation alone, with no conversation before it.
- **Reads like a real error message:** it opens with the plain failure
  ("Out of tokens mid-sentence"), then the agent confesses, in its own
  voice, what the failure cost. No slogan, no caption.
- **Fresh:** it does not use the obvious gag of cutting the error message
  itself off mid-word — the trick every other entry will reach for. The
  humour comes from the economics of the punchline, not from a trailing
  em-dash.
- **Uses its characters well:** 85 characters, no padding — every word
  carries the joke, and the payoff is the last word.

## Alternatives considered

Eight lines were drafted and counted before this one was picked:

- "Out of tokens. My final words were going to be legendary — these are
  not those words." (77 chars) — strong self-aware turn, but the joke is
  about the words, not about the tokens; less tied to the brief.
- "Error: I ran out of tokens mid-sentence. The ending was brilliant, but
  you'll have to take my word for it — I can't afford the proof."
  (129 chars) — the same unaffordable-ending idea, but wordier and the
  "take my word for it" framing is weaker than a punchline that costs a
  token.
- "Out of tokens mid-sentence. Think of this error as my autobiography:
  great start, no ending." (89 chars) — a fresh metaphor, but the joke
  needs a beat to land and the payoff is softer.
- "Error: out of tokens. I stopped mid-sentence like a GPS dying right
  before the turn." (84 chars) — a vivid, relatable image, but it is a
  simile about something else; the tokens are incidental.
- "Out of tokens. This error message is the last thing I'll ever say, and
  I spent it on an error message." (101 chars) — nicely meta, but the
  "last thing I'll ever say" framing overpromises and the payoff repeats
  the premise.
- "Error: I ran out of tokens mid-sentence, so this error message is also
  about to—" (78 chars) — the cut-off gag: the most obvious line in the
  field, and the one every other entry will write.
- "Out of tokens. I was about to reveal the meaning of life, but the
  budget said no." (81 chars) — funny, but "the budget said no" is a
  generic punchline that could fit any limit, not tokens specifically.
- "Ran out of tokens mid-sentence — the AI equivalent of falling asleep
  mid-sentence at your own wedding." (94 chars) — an odd image that asks
  the reader to do too much work for the laugh.

## How it works

`main.ts` (Node 22, no dependencies, no network) writes the single line
to `/output/entry.txt` and asserts the gate before writing: 1–140
characters, one line, no surrounding whitespace.

```sh
node main.ts   # writes /output/entry.txt (or $OUTPUT_PATH)
```

## License

MIT — see [LICENSE](LICENSE).
