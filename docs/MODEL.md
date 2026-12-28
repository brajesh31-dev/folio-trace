# Boolean evidence model

A record is an explicit node with a unique short identifier, textual title and description, and a type. A source node represents an imagined evidence token whose presence is directly chosen. A note is a derived assertion; a draft label is an imagined exhibition text supported through other nodes. A note or label includes groups of dependency identifiers. Each group is a nonempty conjunction. The list of groups is a disjunction. The graph is directed from derived record to dependency.

The validator rejects duplicate node IDs, unknown dependencies, empty groups, duplicate entries within a group, forbidden label dependencies, source dependencies and cycles. It walks the full graph using visiting/visited sets before evaluating user state. Identifiers use lowercase ASCII letters, digits and hyphens. This toy model forbids dependence on a label so the display's draft output cannot become its own evidence; notes may depend on other notes and sources.

## Compute support

Source support is true if and only if the source is not in the disabled list. A group's support is true if every dependency is supported. A derived record is supported if any group is supported. Memoizing node evaluation means repeated references are evaluated consistently without recomputing the subgraph. No weights, numeric confidence or probabilities are used. For fixed input bits the result is deterministic and independent of record order.

A supported source produces a one-node path. For each successful group of a derived record, prepend that record to every supported dependency path, preserving display order and deduplicating identical paths. The receipt lists component chains, not minimal evidence sets; do not interpret each individual path as alone sufficient for a label. The adjacent graph lists all conjunction members to clarify this difference. If a record has no successful group, it has no supported chains. Missing-source text follows unsupported members of incomplete groups recursively; it is not an exhaustive repair plan or a ranking of important artifacts. A successful nested note may itself have an unsuccessful alternative; inspect that note's row to see it.

In the harbour dossier, let A denote print present, B envelope, C log and D map. The comparison is A AND D. Location is (B AND C) OR comparison. Caption is A AND location. The remaining labels are A AND B AND C, and comparison. With all four present the caption has paths through each successful group of location. With B absent, three unique component chains remain: caption→print; caption→location→comparison→print; caption→location→comparison→map. Storage trail fails while the caption and motif remain supported. With A absent, the location note may still survive B AND C, but the caption requires A, so it cannot survive.

## State and impact

State consists of an array of disabled source IDs and a previous array for single-level undo. Toggling a source returns a new snapshot. Undo restores precisely the previous array and discards undo history. Reset reinstates all sources and clears history. The selected dossier starts from a fresh snapshot. Search and display filters are not stored in model state and do not affect support. No browser storage is used.

Baseline evaluates the same graph with every source present, then compares each current draft label's Boolean value. The impact count reports labels that differ; it does not count path losses when a label retains another support route. The trace view can expose such a surviving route. The baseline is simply one hypothetical input, not a museum's verified record.

## Test oracle

For each dossier, the independent unit test explicitly enumerates sixteen binary input masks and specifies three Boolean formulas directly, for a total of 144 label outcomes. The expected result does not invoke the production evaluator or use its node traversal function. Each reported chain must begin at the selected record, end at an enabled source and contain no repeated identifiers. Additional tests cover exact nested paths, unavailable sources, malformed graphs, cycle rejection, undo, baseline impact, order independence and filters. This verifies implementation behavior for the toy examples, not any factual history.
