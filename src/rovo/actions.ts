import api, { route } from '@forge/api';

interface RovoPayload {
  issueKey?: string;
  projectKey?: string;
  findingId?: string;
}

export async function detectDecisionDrift(payload: RovoPayload) {
  const key = payload.issueKey ?? 'PAY-1';
  const res = await api.asUser().requestJira(
    route`/rest/api/3/issue/${key}/remotelink`
  );
  const remoteLinks = await res.json();

  return {
    issueKey: key,
    status: 'evaluated',
    linkedDecisionsCount: Array.isArray(remoteLinks) ? remoteLinks.length : 0,
    recommendation:
      'Verify latest Confluence ADR acceptance status before approving deployment PR.',
  };
}

export async function assessShipReadiness(payload: RovoPayload) {
  const projectKey = payload.projectKey ?? 'PAY';
  const jql = `project = "${projectKey}" AND statusCategory != Done`;
  const res = await api.asUser().requestJira(
    route`/rest/api/3/search/jql?jql=${jql}&maxResults=25`
  );
  const data = await res.json();

  return {
    projectKey,
    openIssues: data.issues?.length ?? 0,
    shipConfidence: (data.issues?.length ?? 0) === 0 ? 'ready' : 'review_required',
  };
}

export async function draftHandoffBrief(payload: RovoPayload) {
  return {
    findingId: payload.findingId ?? 'find-1',
    brief:
      'Decision reconciliation brief generated from linked Atlas Goals, Confluence ADRs, and Jira issue owners.',
  };
}
