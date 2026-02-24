import 'dotenv/config';
import * as path from 'path';
import * as fs from 'fs';
import {MCPToolset, LlmAgent, StreamableHTTPConnectionParams} from '@google/adk';

const registryToolset = new MCPToolset({
  type: 'StreamableHTTPConnectionParams',
  url: process.env.REGISTRY_MCP_URL as string,
  header: {
    Authorization: `Bearer ${process.env.REGISTRY_MCP_TOKEN as string}`,
    'X-MCP-Toolsets': 'all',
    'X-MCP-Readonly': 'true'
  }
});

export const rootAgent = new LlmAgent({
  name: 'registry_agent',
  model: 'gemini-2.5-flash',
  description: 'Interacts with the Tech Lab agent and MCP server registry',
  instruction: fs.readFileSync(path.resolve(process.cwd(), './instruction.md'), 'utf-8'),
  tools: [registryToolset],
});
