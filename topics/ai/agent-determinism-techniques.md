---
title: Agent determinism techniques
type: link
topic: ai
tags: [agents, testing, claude-code, reference]
kind: advice
why: a concrete list of techniques that make agents reliable by pushing their judgment into code you own
source: https://x.com/poteto/status/2130046873268334977
added: 2026-12-08
status: unread
---

## Summary
Lauren (@poteto) says "software factory" has become a meaningless term and lists concrete techniques from her AI Engineer talk (https://www.youtube.com/watch?v=O_zcc6Xl12g) that improve outcomes with agents. Most of them turn agent judgment into deterministic checks, so results are predictable, cheaper in tokens and not tied to any vendor. Only the small part that truly needs judgment goes into rules or skills, and that part should be eval-ed.

1. Codebase shape: type systems that make illegal states unrepresentable, deep modules and clear boundaries, codemods that edit the syntax tree, deleting dead code so agents can't copy old patterns.
2. Static analysis: type checking, custom lint rules, formatters, import-boundary and dependency checks, unused-export detection.
3. Testing: integration and end-to-end over unit tests, snapshot and golden tests, property-based tests and fuzzing, model-based and differential tests, mutation testing.
4. Formal methods: TLA+ model checking, Lean or Coq, Z3 and design by contract.
5. Runtime: assertions and invariants, deterministic simulation testing, record and replay, tracing, feature flags, canary releases.
6. Feedback loop: CI gates, hermetic builds, sandboxes, fast test loops, evals.
7. Agent judgment: rules, skills, prompts and code review, only for what no tool above can decide.

![meme](./agent-determinism-techniques.png)

Her follow-up image: the "always has been" astronaut meme, one astronaut looking at Earth saying "wait 'software factory' is just good software engineering?" while the other points a gun at him.

## Raw
https://x.com/poteto/status/2130046873268334977?a=IjMoZaYRwJeryhpPlGg&s=46

## Notes
- [[agents-md-eval-trim]]: someone running her audit prompt, prose rules turned into lint, hooks and tests
- [[agent-mistakes-to-checks]]: same idea, a repeated mistake becomes a check in code
- [[ai-native-enterprise-traits]]: another checklist, 80% deterministic code and 20% model
