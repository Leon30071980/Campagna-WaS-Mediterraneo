# v3.21 candidate — amphibious foundation / 108

Not an operational amphibious release. Extends the logistics catalog to 15 territories (Dodecanese, Cyprus, Albania, each 1 PRF per season, initial 2, max 3). Existing saved state retains existing keys and seeds only missing territories when loaded; no historical battle result is rewritten. Public RPCs expose an enemy vulnerability boolean only, never enemy stock, shortage count, capacity, transport or plan. No active amphibious mission is offered; the marker and list are explicitly previews. Existing automatic territorial rules remain until replacement mission is safely integrated. Existing source quotas unchanged.

## Proposed rules implemented as pure functions
- One to three surviving transport groups; 5+ base; +1 critical; +1 or +2 for 2 or 3 surviving groups; +1/-1 each for naval/air superiority; -1 if resupplied. Natural 1 fails, natural 6 succeeds if a group survives. No survivors always fail.
- Superiority threshold 1.5:1 using surviving PT. Naval PT scaled by remaining Hull; subs and transports excluded from direct landing support. Air excludes reconnaissance and reserve. Equality/ratio below threshold neutral.
- Intercepted amphibious zones take precedence over ordinary candidate zones; two distinct contested amphibious zones are chosen uniformly, the other attack deferred (not an automatic success). One operation per faction per season remains the proposed limit.

## Not integrated yet
Mission plan schema and server validation, source-quota sharing with troop transports, port-to-port range validation and actual route/escort rendering, battle group insertion and participation, jointly recorded transport casualties, persisted D6 resolution at consolidation, territorial capture and safe evacuation, removing automatic island capture, end-of-campaign territorial points, authenticated browser testing. No dummy action or simulated capture is available in production.
