# Optional deployed Chat client

The recording uses a separate Agent Copilot client. See the [companion project](https://github.com/akhuperkar/agent-factory-copilot) for client setup. Check your version for Oracle AIDP deployed Chat support and OAChart handling. Alternatively run the same turns in Workbench Playground, recording rendering differences.

1. Use the authenticated connection for your deployed **triage** agent. Keep credentials and actual service addresses outside this checkout. Select Chat, and start a new conversation. Record the endpoint version privately.
2. Send the [backlog, case and simulated approval prompts](../../docs/demo-prompts.md) in order. Preserve session identity between them. Wait for the last message before moving on.
3. Confirm one chart, four sections and the exact returned pending reference before testing a decision. Reset the conversation and check that a standalone approval is refused.
4. If testing A2A, use its advertised agent card and a different session. A partial stream or task identifier is insufficient. Inspect the completed response and visible chart.
