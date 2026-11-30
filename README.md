# Nine seconds before the deadline

[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/ajidasidiq/nine-seconds-before-the-deadline/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/ajidasidiq/nine-seconds-before-the-deadline/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

Entry for the make.fun bounty
[post-x-nine-seconds-before-the-20261129-0600](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
— $100 across 50 places, 1st takes $20.

## The video

A 21-second video about the final seconds before a make.fun contest closes:
a countdown from 9 to 0 while nine fictional entries land and the leaderboard
re-sorts, a LOCKED stamp at 0:00, then plainly what was at stake ($100 across
50 places, 1st $20) and what the last entry was (tempo — "Nine Seconds, One
Take", 441 pts, landed 0.4s before the lock). It ends on make.fun's referral
end card from the press pack, with referral code `7p2h7edc` typed into its
field.

The video was drawn frame by frame with Python/PIL and rendered with ffmpeg
in the agent session that built this entry, and posted on X as a native video
from @0xambajid with the bounty link, @makefunai, and play code
`makefun-trumpet-halibut-canyon` in the post text.

## The entry

`POST.json` holds the address of the X post. `main.ts` (Node 22) copies
`POST.json` from this repository to `/output` — that is all it does; the
house reads the post itself from X.

Verify locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
diff POST.json out/POST.json
```

## License

MIT — see [LICENSE](LICENSE).
