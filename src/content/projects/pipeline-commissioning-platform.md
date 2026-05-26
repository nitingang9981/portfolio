---
title: "Self-Serve Pipeline Platform"
client: "Pennymac"
year: "2026"
role: "Senior Technical Product Manager"
tags: ["Data Platform", "AWS", "Snowflake", "Developer Tools"]
summary: "Designed and shipped a self-serve data pipeline commissioning platform that eliminated engineering bottlenecks and reduced delivery from 2+ sprints to near real-time."
featured: true
order: 1
metrics:
  - { value: "~0 sprints", label: "Pipeline delivery time (was 2+)" }
  - { value: "99.9%", label: "Uptime SLA on core API" }
  - { value: "50K+", label: "Daily requests served" }
  - { value: "0 tickets", label: "Engineering bottleneck eliminated" }
---

## Problem

Internal teams at Pennymac needed new data pipelines to connect sources — S3 buckets, REST APIs, databases, EventBridge, SQS — to downstream sinks like Snowflake and Kinesis. Every request went through a queue. Delivery took 2+ sprints, and engineering was the bottleneck for work that shouldn't have required them.

## Approach

I owned the product strategy and roadmap for a self-serve commissioning platform that let internal teams define, configure, and launch pipelines themselves. I worked closely with engineering to define the source/sink abstraction layer, wrote the PRD establishing supported connectors and the UX for configuration, and drove alignment across data engineering, platform, and business stakeholder teams.

Key decisions I drove: standardized connector interface regardless of source type, opinionated defaults to reduce configuration errors, and an observability layer built in from day one rather than bolted on later.

## Outcome

- Pipeline delivery time dropped from **2+ sprints to near real-time**
- Engineering bottleneck eliminated — internal teams self-serve without opening a ticket
- Platform sustains **99.9% uptime SLA** serving 50K+ daily requests across enterprise systems
- Adopted by marketing, lead gen, and CRM teams within the first quarter of launch
