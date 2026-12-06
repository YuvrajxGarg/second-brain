---
title: Open model agent stack
type: link
topic: ai
tags: [agents, llm, open-source, workflow]
kind: tool
why: an all open-source coding agent setup that logs every trace so it can be distilled into a model later
source: https://x.com/art_zucker/status/2128467099198935489
added: 2026-12-05
status: unread
---

## Summary
Arthur Zucker (@art_zucker) says he now uses only open models for agent work and lists his stack: huggingface/funes saves every agent trace to a private Hugging Face dataset, so his work (failures included) can be distilled into a model later; herdrdev/herdr manages his different sessions; earendil-works/pi is his main agent harness. His take: models may not get much better, but the tools around them are. Repos: https://github.com/huggingface/funes, https://github.com/herdrdev/herdr, https://github.com/earendil-works/pi. Text-only post; the repos weren't opened.

## Raw
https://x.com/art_zucker/status/2128467099198935489?a=KkWs00JLTcDOIrGl2G8&s=46

## Notes
- [[colab-glm-launcher]]: another way to run open models behind coding agents
- [[agent-config-sync-setup]]: managing several agent harnesses and sessions
- [[easel-artifacts-app]]: agent tools not tied to one model
