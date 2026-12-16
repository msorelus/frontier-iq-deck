import type { PillarKey, SlideKey } from './deckData';

export interface QueryHop {
  id: string;
  step: number;
  label: string;
  targetSlide: SlideKey;
  pillar: PillarKey | null;
  side: 'left' | 'right' | null;
  accent: string;
  action: string;
  evidence: string;
}

export const SAMPLE_QUERY = '“Why did Order #4821 miss SLA, and should we reroute?”';

export const QUERY_HOPS: QueryHop[] = [
  {
    id: 'copilot',
    step: 1,
    label: 'Copilot',
    targetSlide: 'copilot',
    pillar: null,
    side: 'left',
    accent: '#8FB4FF',
    action: 'Prompt enters M365 Copilot & dispatches into Your IQ',
    evidence: 'User identity, tenant boundaries & session intent attached',
  },
  {
    id: 'work',
    step: 2,
    label: 'Work IQ',
    targetSlide: 'work',
    pillar: 'work',
    side: null,
    accent: '#8E7CF2',
    action: 'Reads supplier delay thread & regional escalation meeting',
    evidence: 'Microsoft Graph: 2 emails + morning ops standup transcript',
  },
  {
    id: 'fabric',
    step: 3,
    label: 'Fabric IQ',
    targetSlide: 'fabric',
    pillar: 'fabric',
    side: null,
    accent: '#3EC5B0',
    action: 'Traverses Order → Shipment → Sensor ontology in OneLake',
    evidence: 'Live cold-chain rule triggered: Temp > 8 °C for 15 min',
  },
  {
    id: 'foundry',
    step: 4,
    label: 'Foundry IQ',
    targetSlide: 'foundry',
    pillar: 'foundry',
    side: null,
    accent: '#6E8BF5',
    action: 'Agentic retrieval ranks carrier SLA & cold-chain SOPs',
    evidence: 'Permission-aware citations from SharePoint & Blob policies',
  },
  {
    id: 'agent365',
    step: 5,
    label: 'Agent 365',
    targetSlide: 'agent365',
    pillar: null,
    side: 'right',
    accent: '#6FA8FF',
    action: 'Verifies Entra Agent ID policy, logs trace & approves reroute',
    evidence: 'Grounded answer returned with full audit & carrier action',
  },
];
