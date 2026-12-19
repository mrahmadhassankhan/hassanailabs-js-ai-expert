# Bonus exercise 8: split a stream into JSON lines

Streaming APIs often send one JSON object per line (called JSON Lines or NDJSON). But a chunk can end in the middle
of a line. Write `jsonLines()`: a Transform in object mode that keeps the unfinished end of each chunk, and pushes
one parsed object for every complete line. Remember the last line in `flush`. Test it with chunks like
`'{"a":1}\n{"b"'` and `':2}\n'`. A solution is in `bonus-solution.js`.
