---
title: FocalLens - Understanding Narrative Perspectives
summary: "An LLM-powered interactive visual interface that helps literary scholars and writers analyze focalization: whose perspective a story is told through, and how that shifts across a narrative."

date: 2026-04-15
# external_link: https://arxiv.org/abs/2604.14456
tags:
  - Human-Computer Interaction
  - Narrative Visualization
  - Artificial Intelligence
  - Large Language Models
  - Digital Humanities
  - Interactive Visualization
---

I am grateful and very thankful to Prof. Naimul Hoque for his guidance and support on this project.

FocalLens is an interactive visual interface, powered by large language models, that visualizes a narrative through focalization: who sees or perceives the events in a story, and whether a character is presented through their inner thoughts (internal) or outward actions (external).

<!--more-->

Existing narrative visualizations mostly show character and location co-occurrences over a timeline. FocalLens explores perspective, a narrative component those tools leave implicit.

- **Formative study:** interviews with four literary scholars, grounded in narrative theory, to derive design requirements for visualizing focalization.
- **Interface:** a streamgraph-like timeline of focalization types and facets per character, navigable across paragraphs, scenes, and chapters, linked to a reading pane that highlights the source text, an explanation panel for each LLM-generated label, and a character–focalization relationship graph.
- **LLM annotation pipeline:** 10 LLMs compared on a custom dataset of 300 annotated paragraphs from four literary works.
- **User study:** 13 literary scholars compared FocalLens with Story Ribbons. FocalLens surfaced far more insights about perspective and narration (38 vs. 9) and writing style (9 vs. 0), while Story Ribbons surfaced more about plot structure and character interaction, suggesting the two tools are complementary.

Built with React, TypeScript, and D3.js.

[Try the live demo](https://focal-lens.github.io/) · [Read the arXiv paper](https://arxiv.org/abs/2604.14456)
