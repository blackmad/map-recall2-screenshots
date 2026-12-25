# Memory of a ride in WebKit on Linux, as a phone with 2 GB
- `apt install webkit2gtk-driver libwebkit2gtk-4.1-0 xvfb`
- `JSC_forceRAMSize=2147483648 SLOT=1 npx tsx wk2.ts <checkout> <label> 'startHold=0' <seconds> [visits]` prints the page process's own memory (RssAnon) every 5 s and its peak. `SLOT=2` runs a second one beside it.
- `FG=<folder>` serves ready-made ground from that folder (`finishedGround=1` in the query). The folder needs the rider's own square as `full`, the others as `touch`.
- `wk8.ts` with `JSC_logGC=1` also gives each worker script a first allocation of 20 MB times its number, so its heap can be told apart; `tl.py <gcerr log>` prints heap size per 3 s.
- GPU uploads are stubbed out. About 300 MB is software drawing that an iPhone does in another process.
- One run differs from the next by up to 250 MB. Compare at least three pairs, or compare heaps.
- Both scripts write to /tmp/size.
