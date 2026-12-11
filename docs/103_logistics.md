# Mare Nostrum v3.10 — logistica strategica (103)

Release candidate. Requires Nhost 103 before merging into main.

- 12 logistics territories; Libya and Egypt use adjacent same-owner supply pools.
- Initial stock 2 seasons, maximum 3 seasons. One PRF per distinct successful hub-to-destination territory per season. Existing strategic points unchanged.
- First shortage capacity 75%, second and later 50%. Ownership can change only in eligible land offensives. Captured region receives one season of initial supply. Fixed Malta 1942 capacity exception replaced by dynamic capacity.
- Greece enters war in winter 1940; Torch and initial Tunisia occupation in winter 1942. Yugoslavia still follows historical coloring because no Yugoslav supply port exists. Sardinia logistics affects capacity only in the campaign's period.
- Complete result is computed only after both repairs; state is stored inside private seasonal results, with enemy supplies redacted from public RPCs. Existing snapshots without 103 results start at historical ownership and two seasons of supplies. No retroactive changes.
- Allied Egypt has 2 PRF/season off-map supply; Allied Algeria and Axis Greece each have 1 PRF/season. These provisional values and supply hubs are balancing assumptions.

Install via the 103 PowerShell migration; real database dry-run/self-tests required before release. Browser smoke test still required.
