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

Every answer in this version was written in advance and links to the page it came from. The site won't publish if a quoted source no longer matches the page.

Next come live AI answers to typed questions. They'll need to pass a set of test questions first, and they'll run behind safety checks, visitor limits and a fixed monthly budget.
