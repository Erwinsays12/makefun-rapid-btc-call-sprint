# Rapid BTC Call Sprint

One-line Bitcoin price call for the [Rapid BTC Call Sprint](https://make.fun/c/u-anii-rapid-btc-call-sprint-5befcdb8) competition on make.fun.

## The call

> Bitcoin reclaims $48,000 by Sunday: forced sellers are exhausted and the 13% flush just cleared a week of leveraged longs.

122 characters, one line: a direction (up), a level ($48,000), a timeframe (by Sunday), and the read behind it — the 13% one-day / 19% one-week drop below $46,000 was a forced-selling flush that cleared leveraged longs, so the next move is a bounce, not a fantasy moonshot.

## How it works

`main.ts` is a deterministic Node program: it writes the call to `/output/entry.txt` on every run — no clock, no network, no randomness — so both grading runs produce identical output.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
