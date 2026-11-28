import api from '@forge/api';

/**
 * Publishes normalized decision-drift and ship-readiness entities into Atlassian Teamwork Graph.
 */
export async function syncSignals(event: { workspaceId: string; findingKey: string; state: string }) {
  const payload = {
    objects: [
      {
        id: `meridian-signal-${event.findingKey}`,
        type: 'atlassian:work-item-context',
        displayName: `Drift Audit: ${event.findingKey}`,
        attributes: {
          readinessState: event.state,
          syncedAt: new Date().toISOString(),
        },
      },
    ],
  };

  const res = await api.asApp().requestGraph(
    `mutation UpsertContext($input: GraphObjectInput!) { upsertGraphObjects(input: $input) { success } }`,
    { input: payload }
  );

  return { ok: res.ok };
}
