#!/usr/bin/env node
/**
 * Zero-dependency stdio MCP (Model Context Protocol) server
 * for Manuth Methnidu's developer portfolio.
 *
 * Run locally:
 *   node mcp/server.mjs
 *
 * Example MCP client config:
 *   {
 *     "mcpServers": {
 *       "manuth-portfolio": {
 *         "command": "node",
 *         "args": ["/absolute/path/to/Portfolio/mcp/server.mjs"]
 *       }
 *     }
 *   }
 */

import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import readline from 'node:readline';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PORTFOLIO_PATH = resolve(__dirname, '../public/portfolio.json');
const LLMS_PATH = resolve(__dirname, '../public/llms.txt');

const SERVER_INFO = {
  name: 'manuth-methnidu-portfolio',
  version: '1.0.0',
};

const PROTOCOL_VERSION = '2024-11-05';

function loadPortfolio() {
  return JSON.parse(readFileSync(PORTFOLIO_PATH, 'utf8'));
}

function loadLlms() {
  return readFileSync(LLMS_PATH, 'utf8');
}

const TOOLS = [
  {
    name: 'get_profile',
    description: "Return Manuth Methnidu's developer profile, bio, location, tech stack, and contact links.",
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false,
    },
  },
  {
    name: 'list_projects',
    description: 'List portfolio projects, optionally filtered by section (selected | worked) or category (apps | edtech | web).',
    inputSchema: {
      type: 'object',
      properties: {
        section: {
          type: 'string',
          enum: ['selected', 'worked'],
          description: 'Filter by portfolio section.',
        },
        category: {
          type: 'string',
          enum: ['apps', 'edtech', 'web'],
          description: 'Filter by project category.',
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: 'get_project',
    description: 'Fetch full metadata for a single project by id or case-insensitive title match.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Project id (e.g. openwalley, echoes, verity, dfd-master, echora) or title.',
        },
      },
      required: ['query'],
      additionalProperties: false,
    },
  },
  {
    name: 'search_projects',
    description: 'Search portfolio projects across title, description, role, and tags.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Keyword to search for.',
        },
      },
      required: ['query'],
      additionalProperties: false,
    },
  },
];

const RESOURCES = [
  {
    uri: 'portfolio://profile',
    name: 'Developer Profile',
    description: "Manuth Methnidu's structured profile JSON.",
    mimeType: 'application/json',
  },
  {
    uri: 'portfolio://projects',
    name: 'Portfolio Projects',
    description: 'All selected and worked-on projects in JSON format.',
    mimeType: 'application/json',
  },
  {
    uri: 'portfolio://llms',
    name: 'LLMs Summary',
    description: 'Concise llms.txt Markdown index for the portfolio.',
    mimeType: 'text/markdown',
  },
];

function send(msg) {
  process.stdout.write(`${JSON.stringify(msg)}\n`);
}

function sendResult(id, result) {
  send({ jsonrpc: '2.0', id, result });
}

function sendError(id, code, message) {
  send({ jsonrpc: '2.0', id, error: { code, message } });
}

function handleToolCall(name, args = {}) {
  const data = loadPortfolio();

  if (name === 'get_profile') {
    return { content: [{ type: 'text', text: JSON.stringify(data.profile, null, 2) }] };
  }

  if (name === 'list_projects') {
    let items = data.projects;
    if (args.section) {
      items = items.filter((p) => p.section === args.section);
    }
    if (args.category) {
      items = items.filter((p) => p.category === args.category);
    }
    return { content: [{ type: 'text', text: JSON.stringify(items, null, 2) }] };
  }

  if (name === 'get_project') {
    const q = String(args.query || '').trim().toLowerCase();
    const match = data.projects.find(
      (p) => p.id.toLowerCase() === q || p.title.toLowerCase() === q
    );
    if (!match) {
      return {
        isError: true,
        content: [{ type: 'text', text: `No project found matching "${args.query}".` }],
      };
    }
    return { content: [{ type: 'text', text: JSON.stringify(match, null, 2) }] };
  }

  if (name === 'search_projects') {
    const q = String(args.query || '').trim().toLowerCase();
    const matches = data.projects.filter((p) => {
      const haystack = [p.id, p.title, p.role, p.description, ...(p.tags || [])]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
    return { content: [{ type: 'text', text: JSON.stringify(matches, null, 2) }] };
  }

  throw new Error(`Unknown tool: ${name}`);
}

function handleResourceRead(uri) {
  const data = loadPortfolio();

  if (uri === 'portfolio://profile') {
    return {
      contents: [
        { uri, mimeType: 'application/json', text: JSON.stringify(data.profile, null, 2) },
      ],
    };
  }
  if (uri === 'portfolio://projects') {
    return {
      contents: [
        { uri, mimeType: 'application/json', text: JSON.stringify(data.projects, null, 2) },
      ],
    };
  }
  if (uri === 'portfolio://llms') {
    return {
      contents: [{ uri, mimeType: 'text/markdown', text: loadLlms() }],
    };
  }
  throw new Error(`Unknown resource URI: ${uri}`);
}

function handleRequest(req) {
  const { id, method, params } = req;

  if (id === undefined || id === null) {
    // Notification (e.g. notifications/initialized) — no response required
    return;
  }

  try {
    switch (method) {
      case 'initialize':
        sendResult(id, {
          protocolVersion: PROTOCOL_VERSION,
          capabilities: {
            tools: {},
            resources: {},
          },
          serverInfo: SERVER_INFO,
        });
        break;
      case 'ping':
        sendResult(id, {});
        break;
      case 'tools/list':
        sendResult(id, { tools: TOOLS });
        break;
      case 'tools/call':
        sendResult(id, handleToolCall(params?.name, params?.arguments));
        break;
      case 'resources/list':
        sendResult(id, { resources: RESOURCES });
        break;
      case 'resources/read':
        sendResult(id, handleResourceRead(params?.uri));
        break;
      default:
        sendError(id, -32601, `Method not found: ${method}`);
    }
  } catch (err) {
    sendError(id, -32603, err instanceof Error ? err.message : String(err));
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on('line', (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    handleRequest(JSON.parse(trimmed));
  } catch {
    sendError(null, -32700, 'Parse error');
  }
});
