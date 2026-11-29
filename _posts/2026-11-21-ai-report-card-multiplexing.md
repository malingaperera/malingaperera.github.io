---
layout: post
title: "AI Report Card: Check How Ready Your Team Is for AI Multiplexing"
date: 2026-11-21
description: A 17-question yes/no report card that scores how ready an engineering team is to run many AI agents in parallel across development, code review and operations, with a grade and why each area matters.
tags: ai agents llm software-engineering code-review devops sre
categories:
  - artificial intelligence
giscus_comments: false
published: true
---

<link rel="stylesheet" href="{{ '/assets/css/ai-report-card.css' | relative_url | bust_file_cache }}">

Most teams now use AI to write code. The next step is **AI multiplexing**: one engineer running many agents at once. One agent fixes a bug, another writes tests, a third reviews a change request (CR), and a fourth investigates last night's alert. The engineer's attention is the single channel all of that work has to share.

True multiplexing depends on the engineer spending their time deciding what the agents should do, not babysitting them. Agents that need constant steering won't get you to true AI multiplexing. And if the quality of the work drops, multiplexing does you more harm than good.

Multiplexing doesn't fail because the agents can't write code. It fails because the team around them isn't ready. Agents read stale docs, every laptop runs a different setup, nobody can review 40 CRs a day, and one tricked agent can leak a secret. **AI amplifies whatever a team already is.** The 2025 DORA report found the same: AI adoption raised delivery throughput and raised instability with it.

This report card checks the four things a team needs before adding more agents makes it faster rather than more fragile. It's 17 yes/no questions across four sections. Each section is worth 25 points, split evenly across its questions, for a total of 100. Have a go and see what your team scores.

