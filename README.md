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

**Disclaimer**

THE STANDARDS, THE SPECIFICATIONS, THE MEASUREMENT GUIDELINES, AND ANY OTHER MATERIALS OR SERVICES PROVIDED TO OR USED BY YOU HEREUNDER (THE "PRODUCTS AND SERVICES") ARE PROVIDED "AS IS" AND "AS AVAILABLE," AND IAB TECHNOLOGY LABORATORY, INC. ("TECH LAB") MAKES NO WARRANTY WITH RESPECT TO THE SAME AND HEREBY DISCLAIMS ANY AND ALL EXPRESS, IMPLIED, OR STATUTORY WARRANTIES, INCLUDING, WITHOUT LIMITATION, ANY WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AVAILABILITY, ERROR-FREE OR UNINTERRUPTED OPERATION, AND ANY WARRANTIES ARISING FROM A COURSE OF DEALING, COURSE OF PERFORMANCE, OR USAGE OF TRADE. TO THE EXTENT THAT TECH LAB MAY NOT AS A MATTER OF APPLICABLE LAW DISCLAIM ANY IMPLIED WARRANTY, THE SCOPE AND DURATION OF SUCH WARRANTY WILL BE THE MINIMUM PERMITTED UNDER SUCH LAW. THE PRODUCTS AND SERVICES DO NOT CONSTITUTE BUSINESS OR LEGAL ADVICE. TECH LAB DOES NOT WARRANT THAT THE PRODUCTS AND SERVICES PROVIDED TO OR USED BY YOU HEREUNDER SHALL CAUSE YOU AND/OR YOUR PRODUCTS OR SERVICES TO BE IN COMPLIANCE WITH ANY APPLICABLE LAWS, REGULATIONS, OR SELF-REGULATORY FRAMEWORKS, AND YOU ARE SOLELY RESPONSIBLE FOR COMPLIANCE WITH THE SAME, INCLUDING, BUT NOT LIMITED TO, DATA PROTECTION LAWS, SUCH AS THE PERSONAL INFORMATION PROTECTION AND ELECTRONIC DOCUMENTS ACT (CANADA), THE DATA PROTECTION DIRECTIVE (EU), THE E-PRIVACY DIRECTIVE (EU), THE GENERAL DATA PROTECTION REGULATION (EU), AND THE E-PRIVACY REGULATION (EU) AS AND WHEN THEY BECOME EFFECTIVE
