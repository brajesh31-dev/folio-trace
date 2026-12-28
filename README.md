# Folio Trace

![Original illustration of a fictional photographic folio](site/folio.svg)

**A photographic exhibition evidence desk.** Folio Trace is an independent educational workshop where every invented label has an inspectable chain of dependencies. Open a dossier, put a source aside, and observe why a derived note or draft label remains supported or no longer has a complete evidence group. The model uses Boolean logic; it does not determine whether any actual historical claim is true.

## Contents

- [Run it](#run-it)
- [Explore a dossier](#explore-a-dossier)
- [Model and provenance](#model-and-provenance)
- [Quality and operations](#quality-and-operations)

## Run it

No runtime packages, credentials or network APIs are needed. Serve the site directory using a local HTTP server and open its address. Node 20+ is needed only for the tests.

```sh
npm test
python3 -m http.server 8080 --directory site
```

Visit http://localhost:8080/. Direct file opening does not work because catalogue loading uses an HTTP request. An existing supported Chromium and test-only Playwright are required for browser QA; see [testing](docs/TESTING.md).

## Explore a dossier

Select one of three fictional photographic exhibitions: A harbour in paper, Thread & tools or A winter garden. Each contains four source records, two or three intermediate notes and three draft labels. The source drawer begins with each source available. Uncheck an item to set it aside; this is a hypothetical presence/absence switch, not a collection update. Every evidence-note card displays its complete or incomplete groups. Choose a draft label to trace every supported route to a source, or inspect the empty-path message when no group survives.

An AND group requires all listed inputs. An OR alternative permits a different group to be used instead. For example, the harbour location association can draw from an envelope-and-ledger pair, or the feature comparison derived from a print and sketch. Temporarily remove the envelope: the storage-trail label loses support but the location association can still travel the alternative route. Remove the contact print instead: all three draft labels lose support. These are model consequences, not actual historical findings.

The summary counts present sources, supported labels and labels whose support changed from the all-present baseline. The text index supports filtering source, note or label, Boolean state and case-insensitive fictional terms. These filters do not modify the graph. Undo restores one source change; Restore all resets the chosen dossier. Changing the dossier discards the previous one. No choices persist after refresh, and no input is transmitted.

## Model and provenance

```text
source presence bits --> validated acyclic graph
                              |
                         evaluate groups
                  /           |            \
               notes       labels     path receipts
                              |
                     baseline impact count
```

The [model reference](docs/MODEL.md) walks through group evaluation, nesting, trace semantics, missing inputs and the independent test oracle. The [data provenance guide](docs/PROVENANCE.md) documents every scenario and its fictional nature.

The public [Europeana Space Hack Your Photo Heritage programme](https://www.europeana-space.eu/hackathons/photography/the-hackathon-programme/) (2016) describes a photographic-heritage event that encouraged new digital experiences using archival imagery. Its broad domain inspired this independent project, which is not an entry, award result, affiliation, endorsement or implementation of event submission criteria. No participant code, assets, dataset or photographs are used. Conceptually, [W3C PROV Overview](https://www.w3.org/TR/prov-overview/) motivates the idea of documenting a thing and its derivation. Folio Trace's small proprietary-independent Boolean format is not PROV-compliant, truth scoring, historical research, authentication, rights clearance or valuation. All descriptions and the illustration are original and invented.

## Quality and operations

- [Testing and Pages deployment gate](docs/TESTING.md)
- [Accessibility and limitations](docs/ACCESSIBILITY.md)
- [Security and privacy](SECURITY.md)
- [Contribution process](CONTRIBUTING.md)
- [Support](SUPPORT.md)
- [Source-preview rights notice](NOTICE.md)

The browser adapter is distinct from the pure model; the same evaluated graph drives all visible summaries. The source preview has no active release or registry workflow and confers no reuse license.
