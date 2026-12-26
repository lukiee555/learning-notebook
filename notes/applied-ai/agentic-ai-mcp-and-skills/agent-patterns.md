---
title: Agent Patterns
summary: When one LLM call is enough, when to use a fixed workflow, and when to let the model run the show. Sample note made from a link.
tags: Sample note, Workflows, Agents, Tool design
link: https://www.anthropic.com/engineering/building-effective-agents
order: 1
added: 2026-12-27
updated: 2026-12-27
---

![Agent patterns: from one call to workflows to agents, the five workflow patterns as small diagrams, the agent loop, tool design rules and how to choose](images/agent-patterns-quick-revision.webp "Quick revision")

## Quick Revision

- **Workflow:** your code decides the path. **Agent:** the model decides the next step and which tool to use.
- Start with one good LLM call plus retrieval and examples. Add steps only when a measured result gets better.
- Every extra step costs time and money. You buy accuracy or flexibility with them.
- Five workflow patterns: prompt chaining, routing, parallelization, orchestrator-workers, evaluator-optimizer.
- An agent is a model using tools in a loop. Real results from the tools tell it how it is doing.
- An agent needs a stopping limit, a sandbox, guardrails, and points where a person can step in.
- Spend as much care on tool names, descriptions and inputs as on the prompt.

## The building block

Every pattern starts from one LLM call that has:

- **Retrieval:** it can look things up.
- **Tools:** it can act, through a clear and documented interface. MCP is one standard way to connect them.
- **Memory:** it can keep what matters for later.

## Five workflow patterns

| Pattern | How it works | Use when | Example |
|---|---|---|---|
| Prompt chaining | Each call works on the last one's output, with checks in code between them | The steps are fixed and known | Outline, check it, write the document |
| Routing | Classify the input, send it to a specialised prompt | Inputs fall into clear groups | Refund, technical and general questions; easy ones go to a cheaper model |
| Parallelization | Calls run together and code joins the results: split the work (sectioning) or repeat it (voting) | Parts are independent, or you want several opinions | One call answers while another screens for unsafe content |
| Orchestrator-workers | One model splits the task, workers do the parts, it joins them | You cannot know the parts in advance | A code change across many files |
| Evaluator-optimizer | One call writes, another reviews, and it repeats | You can say what "good" is, and feedback helps | Translation, research in several rounds |

**Parallelization or orchestrator?** In the first, you define the parts in code. In the second, the model decides them for each input.

## Agents

```
goal → plan → use a tool → read the real result → done?
                 ↑                                  │ no
                 └──────────────────────────────────┘
stop when: finished, blocked (ask a person), or the step limit is reached
```

- **Use one when** the number of steps cannot be predicted, no fixed path works, and you can trust the model's decisions in that environment.
- **Good fits:** customer support (conversation plus actions, and a clear "solved") and coding (tests tell it what is wrong).
- **Tests are not the whole check.** A person still reviews whether the change fits the wider system.

## Tool design

- Write a tool's description like good documentation for a new teammate: what it does, an example, edge cases, input format, and how it differs from similar tools.
- Choose formats that are easy for a model to write. Code inside JSON needs escaping, and a diff needs line counts before the lines exist.
- Make mistakes hard. In one coding agent, relative file paths failed once it changed folders. Requiring absolute paths fixed it.
- Try many inputs, see where the model goes wrong, and change the tool.

## Trade-offs

| Choice | Benefit | Cost |
|---|---|---|
| One LLM call | Cheap, fast, easy to test | Limited on tasks with many parts |
| Workflow | Predictable, each step can be tested | Rigid when the input is unusual |
| Agent | Handles open problems | Higher cost, slower, errors build on each other |
| Framework | Quick start | Hides prompts and responses, tempts you to add layers |
| Direct API calls | You see everything | You write the loop yourself, often only a few lines |

## Failure modes

- **Small errors grow over many steps:** check against real results at each step, test in a sandbox, limit the steps.
- **The agent never stops:** set a maximum number of turns and a budget.
- **Too much too early:** an agent where one call would do. Compare with the simplest version first.
- **Hard to debug:** a framework hides the prompt. Learn what it sends, or remove the layer.
- **Wrong tool picked:** tools look alike. Rename them, sharpen the descriptions, or join them.

## Interview practice

### Q: What is the difference between a workflow and an agent?

In a workflow, code fixes the order of the calls. In an agent, the model picks the next step and the tools until the goal is met. Workflows are predictable, agents are flexible.

### Q: A client asks for an agent to answer support emails. What do you build first?

One call with retrieval over their help pages, and a small test set of real emails. Then routing by type of question. Add tools for actions such as refunds, with a limit and human approval. Move to an agent only for cases that need an unknown number of steps.

### Q: How do you keep an agent safe in production?

Give it only the tools it needs, run it in a sandbox, limit turns and spending, ask a person before actions that cannot be undone, and log every step.

### Q: How do you know the extra complexity is worth it?

Measure success, cost and delay on the same test set for the simple version and the new one. Keep the new one only if it clearly wins.

### Q: Why can two calls beat one call that does both jobs?

Each call has a single focus. A guard that only screens for unsafe content usually does it better than one prompt that must also write the answer.
