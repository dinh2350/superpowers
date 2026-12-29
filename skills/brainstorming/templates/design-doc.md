# {{Design name}}

**Status:** Waiting for your review · {{YYYY-MM-DD}}

## Summary

{{Four lines at most, about 120 words. Lead with the point: what gets built,
why, and the one thing to watch.}}

## Overview

**Before:** {{how it works today}}

```mermaid
flowchart LR
  a["{{Part A}}"] -->|"{{verb}}"| b["{{Part B}}"]
  b -->|"{{verb}}"| c["{{Part C}}"]
```

**After:** {{what is added or removed}}

```mermaid
flowchart LR
  a["{{Part A}}"] -->|"{{verb}}"| b["{{Part B}}"]
  b -->|"{{verb}}"| n["{{New part}} (new)"]
  n -->|"{{verb}}"| c["{{Part C}}"]
```

## Folder structure

```text
{{project-root}}/
├── {{folder}}/
│   ├── {{existing-file.ext}}   [changed] {{what changes in it}}
│   └── {{new-file.ext}}        [new] {{what it is for}}
└── {{removed-file.ext}}        [removed] {{why it goes}}
```

{{Anything left untouched on purpose, if that is not obvious}}

## For your review

### Confirmed

- {{A fact you found}} ([{{source name}}](#{{anchor-of-its-evidence-heading}}))

### My call

- {{A small, easy-to-undo choice you made, and why}} ([{{source name}}](#{{anchor-of-its-evidence-heading}}))

### You decided

- {{A choice your human partner made, in their words}}

## The design

### Intent and why

{{What they want and why, in their terms.}}

### Goals

- {{Goal}}

### Non-goals

- {{Non-goal}}

### Anti-goals

- {{What would make this a failure even if it technically works}}

### Constraints

- {{Constraint}}

### Approaches

| Approach | Trades off | Chosen |
| --- | --- | --- |
| {{Approach}} | {{Trade-off}} | {{Yes, because… / No}} |

### How it gets made

- {{A decision, as they decided it. Mark yours as "my call".}}

### How it will be verified

- {{Scenario in their terms: what they will see working}}

{{Which of unit, integration, and end-to-end tests prove it; a line on why if
one doesn't apply.}}

### Left to the builder

- {{What the builder may decide}}

## Evidence

### {{The finding, in plain words}}

{{Source: a link you opened, or the exact read-only query or log filter}} · {{date}}

> {{The sentence from the source that supports it, or what the query returned}}
