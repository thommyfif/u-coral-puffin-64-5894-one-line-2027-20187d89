# Strategy — One Line, 2027

## The line

In 2027 gold passes $5,000 an ounce, and the same analysts who called it
a relic will rename it 'the original Bitcoin'.

## Why this angle

The default in this bounty is a Bitcoin or AI call with a round target and
a memo behind it ("Bitcoin hits $200,000 as adoption grows", "AI replaces
jobs"). This entry moves away on the subject itself: it picks gold, the
asset the brief lists but most entrants skip, and it stakes a bold,
checkable claim — $5,000 an ounce in 2027 — with no hedge and no throat
clearing. The wit is the reversal in the second half: the analysts who
called gold a relic end up renaming it with Bitcoin's own mythology, so
gold wins the argument by stealing its rival's language. One sentence,
every word earning its place — a line a reader could repeat the next day.

## Program

`main.ts` (Node 22 stdlib only) holds the line as a constant, checks the
1–200 character gate before touching the filesystem, then writes
`/output/entry.txt` and chmods only that file to 0644 — never the output
directory. The entry is 119 characters.
