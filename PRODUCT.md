# Product: Ikiraro Access

## One-line pitch
Ikiraro Access provides an embeddable sign language accessibility layer that works directly inside existing web services, translating text and speech into live ASL avatars without requiring a separate app.

## The problem
- Deaf/hard-of-hearing users are locked out of everyday digital services — government portals,
  school platforms, checkout flows — not because the content is inaccessible in theory, but
  because nobody builds sign language into the *service itself*.
- Existing solutions are either pre-recorded video (inflexible, can't handle arbitrary new text)
  or require installing a separate native app per platform (fragmented, doesn't scale across
  government/education/ecommerce, doesn't work on iOS by OS design).

## The insight
This has to be an embeddable layer that lives INSIDE the services people already use —
not a separate app users must discover, install, and trust individually. One widget,
dropped into many different real services.

## What we built (for the demo)
A single reusable floating `<IkiraroWidget />` (built on the open-source Ikiraro Bridge SDK) that:
- Translates on-page text and live speech into ASL, animated by a 3D avatar, in-browser,
  no server round trip.
- Is embedded, unmodified, into five separate mock "real world" services:
  1. A government service page (e.g. ID renewal form)
  2. An education/e-learning page (a lesson page)
  3. An ecommerce checkout flow
  4. A clinic appointment booking flow
  5. A banking transfer flow
- Proves the platform thesis live: the exact same accessibility layer works across
  completely different sectors with zero per-integration rework.

## Honest scope / what's real vs mocked
- The five "sector" pages are static mockups built for this demo — not real government/
  school/ecommerce/clinic/banking integrations.
- Sign language coverage is ASL (~200 sign vocabulary from the underlying SDK), not
  local sign language — the pipeline architecture supports other sign languages, but
  gloss translation models and mocap data for local sign language don't yet exist.
  This is explicitly future work, not something we're pretending to have solved.
- No backend, no persistence, no auth — this is a frontend demo of the interaction model.

## Why this wins
The "same widget, many services, live" moment is the core differentiator — most accessibility demos are single-purpose apps, this is infrastructure. It provides universal access without the need for bespoke integration per platform.

## Roadmap (if this were real)
1. Pilot with one real partner in one sector to validate translation quality with actual
   Deaf users.
2. Expand vocabulary / localize to local sign language — requires mocap + native signer
   validation, this is the real bottleneck, not engineering.
3. Formal embed SDK + docs for partners to self-integrate.
