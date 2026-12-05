---
name: skill-map
description: "Inventory the Claude Code skills, plugins, agents, MCP servers and connectors available for the Elevated Acres website, show how to invoke each, find gaps against the redesign plan and recommend additions. Use when asked \"what skills do we have\", \"which skill should I use\", \"/skills\" style questions, or before starting a new redesign phase. Named skill-map because /skills is a built-in Claude Code command."
---

# Skill map

Produce a current, verified inventory. Never list something you did not see on disk or in a command's output.

## Steps

1. Claude Code version: `claude --version`.
2. Project skills: list `.claude/skills/*/SKILL.md` and read each `name` and `description`.
3. User skills: list `~/.claude/skills/*/SKILL.md` (skip folders without a SKILL.md).
4. Plugins: `claude plugin list`. For each enabled plugin, list its skills, commands and agents from `~/.claude/plugins/cache/<marketplace>/<plugin>/<version>/{skills,commands,agents}`.
5. Agents: `.claude/agents/*.md` (project) and `~/.claude/agents/*.md` (user), with each `description`.
6. MCP servers: `claude mcp list`. Report each as connected, needs sign-in, failed (with the reason) or not checked. Also list claude.ai connectors visible as `mcp__<Name>__*` tools in this session (for example Vercel, Higgsfield).
7. Name clashes: flag any project skill whose name equals a built-in command (`/skills`, `/status`, `/review`, `/init` and others) or another installed skill. The project skill will not be reachable by that name.

## Output

A table per group (project skills, user skills, plugins, agents, MCP and connectors) with: name, how to invoke it (`/name`, "ask for it by name", or "Agent tool, subagent_type"), one-line purpose, and status.

Then a gap list against `docs/redesign/implementation-plan.md`: for each upcoming phase, which capability is missing or broken, and a concrete recommendation (reuse an installed skill first; propose a new one only if nothing installed covers it). Do not install anything without the owner's approval.
