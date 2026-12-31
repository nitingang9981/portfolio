---
title: "How I built Ask Nitin"
client: "Personal project"
year: "2026"
role: "Product & build"
tags: ["AI Agents", "Product Strategy", "Safety", "Evals"]
summary: "An agent on my homepage that answers questions about my work and shows where each answer came from."
featured: false
order: 5
---

## Problem

Hiring managers spend very little time on a portfolio. A static page can list AI work, but it can't show how I think about accuracy, safety or cost.

## Approach

I started with a requirements document and a clickable mock, then split the build into small steps that can each go live. I'm building it with Claude.

Accuracy comes first, because one invented claim about me would cost more than the agent gains. So every answer has to point to a public page, and when there's no source, the agent says so.

## Where it stands

The suggested questions use answers I approved in advance. Anything else goes through retrieval: a vector search finds the closest passages from my public pages, and a language model answers from those passages only.

Before an answer appears, code checks that every paragraph cites a passage and that every number and name in it is really there. If not, the agent says it can't find an answer. It runs on free services, so there's a daily limit on typed questions.

Next I'll publish how it scores on a fixed set of test questions.
