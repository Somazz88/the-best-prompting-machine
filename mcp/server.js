#!/usr/bin/env node
// The Best Prompting Machine MCP server (stdio).
// It needs no API key: the tools hand the method and the domain guide to the
// model you are already talking to, and that model writes the upgraded prompt.
import { McpServer, ResourceTemplate } from '@modelcontextprotocol/server';
import { StdioServerTransport } from '@modelcontextprotocol/server/stdio';
import * as z from 'zod/v4';
import { readFileSync } from 'node:fs';
import { loadSkill } from './load.js';
import { route, composeInstruction, parseFrontmatter } from './core.js';
import { checkUpgrade, formatCheck } from './check.js';

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const { method, domains } = loadSkill();
const ids = domains.map(d => d.id);
const byId = new Map(domains.map(d => [d.id, d]));
const domainMenu = domains.map(d => `${d.id} (${d.name_en})`).join(', ');

const INSTRUCTIONS = [
  'The Best Prompting Machine (prompt upgrader) turns a rough, plain-language request, phrased however the user likes, into an expert-level prompt.',
  'Call upgrade_prompt only when the user asks for it: to upgrade, improve or rewrite a prompt, or to write a prompt for another AI tool',
  '(an image, video or music model, a coding agent, a chatbot). Do not call it on the user\'s ordinary requests to you.',
  'Pick the domain yourself from the list in the tool description; leave it as "auto" only when you are unsure.',
  'Then follow the returned instructions and reply in the user\'s language.',
  'Before you deliver, call check_upgrade with the user\'s words and your draft, and fix every ✗ it reports.',
].join(' ');

function text(t) {
  return { content: [{ type: 'text', text: t }] };
}

function buildInstruction({ prompt, domain, target_tool, mode }) {
  let primary = null;
  let secondary = null;
  if (domain && domain !== 'auto') {
    primary = domain;
  } else {
    const r = route(prompt, domains);
    primary = r.primary;
    secondary = r.secondary;
  }
  return composeInstruction({
    method,
    domains,
    primaryId: primary,
    secondaryId: secondary,
    prompt,
    targetTool: target_tool,
    mode,
  });
}

function createServer() {
  const server = new McpServer({ name: 'the-best-prompting-machine', version: pkg.version }, { instructions: INSTRUCTIONS });

  server.registerTool(
    'upgrade_prompt',
    {
      title: 'Upgrade a prompt',
      description:
        'Upgrade a rough request into an expert-level prompt (把一句大白话升级成行家级 prompt). ' +
        'Returns the upgrade method plus the matching domain guide and the user\'s text; follow it to write the result. ' +
        `Domains: ${domainMenu}. ` +
        'Use mode "upgrade_and_do" only when the user asked you to upgrade the request and then carry it out yourself.',
      inputSchema: z.object({
        prompt: z.string().min(1).describe('The user\'s original words, verbatim. Do not clean them up first.'),
        domain: z.enum([...ids, 'auto']).optional().describe('Pick the closest domain id. "auto" or empty = keyword routing.'),
        target_tool: z.string().optional().describe('The tool the prompt is for, if the user said (e.g. Midjourney, Veo, Claude Code, Lovable).'),
        mode: z.enum(['upgrade_only', 'upgrade_and_do']).optional().describe('Default upgrade_only.'),
      }),
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async args => text(buildInstruction(args)),
  );

  server.registerTool(
    'check_upgrade',
    {
      title: 'Check an upgraded prompt',
      description:
        'Deterministic checks, no model: variables, tags, quoted lines and numbers from the original are kept; no either/or left in the prompt; ' +
        'how many fill-in slots; filler words; how long the notes around the prompt are. Call it on your draft before delivering. ' +
        '(用代码检查升级结果：变量、引号原话、数字有没有丢，prompt 里有没有留「A 或 B」，待填格子和说明是不是太多。)',
      inputSchema: z.object({
        original: z.string().describe('The user\'s original words, verbatim.'),
        upgraded: z.string().min(1).describe('Your full draft reply, or just the upgraded prompt.'),
      }),
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async ({ original, upgraded }) => text(formatCheck(checkUpgrade(original, upgraded))),
  );

  server.registerTool(
    'list_domains',
    {
      title: 'List domains',
      description: 'List the 20 domains the upgrader covers, with what each one is for.',
      inputSchema: z.object({}),
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async () =>
      text(domains.map(d => `- ${d.id} · ${d.name} / ${d.name_en}\n  ${d.summary}`).join('\n')),
  );

  server.registerTool(
    'get_domain_guide',
    {
      title: 'Get a domain guide',
      description: 'Return one domain guide: the slots experts fill in, what never to invent, a template, vocabulary, pitfalls, tool notes, examples and how to check the result.',
      inputSchema: z.object({ domain: z.enum(ids).describe('Domain id from list_domains.') }),
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async ({ domain }) => text(byId.get(domain).body.trim()),
  );

  server.registerPrompt(
    'upgrade',
    {
      title: 'Upgrade a prompt',
      description: '把一句大白话升级成行家级 prompt / Upgrade a rough prompt',
      argsSchema: z.object({
        prompt: z.string().describe('Your rough prompt, as you would type it'),
        target_tool: z.string().optional().describe('Optional: the AI tool it is for'),
      }),
    },
    ({ prompt, target_tool }) => ({
      messages: [
        {
          role: 'user',
          content: { type: 'text', text: buildInstruction({ prompt, target_tool, domain: 'auto' }) },
        },
      ],
    }),
  );

  server.registerResource(
    'method',
    'upgrader://method',
    { title: 'Upgrade method (SKILL.md)', mimeType: 'text/markdown' },
    async uri => ({ contents: [{ uri: uri.href, text: parseFrontmatter(method).body.trim() }] }),
  );

  server.registerResource(
    'domain-guide',
    new ResourceTemplate('upgrader://domains/{id}', {
      list: async () => ({
        resources: domains.map(d => ({ uri: `upgrader://domains/${d.id}`, name: `${d.name} / ${d.name_en}`, mimeType: 'text/markdown' })),
      }),
    }),
    { title: 'Domain guide', mimeType: 'text/markdown' },
    async (uri, { id }) => {
      const d = byId.get(String(id));
      if (!d) throw new Error(`Unknown domain: ${id}`);
      return { contents: [{ uri: uri.href, text: d.body.trim() }] };
    },
  );

  return server;
}

const server = createServer();
await server.connect(new StdioServerTransport());
console.error(`The Best Prompting Machine MCP server ${pkg.version} running on stdio (${domains.length} domains)`);
