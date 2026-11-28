import Resolver from '@forge/resolver';
import api, { route } from '@forge/api';

const resolver = new Resolver();

/**
 * Resolves live Teamwork Graph neighborhood around a Jira issue or Confluence page.
 */
resolver.define('getIssueContext', async ({ payload }) => {
  const { issueKey } = payload as { issueKey: string };

  const issueRes = await api.asUser().requestJira(
    route`/rest/api/3/issue/${issueKey}?fields=summary,status,assignee,issuelinks`
  );
  const issueData = await issueRes.json();

  const twgQuery = `
    query NeighborhoodContext($ari: ID!) {
      graphStore {
        cypherQuery(
          query: "MATCH (n {id: $ari})-[r*1..2]-(m) RETURN n, r, m LIMIT 40"
        ) {
          edges { node { columns { key value } } }
        }
      }
    }
  `;

  const graphRes = await api.asApp().requestGraph(twgQuery, {
    ari: `ari:cloud:jira::issue/${issueData.id}`,
  });

  return {
    issueKey,
    summary: issueData.fields?.summary,
    status: issueData.fields?.status?.name,
    graphNeighborhood: await graphRes.json(),
  };
});

export const handler = resolver.getDefinitions();
