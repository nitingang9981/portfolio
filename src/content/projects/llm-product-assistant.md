---
title: "LLM Product Assistant"
client: "Pennymac"
year: "2026"
role: "Senior Technical Product Manager"
tags: ["AI", "LLM", "Internal Tools", "Agentic Workflows"]
summary: "Prototyped and shipped an LLM-powered assistant for PMs, POs, and analysts — automating recurring workflows and freeing 40+ hours per week of cross-team capacity."
featured: false
order: 4
metrics:
  - { value: "40+ hrs", label: "Per week recovered across teams" }
  - { value: "3", label: "Functions in pilot (PM, PO, Analyst)" }
  - { value: "5", label: "Recurring workflows automated in MVP" }
  - { value: "Q1", label: "Adopted within first quarter of pilot" }
---

## Problem

Product managers, product owners, and analysts at Pennymac spent significant time every week on repeatable, low-leverage work: drafting status updates, summarizing sprint outcomes, parsing data requests, and answering recurring questions about roadmap state. The work was necessary but not differentiated.

## Approach

I identified the highest-frequency recurring tasks through a structured audit across PM, PO, and analyst workflows — cataloging what was being done, how often, and how much cognitive load it actually required. From that list, I scoped an MVP around the top five automation candidates.

I prototyped an LLM-powered agent web app that could ingest context about the current roadmap, sprint state, and team documentation, then respond to natural-language queries and generate first drafts for recurring artifacts. I owned the product spec, ran the pilot with three teams, and iterated on the prompt architecture based on output quality feedback.

## Outcome

- **40+ hours per week** of cross-team capacity recovered — time now redirected to higher-leverage product work
- Adopted across PM, PO, and analyst functions within the pilot quarter
- Informed the company's broader AI-tooling strategy; findings presented to senior leadership as part of the Top 5 AI Adopter recognition
- Established a pattern for agentic workflow design now applied to other internal tooling initiatives
