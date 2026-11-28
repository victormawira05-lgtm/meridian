import { detectDecisionDrift, assessShipReadiness } from '../rovo/actions';

interface JsonRpcRequest {
  jsonrpc: '2.0';
  id: string | number;
  method: string;
  params?: {
    name?: string;
    arguments?: Record<string, string>;
  };
}

export async function handler(req: { body: string }) {
  const rpc: JsonRpcRequest = JSON.parse(req.body);

  if (rpc.method === 'tools/list') {
    return {
      statusCode: 200,
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: rpc.id,
        result: {
          tools: [
            {
              name: 'twg_detect_decision_drift',
              description: 'Compare Confluence ADR constraints against active Jira/Bitbucket items.',
              inputSchema: {
                type: 'object',
                properties: { issueKey: { type: 'string' } },
                required: ['issueKey'],
              },
            },
            {
              name: 'rovo_assess_ship_readiness',
              description: 'Compute cross-silo readiness and active blockers for a Jira project.',
              inputSchema: {
                type: 'object',
                properties: { projectKey: { type: 'string' } },
                required: ['projectKey'],
              },
            },
          ],
        },
      }),
    };
  }

  if (rpc.method === 'tools/call') {
    const toolName = rpc.params?.name;
    const args = rpc.params?.arguments ?? {};
    const result =
      toolName === 'twg_detect_decision_drift'
        ? await detectDecisionDrift({ issueKey: args.issueKey })
        : await assessShipReadiness({ projectKey: args.projectKey });

    return {
      statusCode: 200,
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: rpc.id,
        result: { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }] },
      }),
    };
  }

  return {
    statusCode: 400,
    body: JSON.stringify({ jsonrpc: '2.0', id: rpc.id, error: { code: -32601, message: 'Method not found' } }),
  };
}
