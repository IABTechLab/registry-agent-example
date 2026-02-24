# Registry Agent

An [Agent Development Kit (ADK)](https://google.github.io/adk-docs/) TypeScript agent that interacts with the **Tech Lab agent registry MCP server**. It helps you browse entries, search the registry, and get details about registered agents and MCP servers.

## Prerequisites

- **Node.js** 24.13.0 or later  
- **npm** 11.8.0 or later  

## Setup

### 1. Install dependencies

From the `registry-agent` directory:

```bash
npm install
```

### 2. Configure environment variables

Copy the example env file and edit it with your values:

```bash
cp .env.example .env
```

Edit `.env` and set:

| Variable | Description |
|----------|-------------|
| `GEMINI_API_KEY` | Your [Gemini API key](https://aistudio.google.com/apikey) (required for the ADK agent). |
| `REGISTRY_MCP_URL` | URL of the Tech Lab agent registry MCP server. |
| `REGISTRY_MCP_TOKEN` | Bearer token for registry MCP authentication. |

Example:

```bash
GEMINI_API_KEY="your-gemini-api-key"
REGISTRY_MCP_URL="https://your-registry-mcp-server.example.com"
REGISTRY_MCP_TOKEN="your-token-here"
```

## Run the agent

**Command-line interface:**

```bash
npx adk run agent.ts
```

**Web interface** (development only, not for production):

```bash
npx adk web
```

Then open [http://localhost:8000](http://localhost:8000), select the agent, and chat.

## Reference

- [ADK TypeScript Get Started](https://google.github.io/adk-docs/get-started/typescript/) — project setup, agent definition, and running agents.  
- [Models & Authentication](https://google.github.io/adk-docs/) — using other AI models with ADK.
