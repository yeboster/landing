---
title: Project name
description: One sentence on what it is and why it was worth building.
date: 2026-09-06
problem: One sentence. The trouble, in the reader's words.
approach: One sentence. What you built and the choice that mattered.
result: One sentence. What is possible now that was not before.
tags: [Rust, TypeScript]
draft: true
---

The filename must match the project's `slug` in `src/lib/projects-data.ts` — that is what
links the card to this page, and what makes the homepage "Case study" link appear.

Keep drafts as `draft: true` until every number and claim in them is one you can defend in
an interview. A thin case study is worse than no case study.

`problem`, `approach` and `result` sit at the top of the page for readers who skim. Give all
three or none. When you change a published case study in substance, add `updated: YYYY-MM-DD`
under `date`: it is what the sitemap and search engines are told.

## The problem

What was actually hard. Not what the product does — the constraint that made it
non-obvious. Name the pressure: a deadline, a legacy system, a cost, a rule you could not
break.

## How it works

The architecture decision worth explaining, and what it cost. Two or three layers is
plenty. Say why this shape and not the obvious alternative.

## What the design buys

Three bullets, each a consequence rather than a feature. "Rebuilds are a test" is a
consequence; "uses Kubernetes" is a feature.

## What I would change

The honest retrospective. This is the section readers trust most, because it is the one
that cannot be copied from a landing page.
