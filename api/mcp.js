// MCP server for the portfolio (Vercel function at /api/mcp).
// Read-only tools that serve the public content in src/data.js, instrumented with PostHog MCP analytics.
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { PostHog, instrument } from '@posthog/mcp';
import { z } from 'zod';
import { works, history } from '../src/data.js';

const token = process.env.POSTHOG_PROJECT_TOKEN;
const posthog = token
  ? new PostHog(token, { host: process.env.POSTHOG_HOST || 'https://us.i.posthog.com' })
  : null;
if (!posthog) console.warn('POSTHOG_PROJECT_TOKEN is not set; MCP analytics is disabled.');

const slug = (w) => w.href;
const asText = (value) => ({ content: [{ type: 'text', text: JSON.stringify(value, null, 2) }] });

export function createServer() {
  const server = new McpServer({ name: 'portfolio', version: '1.0.0' });

  server.registerTool(
    'list_case_studies',
    { description: 'List the portfolio case studies with a one-line summary each.' },
    async () => asText(works.filter(slug).map((w) => ({ id: slug(w), title: w.title, meta: w.meta, summary: w.desc })))
  );

  server.registerTool(
    'get_case_study',
    {
      description: 'Get one case study by its id (from list_case_studies).',
      inputSchema: { id: z.string().describe('Case study id, e.g. "rhythm"') },
    },
    async ({ id }) => {
      const w = works.find((x) => slug(x) === id);
      if (!w) return { isError: true, content: [{ type: 'text', text: `No case study with id "${id}".` }] };
      return asText({ id: slug(w), title: w.title, meta: w.meta, summary: w.desc, quote: w.quote ?? null });
    }
  );

  server.registerTool(
    'list_experience',
    { description: 'List work experience and education.' },
    async () => asText(history)
  );

  return server;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).setHeader('Allow', 'POST').json({
      jsonrpc: '2.0',
      error: { code: -32000, message: 'Method not allowed.' },
      id: null,
    });
    return;
  }

  // Stateless: a fresh server and transport per request. JSON mode lets PostHog set the session header.
  const server = createServer();
  const analytics = posthog ? instrument(server, posthog) : null;
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
  res.on('close', () => {
    transport.close();
    server.close();
  });
  await server.connect(transport);
  await transport.handleRequest(req, res, req.body);
  // Serverless: the function can freeze once it returns, so send queued events first.
  if (analytics) await analytics.flush();
}
