---
title: Twig and cargo-gc
type: tool
topic: tech
tags: [git, developer-tools, storage, open-source, to-try]
kind: tool
why: saves disk space on a small-SSD machine, git worktrees and Rust builds up to 90-99% smaller
source: https://x.com/leostera/status/2126829623983972800
added: 2026-11-29
status: unread
---

## Summary
Two small dev tools by Leo (@leostera), made while fitting all his work on a 512GB MacBook Pro. **twig** (twig.leostera.dev) makes lightweight copy-on-write git worktrees that can be up to 99% smaller than regular worktrees. **cargo-gc** (cargo-gc.leostera.dev) adds `cargo gc build`, which keeps a Rust `./target` folder up to 90% smaller than plain cargo builds. Both work on macOS, Linux and Windows. Read with Social Reader; the two project sites didn't load from here.

## Raw
https://x.com/leostera/status/2126829623983972800?a=7HqFdUZfS357pzPQC4I&s=46

## Notes
- [[disk-cleanup-app]]: same problem, freeing disk space from dev caches
