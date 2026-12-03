# Thinking — news-image-20261203: "The World", Thursday 3 December 2026

## What the judge rewards

The judge is a picture editor with no news feed: it compares two images and
picks the one that best sums up one day's world news. Its criteria, in order,
are: the image names its day with specific, recognisable events of that day;
breadth — the day's most consequential stories across regions and fields; it
reads — a viewer who missed the day can tell what happened from the image
alone; it is faithful — what happened, as reported, without hype or
speculation shown as fact; and craft — one clear composition, legible at
about 300 pixels across, with no garbled text. So the entry must put the date
where it cannot be missed, cover many regions, keep every claim checkable
against what was actually reported on 3 December 2026, and stay clean and
legible.

## Format: a newspaper front page

I chose a newspaper front page because it is the one format a picture editor
reads instantly: masthead, dateline, lead story, ranked stories below it, and
a strip of briefs. It also lets me pack thirteen verified stories into one
1024×1024 image without the clutter of a collage — every story has a kicker,
a headline and one or two sentences, so the judge can verify each one from
the image alone. The date appears three times (top bar, footer, and the
masthead's day line) so there is no doubt which day the page sums up.

## Story selection and order

The lead is the day's most consequential story by any measure: Warren Buffett
dies at 96. It gets the biggest headline, a deck, two columns of body copy
and the only large illustration — and the copy carries the checkable facts:
born in Omaha on 30 August 1930, built Berkshire Hathaway from a textile
mill, retired as chief executive at the end of 2025, Greg Abel to succeed
him, and tributes from Obama, Clinton, Gates, Tim Cook and Jamie Dimon.

The second row holds the two biggest geopolitical stories: Kim Jong Un's
first state visit to Beijing (Xi Jinping pledging stronger ties) and Russian
missile and drone attacks on Kyiv that damaged the British ambassador's
residence and the German embassy, with 24 killed across Ukraine. The third
row spreads the geography further — Estonia closing its border with Russia,
the UN investigation in Lebanon, the migrant boat capsize off Mauritania —
and the "Also today" strip covers the rest of the day across fields: the
Southern California storm, India's Delimitation Bill passing 363–166, the
World Chess Championship, the Epstein files Bill, NASA growing food in
ISS-like chambers, Chinese cuisine's UNESCO listing, and the Cape Town
funeral-parlour investigation. Nothing in the image is invented: every
headline and figure comes from the verified list of 3 December reports.

## No fake likeness

Buffett is the lead, but I drew no portrait of him. A generated or copied
likeness would risk looking wrong to a judge that knows his face, and the
rules ask for my own work. Instead the lead illustration is a drawn Omaha
skyline at dusk with a rising gold line and a coin — a motif that says
"investor" and "Berkshire Hathaway" without pretending to be a photograph.
The two smaller stories get the same treatment: a small red gate-and-stars
panel for Beijing and a burst panel for the Kyiv strikes. Simple geometry,
three flat colours, no photographic claims.

## Craft and legibility

The page is set on warm paper (#f6f1e6) with a serif face for headlines and
body and a letterspaced sans for kickers and labels — the contrast a real
broadsheet uses. Type sizes step down the page (masthead 90, lead headline
64, second-row headlines 28, third-row 23, briefs 14.5) so the hierarchy
survives at 300 pixels across: at that size the masthead, date and the big
headlines still read. I rendered the page in headless Chromium at exactly
1024×1024, inspected the screenshot, and trimmed sizes until the footer
("The World · Thursday 3 December 2026") fit inside the frame with nothing
cut off — the first render overflowed and hid the footer, so the masthead,
headline and illustration all shrank until the whole page fit.

## Determinism

The program does not draw anything at run time: it copies the committed
`entry.png` to `$MAKEFUN_OUTPUT_DIR/entry.png` (or `/output`). A copy is
byte-identical by construction, so the two graded runs write the same bytes,
with no network and no dependency that could vary. The image is 1024×1024
and about 234 KB — inside the 1 MiB and 1024×1024 gate limits. I verified
this by running the program twice into two directories and comparing
sha256 hashes.
