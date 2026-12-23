# Classification Project

A repository for an open experiment in model-theoretic classification and theory building, with or without the help of AI.

This is the initial repository. The subproject pages describe proposed directions; no research results, completed reviews, or active work assignments are recorded yet.

## Project statement

Model-theoretic classification aims to classify all complete first-order theories up to bi-interpretability, i.e. in a language-independent manner. This is, of course, an infinite goal, which historically involves many things: isolating dividing lines (stability, simplicity, NIP, NTP₂, NSOPₙ, etc.) and other invariants, and developing structure on the positive side and non-structure on the negative side; studying the geometry, algebra and combinatorics of definable sets, with connections to algebra, matroids, extremal combinatorics, etc.; and studying various preorders weaker than interpretability, such as the trace definability preorder.

With the public release of the latest LLM models, proof search appears to us largely a computationally solved problem, and generating proofs for well-recorded problems using LLMs is detached from expertise or insight. Hence the choice of directions and problems to focus on going forward becomes particularly important.

The aim of this experiment is to systematically pursue the classification project and theory building in this new situation, hopefully as a community of researchers, with or without the help of AI.

The project will involve obtaining raw data—AI-generated proofs and examples—and gradually developing human understanding, in terms of carefully human-written and readable papers explaining the uncovered landscape and particular results or invariants of significance. We also hope to experiment with new formats of mathematical exploration and communication.

We welcome different levels of engagement in the project, including automated proof search, but especially developing human understanding. This can involve digestion and human presentation of particular significant results, ideas for directions, approaches and subproblems, and discussion of work in progress.

## Curators

- Artem Chernikov
- Nick Ramsey
- More to be added.

## Subprojects

Initial proposed subprojects:

- [Dividing lines: definitions and examples](subprojects/dividing-lines.md)
- [Structural consequences of dividing-line assumptions](subprojects/structural-consequences.md)
- [Examples of definable geometries](subprojects/definable-geometries.md)
- [Geometric explanations of selected arguments](subprojects/geometric-explanations.md)
- [Comparisons between theories](subprojects/comparisons-between-theories.md)
- [Questions on trace definability](subprojects/trace-definability.md)

## Contributing

Use [Issues](https://github.com/archernikov/ClassificationProject/issues) for questions, corrections, proposals, and notes on work in progress. Use [pull requests](https://github.com/archernikov/ClassificationProject/pulls) to add or revise arguments, examples, references, and expository notes. Broader mathematical conversations can take place in [Discussions](https://github.com/archernikov/ClassificationProject/discussions).

Read [CONTRIBUTING.md](CONTRIBUTING.md) for the conventions on sources, use of AI, checking, attribution, and coordination. The [entry template](entries/ENTRY_TEMPLATE.md) can be used for new research notes. Email contact details are forthcoming.

## Organization

```text
subprojects/     Individual subprojects and research questions
entries/         Individual questions, arguments, and examples
expositions/     Papers and expository notes
website/         Static introduction and repository index
.github/         Issue and pull request templates
```

Curators can assign stable entry identifiers such as `OC-0001` as material is added. Review status is recorded separately from presentation: inclusion in the repository does not itself certify an argument, novelty, or publication priority.

Reuse terms have not yet been selected; no license is included at present.

The `website/` directory contains the source for the introductory website. Research material is maintained in the Markdown files above; the website links to those files.
