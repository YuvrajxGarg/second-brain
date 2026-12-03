---
title: SSH post-quantum check
type: link
topic: tech
tags: [security, ssh, server, terminal]
kind: technique
why: one command to check my servers' SSH connections are post-quantum safe
source: https://x.com/levelsio/status/2128543707595153603
added: 2026-12-03
status: unread
---

## Summary
@levelsio's one-liner to check whether an SSH connection uses post-quantum key exchange:

```
ssh -v -p <port> user@<server> exit 2>&1 | grep 'kex: algorithm'
```

If it prints `mlkem768x25519-sha256`, you're good: ML-KEM (the post-quantum method, size 768) combined with x25519 (the classic method), mixed with sha256. If not, ask your coding agent to make the server post-quantum safe. Quotes his post saying his own servers are now post-quantum safe.

![screenshot](./ssh-post-quantum-check.jpg)

Image: a dark terminal running the command, showing `debug1: kex: algorithm: mlkem768x25519-sha256` followed by the usual host-authenticity prompt (host and fingerprint blanked out).

## Raw
https://x.com/levelsio/status/2128543707595153603?a=gq5YLPyzBSU7kvVMbmw&s=20

## Notes
- [[agent-secret-swap-proxy]]: also about keeping servers and keys safe
- [[vibe-coded-app-security]]: security checklist for my own apps
