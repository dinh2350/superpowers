# The Written Design, Section by Section

Part of superpowers:brainstorming. Fill `templates/design-doc.md` in this
order:

- **Summary:** about 120 words, the point first: what gets built, why,
  and the one thing to watch.
- **Overview:** a before-and-after diagram of what changes, with labeled
  arrows, in Mermaid. Draw only what the decision turns on. Skip it for a small
  change when a sentence says it faster.
- **Folder structure:** a tree of only the folders and files this
  touches, each marked new, changed, or removed, with a few words on what
  changes in it. Skip it when nothing is added, moved, or removed.
- **For your review:** Confirmed, My call, and what they decided. Each
  Confirmed and My call item links to its entry's heading under Evidence:
  the anchor is the heading in lowercase, punctuation dropped, spaces as
  hyphens (`#checkout-retries-twice`).
- **The design:**
  - intent and the why
  - goals, non-goals, anti-goals
  - constraints
  - approaches (above)
  - the parts of the how they decided, as they decided them
  - how it will be verified, for software: what your human partner will
    see working, in their terms (a few scenarios), and which of unit,
    integration, and end-to-end tests prove it. Plan on all three; drop
    one only with a line saying why it doesn't apply. A separate subagent
    writes the tests from this document, never from the code that
    implements it, so they check what was asked for and not what got built
  - what's left to the builder
- **Evidence:** one entry per finding: its name in plain words, the
  source (a link you opened, or the exact query or log filter with its
  date and result), and the sentence from it that supports the claim.
  Refer to evidence by name; never give it a code or number to look up.