> **Just want your score?** [Jump straight to the report card ↓](#report-card)

## How to answer honestly

**Only answer "yes" if it's true all the time, whoever is doing the work and whatever kind of work it is.** A wiki page, a prompt or "we usually do that" is a "no".

This is the one rule that ties all 17 questions together. When I researched what separates basic setups from best practice, it was rarely which tool a team used. It was whether the rule lived in the environment or only in someone's head, personal setup or prompt. Agents don't reliably follow prose. They do hit walls.

Two questions are marked **frontier**: 3.4 and 4.5. They describe where leading teams are heading, and few teams can say yes to them today. A "no" on those is normal for now.

## The report card

<div class="arc" id="report-card">
<h4>AI multiplexing report card</h4>
<p class="arc-intro">Click Yes or No for each question. Click again to clear an answer. Your answers are saved in this browser only.</p>
<p class="arc-intro"><button type="button" id="arcReset" class="arc-reset">Clear all answers</button></p>

<div class="arc-sec" id="rc-1" data-name="1. Knowledge base" data-why="why-1">
  <div class="arc-sec-head"><h5>1. Knowledge base: can every agent find the truth, and is it still true?</h5><span class="arc-sec-meta"><b>0 / 25</b> · <a href="#why-1">Why it matters</a></span></div>

  <div class="arc-q" data-q="1.1">
    <div><p class="arc-qtext"><span class="arc-num">1.1</span>Do you have a short, hand-written agent entry file committed to all the main repos?</p>
    <p class="arc-hint">Yes means: an AGENTS.md (or CLAUDE.md pointing to it) under about 200 lines, holding what the code can't tell an agent, and linking to deeper docs versioned in the repo.</p></div>
    <div class="arc-yn" role="group" aria-label="Question 1.1"><button type="button" data-v="1" aria-pressed="false">Yes</button><button type="button" data-v="0" aria-pressed="false">No</button></div>
  </div>
  <div class="arc-q" data-q="1.2">
    <div><p class="arc-qtext"><span class="arc-num">1.2</span>Can your dev, review and ops agents all reach the same knowledge?</p>
    <p class="arc-hint">Yes means: repo docs plus whatever else you've decided is relevant (such as runbooks, incident history and tickets), reachable through a list of approved MCP servers, skills or CLIs, so every agent sees the same sources.</p></div>
    <div class="arc-yn" role="group" aria-label="Question 1.2"><button type="button" data-v="1" aria-pressed="false">Yes</button><button type="button" data-v="0" aria-pressed="false">No</button></div>
  </div>
  <div class="arc-q" data-q="1.3">
    <div><p class="arc-qtext"><span class="arc-num">1.3</span>When code changes documented behaviour, does the doc update ship with it?</p>
    <p class="arc-hint">Yes means: the doc change is in the same CR (or a follow-up agent CR within a day), and missing doc changes are flagged or drafted automatically, not left to memory.</p></div>
    <div class="arc-yn" role="group" aria-label="Question 1.3"><button type="button" data-v="1" aria-pressed="false">Yes</button><button type="button" data-v="0" aria-pressed="false">No</button></div>
  </div>
  <div class="arc-q" data-q="1.4">
    <div><p class="arc-qtext"><span class="arc-num">1.4</span>Do you validate your knowledge base for drift and retrieval relevance?</p>
    <p class="arc-hint">Yes means: CI fails on dead links, missing files and documented commands that no longer run; a scheduled agent opens doc fix-up CRs for a human to approve; and you've measured on your own tasks that agents find and use the right context (pass rate, tokens and time, with and without it), re-checked after every model change.</p></div>
    <div class="arc-yn" role="group" aria-label="Question 1.4"><button type="button" data-v="1" aria-pressed="false">Yes</button><button type="button" data-v="0" aria-pressed="false">No</button></div>
  </div>
</div>

<div class="arc-sec" id="rc-2" data-name="2. Team AI setup" data-why="why-2">
  <div class="arc-sec-head"><h5>2. Team AI setup: can a new engineer run the team's agents, many at once, soon after onboarding?</h5><span class="arc-sec-meta"><b>0 / 25</b> · <a href="#why-2">Why it matters</a></span></div>

  <div class="arc-q" data-q="2.1">
    <div><p class="arc-qtext"><span class="arc-num">2.1</span>Is everything in your agent setup code?</p>
    <p class="arc-hint">Yes means: instructions, guardrails (permissions, hooks, sandbox and network rules), MCP servers, skills, the agent tool version and allowed models are committed to the repo or pushed centrally (for example a pinned team plugin enforced by managed settings), not configured by hand.</p></div>
    <div class="arc-yn" role="group" aria-label="Question 2.1"><button type="button" data-v="1" aria-pressed="false">Yes</button><button type="button" data-v="0" aria-pressed="false">No</button></div>
  </div>
  <div class="arc-q" data-q="2.2">
    <div><p class="arc-qtext"><span class="arc-num">2.2</span>Can a new engineer go from code clone to a working agent in 15 minutes?</p>
    <p class="arc-hint">Yes means: one bootstrap command that ends with a check that the config actually loaded (version, plugins, model, MCP servers) matches the team's.</p></div>
    <div class="arc-yn" role="group" aria-label="Question 2.2"><button type="button" data-v="1" aria-pressed="false">Yes</button><button type="button" data-v="0" aria-pressed="false">No</button></div>
  </div>
  <div class="arc-q" data-q="2.3">
    <div><p class="arc-qtext"><span class="arc-num">2.3</span>Do you have a golden test task that proves a new setup is correct?</p>
    <p class="arc-hint">Yes means: the new setup takes a known ticket and raises a CR, and a specific reviewer evaluates it against the expected result to confirm the setup works like everyone else's.</p></div>
    <div class="arc-yn" role="group" aria-label="Question 2.3"><button type="button" data-v="1" aria-pressed="false">Yes</button><button type="button" data-v="0" aria-pressed="false">No</button></div>
  </div>
</div>

<div class="arc-sec" id="rc-3" data-name="3. Code review" data-why="why-3">
  <div class="arc-sec-head"><h5>3. Code review: does every CR get a reviewer in minutes, and a human only where it matters?</h5><span class="arc-sec-meta"><b>0 / 25</b> · <a href="#why-3">Why it matters</a></span></div>

  <div class="arc-q" data-q="3.1">
    <div><p class="arc-qtext"><span class="arc-num">3.1</span>Does every CR get an AI review?</p>
    <p class="arc-hint">Yes means: AI review is triggered by policy on every CR, not by personal choice.</p></div>
    <div class="arc-yn" role="group" aria-label="Question 3.1"><button type="button" data-v="1" aria-pressed="false">Yes</button><button type="button" data-v="0" aria-pressed="false">No</button></div>
  </div>
  <div class="arc-q" data-q="3.2">
    <div><p class="arc-qtext"><span class="arc-num">3.2</span>Are your review rules written down?</p>
    <p class="arc-hint">Yes means: a written set of rules runs on every CR, and any change to the rules needs human approval. General rules can live centrally and package-specific rules inside the package.</p></div>
    <div class="arc-yn" role="group" aria-label="Question 3.2"><button type="button" data-v="1" aria-pressed="false">Yes</button><button type="button" data-v="0" aria-pressed="false">No</button></div>
  </div>
  <div class="arc-q" data-q="3.3">
    <div><p class="arc-qtext"><span class="arc-num">3.3</span>Do you track a confidence score for your AI reviewer, and auto-merge some CRs based on it?</p>
    <p class="arc-hint">Yes means: the reviewer ran in comment-only mode and was measured against human reviewers before going solo; you track findings fixed, false positives and agreement with humans as a confidence score per package; at least one package or small set of CRs already merges after AI review alone; and you widen auto-merge as confidence grows.</p></div>
    <div class="arc-yn" role="group" aria-label="Question 3.3"><button type="button" data-v="1" aria-pressed="false">Yes</button><button type="button" data-v="0" aria-pressed="false">No</button></div>
  </div>
  <div class="arc-q" data-q="3.4">
    <div><p class="arc-qtext"><span class="arc-num">3.4</span>Are most of your CRs merged automatically, without human review?<span class="arc-tag">frontier</span></p>
    <p class="arc-hint">Yes means: more than half of your CRs merge on AI review and green checks alone, while risky changes (auth, payments, migrations, infrastructure) still go to a human.</p></div>
    <div class="arc-yn" role="group" aria-label="Question 3.4"><button type="button" data-v="1" aria-pressed="false">Yes</button><button type="button" data-v="0" aria-pressed="false">No</button></div>
  </div>
</div>

<div class="arc-sec" id="rc-4" data-name="4. Operations" data-why="why-4">
  <div class="arc-sec-head"><h5>4. Operations: does an agent pick up every ticket first, and act alone only where it has earned it?</h5><span class="arc-sec-meta"><b>0 / 25</b> · <a href="#why-4">Why it matters</a></span></div>

  <div class="arc-q" data-q="4.1">
    <div><p class="arc-qtext"><span class="arc-num">4.1</span>Does every alert and ticket get an AI first pass within minutes?</p>
    <p class="arc-hint">Yes means: impact, recent changes, related past incidents and hypotheses with linked evidence (or an honest "inconclusive"), within about 5 minutes on a vendor platform or 15 for your own build.</p></div>
    <div class="arc-yn" role="group" aria-label="Question 4.1"><button type="button" data-v="1" aria-pressed="false">Yes</button><button type="button" data-v="0" aria-pressed="false">No</button></div>
  </div>
  <div class="arc-q" data-q="4.2">
    <div><p class="arc-qtext"><span class="arc-num">4.2</span>Can the agent see your telemetry through its own read-only identity?</p>
    <p class="arc-hint">Yes means: logs, metrics, traces, deploy history and past incidents through API or MCP, using an identity with no write tools and no raw-query access that could write.</p></div>
    <div class="arc-yn" role="group" aria-label="Question 4.2"><button type="button" data-v="1" aria-pressed="false">Yes</button><button type="button" data-v="0" aria-pressed="false">No</button></div>
  </div>
  <div class="arc-q" data-q="4.3">
    <div><p class="arc-qtext"><span class="arc-num">4.3</span>Do your most common alerts have executable runbooks?</p>
    <p class="arc-hint">Yes means: the alert and ticket types that make up most of your volume have version-controlled runbooks with a runnable action, a success check and a rollback.</p></div>
    <div class="arc-yn" role="group" aria-label="Question 4.3"><button type="button" data-v="1" aria-pressed="false">Yes</button><button type="button" data-v="0" aria-pressed="false">No</button></div>
  </div>
  <div class="arc-q" data-q="4.4">
    <div><p class="arc-qtext"><span class="arc-num">4.4</span>Is autonomy earned per issue type, and enforced in code?</p>
    <p class="arc-hint">Yes means: an issue type runs alone only after shadow mode proved it accurate, default modes are checked so nothing starts autonomous by accident, and approval for irreversible actions is enforced by access controls, not prompts.</p></div>
    <div class="arc-yn" role="group" aria-label="Question 4.4"><button type="button" data-v="1" aria-pressed="false">Yes</button><button type="button" data-v="0" aria-pressed="false">No</button></div>
  </div>
  <div class="arc-q" data-q="4.5">
    <div><p class="arc-qtext"><span class="arc-num">4.5</span>Does every incident make the agent better, and can you prove it?<span class="arc-tag">frontier</span></p>
    <p class="arc-hint">Yes means: every postmortem produces a runbook update and a replay test case, and you track auto-resolve rate, override rate and human-graded root-cause accuracy per issue type.</p></div>
    <div class="arc-yn" role="group" aria-label="Question 4.5"><button type="button" data-v="1" aria-pressed="false">Yes</button><button type="button" data-v="0" aria-pressed="false">No</button></div>
  </div>
</div>

<div class="arc-results" aria-live="polite">
  <div class="arc-score">
    <div class="arc-grade g-f" id="arcGrade">F</div>
    <div>
      <p class="arc-total" id="arcTotal">0 <small>/ 100 points</small></p>
      <p class="arc-label" id="arcLabel">Failing</p>
      <p class="arc-desc" id="arcDesc"></p>
    </div>
  </div>
  <div class="arc-bars" id="arcBars"></div>
  <p class="arc-next" id="arcNext"></p>
  <p class="arc-note" id="arcAnswered"></p>
</div>
</div>

<script src="{{ '/assets/js/ai-report-card.js' | relative_url | bust_file_cache }}"></script>

The sections build on each other, so if two sections tie for weakest, fix the earlier one first. Agents with a bad knowledge base produce bad work faster, and no review process can keep up with that.

## Why each section is a make-or-break point

### 1. Knowledge base {#why-1}

How much a team gets out of AI depends mostly on what its agents can see as context, so a high-quality knowledge base makes or breaks every team's AI journey. Today developers spend a large part of their time typing general context into prompts, context that should come from the knowledge base instead.

<p class="arc-back"><a href="#rc-1">↑ Back to the Section 1 questions</a></p>

### 2. Team AI setup {#why-2}

Different developers get different results from the same agents because they don't share the same context and setup. Getting to a setup that reliably gives the expected quality takes a lot of effort, and a ready knowledge base is a big part of it.

<p class="arc-back"><a href="#rc-2">↑ Back to the Section 2 questions</a></p>

### 3. Code review {#why-3}

Early in AI adoption, coding became AI-assisted but code review stayed a human gate, which made sense for the models of the time. Models are now much better, and with many CRs a day human review has become the bottleneck, with each CR getting less attention: when Rootly measured its own repos, **90.5% of CRs had no human review comment**. The sooner humans can safely step out of routine reviews, the higher the velocity a team can reach.

<p class="arc-back"><a href="#rc-3">↑ Back to the Section 3 questions</a></p>

### 4. Operations {#why-4}

Humans are sleepy at 3am; AI agents are just as effective at any hour of the day. Most auto-cut tickets already have specific runbooks an agent can follow, and early trials show great results.

<p class="arc-back"><a href="#rc-4">↑ Back to the Section 4 questions</a></p>
