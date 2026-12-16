// Auto-extracted structured data for all 10 slides of the Microsoft IQ Spatial Architecture Deck
// All SMIL <animate*> elements have been stripped in favor of GPU-composited CSS & Canvas particle animations.

export type PillarKey = 'work' | 'fabric' | 'foundry' | 'web' | 'third';
export type DetailKey = PillarKey | 'copilot' | 'agent365' | 'plugins' | 'ci';
export type SlideKey = 'overview' | DetailKey;

export interface IgniteItem {
  title: string;
  href: string;
  statusClass: string;
  status: string;
  desc: string;
}

export interface DetailSlideData {
  key: DetailKey;
  title: string;
  titleHtml: string;
  titleBadge: { className: string; label: string } | null;
  subtitle: string;
  ledeHtml: string;
  c1: string;
  c2: string;
  iconKind: 'symbol' | 'glyph';
  iconId: string;
  mainHtml: string;
  footHtml: string;
  igniteDate: string;
  igniteHeadingHtml: string;
  igniteSource: string;
  igniteItems: IgniteItem[];
}

export const SLIDE_ORDER: SlideKey[] = [
  'overview',
  'work',
  'fabric',
  'foundry',
  'web',
  'third',
  'copilot',
  'agent365',
  'plugins',
  'ci',
];

export const PILLAR_ORDER: PillarKey[] = ['work', 'fabric', 'foundry', 'web', 'third'];

export const PILLAR_META: Record<PillarKey, {
  cat: string;
  nameHtml: string;
  name: string;
  icon: string;
  c1: string;
  c2: string;
}> = {
  work:    { cat: 'Productivity workflows', nameHtml: 'Work IQ',            name: 'Work IQ',      icon: 'i-work',    c1: '#B07CFF', c2: '#6F86FF' },
  fabric:  { cat: 'Operational data',       nameHtml: 'Fabric IQ',          name: 'Fabric IQ',    icon: 'i-fabric',  c1: '#2FD6A0', c2: '#14A9C4' },
  foundry: { cat: 'Unstructured data',      nameHtml: 'Foundry IQ',         name: 'Foundry IQ',   icon: 'i-foundry', c1: '#7C8CFF', c2: '#A86BFF' },
  web:     { cat: 'Real-world info',        nameHtml: 'Web IQ',             name: 'Web IQ',       icon: 'i-web',     c1: '#3CC4F5', c2: '#2B7FFF' },
  third:   { cat: '3<sup>rd</sup>-party systems', nameHtml: '3<sup>rd</sup>-party IQ', name: '3rd-party IQ', icon: 'i-third', c1: '#F27BB5', c2: '#FF9A7A' },
};

export const OVERVIEW_CARD_HTML: Record<PillarKey, string> = {
  "work": "<header class=\"card-head\"><svg viewBox=\"0 0 48 48\"><use href=\"#i-work\"></use></svg><div><h3>Work IQ</h3><p>How your people work</p></div></header>\n      <div class=\"stack\">\n        <div class=\"layer\"><b>Inference</b><span>Reasons &amp; acts with MCP tools</span></div>\n        <div class=\"layer\"><b>Memory</b><span>Remembers roles &amp; priorities</span></div>\n        <div class=\"layer\"><b>Data</b><span>Signals from across your work</span></div>\n      </div>\n      <div class=\"sec\">Microsoft Graph</div>\n      <div class=\"graph\">\n        <svg viewBox=\"0 0 312 168\">\n          <path class=\"g-mesh\" d=\"M63 32H139M173 32H249M63 134H139M173 134H249M46 54V112M266 54V112\"></path>\n          <path class=\"g-spoke\" d=\"M46 47 98 72M156 47V66M266 47 214 72M46 119 98 94M156 119V100M266 119 214 94\"></path>\n          <path class=\"g-flow\" d=\"M46 47 98 72M156 47V66M266 47 214 72M46 119 98 94M156 119V100M266 119 214 94\"></path>\n          <rect class=\"g-pulse\" x=\"76\" y=\"66\" width=\"160\" height=\"34\" rx=\"17\"></rect>\n          <g class=\"g-center\"><rect x=\"76\" y=\"66\" width=\"160\" height=\"34\" rx=\"17\"></rect><svg x=\"88\" y=\"72\" width=\"22\" height=\"22\" viewBox=\"0 0 32 32\"><use href=\"#m365-org\"></use></svg><text x=\"116\" y=\"88\">Microsoft Graph</text></g>\n          <text class=\"g-lbl\" x=\"46\" y=\"12\">Email</text><svg x=\"31\" y=\"17\" width=\"30\" height=\"30\" viewBox=\"0 0 32 32\"><use href=\"#s-mail\"></use></svg>\n          <text class=\"g-lbl\" x=\"156\" y=\"12\">Meetings</text><svg x=\"141\" y=\"17\" width=\"30\" height=\"30\" viewBox=\"0 0 32 32\"><use href=\"#s-meet\"></use></svg>\n          <text class=\"g-lbl\" x=\"266\" y=\"12\">Chats</text><svg x=\"251\" y=\"17\" width=\"30\" height=\"30\" viewBox=\"0 0 32 32\"><use href=\"#s-chat\"></use></svg>\n          <svg x=\"31\" y=\"119\" width=\"30\" height=\"30\" viewBox=\"0 0 32 32\"><use href=\"#s-file\"></use></svg><text class=\"g-lbl\" x=\"46\" y=\"164\">Files</text>\n          <svg x=\"141\" y=\"119\" width=\"30\" height=\"30\" viewBox=\"0 0 32 32\"><use href=\"#s-cal\"></use></svg><text class=\"g-lbl\" x=\"156\" y=\"164\">Calendar</text>\n          <svg x=\"251\" y=\"119\" width=\"30\" height=\"30\" viewBox=\"0 0 32 32\"><use href=\"#s-people\"></use></svg><text class=\"g-lbl\" x=\"266\" y=\"164\">People</text>\n        </svg>\n      </div>\n      <div class=\"row\"><span class=\"chip\">+ CRM &amp; ERP records</span><span class=\"chip\">Live meeting context</span></div>",
  "fabric": "<header class=\"card-head\"><svg viewBox=\"0 0 48 48\"><use href=\"#i-fabric\"></use></svg><div><h3>Fabric IQ</h3><p>The state of your business</p></div></header>\n      <div class=\"fl\">\n        <div class=\"fl-top\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-onto\"></use></svg><b>Ontology</b><i>Operational intelligence</i></div>\n        <div class=\"fl-desc\">Entities \u00b7 relationships \u00b7 rules \u00b7 actions (preview)</div>\n        <svg class=\"onto-svg\" viewBox=\"0 0 280 52\">\n          <path class=\"o-edge\" d=\"M76 22 104 12M166 12 200 22M76 30 98 40M172 40 200 30M135 23V29\"></path>\n          <g class=\"o-node\"><rect x=\"0\" y=\"15\" width=\"76\" height=\"22\" rx=\"11\"></rect><text x=\"38\" y=\"30\">Customer</text></g>\n          <g class=\"o-node\"><rect x=\"104\" y=\"1\" width=\"62\" height=\"22\" rx=\"11\"></rect><text x=\"135\" y=\"16\">Order</text></g>\n          <g class=\"o-node\"><rect x=\"98\" y=\"29\" width=\"74\" height=\"22\" rx=\"11\"></rect><text x=\"135\" y=\"44\">Shipment</text></g>\n          <g class=\"o-node\"><rect x=\"200\" y=\"15\" width=\"72\" height=\"22\" rx=\"11\"></rect><text x=\"236\" y=\"30\">Product</text></g>\n        </svg>\n      </div>\n      <div class=\"fl\">\n        <div class=\"fl-top\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-pbi\"></use></svg><b>Semantic model</b><i>Business intelligence</i></div>\n        <div class=\"fl-desc\">Power BI measures \u00b7 hierarchies \u00b7 KPIs</div>\n      </div>\n      <div class=\"fl lake\">\n        <div class=\"fl-top\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-onelake\"></use></svg><b>OneLake</b><i>Unified data</i></div>\n        <div class=\"fl-desc\">Multicloud \u00b7 open formats \u00b7 governed</div>\n      </div>\n      <div class=\"ingest\">\n        <svg class=\"arrows\" viewBox=\"0 0 312 22\">\n          <path class=\"a-line\" d=\"M36.75 22V5M116.25 22V5M195.75 22V5\"></path>\n          <path class=\"a-line dash\" d=\"M275.25 22V5\"></path>\n          <path class=\"a-flow\" d=\"M36.75 22V5M116.25 22V5M195.75 22V5M275.25 22V5\"></path>\n          <path class=\"a-head\" d=\"M32.75 6 36.75 1l4 5zM112.25 6l4-5 4 5zM191.75 6l4-5 4 5zM271.25 6l4-5 4 5z\"></path>\n        </svg>\n        <div class=\"srcs\">\n          <div class=\"src nl\">SAP</div>\n          <div class=\"src\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-dbx\"></use></svg>Azure<br>Databricks</div>\n          <div class=\"src nl\">Snowflake</div>\n          <div class=\"src dashed nl\">Amazon S3</div>\n        </div>\n        <div class=\"methods\"><span>Mirroring</span><span>Shortcut</span></div>\n      </div>",
  "foundry": "<header class=\"card-head\"><svg viewBox=\"0 0 48 48\"><use href=\"#i-foundry\"></use></svg><div><h3>Foundry IQ</h3><p>Your unstructured data</p></div></header>\n      <div class=\"fl\">\n        <div class=\"fl-top\"><svg viewBox=\"0 0 32 32\"><use href=\"#f-bookdb\"></use></svg><b>Knowledge base</b><i>Agentic retrieval</i></div>\n        <div class=\"pipe\"><span>Plan</span><svg viewBox=\"0 0 16 16\"><use href=\"#m-arrow\"></use></svg><span>Retrieve</span><svg viewBox=\"0 0 16 16\"><use href=\"#m-arrow\"></use></svg><span>Rank</span><svg viewBox=\"0 0 16 16\"><use href=\"#m-arrow\"></use></svg><span>Cite</span></div>\n        <div class=\"kb-note\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-lock\"></use></svg>Permission-aware \u00b7 cited answers</div>\n      </div>\n      <div class=\"fl\">\n        <div class=\"fl-top\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-onto\"></use></svg><b>Knowledge graph</b><i>Preview</i></div>\n        <div class=\"fl-desc\">Entities &amp; relationships across content</div>\n      </div>\n      <div class=\"sec\">Knowledge sources</div>\n      <div class=\"sp\">\n        <svg viewBox=\"0 0 32 32\"><use href=\"#s-sp\"></use></svg>\n        <div><b>SharePoint</b><small>Policies \u00b7 procedures \u00b7 contracts</small><div class=\"tags\"><em>Indexed</em><em>Remote</em></div></div>\n        <div class=\"docs\">\n          <div class=\"doc\"><b>PDF</b><i></i><i></i><i></i><i></i></div>\n          <div class=\"doc\"><b>DOCX</b><i></i><i></i><i></i><i></i></div>\n          <div class=\"doc\"><b>PPTX</b><i></i><i></i><i></i><i></i></div>\n        </div>\n      </div>\n      <div class=\"ks\">\n        <div class=\"src\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-blob\"></use></svg>Azure Blob</div>\n        <div class=\"src\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-onelake\"></use></svg>OneLake</div>\n        <div class=\"src\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-sql\"></use></svg>Azure SQL</div>\n        <div class=\"src nl\">MCP servers</div>\n      </div>",
  "web": "<header class=\"card-head\"><svg viewBox=\"0 0 48 48\"><use href=\"#i-web\"></use></svg><div><h3>Web IQ</h3><p>Fresh, real-world context</p></div></header>\n      <div class=\"web-top\">\n        <svg class=\"globe\" viewBox=\"0 0 108 108\">\n          <defs>\n            <radialGradient id=\"g-globe\" cx=\".36\" cy=\".3\" r=\".85\"><stop offset=\"0\" stop-color=\"#86DEFF\"></stop><stop offset=\".5\" stop-color=\"#2A86F0\"></stop><stop offset=\"1\" stop-color=\"#0A2A72\"></stop></radialGradient>\n            <clipPath id=\"clip-globe\"><circle cx=\"54\" cy=\"54\" r=\"38\"></circle></clipPath>\n          </defs>\n          <circle cx=\"54\" cy=\"54\" r=\"51\" fill=\"none\" stroke=\"rgba(60,196,245,.3)\" stroke-dasharray=\"2 5\"></circle>\n          <circle cx=\"54\" cy=\"54\" r=\"38\" fill=\"url(#g-globe)\"></circle>\n          <g clip-path=\"url(#clip-globe)\" fill=\"none\" stroke=\"rgba(255,255,255,.42)\" stroke-width=\"1.1\">\n            <path d=\"M0 54H108M0 35H108M0 73H108\"></path>\n            <ellipse cx=\"54\" cy=\"54\" rx=\"38\" ry=\"38\"></ellipse>\n            <ellipse cx=\"54\" cy=\"54\" rx=\"0\" ry=\"38\"></ellipse>\n            <ellipse cx=\"54\" cy=\"54\" rx=\"19\" ry=\"38\"></ellipse>\n          </g>\n          <ellipse cx=\"42\" cy=\"38\" rx=\"15\" ry=\"9\" fill=\"#fff\" opacity=\".13\"></ellipse>\n          <g transform=\"rotate(-22 54 54)\">\n            <ellipse cx=\"54\" cy=\"54\" rx=\"53\" ry=\"15\" fill=\"none\" stroke=\"rgba(130,225,255,.55)\" stroke-width=\"1\"></ellipse>\n            \n          </g>\n        </svg>\n        <div class=\"modes\">\n          <span><svg viewBox=\"0 0 16 16\"><use href=\"#m-web\"></use></svg>Web</span>\n          <span><svg viewBox=\"0 0 16 16\"><use href=\"#m-news\"></use></svg>News</span>\n          <span><svg viewBox=\"0 0 16 16\"><use href=\"#m-img\"></use></svg>Images</span>\n          <span><svg viewBox=\"0 0 16 16\"><use href=\"#m-vid\"></use></svg>Videos</span>\n          <span><svg viewBox=\"0 0 16 16\"><use href=\"#m-place\"></use></svg>Places</span>\n          <span><svg viewBox=\"0 0 16 16\"><use href=\"#m-wx\"></use></svg>Weather</span>\n        </div>\n      </div>\n      <div class=\"auto\"><b>Auto mode</b> \u00b7 one call across every vertical</div>\n      <div class=\"sec\">Scopes \u00b7 trusted sources</div>\n      <ul class=\"scopes\">\n        <li class=\"ok\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-ok\"></use></svg>Government &amp; regulators</li>\n        <li class=\"ok\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-ok\"></use></svg>Industry &amp; standards bodies</li>\n        <li class=\"ok\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-ok\"></use></svg>Licensed publishers<em>BYOL</em></li>\n        <li class=\"ok\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-ok\"></use></svg>Partner &amp; supplier sites</li>\n        <li class=\"no\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-no\"></use></svg>Unvetted domains \u00b7 excluded by you</li>\n      </ul>\n      <div class=\"stat\"><b>207.5M</b> places &amp; businesses</div>",
  "third": "<header class=\"card-head\"><svg viewBox=\"0 0 48 48\"><use href=\"#i-third\"></use></svg><div><h3>3<sup>rd</sup>-party IQ</h3><p>Every other system you run</p></div></header>\n      <div class=\"big\"><span class=\"num\">350+</span><span class=\"lbl\"><b>third-party connectors</b><br>for your systems of record</span></div>\n      <div class=\"row\"><span class=\"chip\">Copilot connectors</span><span class=\"chip\">MCP servers</span><span class=\"chip\">A2A</span></div>\n      <div class=\"sec\">Connected systems</div>\n      <div class=\"apps\">\n        <div class=\"app nl\"><b>Salesforce</b><small>CRM</small></div>\n        <div class=\"app nl\"><b>ServiceNow</b><small>IT service</small></div>\n        <div class=\"app nl\"><b>Workday</b><small>HR</small></div>\n        <div class=\"app nl\"><b>Jira</b><small>Work tracking</small></div>\n        <div class=\"app nl\"><b>Confluence</b><small>Wiki</small></div>\n        <div class=\"app nl\"><b>Box</b><small>Content</small></div>\n      </div>\n      <div class=\"note\">+ other apps via supported connectors and <b>MCP</b></div>"
};

export const DETAIL_SLIDES: Record<DetailKey, DetailSlideData> = {
  "work": {
    "key": "work",
    "title": "Work IQ",
    "titleHtml": "Work IQ",
    "titleBadge": null,
    "subtitle": "How your people work",
    "ledeHtml": "The intelligence layer that connects Copilot and agents to <b>how your organization works</b>: people, conversations, documents, decisions and business apps. It's <b>permission-aware by design</b>, so agents can understand the work and move it forward.",
    "c1": "#B07CFF",
    "c2": "#6F86FF",
    "iconKind": "symbol",
    "iconId": "i-work",
    "mainHtml": "<div class=\"wk-stack rv\" style=\"--d:.35s\">\n        <div class=\"lyr\"><div class=\"lyr-name\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-spark\"></use></svg><div>Inference<small>Reason &amp; act</small></div></div><div class=\"lyr-body\">Models, skills and MCP tools reason over context and take action.<div class=\"tags\"><span class=\"tag\">Work IQ MCP tools</span><span class=\"tag\">Agent-to-agent</span><span class=\"tag\">Long-running tasks</span></div></div></div>\n        <div class=\"lyr\"><div class=\"lyr-name\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-memory\"></use></svg><div>Memory<small>Remember</small></div></div><div class=\"lyr-body\">A persistent understanding of people, teams and priorities.<div class=\"tags\"><span class=\"tag\">Roles</span><span class=\"tag\">Priorities</span><span class=\"tag\">Preferences</span><span class=\"tag\">Work patterns</span></div></div></div>\n        <div class=\"lyr\"><div class=\"lyr-name\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-data\"></use></svg><div>Data<small>Unify</small></div></div><div class=\"lyr-body\">Email, meetings, chats, files, people and business apps.<div class=\"tags\"><span class=\"tag\">Semantic index</span><span class=\"tag\">Dataverse models</span><span class=\"tag\">Permission-trimmed</span></div></div></div>\n      </div>\n      <div class=\"pnl wk-graph rv\" style=\"--d:.5s\">\n        <span class=\"lbl\">Microsoft Graph</span>\n        <span class=\"wk-stat\">Every week: <b>90B</b> emails \u00b7 <b>15B</b> Teams messages \u00b7 <b>10B</b> new files \u00b7 per Microsoft</span>\n        <svg viewBox=\"0 0 770 336\">\n          <ellipse cx=\"385\" cy=\"176\" rx=\"285\" ry=\"100\" class=\"g-mesh\" fill=\"none\"></ellipse>\n          <path class=\"g-spoke\" d=\"M183.5 105.3 385 176M385 76V176M586.5 105.3 385 176M100 176H385M183.5 246.7 385 176M385 276V176\"></path>\n          <path class=\"g-flow\" d=\"M183.5 105.3 385 176M385 76V176M586.5 105.3 385 176M100 176H385M183.5 246.7 385 176M385 276V176\"></path>\n          <path class=\"wk-ext\" d=\"M670 176H385M586.5 246.7 385 176\"></path>\n          <path class=\"g-flow\" d=\"M670 176H385M586.5 246.7 385 176\"></path>\n          <rect class=\"g-pulse\" x=\"280\" y=\"153\" width=\"210\" height=\"46\" rx=\"23\"></rect>\n          <g class=\"g-center\"><rect x=\"280\" y=\"153\" width=\"210\" height=\"46\" rx=\"23\"></rect><svg x=\"294\" y=\"162\" width=\"28\" height=\"28\" viewBox=\"0 0 32 32\"><use href=\"#m365-org\"></use></svg><text x=\"330\" y=\"182\" style=\"font-size:17px\">Microsoft Graph</text></g>\n          <text class=\"g-lbl wk-l\" x=\"183.5\" y=\"77\">Email</text><svg x=\"163.5\" y=\"85.3\" width=\"40\" height=\"40\" viewBox=\"0 0 32 32\"><use href=\"#s-mail\"></use></svg>\n          <text class=\"g-lbl wk-l\" x=\"385\" y=\"48\">Meetings</text><svg x=\"365\" y=\"56\" width=\"40\" height=\"40\" viewBox=\"0 0 32 32\"><use href=\"#s-meet\"></use></svg>\n          <text class=\"g-lbl wk-l\" x=\"586.5\" y=\"77\">Chats</text><svg x=\"566.5\" y=\"85.3\" width=\"40\" height=\"40\" viewBox=\"0 0 32 32\"><use href=\"#s-chat\"></use></svg>\n          <svg x=\"80\" y=\"156\" width=\"40\" height=\"40\" viewBox=\"0 0 32 32\"><use href=\"#s-file\"></use></svg><text class=\"g-lbl wk-l\" x=\"100\" y=\"216\">Files</text>\n          <svg x=\"163.5\" y=\"226.7\" width=\"40\" height=\"40\" viewBox=\"0 0 32 32\"><use href=\"#s-people\"></use></svg><text class=\"g-lbl wk-l\" x=\"183.5\" y=\"286\">People</text>\n          <svg x=\"365\" y=\"256\" width=\"40\" height=\"40\" viewBox=\"0 0 32 32\"><use href=\"#s-cal\"></use></svg><text class=\"g-lbl wk-l\" x=\"385\" y=\"316\">Calendar</text>\n          <rect class=\"wk-xt\" x=\"648\" y=\"154\" width=\"44\" height=\"44\" rx=\"11\"></rect><svg x=\"656\" y=\"162\" width=\"28\" height=\"28\" viewBox=\"0 0 32 32\"><use href=\"#s-biz\"></use></svg><text class=\"g-lbl wk-l\" x=\"670\" y=\"218\">Business apps</text>\n          <rect class=\"wk-xt\" x=\"564.5\" y=\"224.7\" width=\"44\" height=\"44\" rx=\"11\"></rect><svg x=\"572.5\" y=\"232.7\" width=\"28\" height=\"28\" viewBox=\"0 0 32 32\"><use href=\"#s-plug\"></use></svg><text class=\"g-lbl wk-l\" x=\"586.5\" y=\"288\">Copilot connectors</text>\n        </svg>\n      </div>\n      <div class=\"pnl tint wk-build rv\" style=\"--d:.65s\">\n        <span class=\"lbl\">Build with Work IQ</span>\n        <h5>One context layer, any agent</h5>\n        <div class=\"bl-row\"><span class=\"ic\"><i class=\"mono\">MCP</i></span><div><b>Remote MCP server</b><span>Context and action tools for any agent</span></div></div>\n        <div class=\"bl-row\"><span class=\"ic\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-a2a\"></use></svg></span><div><b>Agent-to-agent (A2A)</b><span>Delegate multi-step work to Work IQ</span></div></div>\n        <div class=\"bl-row\"><span class=\"ic\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-api\"></use></svg></span><div><b>REST &amp; Retrieve APIs</b><span>Cited, permission-trimmed, one call</span></div></div>\n        <div class=\"bl-row\"><span class=\"ic\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-cli\"></use></svg></span><div><b>CLI &amp; local MCP</b><span>GitHub Copilot, Claude Code, Cursor and more</span></div></div>\n        <div class=\"bl-row\"><span class=\"ic\"><svg viewBox=\"0 0 48 48\"><use href=\"#p-studio\"></use></svg></span><div><b>Copilot Studio &amp; Agent Builder</b><span>Built in for low-code agents</span></div></div>\n        <div class=\"bl-row\"><span class=\"ic\"><svg viewBox=\"0 0 48 48\"><use href=\"#p-foundry\"></use></svg></span><div><b>Microsoft Foundry</b><span>Work IQ tool for pro-code agents</span></div></div>\n        <p class=\"wk-note\">Work IQ API is generally available and billed in Copilot Credits. Use through Microsoft 365 Copilot's prebuilt agents is covered by the license.</p>\n      </div>",
    "footHtml": "<span class=\"lbl\">Powers</span>\n      <span class=\"pill\"><svg viewBox=\"0 0 48 48\"><use href=\"#i-copilot\"></use></svg>Microsoft 365 Copilot</span>\n      <span class=\"pill\"><svg viewBox=\"0 0 48 48\"><use href=\"#p-studio\"></use></svg>Copilot Studio</span>\n      <span class=\"pill\"><svg viewBox=\"0 0 48 48\"><use href=\"#p-foundryagent\"></use></svg>Foundry agents</span>\n      <span class=\"pill\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-code\"></use></svg>GitHub Copilot</span>\n      <span class=\"pill\">Third-party AI assistants</span>\n      <i class=\"sep\"></i>\n      <span class=\"lbl\">Governed</span>\n      <span class=\"pill c\"><svg viewBox=\"0 0 16 16\" style=\"color:var(--c1)\"><use href=\"#m-lock\"></use></svg>Entra delegated auth</span>\n      <span class=\"pill c\">Allow \u00b7 block \u00b7 ask a person first (preview)</span>\n      <span class=\"pill c\">Guardrails and audit</span>",
    "igniteDate": "Announced November 2026",
    "igniteHeadingHtml": "What's new in <span>Work IQ</span>",
    "igniteSource": "Sources: Microsoft IQ blog (Nov 17, 2026) \u00b7 What's new in Work IQ at Ignite 2026",
    "igniteItems": [
      {
        "title": "Business Applications in Work IQ",
        "href": "https://www.microsoft.com/en-us/dynamics-365/blog/it-professional/2026/11/18/business-applications-work-iq-generally-available/#:~:text=announcing%20the%20general%20availability%20of%20Business%20Applications%20in%20Work%20IQ",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Dynamics 365 and Power Apps context. ERP is in preview."
      },
      {
        "title": "Retrieve",
        "href": "https://azure.microsoft.com/en-us/blog/introducing-the-new-microsoft-iq-putting-your-organizations-intelligence-to-work-in-every-agent/#work-iq:~:text=Retrieve%2C%20now%20generally%20available%2C%20returns%20grounded%2C%20permission%2Dtrimmed%20Microsoft%20365%20content",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Permission-trimmed Microsoft 365 and connector content in one call. The MCP tool is in preview."
      },
      {
        "title": "Real-time meeting context",
        "href": "https://azure.microsoft.com/en-us/blog/introducing-the-new-microsoft-iq-putting-your-organizations-intelligence-to-work-in-every-agent/#work-iq:~:text=Real%2Dtime%20meeting%20context%2C%20now%20generally%20available",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Agents act on live Teams transcripts mid-meeting. Developer APIs are in preview."
      },
      {
        "title": "Long-running tasks & agent-to-agent",
        "href": "https://techcommunity.microsoft.com/blog/microsoft_365blog/whats-new-in-work-iq-at-ignite-2026-agents-that-get-work-done/4572219#community-4572219-toc-hId-1367087454:~:text=Agents%20can%20take%20on%20longer%2Drunning%20tasks%20and%20ask%20for%20more%20information",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Multi-step work that pauses for clarifying questions"
      },
      {
        "title": "Granular MCP policies",
        "href": "https://azure.microsoft.com/en-us/blog/introducing-the-new-microsoft-iq-putting-your-organizations-intelligence-to-work-in-every-agent/#work-iq:~:text=Granular%20MCP%20policies%20%28generally%20available%29%20scope%20access%20by%20path",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Scope access by path, audience and trusted app"
      },
      {
        "title": "Memory",
        "href": "https://azure.microsoft.com/en-us/blog/introducing-the-new-microsoft-iq-putting-your-organizations-intelligence-to-work-in-every-agent/#work-iq:~:text=In%20public%20preview%2C%20Memory%2C%20Word%2C%20Excel%2C%20and%20PowerPoint%20creation%20and%20editing",
        "statusClass": "pv",
        "status": "Preview",
        "desc": "Carries priorities and preferences across sessions"
      },
      {
        "title": "Word, Excel & PowerPoint creation",
        "href": "https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/office-agent-iq#:~:text=create%20and%20edit%20Word%20documents%2C%20Excel%20workbooks%2C%20and%20PowerPoint%20presentations",
        "statusClass": "pv",
        "status": "Preview",
        "desc": "Agents create and edit real Office documents"
      },
      {
        "title": "Listen event subscriptions",
        "href": "https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/listen#:~:text=subscribe%20to%20workplace%20events%20instead%20of%20polling%20a%20mailbox%20or%20calendar",
        "statusClass": "pv",
        "status": "Preview",
        "desc": "Agents react to events instead of polling"
      },
      {
        "title": "Agent policy governance",
        "href": "https://techcommunity.microsoft.com/blog/microsoft_365blog/whats-new-in-work-iq-at-ignite-2026-agents-that-get-work-done/4572219#community-4572219-toc-hId-2047145824:~:text=Policies%20can%20allow%20an%20action%2C%20block%20it%2C%20or%20ask%20a%20person%20first",
        "statusClass": "pv",
        "status": "Preview",
        "desc": "Policies can require human approval before agents act"
      }
    ]
  },
  "fabric": {
    "key": "fabric",
    "title": "Fabric IQ",
    "titleHtml": "Fabric IQ",
    "titleBadge": null,
    "subtitle": "The state of your business",
    "ledeHtml": "Fabric IQ unifies your data in <b>OneLake</b> and lifts it into governed business context: <b>entities, relationships, metrics and rules</b>. People and agents can then reason in the language of the business, not tables.",
    "c1": "#2FD6A0",
    "c2": "#14A9C4",
    "iconKind": "symbol",
    "iconId": "i-fabric",
    "mainHtml": "<div class=\"fb-col\">\n        <div class=\"pnl fb-work rv\" style=\"--d:.3s\"><span class=\"lbl\">IQ workload in Fabric</span><span class=\"pill c\">Ontology</span><span class=\"pill c\">Power BI semantic model</span><span class=\"pill c\">Graph</span><span class=\"pill c\">Data agents</span><span class=\"pill c\">Operations agents</span><span class=\"pill c\">Planning</span></div>\n        <div class=\"lyr fb-onto rv\" style=\"--d:.4s\"><div class=\"lyr-name\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-onto\"></use></svg><div>Ontology<small>Operational intelligence \u00b7 preview</small></div></div><div class=\"lyr-body\">Entities, relationships, rules and actions bound to live data. Generate one from a semantic model or import RDF/OWL.\n          <svg viewBox=\"0 0 926 138\">\n            <path class=\"on-edge\" d=\"M110 22H190M300 22H380M110 104H190M300 104H380M490 104H570M245 89V37M680 104H704\"></path>\n            <path class=\"on-edge\" d=\"M699 99l6 5-6 5\"></path>\n            <text class=\"on-elbl\" x=\"150\" y=\"14\">supplies</text><text class=\"on-elbl\" x=\"340\" y=\"14\">made at</text>\n            <text class=\"on-elbl\" x=\"150\" y=\"96\">places</text><text class=\"on-elbl\" x=\"340\" y=\"96\">ships via</text><text class=\"on-elbl\" x=\"530\" y=\"96\">tracked by</text>\n            <text class=\"on-elbl\" x=\"252\" y=\"67\" style=\"text-anchor:start\">contains</text>\n            <g class=\"on-node\"><rect x=\"0\" y=\"7\" width=\"110\" height=\"30\" rx=\"15\"></rect><text x=\"55\" y=\"27\">Supplier</text></g>\n            <g class=\"on-node\"><rect x=\"190\" y=\"7\" width=\"110\" height=\"30\" rx=\"15\"></rect><text x=\"245\" y=\"27\">Product</text></g>\n            <g class=\"on-node\"><rect x=\"380\" y=\"7\" width=\"110\" height=\"30\" rx=\"15\"></rect><text x=\"435\" y=\"27\">Plant</text></g>\n            <g class=\"on-node\"><rect x=\"0\" y=\"89\" width=\"110\" height=\"30\" rx=\"15\"></rect><text x=\"55\" y=\"109\">Customer</text></g>\n            <g class=\"on-node\"><rect x=\"190\" y=\"89\" width=\"110\" height=\"30\" rx=\"15\"></rect><text x=\"245\" y=\"109\">Order</text></g>\n            <g class=\"on-node\"><rect x=\"380\" y=\"89\" width=\"110\" height=\"30\" rx=\"15\"></rect><text x=\"435\" y=\"109\">Shipment</text></g>\n            <g class=\"on-node\"><rect x=\"570\" y=\"89\" width=\"110\" height=\"30\" rx=\"15\"></rect><text x=\"620\" y=\"109\">Sensor</text><circle class=\"on-live\" cx=\"664\" cy=\"104\" r=\"4\"></circle></g>\n            <g class=\"on-rule\"><rect x=\"712\" y=\"44\" width=\"214\" height=\"94\" rx=\"12\"></rect><text class=\"t1\" x=\"726\" y=\"66\">RULE \u2192 ACTION</text><text class=\"t2\" x=\"726\" y=\"88\">Temp &gt; 8 \u00b0C for 15 min</text><text class=\"t2\" x=\"726\" y=\"107\">\u2192 Flag cold-chain breach</text><text class=\"t2\" x=\"726\" y=\"126\">\u2192 Notify carrier, reroute</text></g>\n          </svg></div></div>\n        <div class=\"lyr rv\" style=\"--d:.5s\"><div class=\"lyr-name\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-pbi\"></use></svg><div>Semantic model<small>Business intelligence</small></div></div><div class=\"lyr-body\">Curated measures, hierarchies and trusted KPIs. DAX measures can be linked into the ontology as metrics (preview).<div class=\"tags\"><span class=\"tag\">Power BI</span><span class=\"tag\">DAX measures</span><span class=\"tag\">Semantic views (preview)</span></div></div></div>\n        <div class=\"lyr fb-lake rv\" style=\"--d:.6s\"><div class=\"lyr-name\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-onelake\"></use></svg><div>OneLake<small>Unified data</small></div></div><div class=\"lyr-body\">One governed, multicloud data foundation in open formats.<div class=\"tags\"><span class=\"tag\">Delta &amp; Iceberg</span><span class=\"tag\">OneLake catalog</span><span class=\"tag\">OneLake security</span><span class=\"tag\">IQ sharing (preview)</span></div></div></div>\n        <div class=\"fb-src rv\" style=\"--d:.7s\">\n          <div class=\"fb-grp\"><div class=\"tiles\">\n            <div class=\"srcT nl\">SAP</div>\n            <div class=\"srcT nl\">Oracle</div>\n            <div class=\"srcT\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-sql\"></use></svg>Azure SQL</div>\n            <div class=\"srcT\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-cosmos\"></use></svg>Cosmos DB</div>\n            <div class=\"srcT\"><svg viewBox=\"0 0 32 32\"><use href=\"#p-sqlserver\"></use></svg>SQL Server</div>\n          </div><div class=\"gl\">Mirroring \u00b7 replicated</div></div>\n          <div class=\"fb-grp\"><div class=\"tiles\">\n            <div class=\"srcT\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-dbx\"></use></svg>Azure<br>Databricks</div>\n            <div class=\"srcT nl\">Snowflake</div>\n          </div><div class=\"gl\">Metadata mirroring</div></div>\n          <div class=\"fb-grp sc\"><div class=\"tiles\">\n            <div class=\"srcT dash nl\">Amazon S3</div>\n            <div class=\"srcT dash\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-blob\"></use></svg>ADLS Gen2</div>\n            <div class=\"srcT dash\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-sp\"></use></svg>SharePoint &amp;<br>OneDrive</div>\n            <div class=\"srcT dash\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-dv\"></use></svg>Dataverse</div>\n            <div class=\"srcT dash nl\">Salesforce<br>Data 360<small>preview</small></div>\n          </div><div class=\"gl\">Shortcuts \u00b7 zero-copy</div></div>\n        </div>\n      </div>",
    "footHtml": "<span class=\"lbl\">Shows up in</span>\n      <span class=\"pill\"><svg viewBox=\"0 0 48 48\"><use href=\"#i-copilot\"></use></svg>Microsoft Copilot</span>\n      <span class=\"pill\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-xl\"></use></svg>Excel</span>\n      <span class=\"pill\"><svg viewBox=\"0 0 48 48\"><use href=\"#p-studio\"></use></svg>Copilot Studio</span>\n      <span class=\"pill\"><svg viewBox=\"0 0 48 48\"><use href=\"#p-foundry\"></use></svg>Microsoft Foundry</span>\n      <span class=\"pill\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-code\"></use></svg>GitHub Copilot</span>\n      <i class=\"sep\"></i>\n      <span class=\"pill c\"><b style=\"color:#fff\">44,000+</b>&nbsp;paid Fabric customers</span>\n      <span class=\"d-src\">Customer count: Microsoft Fabric at Ignite 2026</span>",
    "igniteDate": "Announced November 2026",
    "igniteHeadingHtml": "What's new in <span>Fabric IQ</span>",
    "igniteSource": "Sources: Microsoft IQ blog \u00b7 Fabric IQ and OneLake Ignite 2026 blogs \u00b7 Book of News",
    "igniteItems": [
      {
        "title": "Semantic models in Microsoft Copilot",
        "href": "https://community.fabric.microsoft.com/blog/fbc_fabricupdatesblogs/bringing-trusted-fabric-iq-context-to-wherever-people-and-agents-work/5423049#:~:text=Power%20BI%20semantic%20models%20in%20Microsoft%20Copilot%20are%20already%20generally%20available",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Governed Power BI answers in Copilot Chat and Cowork"
      },
      {
        "title": "Fabric IQ MCP & Skills for Fabric",
        "href": "https://community.fabric.microsoft.com/blog/fbc_fabricupdatesblogs/bringing-trusted-fabric-iq-context-to-wherever-people-and-agents-work/5423049#:~:text=Fabric%20IQ%20MCP%2C%20now%20generally%20available",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Any MCP agent can query governed Power BI content"
      },
      {
        "title": "Fabric apps",
        "href": "https://community.fabric.microsoft.com/blog/fbc_fabricupdatesblogs/build-governed-data-apps-with-microsoft-fabric-apps-generally-available/5423011#:~:text=today%20at%20Microsoft%20Ignite%2C%20both%20are%20generally%20available",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Governed apps on OneLake. Copilot-built apps are in preview."
      },
      {
        "title": "Salesforce Data 360 \u2194 OneLake",
        "href": "https://news.microsoft.com/source/2026/11/17/microsoft-and-salesforce-announce-copilotforce-bringing-trusted-customer-context-and-action-into-microsoft-ai-experiences/#:~:text=Data%20Federation%2C%20now%20generally%20available",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Zero-copy Data Federation. The shortcut is in preview."
      },
      {
        "title": "Fabric data agents in Microsoft Copilot",
        "href": "https://community.fabric.microsoft.com/blog/fbc_fabricupdatesblogs/bringing-trusted-fabric-iq-context-to-wherever-people-and-agents-work/5423049#:~:text=bringing%20Fabric%20data%20agents%20to%20Microsoft%20Copilot%2C%20with%20general%20availability%20coming%20soon",
        "statusClass": "gan",
        "status": "GA announced",
        "desc": "Attach data agents in Copilot Chat and Cowork; GA coming soon"
      },
      {
        "title": "Fabric IQ in Excel",
        "href": "https://community.fabric.microsoft.com/blog/fbc_fabricupdatesblogs/bringing-trusted-fabric-iq-context-to-wherever-people-and-agents-work/5423049#:~:text=can%20build%20a%20live%2C%20Fabric%2Dconnected%20PivotTable%20to%20back%20it%20up",
        "statusClass": "pv",
        "status": "Preview",
        "desc": "Edit with Copilot builds live, Fabric-connected PivotTables"
      },
      {
        "title": "Ontologies in GitHub Copilot",
        "href": "https://community.fabric.microsoft.com/blog/fbc_fabricupdatesblogs/bringing-trusted-fabric-iq-context-to-wherever-people-and-agents-work/5423049#:~:text=bringing%20ontologies%20in%20Fabric%20IQ%20to%20GitHub%20Copilot%2C%20in%20preview",
        "statusClass": "pv",
        "status": "Preview",
        "desc": "Code grounded in your entities, relationships and rules"
      },
      {
        "title": "Semantic views",
        "href": "https://community.fabric.microsoft.com/blog/fbc_fabricupdatesblogs/onelake-the-unified-foundation-for-data-context-governance-and-ai/5423035#:~:text=define%20business%20metrics%20once%2C%20alongside%20their%20data%20in%20OneLake",
        "statusClass": "pv",
        "status": "Preview",
        "desc": "Define metrics once in OneLake as open YAML"
      },
      {
        "title": "IQ sharing for ontologies",
        "href": "https://community.fabric.microsoft.com/blog/fbc_fabricupdatesblogs/onelake-the-unified-foundation-for-data-context-governance-and-ai/5423035#:~:text=that%20customers%20can%20share%2C%20so%20providers%20can%20share%20the%20business%20entities",
        "statusClass": "pv",
        "status": "Preview",
        "desc": "Zero-copy, cross-tenant sharing with partners"
      }
    ]
  },
  "foundry": {
    "key": "foundry",
    "title": "Foundry IQ",
    "titleHtml": "Foundry IQ",
    "titleBadge": null,
    "subtitle": "Your unstructured data",
    "ledeHtml": "Foundry IQ turns policies, procedures and authoritative documents into <b>reusable knowledge bases</b>. Agentic retrieval plans, searches and ranks across the sources you connect, returning <b>permission-aware answers with citations</b> while using fewer tokens.",
    "c1": "#7C8CFF",
    "c2": "#A86BFF",
    "iconKind": "symbol",
    "iconId": "i-foundry",
    "mainHtml": "<svg class=\"fd-flow\" viewBox=\"0 0 1210 626\"><path d=\"M252 170H284M252 320H284M252 470H284M848 170H816M848 320H816M848 470H816\"></path></svg>\n      <div class=\"pnl fd-apps rv\" style=\"--d:.3s\">\n        <span class=\"lbl\">Agents &amp; apps</span>\n        <h5>One base, many agents</h5>\n        <div class=\"bl-row\"><span class=\"ic\"><svg viewBox=\"0 0 48 48\"><use href=\"#p-foundryagent\"></use></svg></span><div><b>Foundry Agent Service</b><span>Attached as an MCP tool</span></div></div>\n        <div class=\"bl-row\"><span class=\"ic\"><svg viewBox=\"0 0 48 48\"><use href=\"#p-studio\"></use></svg></span><div><b>Copilot Studio</b><span>Foundry IQ tool per agent</span></div></div>\n        <div class=\"bl-row\"><span class=\"ic\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-api\"></use></svg></span><div><b>Agent Framework</b><span>REST APIs and SDKs</span></div></div>\n        <div class=\"bl-row\"><span class=\"ic\"><i class=\"mono\">MCP</i></span><div><b>MCP-compatible hosts</b><span>Claude, ChatGPT, LangChain</span></div></div>\n        <div class=\"bl-row\"><span class=\"ic\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-cli\"></use></svg></span><div><b>GitHub Copilot CLI</b><span>foundry-iq-skills (preview)</span></div></div>\n        <div class=\"fd-cust\"><span class=\"lbl\">Featured at Ignite 2026</span><div class=\"tags\"><span class=\"tag\">McKinsey</span><span class=\"tag\">Rockwell Automation</span><span class=\"tag\">OneStream</span></div></div>\n      </div>\n      <div class=\"pnl tint fd-kb rv\" style=\"--d:.45s\">\n        <span class=\"lbl\">Knowledge base \u00b7 agentic retrieval</span>\n        <h5>Plan, retrieve, rank, cite</h5>\n        <p class=\"sub\">A reusable, top-level object: knowledge sources plus retrieval settings.</p>\n        <div class=\"fd-steps\">\n          <div class=\"fd-step\"><i>1</i><b>Plan</b><span>An LLM or Retriever 1 plans subqueries above minimal effort</span></div>\n          <div class=\"fd-step\"><i>2</i><b>Retrieve</b><span>Parallel keyword, vector and hybrid search</span></div>\n          <div class=\"fd-step\"><i>3</i><b>Rank</b><span>Semantic reranking keeps the best evidence</span></div>\n          <div class=\"fd-step\"><i>4</i><b>Respond</b><span>Extracted content or an answer, with citations</span></div>\n        </div>\n        <span class=\"lbl fd-cap\">Reasoning effort</span>\n        <div class=\"fd-dial\"><span>Minimal</span><span>Low</span><span class=\"on\">Medium</span><span>Auto <em>preview</em></span></div>\n        <span class=\"lbl fd-cap\">Trusted by design</span>\n        <div class=\"fd-trust\">\n          <div><b>Permissions</b>Trimmed per caller; indexed sources use synced ACLs</div>\n          <div><b>Purview labels</b>Enforced at read time; fails closed (preview)</div>\n          <div><b>Citations</b>References on every retrieval</div>\n        </div>\n        <div class=\"fd-ban\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-spark\"></use></svg><div><b>Microsoft Retriever 1</b><span>6\u00d7+ faster, 83.6% fewer tokens vs. medium effort</span></div><span class=\"st pv\">Preview</span></div>\n        <div class=\"fd-ban\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-onto\"></use></svg><div><b>Knowledge graphs</b><span>Entity and topic graphs, queried in natural language or GQL</span></div><span class=\"st pv\">Preview</span></div>\n      </div>\n      <div class=\"pnl fd-src rv\" style=\"--d:.6s\">\n        <span class=\"lbl\">Knowledge sources</span>\n        <h5>Indexed \u00b7 kept fresh</h5>\n        <div class=\"fd-grid\">\n          <div class=\"srcT\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-sp\"></use></svg>SharePoint</div>\n          <div class=\"srcT\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-blob\"></use></svg>Blob &amp; ADLS</div>\n          <div class=\"srcT\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-onelake\"></use></svg>OneLake</div>\n          <div class=\"srcT\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-sql\"></use></svg>Azure SQL</div>\n          <div class=\"srcT\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-upload\"></use></svg>File upload</div>\n          <div class=\"srcT\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-idx\"></use></svg>Search index</div>\n        </div>\n        <h5>Remote \u00b7 queried live</h5>\n        <div class=\"fd-grid\">\n          <div class=\"srcT\"><svg viewBox=\"0 0 48 48\"><use href=\"#i-web\"></use></svg>Web</div>\n          <div class=\"srcT p\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-sp\"></use></svg>SharePoint</div>\n          <div class=\"srcT p\"><svg viewBox=\"0 0 48 48\"><use href=\"#i-work\"></use></svg>Work IQ</div>\n          <div class=\"srcT p\"><svg viewBox=\"0 0 48 48\"><use href=\"#p-dataagent\"></use></svg>Fabric data agent</div>\n          <div class=\"srcT p\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-onto\"></use></svg>Fabric ontology</div>\n          <div class=\"srcT p nl\">MCP server</div>\n        </div>\n        <p class=\"fd-key\"><i></i>Preview source</p>\n      </div>",
    "footHtml": "<span class=\"lbl\">Microsoft-reported</span>\n      <span class=\"pill c\">Up to&nbsp;<b style=\"color:#fff\">54%</b>&nbsp;higher recall vs. standalone search</span>\n      <span class=\"pill c\"><b style=\"color:#fff\">34%</b>&nbsp;token savings</span>\n      <span class=\"pill c\">Retriever 1:&nbsp;<b style=\"color:#fff\">5.09 s \u2192 0.76 s</b>&nbsp;median latency</span>\n      <i class=\"sep\"></i>\n      <span class=\"pill\">First <b style=\"color:#fff\">&nbsp;50M&nbsp;</b> agentic-retrieval tokens free monthly</span>\n      <span class=\"d-src\">Recall and savings: Foundry IQ blog, June 2026 \u00b7 Retriever 1: Ignite 2026 blog \u00b7 Free tokens: Azure AI Search pricing, minimal to medium effort</span>",
    "igniteDate": "Announced November 2026",
    "igniteHeadingHtml": "What's new in <span>Foundry IQ</span>",
    "igniteSource": "Sources: Microsoft IQ blog \u00b7 Foundry IQ knowledge graphs and Retriever 1 blogs \u00b7 Book of News",
    "igniteItems": [
      {
        "title": "SharePoint (indexed) source",
        "href": "https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/foundry-iq-introducing-knowledge-graphs-engineered-for-agents/4572683#community-4572683-toc-hId-1367091509:~:text=SharePoint%20knowledge%20source%20with%20permissions%2C%20generally%20available",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Enforces SharePoint and Entra permissions at query time"
      },
      {
        "title": "Azure SQL & file-upload sources",
        "href": "https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/foundry-iq-introducing-knowledge-graphs-engineered-for-agents/4572683#community-4572683-toc-hId-1620818364:~:text=Azure%20SQL%20Database%20and%20file%20upload%20knowledge%20sources%20are%20generally%20available",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Relational rows and direct uploads join Blob and OneLake"
      },
      {
        "title": "Source permissions",
        "href": "https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/foundry-iq-introducing-knowledge-graphs-engineered-for-agents/4572683#community-4572683-toc-hId--186636099:~:text=Source%20permissions%2C%20generally%20available",
        "statusClass": "ga",
        "status": "GA",
        "desc": "SharePoint, ADLS Gen2 and Blob access enforced per caller"
      },
      {
        "title": "Semantic chunking & image descriptions",
        "href": "https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/foundry-iq-introducing-knowledge-graphs-engineered-for-agents/4572683#community-4572683-toc-hId-1620818364:~:text=Semantic%20chunking%20and%20image%20descriptions%2C%20generally%20available",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Split by meaning; make images searchable"
      },
      {
        "title": "Foundry IQ Serverless",
        "href": "https://learn.microsoft.com/en-us/azure/search/whats-new#:~:text=Serverless%20is%20now%20generally%20available%20alongside%20Dedicated%20pricing",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Usage-based and scales to zero, now generally available"
      },
      {
        "title": "Knowledge graphs",
        "href": "https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/foundry-iq-introducing-knowledge-graphs-engineered-for-agents/4572683#community-4572683-toc-hId-1367091509:~:text=Knowledge%20graphs%2C%20public%20preview",
        "statusClass": "pv",
        "status": "Preview",
        "desc": "Entity and topic graphs, queried in language or GQL, with citations"
      },
      {
        "title": "Microsoft Retriever 1",
        "href": "https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/foundry-iq-introducing-knowledge-graphs-engineered-for-agents/4572683#community-4572683-toc-hId-1367091509:~:text=A%20specialized%20retrieval%20model%20inside%20Foundry%20IQ",
        "statusClass": "pv",
        "status": "Preview",
        "desc": "Microsoft-trained retrieval model; no frontier model or reindexing"
      },
      {
        "title": "Purview sensitivity labels",
        "href": "https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/foundry-iq-introducing-knowledge-graphs-engineered-for-agents/4572683#community-4572683-toc-hId--186636099:~:text=Purview%20sensitivity%2Dlabel%20enforcement%2C%20public%20preview",
        "statusClass": "pv",
        "status": "Preview",
        "desc": "Label policy enforced at read time; fails closed"
      },
      {
        "title": "Fabric-sourced grounding",
        "href": "https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/foundry-iq-introducing-knowledge-graphs-engineered-for-agents/4572683#community-4572683-toc-hId-1620818364:~:text=OneLake%20shortcuts%20and%20mirrored%20items%20are%20public%20preview",
        "statusClass": "pv",
        "status": "Preview",
        "desc": "OneLake shortcuts and mirrored items as sources"
      },
      {
        "title": "Foundry IQ in every project",
        "href": "https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/foundry-iq-now-managed-for-you-in-every-foundry-project/4573316#community-4573316-toc-hId--1130897734:~:text=every%20Microsoft%20Foundry%20project%20will%20include%20a%20managed%20Foundry%20IQ%20resource",
        "statusClass": "pp",
        "status": "Private preview",
        "desc": "Managed serverless knowledge, nothing to provision"
      }
    ]
  },
  "web": {
    "key": "web",
    "title": "Web IQ",
    "titleHtml": "Web IQ",
    "titleBadge": null,
    "subtitle": "Fresh, real-world context",
    "ledeHtml": "Web IQ grounds agents in Microsoft's own web index. It returns <b>cited, passage-level evidence</b> from the web, news, places and weather, and <b>you control which sources count</b>.",
    "c1": "#3CC4F5",
    "c2": "#2B7FFF",
    "iconKind": "symbol",
    "iconId": "i-web",
    "mainHtml": "<div class=\"pnl wb-how rv\" style=\"--d:.3s\">\n        <span class=\"lbl\">How it works</span>\n        <h5>Retrieval for any model</h5>\n        <ol class=\"wb-steps\">\n          <li><i>1</i><div><b>Your agent asks</b><span>REST, MCP or SDKs, with any model</span></div></li>\n          <li><i>2</i><div><b>Auto retrieves</b><span>One call covers web, news, places, weather and more</span></div></li>\n          <li><i>3</i><div><b>Auto Advanced refines</b><span>Weighs evidence, re-queries and retrieves again</span></div></li>\n          <li><i>4</i><div><b>Evidence, not pages</b><span>Cited passages, so fewer tokens</span></div></li>\n          <li><i>5</i><div><b>Your model answers</b><span>Retrieval only, so you keep your choice of model</span></div></li>\n        </ol>\n        <div class=\"wb-use\"><span class=\"lbl\">Grounding at global scale</span><p>Powers <b>Microsoft Copilot</b> and <b>ChatGPT</b><small>Per Microsoft, June 2026</small></p><div class=\"tags\"><span class=\"tag\">Foundry web search</span><span class=\"tag\">Any MCP client</span><span class=\"tag\">IQ plugins</span></div></div>\n      </div>\n      <div class=\"wb-center rv\" style=\"--d:.45s\">\n        <svg class=\"wb-lines\" viewBox=\"0 0 430 626\"><path d=\"M215 230 154 54M215 230 276 54M215 230 363 157M215 230 363 303M215 230 276 406M215 230 154 406M215 230 67 303M215 230 67 157\"></path></svg>\n        <svg class=\"wb-globe\" viewBox=\"0 0 108 108\">\n          <defs>\n            <radialGradient id=\"g-globe2\" cx=\".36\" cy=\".3\" r=\".85\"><stop offset=\"0\" stop-color=\"#86DEFF\"></stop><stop offset=\".5\" stop-color=\"#2A86F0\"></stop><stop offset=\"1\" stop-color=\"#0A2A72\"></stop></radialGradient>\n            <clipPath id=\"clip-globe2\"><circle cx=\"54\" cy=\"54\" r=\"38\"></circle></clipPath>\n          </defs>\n          <circle cx=\"54\" cy=\"54\" r=\"51\" fill=\"none\" stroke=\"rgba(60,196,245,.35)\" stroke-dasharray=\"1.5 3.5\" stroke-width=\".6\"></circle>\n          <circle cx=\"54\" cy=\"54\" r=\"38\" fill=\"url(#g-globe2)\"></circle>\n          <g clip-path=\"url(#clip-globe2)\" fill=\"none\" stroke=\"rgba(255,255,255,.42)\" stroke-width=\".7\">\n            <path d=\"M0 54H108M0 35H108M0 73H108\"></path>\n            <ellipse cx=\"54\" cy=\"54\" rx=\"38\" ry=\"38\"></ellipse>\n            <ellipse cx=\"54\" cy=\"54\" rx=\"0\" ry=\"38\"></ellipse>\n            <ellipse cx=\"54\" cy=\"54\" rx=\"19\" ry=\"38\"></ellipse>\n          </g>\n          <ellipse cx=\"42\" cy=\"38\" rx=\"15\" ry=\"9\" fill=\"#fff\" opacity=\".13\"></ellipse>\n          <g transform=\"rotate(-22 54 54)\"><ellipse cx=\"54\" cy=\"54\" rx=\"53\" ry=\"15\" fill=\"none\" stroke=\"rgba(130,225,255,.55)\" stroke-width=\".6\"></ellipse></g>\n        </svg>\n        <span class=\"vchip\" style=\"left:154px;top:54px\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-web\"></use></svg>Web</span>\n        <span class=\"vchip\" style=\"left:276px;top:54px\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-news\"></use></svg>News</span>\n        <span class=\"vchip\" style=\"left:363px;top:157px\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-img\"></use></svg>Images</span>\n        <span class=\"vchip\" style=\"left:363px;top:303px\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-vid\"></use></svg>Videos</span>\n        <span class=\"vchip\" style=\"left:276px;top:406px\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-place\"></use></svg>Places</span>\n        <span class=\"vchip\" style=\"left:154px;top:406px\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-wx\"></use></svg>Weather</span>\n        <span class=\"vchip pp\" style=\"left:67px;top:303px\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-cart\"></use></svg>Commerce</span>\n        <span class=\"vchip\" style=\"left:67px;top:157px\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-browse\"></use></svg>Browse</span>\n        <div class=\"wb-stats\">\n          <div><b>207.5M</b><span>places in 200+ markets</span></div>\n          <div><b>40B+</b><span>product offers (private preview)</span></div>\n          <div><b>243</b><span>countries &amp; territories with weather</span></div>\n        </div>\n      </div>\n      <div class=\"pnl tint wb-ctl rv\" style=\"--d:.6s\">\n        <span class=\"lbl\">Enterprise controls</span>\n        <h5>You decide which sources count</h5>\n        <div class=\"wb-rules\">\n          <div><svg viewBox=\"0 0 16 16\"><use href=\"#m-ok\"></use></svg>Include regulator domains<code>domain</code></div>\n          <div><svg viewBox=\"0 0 16 16\"><use href=\"#m-ok\"></use></svg>Include partner pages<code>path</code></div>\n          <div class=\"no\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-no\"></use></svg>Exclude unvetted sites<code>exclusion wins</code></div>\n        </div>\n        <div class=\"bl-row\"><span class=\"ic\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-shield\"></use></svg></span><div><b>Scopes</b><span>Include or exclude domains, paths and URLs</span></div></div>\n        <div class=\"bl-row\"><span class=\"ic\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-book\"></use></svg></span><div><b>Bring Your Own License</b><span>Licensed publisher content ranked with the web</span></div></div>\n        <div class=\"bl-row\"><span class=\"ic\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-eyeoff\"></use></svg></span><div><b>Zero Query Logging</b><span>On request for regulated customers</span></div></div>\n        <div class=\"bl-row\"><span class=\"ic\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-web\"></use></svg></span><div><b>Publisher choice</b><span>Honors robots.txt and AI grounding preferences</span></div></div>\n        <div class=\"bl-row\"><span class=\"ic\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-key\"></use></svg></span><div><b>Entra ID or API key</b><span>Billed through Azure; eligible for Azure consumption discounts</span></div></div>\n      </div>",
    "footHtml": "<span class=\"lbl\">Microsoft-reported</span>\n      <span class=\"pill c\"><b>154 ms</b>P95 latency, about 2\u00d7 faster than the next fastest</span>\n      <span class=\"pill c\">FreshSearch score <b>87.5</b> with Auto</span>\n      <i class=\"sep\"></i>\n      <span class=\"pill\">From <b>$1</b> per 1,000 calls</span>\n      <span class=\"d-src\">Latency and FreshSearch: Web IQ benchmarks, Nov 2026 \u00b7 $1 is the lowest rate; other APIs cost more</span>",
    "igniteDate": "Announced November 2026",
    "igniteHeadingHtml": "What's new in <span>Web IQ</span>",
    "igniteSource": "Sources: Microsoft IQ blog \u00b7 Web IQ broad availability blog \u00b7 Web IQ docs",
    "igniteItems": [
      {
        "title": "Broad availability",
        "href": "https://blogs.bing.com/webiq/2026/11/web-iq-is-now-broadly-available-build-better-agents-that-keep-up-with-the-world/#:~:text=Web%20IQ%20is%20now%20available%20to%20all%20Azure%20customers",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Open to every Azure customer, with no waitlist"
      },
      {
        "title": "Auto & Auto Advanced",
        "href": "https://techcommunity.microsoft.com/blog/azuredevcommunityblog/whats-new-with-web-iq-ignite-2026-edition/4574183#community-4574183-toc-hId--440308177:~:text=into%20a%20single%20endpoint%20with%20two%20easy%20to%20use%20modes",
        "statusClass": "ga",
        "status": "GA",
        "desc": "One call orchestrates sources; Advanced re-queries for evidence"
      },
      {
        "title": "Places",
        "href": "https://techcommunity.microsoft.com/blog/azuredevcommunityblog/whats-new-with-web-iq-ignite-2026-edition/4574183#community-4574183-toc-hId-930311667:~:text=Web%20IQ%20Places%20returns%20structured%20information%20on%20more%20than%20207%20million",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Structured data on 207.5M places in 200+ markets"
      },
      {
        "title": "Weather",
        "href": "https://techcommunity.microsoft.com/blog/azuredevcommunityblog/whats-new-with-web-iq-ignite-2026-edition/4574183#community-4574183-toc-hId--1557201166:~:text=daily%20forecasts%20for%20the%20next%20seven%20days",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Current, hourly and 7-day forecasts plus warnings, returned through Auto"
      },
      {
        "title": "Scopes",
        "href": "https://techcommunity.microsoft.com/blog/azuredevcommunityblog/whats-new-with-web-iq-ignite-2026-edition/4574183#community-4574183-toc-hId--2004538889:~:text=A%20selector%20can%20be%20a%20domain",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Include or exclude sites; GA for Web and News, preview in Auto"
      },
      {
        "title": "Health-aware ranking",
        "href": "https://techcommunity.microsoft.com/blog/azuredevcommunityblog/whats-new-with-web-iq-ignite-2026-edition/4574183#community-4574183-toc-hId-1610370037:~:text=ranking%20that%20prioritizes%20credible%20health%20sources",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Automatically prefers credible health sources"
      },
      {
        "title": "Foundry web search on Web IQ",
        "href": "https://devblogs.microsoft.com/foundry/whats-new-in-foundry-agent-service-at-ignite-2026/#:~:text=Web%20Search%20powered%20by%20Web%20IQ%20is%20generally%20available%20for%20prompt%20agents",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Powers web search for Foundry prompt agents"
      },
      {
        "title": "Bring Your Own License",
        "href": "https://azure.microsoft.com/en-us/blog/introducing-the-new-microsoft-iq-putting-your-organizations-intelligence-to-work-in-every-agent/#web-iq:~:text=Bring%20Your%20Own%20License%2C%20which%20combines%20licensed%20publisher%20content%20with%20web%20results",
        "statusClass": "new",
        "status": "New",
        "desc": "Licensed publisher content ranked with web results"
      },
      {
        "title": "Commerce",
        "href": "https://techcommunity.microsoft.com/blog/azuredevcommunityblog/whats-new-with-web-iq-ignite-2026-edition/4574183#community-4574183-toc-hId--877142796:~:text=we%20introduce%20two%20Web%20IQ%20Commerce%20APIs%20in%20private%20preview",
        "statusClass": "pp",
        "status": "Private preview",
        "desc": "Search, offers and product details across 40B+ offers"
      },
      {
        "title": "Broader Foundry integration",
        "href": "https://techcommunity.microsoft.com/blog/azuredevcommunityblog/whats-new-with-web-iq-ignite-2026-edition/4574183#community-4574183-toc-hId-338786116:~:text=broader%20integration%20across%20Foundry%20experiences%20rolling%20out%20in%202027",
        "statusClass": "soon",
        "status": "Coming soon",
        "desc": "Rolling out across Foundry experiences in 2027"
      }
    ]
  },
  "third": {
    "key": "third",
    "title": "3rd-party IQ",
    "titleHtml": "3<sup>rd</sup>-party IQ",
    "titleBadge": null,
    "subtitle": "Every other system you run",
    "ledeHtml": "Hundreds of connectors bring <b>CRM, ERP, ITSM, HR, on-premises and other-cloud context</b> into your IQ. <b>Business plugins</b> (Frontier) then package that expertise so agents can reuse it.",
    "c1": "#F27BB5",
    "c2": "#FF9A7A",
    "iconKind": "symbol",
    "iconId": "i-third",
    "mainHtml": "<div class=\"pnl tp-sys rv\" style=\"--d:.3s\">\n        <span class=\"lbl\">Your systems of record</span>\n        <h5>Open and heterogeneous</h5>\n        <div class=\"tp-grid\">\n          <div class=\"srcT\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-dbx\"></use></svg>Azure<br>Databricks</div>\n          <div class=\"srcT nl\">Salesforce</div>\n          <div class=\"srcT nl\">SAP</div>\n          <div class=\"srcT nl\">ServiceNow</div>\n          <div class=\"srcT nl\">Workday</div>\n          <div class=\"srcT nl\">Oracle</div>\n          <div class=\"srcT nl\">Jira</div>\n          <div class=\"srcT nl\">Snowflake</div>\n          <div class=\"srcT nl\">Box</div>\n          <div class=\"srcT nl\">Google Drive</div>\n          <div class=\"srcT nl\">Amazon S3</div>\n          <div class=\"srcT dash nl\">Your MCP servers</div>\n        </div>\n        <div class=\"tp-big\"><b>350+</b><span>third-party connectors<br>across Microsoft IQ</span></div>\n      </div>\n      <div class=\"tp-lanes rv\" style=\"--d:.45s\">\n        <span class=\"lbl\">How third-party context gets in</span>\n        <div class=\"lane\" style=\"--lc:var(--work)\"><div><b>Prebuilt Copilot connectors</b><span>Microsoft and partner connectors from the gallery. <em>Synced</em> into Microsoft Graph, or <em>federated</em> live over MCP.</span></div><div class=\"lane-to\"><svg viewBox=\"0 0 48 48\"><use href=\"#i-work\"></use></svg>Work IQ</div></div>\n        <div class=\"lane\" style=\"--lc:#6FA8FF\"><div><b>Custom federated connectors</b><span>Your own MCP server, added in the Microsoft 365 admin center. Live and user-scoped. Data stays in the source.</span></div><div class=\"lane-to\"><svg viewBox=\"0 0 48 48\"><use href=\"#i-copilot\"></use></svg>Copilot</div></div>\n        <div class=\"lane\" style=\"--lc:var(--fabric)\"><div><b>Mirroring &amp; shortcuts</b><span>Mirror SAP, Oracle, Snowflake and BigQuery into OneLake. Reference S3 in place with shortcuts.</span></div><div class=\"lane-to\"><svg viewBox=\"0 0 48 48\"><use href=\"#i-fabric\"></use></svg>Fabric IQ</div></div>\n        <div class=\"lane\" style=\"--lc:var(--foundry)\"><div><b>Knowledge sources</b><span>Index content into a search index, or retrieve live from MCP servers you connect, without ingesting it (preview).</span></div><div class=\"lane-to\"><svg viewBox=\"0 0 48 48\"><use href=\"#i-foundry\"></use></svg>Foundry IQ</div></div>\n      </div>\n      <div class=\"pnl tint tp-plug rv\" style=\"--d:.6s\">\n        <span class=\"lbl\">Business plugins <span class=\"st pv\" style=\"margin-left:6px\">Frontier</span></span>\n        <h5>Curate once, reuse everywhere</h5>\n        <div class=\"bl-row\"><span class=\"ic\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-data\"></use></svg></span><div><b>Context</b><span>Sources from every IQ and business system</span></div></div>\n        <div class=\"bl-row\"><span class=\"ic\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-spark\"></use></svg></span><div><b>Skills &amp; guidance</b><span>When and how agents should use them</span></div></div>\n        <div class=\"bl-row\"><span class=\"ic\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-memory\"></use></svg></span><div><b>Inheritance</b><span>Hierarchical, reusable across teams</span></div></div>\n        <div class=\"bl-row\"><span class=\"ic\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-shield\"></use></svg></span><div><b>Governance</b><span>Sensitivity labels, change auditing, governance insights</span></div></div>\n        <div class=\"tp-runs\"><span class=\"lbl\">Microsoft IQ context reaches</span><div class=\"tags\"><span class=\"tag\">Microsoft Copilot</span><span class=\"tag\">GitHub Copilot</span><span class=\"tag\">Microsoft Foundry</span><span class=\"tag\">ChatGPT</span><span class=\"tag\">Claude</span></div></div>\n      </div>",
    "footHtml": "<span class=\"lbl\">By the numbers</span>\n      <span class=\"pill c\"><b>350+</b>third-party connectors</span>\n      <span class=\"pill c\"><b>100+</b>prebuilt Copilot connectors</span>\n      <span class=\"pill c\"><b>1,000+</b>Power Platform connectors</span>\n      <i class=\"sep\"></i>\n      <span class=\"lbl\">Named at Ignite</span>\n      <span class=\"pill\">Salesforce</span><span class=\"pill\">SAP</span><span class=\"pill\">ServiceNow</span>\n      <span class=\"d-src\">350+: Microsoft IQ blog \u00b7 100+ and 1,000+: Microsoft Learn</span>",
    "igniteDate": "Announced November 2026",
    "igniteHeadingHtml": "What's new for <span>3rd-party IQ</span>",
    "igniteSource": "Sources: Microsoft IQ blog \u00b7 Book of News \u00b7 Microsoft-Salesforce and SAP Ignite announcements",
    "igniteItems": [
      {
        "title": "Retrieve with connector data",
        "href": "https://azure.microsoft.com/en-us/blog/introducing-the-new-microsoft-iq-putting-your-organizations-intelligence-to-work-in-every-agent/#work-iq:~:text=Microsoft%20365%20content%20and%20federated%20connector%20data%20in%20a%20single%20call",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Microsoft 365 and federated connector content in one call"
      },
      {
        "title": "SAP and Microsoft IQ",
        "href": "https://techcommunity.microsoft.com/blog/SAPApplications/microsoft-and-sap-at-ignite-2026-connecting-sap-customers-to-ai-agents-data-and-/4573931#community-4573931-toc-hId-2047182396:~:text=bidirectional%20integration%20between%20Joule%20and%20Microsoft%20365%20Copilot%20through%20Work%20IQ",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Joule with Work IQ. SAP MCP servers are available now."
      },
      {
        "title": "Hundreds of new connectors",
        "href": "https://blogs.microsoft.com/blog/2026/11/17/ignite-2026-building-the-frontier-ecosystem/#:~:text=hundreds%20of%20new%20connectors%20we%20are%20announcing%20today",
        "statusClass": "new",
        "status": "New",
        "desc": "350+ in total across CRM, on-premises and other clouds"
      },
      {
        "title": "Business plugins in Microsoft IQ",
        "href": "https://news.microsoft.com/events/ignite/2026/book-of-news/#microsoft-iq-connects-agents-to-the-expertise-of-your-business",
        "statusClass": "pv",
        "status": "Frontier",
        "desc": "Governed, inheritable context and skills reused across agents"
      },
      {
        "title": "Salesforce in Microsoft Copilot",
        "href": "https://news.microsoft.com/source/2026/11/17/microsoft-and-salesforce-announce-copilotforce-bringing-trusted-customer-context-and-action-into-microsoft-ai-experiences/#:~:text=a%20plugin%20available%20in%20public%20preview%20with%2038%2B%20prebuilt%20sales%20skills",
        "statusClass": "pv",
        "status": "Preview",
        "desc": "38+ sales skills over authenticated Salesforce MCP"
      },
      {
        "title": "Agent 365 connected platforms",
        "href": "https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-microsoft-agent-365-ignite-2026/4571753#community-4571753-toc-hId-2057624060:~:text=Support%20is%20rolling%20out%20across%20Salesforce%20Agentforce",
        "statusClass": "pv",
        "status": "Preview",
        "desc": "Entra Agent ID for connected agents, rolling out through December"
      }
    ]
  },
  "copilot": {
    "key": "copilot",
    "title": "Copilot",
    "titleHtml": "Copilot",
    "titleBadge": null,
    "subtitle": "Where people work, grounded in your IQ",
    "ledeHtml": "Copilot is the front door to Microsoft IQ. <b>Chat, Cowork, Office, Code and Autopilot</b> draw on governed context from your IQ, so answers and actions can reflect <b>how your business actually works</b>.",
    "c1": "#8FB4FF",
    "c2": "#C48CFF",
    "iconKind": "symbol",
    "iconId": "i-copilot",
    "mainHtml": "<div class=\"pnl cp-fam rv\" style=\"--d:.3s\">\n        <span class=\"lbl\">The Copilot family</span>\n        <h5>One experience layer, many ways to work</h5>\n        <div class=\"cp-row\"><span class=\"ic\"><svg viewBox=\"0 0 48 48\"><use href=\"#i-copilot\"></use></svg></span><div><b>Microsoft Copilot</b><p>One app: Home with Chat and Cowork, plus Office, Code and Autopilot</p><div class=\"tags\"><span class=\"tag\">Chat</span><span class=\"tag\">Cowork</span><span class=\"tag\">Office in Copilot</span><span class=\"tag\">Autopilot (Frontier)</span></div></div></div>\n        <div class=\"cp-row\"><span class=\"ic\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-file\"></use></svg></span><div><b>Copilot in your apps</b><p>Create and co-author in Word, Excel, PowerPoint, Outlook, Teams and SharePoint</p><div class=\"tags\"><span class=\"tag\">Edit with Copilot</span><span class=\"tag\">Workspaces (Frontier)</span></div></div></div>\n        <div class=\"cp-row\"><span class=\"ic\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-a2a\"></use></svg></span><div><b>Built-in agents</b><p>Researcher, Analyst and Agent Builder, included with Microsoft 365 Copilot</p></div></div>\n        <div class=\"cp-row\"><span class=\"ic\"><svg viewBox=\"0 0 48 48\"><use href=\"#p-studio\"></use></svg></span><div><b>Copilot Studio</b><p>Build and share agents, workflows and apps</p></div></div>\n        <div class=\"cp-row\"><span class=\"ic\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-code\"></use></svg></span><div><b>GitHub Copilot</b><p>Agentic coding that taps Work IQ and Fabric IQ over MCP</p></div></div>\n      </div>\n      <div class=\"pnl tint cp-iq rv\" style=\"--d:.45s\">\n        <span class=\"lbl\">Powered by Your IQ</span>\n        <h5>Your IQ, across experiences</h5>\n        <div class=\"cp-map\" style=\"--mc:var(--work)\"><span class=\"nm\"><svg viewBox=\"0 0 48 48\"><use href=\"#i-work\"></use></svg>Work IQ</span><i></i><span>Grounds <b>Chat, Cowork, Autopilot and Code</b> in how you work</span></div>\n        <div class=\"cp-map\" style=\"--mc:var(--fabric)\"><span class=\"nm\"><svg viewBox=\"0 0 48 48\"><use href=\"#i-fabric\"></use></svg>Fabric IQ</span><i></i><span><b>Semantic models</b> answer in Chat and Cowork; data agents GA coming soon</span></div>\n        <div class=\"cp-map\" style=\"--mc:var(--foundry)\"><span class=\"nm\"><svg viewBox=\"0 0 48 48\"><use href=\"#i-foundry\"></use></svg>Foundry IQ</span><i></i><span><b>Knowledge bases</b> become tools for Copilot Studio agents</span></div>\n        <div class=\"cp-map\" style=\"--mc:var(--web)\"><span class=\"nm\"><svg viewBox=\"0 0 48 48\"><use href=\"#i-web\"></use></svg>Web IQ</span><i></i><span><b>Fresh, cited web grounding</b> for Microsoft Copilot</span></div>\n        <div class=\"cp-map\" style=\"--mc:var(--third)\"><span class=\"nm\"><svg viewBox=\"0 0 48 48\"><use href=\"#i-third\"></use></svg>Plugins</span><i></i><span><b>Plugins and skills</b> carry expertise into Copilot, GitHub Copilot, Foundry and compatible platforms</span></div>\n        <p class=\"cp-note\"><b>No new SKU for Microsoft IQ.</b> Copilot Chat needs no add-on; in-app Copilot needs a Microsoft 365 Copilot license. Cowork, Code and Autopilot use usage-based billing. Entitlements vary by plan.</p>\n      </div>",
    "footHtml": "<span class=\"lbl\">Microsoft-reported</span>\n      <span class=\"pill c\">Daily users <b>5\u00d7+</b> year over year</span>\n      <span class=\"pill c\"><b>90%</b> of Copilot queries use Auto</span>\n      <span class=\"pill c\">Nearly <b>80%</b> of the Fortune 500 use Cowork</span>\n      <span class=\"pill c\">Nearly <b>60,000</b> customers access IQ context</span>\n      <span class=\"d-src\">Daily users, Auto and IQ customers: FY27 Q1 earnings call, Oct 28, 2026 \u00b7 Cowork: Copilot at Ignite 2026 blog</span>",
    "igniteDate": "Announced November 2026",
    "igniteHeadingHtml": "What's new in <span>Copilot</span>",
    "igniteSource": "Sources: Copilot at Ignite 2026 blog \u00b7 Book of News \u00b7 Microsoft IQ blog",
    "igniteItems": [
      {
        "title": "Home, Auto & Office in Copilot",
        "href": "https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/home-your-starting-place-for-work-in-the-microsoft-copilot-app/4573945#community-4573945-toc-hId-1367124061:~:text=We%20brought%20Chat%20and%20Cowork%20together%2C%20now%20generally%20available",
        "statusClass": "ga",
        "status": "GA",
        "desc": "One entry point, smart model routing and in-app Office"
      },
      {
        "title": "Copilot Managed Runtime",
        "href": "https://techcommunity.microsoft.com/blog/copilot-managed-runtime-blog/copilot-managed-runtime-is-now-generally-available-with-additional-new-preview-f/4571846#:~:text=Copilot%20Managed%20Runtime%20is%20generally%20available%20and%20beginning%20to%20roll%20out",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Hosts and governs apps built in Cowork, Code and Studio"
      },
      {
        "title": "Dynamics 365 Sales & ERP plugins",
        "href": "https://www.microsoft.com/en-us/dynamics-365/blog/business-leader/2026/11/17/microsoft-ignite-2026-introducing-dynamics-365-in-copilot/#dynamics-365-in-copilot:~:text=updated%20Sales%20plugin%20%28generally%20available%29%20that%20brings%20new%20sales%20skills%20into%20Copilot",
        "statusClass": "ga",
        "status": "GA",
        "desc": "CRM and ERP skills in Copilot, Cowork and Excel"
      },
      {
        "title": "Copilot Studio apps & agent sharing",
        "href": "https://www.microsoft.com/en-us/copilot/blog/copilot-studio/build-and-manage-business-processes-with-microsoft-copilot-studio/#expand-agents-workflows-and-apps-across-the-organization:~:text=the%20general%20availability%20of%20apps%20in%20Copilot%20Studio%20and%20Copilot%20Cowork",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Build and share agents, workflows and apps"
      },
      {
        "title": "Copilot Code",
        "href": "https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/#the-new-foundation-of-work:~:text=Copilot%20Code%2C%20generally%20available%20in%20the%20coming%20weeks",
        "statusClass": "gan",
        "status": "GA announced",
        "desc": "Natural-language apps; Frontier today, GA announced for December"
      },
      {
        "title": "Autopilot",
        "href": "https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/autopilot-meet-your-trusted-personal-teammate/4572611#community-4572611-toc-hId--440363173:~:text=Autopilot%20is%20rolling%20out%20to%20eligible%20customers%20in%20Frontier",
        "statusClass": "pv",
        "status": "Frontier",
        "desc": "Long-running personal agent with its own agent identity"
      },
      {
        "title": "Copilot Workspaces",
        "href": "https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/what%E2%80%99s-new-in-microsoft-copilot--november-2026/4576395#community-4576395-Direct:~:text=Copilot%20Workspaces%2C%20the%20evolution%20of%20Copilot%20Notebooks",
        "statusClass": "pv",
        "status": "Frontier",
        "desc": "Shared team spaces; the evolution of Copilot Notebooks"
      },
      {
        "title": "Business plugins",
        "href": "https://news.microsoft.com/events/ignite/2026/book-of-news/#microsoft-iq-connects-agents-to-the-expertise-of-your-business",
        "statusClass": "pv",
        "status": "Frontier",
        "desc": "Governed context and skills reused across agents"
      },
      {
        "title": "Fabric IQ in Excel",
        "href": "https://techcommunity.microsoft.com/blog/excelblog/a-more-powerful-excel-new-functions-and-copilot-capabilities/4573868#community-4573868-toc-hId-260733280:~:text=Copilot%20can%20build%20a%20live%2C%20Fabric%2Dconnected%20PivotTable%20to%20back%20it%20up",
        "statusClass": "pv",
        "status": "Preview",
        "desc": "Live, Fabric-connected PivotTables from governed models"
      },
      {
        "title": "Ontologies in GitHub Copilot",
        "href": "https://azure.microsoft.com/en-us/blog/introducing-the-new-microsoft-iq-putting-your-organizations-intelligence-to-work-in-every-agent/#fabric-iq:~:text=ontologies%20in%20GitHub%20Copilot%20give%20developers%20access%20to%20governed%20business%20context",
        "statusClass": "pv",
        "status": "Preview",
        "desc": "Developers code against governed business context"
      }
    ]
  },
  "agent365": {
    "key": "agent365",
    "title": "Agent 365",
    "titleHtml": "Agent 365",
    "titleBadge": null,
    "subtitle": "Where agents are governed",
    "ledeHtml": "The control plane for agents. Agent 365 helps you <b>manage, govern, secure and measure</b> agents from Microsoft, partners, other clouds and your own code.",
    "c1": "#6FA8FF",
    "c2": "#3EE0B5",
    "iconKind": "symbol",
    "iconId": "i-a365",
    "mainHtml": "<div class=\"ag-orbit rv\" style=\"--d:.3s\">\n        <svg viewBox=\"0 0 560 626\">\n          <circle class=\"ag-ring\" cx=\"280\" cy=\"300\" r=\"160\"></circle>\n          <ellipse class=\"ag-ring\" cx=\"280\" cy=\"300\" rx=\"215\" ry=\"255\"></ellipse>\n          <path class=\"ag-line\" d=\"M280 300 280 140M280 300 440 300M280 300 280 460M280 300 120 300M280 300 197.7 64.4M280 300 362.3 64.4M280 300 478.6 202.4M280 300 478.6 397.6M280 300 362.3 535.6M280 300 197.7 535.6M280 300 81.4 397.6M280 300 81.4 202.4\"></path>\n        </svg>\n        <div class=\"ag-hub\"><svg viewBox=\"0 0 48 48\"><use href=\"#i-a365\"></use></svg><b>Agent 365</b></div>\n        <span class=\"achip\" style=\"left:280px;top:140px\"><svg viewBox=\"0 0 48 48\"><use href=\"#i-copilot\"></use></svg>Microsoft 365 Copilot</span>\n        <span class=\"achip\" style=\"left:440px;top:300px\"><svg viewBox=\"0 0 48 48\"><use href=\"#p-studio\"></use></svg>Copilot Studio</span>\n        <span class=\"achip\" style=\"left:280px;top:460px\"><svg viewBox=\"0 0 48 48\"><use href=\"#p-foundryagent\"></use></svg>Foundry agents</span>\n        <span class=\"achip\" style=\"left:120px;top:300px\"><svg viewBox=\"0 0 16 16\" style=\"color:#9FC3FF\"><use href=\"#m-spark\"></use></svg>Autopilot</span>\n        <span class=\"achip\" style=\"--k:#F27BB5;left:197.7px;top:64.4px\"><i></i>Salesforce Agentforce</span>\n        <span class=\"achip\" style=\"--k:#F27BB5;left:362.3px;top:64.4px\"><i></i>Google Vertex AI</span>\n        <span class=\"achip\" style=\"--k:#F27BB5;left:470px;top:202.4px\"><i></i>Amazon AgentCore</span>\n        <span class=\"achip\" style=\"--k:#F27BB5;left:478.6px;top:397.6px\"><i></i>ServiceNow</span>\n        <span class=\"achip\" style=\"--k:#F27BB5;left:362.3px;top:535.6px\"><i></i>SAP</span>\n        <span class=\"achip\" style=\"--k:#F27BB5;left:197.7px;top:535.6px\"><i></i>Databricks</span>\n        <span class=\"achip\" style=\"--k:#2FD6A0;left:90px;top:397.6px\"><i></i>LangChain \u00b7 CrewAI</span>\n        <span class=\"achip\" style=\"--k:#2FD6A0;left:90px;top:202.4px\"><i></i>Local agents</span>\n        <div class=\"ag-legend\"><span style=\"--k:#6FA8FF\"><i></i>Microsoft agents</span><span style=\"--k:#F27BB5\"><i></i>Connected platforms</span><span style=\"--k:#2FD6A0\"><i></i>Your code &amp; local agents</span></div>\n      </div>\n      <div class=\"pnl tint ag-pil rv\" style=\"--d:.45s\">\n        <span class=\"lbl\">The control plane</span>\n        <h5>Five pillars for your agents</h5>\n        <div class=\"lyr\"><div class=\"lyr-name\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-browse\"></use></svg><div>Management<small>See your agents</small></div></div><div class=\"lyr-body\">One registry, plus Agent Map (preview), showing each agent's owner, usage, platform and risk</div></div>\n        <div class=\"lyr\"><div class=\"lyr-name\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-shield\"></use></svg><div>Governance<small>Set the rules</small></div></div><div class=\"lyr-body\">Approvals, ownership, lifecycle, policy templates and tool and MCP access</div></div>\n        <div class=\"lyr\"><div class=\"lyr-name\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-key\"></use></svg><div>Security<small>Protect</small></div></div><div class=\"lyr-body\">Entra Agent IDs for supported and connected agents, protected with Defender, Purview and Intune signals</div></div>\n        <div class=\"lyr\"><div class=\"lyr-name\"><svg viewBox=\"0 0 16 16\"><use href=\"#m-spark\"></use></svg><div>Business value<small>Measure</small></div></div><div class=\"lyr-body\">Cost Management and Business Analytics tie AI spend to outcomes</div></div>\n        <div class=\"lyr\"><div class=\"lyr-name\"><svg viewBox=\"0 0 32 32\"><use href=\"#s-a2a\"></use></svg><div>Interoperability<small>Connect</small></div></div><div class=\"lyr-body\">Connected platforms, partner agents and an SDK bring more agents under one control plane</div></div>\n        <div class=\"ag-sec\"><span class=\"lbl\">Secured with</span><div class=\"tags\"><span class=\"tag\">Microsoft Entra Agent ID</span><span class=\"tag\">Microsoft Defender</span><span class=\"tag\">Microsoft Purview</span><span class=\"tag\">Microsoft Intune</span><span class=\"tag\">Microsoft Sentinel</span></div></div>\n      </div>",
    "footHtml": "<span class=\"lbl\">By the numbers</span>\n      <span class=\"pill c\"><b>50M+</b>agents registered since May 2026</span>\n      <span class=\"pill c\"><b>60+</b>local agent types discovered</span>\n      <i class=\"sep\"></i>\n      <span class=\"lbl\">Availability</span>\n      <span class=\"pill\">GA since May 2026</span>\n      <span class=\"pill\"><b>$15</b>per user/month, paid yearly, or included in Microsoft 365 E7</span>\n      <span class=\"d-src\">Figures: Agent 365 at Ignite 2026 blog \u00b7 Pricing: Agent 365 product page</span>",
    "igniteDate": "Announced November 2026",
    "igniteHeadingHtml": "What's new in <span>Agent 365</span>",
    "igniteSource": "Sources: What's new in Agent 365 at Ignite 2026 \u00b7 Book of News",
    "igniteItems": [
      {
        "title": "Local agent discovery & protection",
        "href": "https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-microsoft-agent-365-ignite-2026/4571753#community-4571753-toc-hId-250169597:~:text=now%20discover%20more%20than%2060%20local%20AI%20agents",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Finds 60+ local agent types, with runtime protection on Windows"
      },
      {
        "title": "Tools registry & plugin governance",
        "href": "https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-microsoft-agent-365-ignite-2026/4571753#community-4571753-toc-hId-1610286337:~:text=The%20tools%20registry%20is%20generally%20available%20today",
        "statusClass": "ga",
        "status": "GA",
        "desc": "One view of tools, MCP servers, plugins and skills"
      },
      {
        "title": "Microsoft-agent insights",
        "href": "https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-microsoft-agent-365-ignite-2026/4571753#community-4571753-toc-hId-482890244:~:text=This%20licensing%20change%20is%20now%20GA",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Usage insights with qualifying Microsoft 365 subscriptions"
      },
      {
        "title": "Business Analytics & Cost Management",
        "href": "https://techcommunity.microsoft.com/blog/ai-finops-blog/introducing-microsoft-agent-365-business-analytics-turn-ai-investment-into-busin/4574149#community-4574149-toc-hId--1578207492:~:text=Agent%20365%20Business%20Analytics%20begins%20rolling%20out%20to%20Frontier%20customers%20today",
        "statusClass": "pv",
        "status": "Frontier",
        "desc": "Tie AI spend to outcomes; 50+ Copilot licenses needed until mid-December"
      },
      {
        "title": "Connected platforms + Entra Agent ID",
        "href": "https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-microsoft-agent-365-ignite-2026/4571753#community-4571753-toc-hId-2057624060:~:text=Connected%20agents%20now%20automatically%20receive%20a%20Microsoft%20Entra%20Agent%20ID",
        "statusClass": "pv",
        "status": "Preview",
        "desc": "Salesforce, AWS, Google, SAP and more; rolling out through December"
      },
      {
        "title": "Dynamic agent risk",
        "href": "https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-microsoft-agent-365-ignite-2026/4571753#community-4571753-toc-hId-20447412:~:text=to%20deliver%20one%20risk%20level%20per%20agent",
        "statusClass": "pv",
        "status": "Preview",
        "desc": "One risk level per agent across Defender, Entra and Purview"
      },
      {
        "title": "Multi-tenant agent management",
        "href": "https://techcommunity.microsoft.com/blog/microsoft_365blog/multi-tenant-management-tenants-agents-and-ai-spend-in-one-place/4573372#community-4573372-toc-hId-250225396:~:text=Multi%2Dtenant%20agent%20management%2C%20in%20public%20preview",
        "statusClass": "pv",
        "status": "Preview",
        "desc": "Deploy, compare and block agents across tenants"
      },
      {
        "title": "Shadow agent governance",
        "href": "https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-microsoft-agent-365-ignite-2026/4571753#community-4571753-toc-hId--1339669328:~:text=block%20unsanctioned%20local%20agents%20from%20the%20Agent%20registry",
        "statusClass": "pv",
        "status": "Preview",
        "desc": "Intune, Defender and Entra contain unsanctioned agents"
      },
      {
        "title": "Agent 365 plugin for Cowork",
        "href": "https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-microsoft-agent-365-ignite-2026/4571753#community-4571753-toc-hId-1147843505:~:text=automate%20governance%20by%20describing%20the%20outcome%20they%20want",
        "statusClass": "pv",
        "status": "Preview",
        "desc": "Admins govern agents in plain language"
      },
      {
        "title": "Action center",
        "href": "https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-microsoft-agent-365-ignite-2026/4571753#community-4571753-toc-hId--659610958:~:text=Action%20center%20will%20be%20available%20in%20preview%20in%20December",
        "statusClass": "pv",
        "status": "Preview",
        "desc": "Surfaces inactive and ownerless agents; preview in December"
      }
    ]
  },
  "plugins": {
    "key": "plugins",
    "title": "Business plugins",
    "titleHtml": "Business plugins",
    "titleBadge": {
      "className": "pv",
      "label": "Frontier"
    },
    "subtitle": "Expertise every agent inherits",
    "ledeHtml": "Business plugins let you <b>curate and govern the context, skills and authoritative sources</b> every agent inherits. One governed plugin is <b>reused across agents, teams and platforms</b>.",
    "c1": "#A87FF9",
    "c2": "#57B8FF",
    "iconKind": "glyph",
    "iconId": "s-plug",
    "mainHtml": "<div class=\"pnl bp-in rv\" style=\"--d:.45s\">\n        <span class=\"lbl\">Grounded in</span>\n        <h5>Your IQ</h5>\n        <div class=\"bp-row\" style=\"top:84px;--k:var(--work)\"><svg viewBox=\"0 0 48 48\"><use href=\"#i-work\"></use></svg><div><b>Work IQ</b><span>How your people work</span></div></div>\n        <div class=\"bp-row\" style=\"top:144px;--k:var(--fabric)\"><svg viewBox=\"0 0 48 48\"><use href=\"#i-fabric\"></use></svg><div><b>Fabric IQ</b><span>The state of your business</span></div></div>\n        <div class=\"bp-row\" style=\"top:204px;--k:var(--foundry)\"><svg viewBox=\"0 0 48 48\"><use href=\"#i-foundry\"></use></svg><div><b>Foundry IQ</b><span>Your unstructured data</span></div></div>\n        <div class=\"bp-row\" style=\"top:264px;--k:var(--web)\"><svg viewBox=\"0 0 48 48\"><use href=\"#i-web\"></use></svg><div><b>Web IQ</b><span>Fresh, real-world context</span></div></div>\n        <div class=\"bp-row\" style=\"top:324px;--k:var(--third)\"><svg viewBox=\"0 0 48 48\"><use href=\"#i-third\"></use></svg><div><b>3<sup>rd</sup>-party IQ</b><span>Every other system you run</span></div></div>\n        <div class=\"bp-foot\">\n          <div class=\"bp-fh\"><span class=\"lbl\">Building blocks</span><span class=\"st ga\">GA</span></div>\n          <div class=\"bp-bk\"><svg viewBox=\"0 0 48 48\"><use href=\"#s-plug\"></use></svg><b>Plugins</b><span>Package capabilities</span></div>\n          <div class=\"bp-bk\"><svg viewBox=\"0 0 48 48\"><use href=\"#m-book\"></use></svg><b>Skills</b><span>Reusable expertise</span></div>\n          <div class=\"bp-bk\"><svg viewBox=\"0 0 48 48\"><use href=\"#s-api\"></use></svg><b>Tools</b><span>Callable capabilities</span></div>\n          <div class=\"bp-bk\"><svg viewBox=\"0 0 48 48\"><use href=\"#m-spark\"></use></svg><b>Agents</b><span>Published for reuse</span></div>\n          <p class=\"bp-fine\">In Microsoft Copilot and through Microsoft IQ APIs</p>\n        </div>\n      </div>\n      <div class=\"pnl tint bp-core rv\" style=\"--d:.6s\">\n        <span class=\"lbl\">Inside a business plugin</span>\n        <h5>Organized like your business</h5>\n        <div class=\"bp-cur\"><svg viewBox=\"0 0 48 48\"><use href=\"#s-people\"></use></svg><div><b>Curated by domain experts</b><span>Authorized teams organize the guidance agents need</span></div></div>\n        <div class=\"bp-nest\">\n          <div class=\"bp-lv\" style=\"--k:color-mix(in srgb,var(--c1) 0%,var(--c2));--g:0s\"><div class=\"bp-lh\"><i></i><b>Organization</b>Common foundation of expertise</div>\n            <div class=\"bp-lv\" style=\"--k:color-mix(in srgb,var(--c1) 33%,var(--c2));--g:.35s\"><div class=\"bp-lh\"><i></i><b>Business unit</b>Inherits it, adds its own guidance</div>\n              <div class=\"bp-lv\" style=\"--k:color-mix(in srgb,var(--c1) 67%,var(--c2));--g:.7s\"><div class=\"bp-lh\"><i></i><b>Project</b>Adds scenario-specific context</div>\n                <div class=\"bp-agent\"><div class=\"bp-ah\"><svg viewBox=\"0 0 48 48\"><use href=\"#m-spark\"></use></svg><b>Your agent</b>Inherits relevant guidance</div>\n                  <div class=\"bp-grid\">\n                    <span><svg viewBox=\"0 0 48 48\"><use href=\"#m-data\"></use></svg>Context</span><span><svg viewBox=\"0 0 48 48\"><use href=\"#s-api\"></use></svg>Tools</span>\n                    <span><svg viewBox=\"0 0 48 48\"><use href=\"#m-book\"></use></svg>Skills</span><span><svg viewBox=\"0 0 32 32\"><use href=\"#f-bookdb\"></use></svg>Authoritative sources</span>\n                  </div>\n                </div>\n              </div>\n            </div>\n          </div>\n        </div>\n        <div class=\"bp-gov\"><b><svg viewBox=\"0 0 48 48\"><use href=\"#m-shield\"></use></svg>Governed throughout</b><span class=\"tag\">Sensitivity labels</span><span class=\"tag\">Change auditing</span><span class=\"tag\">Governance insights</span></div>\n        <div class=\"cp-note\">Agents use <b>relevant instructions and sources</b> with less unnecessary context. The goal is <b>higher-quality results and lower token costs</b>.</div>\n      </div>\n      <div class=\"pnl bp-out rv\" style=\"--d:.75s\">\n        <span class=\"lbl\">Wherever agents run</span>\n        <h5>One governed plugin</h5>\n        <div class=\"bp-row\" style=\"top:95px;--k:#8FD0FF\"><svg viewBox=\"0 0 48 48\"><use href=\"#i-copilot\"></use></svg><div><b>Microsoft Copilot</b><span>Where people work</span></div></div>\n        <div class=\"bp-row\" style=\"top:165px;--k:#8FD0FF\"><svg viewBox=\"0 0 16 16\" style=\"color:#fff\"><use href=\"#s-code\"></use></svg><div><b>GitHub Copilot</b><span>Where developers build</span></div></div>\n        <div class=\"bp-row\" style=\"top:235px;--k:#8FD0FF\"><svg viewBox=\"0 0 18 18\"><use href=\"#p-foundry\"></use></svg><div><b>Microsoft Foundry</b><span>Through MCP</span></div></div>\n        <div class=\"bp-row\" style=\"top:305px;--k:#8FD0FF\"><svg viewBox=\"0 0 24 24\" style=\"color:#C5B3FF\"><use href=\"#m-cart\"></use></svg><div><b>ChatGPT and Claude</b><span>Third-party marketplaces</span></div></div>\n        <div class=\"bp-foot\">\n          <span class=\"lbl\">Industry examples</span>\n          <div class=\"bp-ex\"><b>Manufacturer</b>Predictive maintenance and quality root-cause analysis</div>\n          <div class=\"bp-ex\"><b>Energy operator</b>Control-room incident investigations</div>\n          <div class=\"bp-ex\"><b>Supply chain team</b>Supplier risk and disruption response</div>\n        </div>\n      </div>\n      <svg class=\"bp-flow rv\" style=\"--d:.9s\" viewBox=\"0 0 1210 626\" aria-hidden=\"true\">\n      <path d=\"M266 111 C311 111 305 231 350 231\" fill=\"none\" stroke=\"#B07CFF\" stroke-width=\"1.6\" opacity=\".4\"></path><path class=\"fl-anim\" d=\"M266 111 C311 111 305 231 350 231\" stroke=\"#B07CFF\" stroke-width=\"1.6\"></path><circle cx=\"266\" cy=\"111\" r=\"4\" fill=\"#B07CFF\" stroke=\"#0B0D1A\" stroke-width=\"2\"></circle>\n      <path d=\"M266 171 C311 171 305 231 350 231\" fill=\"none\" stroke=\"#2FD6A0\" stroke-width=\"1.6\" opacity=\".4\"></path><path class=\"fl-anim\" d=\"M266 171 C311 171 305 231 350 231\" stroke=\"#2FD6A0\" stroke-width=\"1.6\"></path><circle cx=\"266\" cy=\"171\" r=\"4\" fill=\"#2FD6A0\" stroke=\"#0B0D1A\" stroke-width=\"2\"></circle>\n      <path d=\"M266 231 C311 231 305 231 350 231\" fill=\"none\" stroke=\"#7C8CFF\" stroke-width=\"1.6\" opacity=\".4\"></path><path class=\"fl-anim\" d=\"M266 231 C311 231 305 231 350 231\" stroke=\"#7C8CFF\" stroke-width=\"1.6\"></path><circle cx=\"266\" cy=\"231\" r=\"4\" fill=\"#7C8CFF\" stroke=\"#0B0D1A\" stroke-width=\"2\"></circle>\n      <path d=\"M266 291 C311 291 305 231 350 231\" fill=\"none\" stroke=\"#3CC4F5\" stroke-width=\"1.6\" opacity=\".4\"></path><path class=\"fl-anim\" d=\"M266 291 C311 291 305 231 350 231\" stroke=\"#3CC4F5\" stroke-width=\"1.6\"></path><circle cx=\"266\" cy=\"291\" r=\"4\" fill=\"#3CC4F5\" stroke=\"#0B0D1A\" stroke-width=\"2\"></circle>\n      <path d=\"M266 351 C311 351 305 231 350 231\" fill=\"none\" stroke=\"#F27BB5\" stroke-width=\"1.6\" opacity=\".4\"></path><path class=\"fl-anim\" d=\"M266 351 C311 351 305 231 350 231\" stroke=\"#F27BB5\" stroke-width=\"1.6\"></path><circle cx=\"266\" cy=\"351\" r=\"4\" fill=\"#F27BB5\" stroke=\"#0B0D1A\" stroke-width=\"2\"></circle>\n      <path d=\"M860 231 C902 231 902 126 944 126\" fill=\"none\" stroke=\"#8FD0FF\" stroke-width=\"1.6\" opacity=\".4\"></path><path class=\"fl-anim\" d=\"M860 231 C902 231 902 126 944 126\" stroke=\"#8FD0FF\" stroke-width=\"1.6\"></path><circle cx=\"944\" cy=\"126\" r=\"4\" fill=\"#8FD0FF\" stroke=\"#0B0D1A\" stroke-width=\"2\"></circle>\n      <path d=\"M860 231 C902 231 902 196 944 196\" fill=\"none\" stroke=\"#8FD0FF\" stroke-width=\"1.6\" opacity=\".4\"></path><path class=\"fl-anim\" d=\"M860 231 C902 231 902 196 944 196\" stroke=\"#8FD0FF\" stroke-width=\"1.6\"></path><circle cx=\"944\" cy=\"196\" r=\"4\" fill=\"#8FD0FF\" stroke=\"#0B0D1A\" stroke-width=\"2\"></circle>\n      <path d=\"M860 231 C902 231 902 266 944 266\" fill=\"none\" stroke=\"#8FD0FF\" stroke-width=\"1.6\" opacity=\".4\"></path><path class=\"fl-anim\" d=\"M860 231 C902 231 902 266 944 266\" stroke=\"#8FD0FF\" stroke-width=\"1.6\"></path><circle cx=\"944\" cy=\"266\" r=\"4\" fill=\"#8FD0FF\" stroke=\"#0B0D1A\" stroke-width=\"2\"></circle>\n      <path d=\"M860 231 C902 231 902 336 944 336\" fill=\"none\" stroke=\"#8FD0FF\" stroke-width=\"1.6\" opacity=\".4\"></path><path class=\"fl-anim\" d=\"M860 231 C902 231 902 336 944 336\" stroke=\"#8FD0FF\" stroke-width=\"1.6\"></path><circle cx=\"944\" cy=\"336\" r=\"4\" fill=\"#8FD0FF\" stroke=\"#0B0D1A\" stroke-width=\"2\"></circle>\n      <circle cx=\"350\" cy=\"231\" r=\"4\" fill=\"#C5B3FF\" stroke=\"#0B0D1A\" stroke-width=\"2\"></circle><circle cx=\"860\" cy=\"231\" r=\"4\" fill=\"#8FD0FF\" stroke=\"#0B0D1A\" stroke-width=\"2\"></circle>\n      </svg>",
    "footHtml": "<span class=\"lbl\">Availability</span>\n      <span class=\"pill c\">Business plugins<span class=\"st pv\">Frontier</span></span>\n      <span class=\"pill\">Plugins, skills, tools and agents<span class=\"st ga\">GA</span></span>\n      <span class=\"pill\">Plugin and skill governance<span class=\"st ga\">GA</span></span>\n      <i class=\"sep\"></i>\n      <span class=\"lbl\">Reach</span>\n      <span class=\"pill c\"><b>350+</b>third-party connectors in Microsoft IQ</span>\n      <span class=\"d-src\">Book of News \u00b7 Microsoft IQ blog</span>",
    "igniteDate": "Announced November 2026",
    "igniteHeadingHtml": "What's new in <span>Business plugins</span>",
    "igniteSource": "Sources: Book of News \u00b7 Microsoft IQ blog \u00b7 Agent 365 and Salesforce announcements",
    "igniteItems": [
      {
        "title": "Business plugins in Microsoft IQ",
        "href": "https://news.microsoft.com/events/ignite/2026/book-of-news/#microsoft-iq-connects-agents-to-the-expertise-of-your-business:~:text=Business%20plugins%20in%20Microsoft%20IQ%2C%20available%20in%20the%20Frontier%20program",
        "statusClass": "pv",
        "status": "Frontier",
        "desc": "A managed hierarchy of guidance that agents inherit"
      },
      {
        "title": "Plugins, skills, tools and agents",
        "href": "https://news.microsoft.com/events/ignite/2026/book-of-news/#microsoft-iq-connects-agents-to-the-expertise-of-your-business:~:text=discover%20and%20reuse%20the%20building%20blocks%20of%20enterprise%20AI",
        "statusClass": "ga",
        "status": "GA",
        "desc": "In Microsoft Copilot and through Microsoft IQ APIs"
      },
      {
        "title": "Build where agents run",
        "href": "https://azure.microsoft.com/en-us/blog/introducing-the-new-microsoft-iq-putting-your-organizations-intelligence-to-work-in-every-agent/#:~:text=Users%20can%20build%20business%20plugins%20wherever%20they%20run%20their%20agents",
        "statusClass": "pv",
        "status": "Frontier",
        "desc": "Microsoft and GitHub Copilot, Foundry, ChatGPT and Claude"
      },
      {
        "title": "Context capabilities via MCP",
        "href": "https://news.microsoft.com/events/ignite/2026/book-of-news/#microsoft-iq-connects-agents-to-the-expertise-of-your-business:~:text=Context%20capabilities%20are%20generally%20available",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Across Copilot, Foundry and any agent harness via MCP"
      },
      {
        "title": "Plugins and skills governance",
        "href": "https://news.microsoft.com/events/ignite/2026/book-of-news/#microsoft-agent-365-expands-governance-for-agents-and-their-tools:~:text=Plugins%20and%20skills%20governance%20for%20Copilot%20and%20Cowork",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Admins assign plugin and skill access to users and groups"
      },
      {
        "title": "Agent 365 tools registry",
        "href": "https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-microsoft-agent-365-ignite-2026/4571753#community-4571753-toc-hId-1610286337:~:text=The%20tools%20registry%20is%20generally%20available%20today",
        "statusClass": "ga",
        "status": "GA",
        "desc": "One view of tools, MCP servers, plugins and skills"
      },
      {
        "title": "Dynamics 365 Sales and ERP plugins",
        "href": "https://news.microsoft.com/events/ignite/2026/book-of-news/#dynamics-365-crm-and-erp-plugins-now-available-in-copilot",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Sales, finance and operations tasks without switching apps"
      },
      {
        "title": "Salesforce in Microsoft Copilot",
        "href": "https://news.microsoft.com/source/2026/11/17/microsoft-and-salesforce-announce-copilotforce-bringing-trusted-customer-context-and-action-into-microsoft-ai-experiences/#:~:text=a%20plugin%20available%20in%20public%20preview%20with%2038%2B%20prebuilt%20sales%20skills",
        "statusClass": "pv",
        "status": "Preview",
        "desc": "Plugin with 38+ prebuilt sales skills"
      }
    ]
  },
  "ci": {
    "key": "ci",
    "title": "Continuous improvement",
    "titleHtml": "Continuous improvement",
    "titleBadge": null,
    "subtitle": "Agents that keep getting better",
    "ledeHtml": "Microsoft Foundry learns from how your teams use your agents, <b>evaluates every change against your own standard</b> and helps you <b>make each agent better</b>. Your team decides what reaches production.",
    "c1": "#45D0B8",
    "c2": "#8E7CF2",
    "iconKind": "glyph",
    "iconId": "m-trend",
    "mainHtml": "<div class=\"cx-loop rv\" style=\"--d:.45s\">\n        <svg viewBox=\"0 0 540 372\" aria-hidden=\"true\">\n          <defs><linearGradient id=\"cx-g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#B49CFF\"></stop><stop offset=\"1\" stop-color=\"#4FD1C5\"></stop></linearGradient></defs>\n          <ellipse cx=\"270\" cy=\"186\" rx=\"190\" ry=\"128\" fill=\"none\" stroke=\"rgba(180,156,255,.07)\" stroke-width=\"22\"></ellipse>\n          <path class=\"cx-trk\" d=\"M460 186 A190 128 0 0 1 80 186 A190 128 0 0 1 460 186\"></path>\n          <path class=\"cx-com\" d=\"M460 186 A190 128 0 0 1 80 186 A190 128 0 0 1 460 186\" pathLength=\"1000\"></path>\n          <path class=\"chev\" transform=\"translate(404.35 276.51) rotate(146.03)\" d=\"M-5 -6 L3 0 L-5 6\"></path><path class=\"chev\" transform=\"translate(135.65 276.51) rotate(-146.03)\" d=\"M-5 -6 L3 0 L-5 6\"></path><path class=\"chev\" transform=\"translate(135.65 95.49) rotate(-33.97)\" d=\"M-5 -6 L3 0 L-5 6\"></path><path class=\"chev\" transform=\"translate(404.35 95.49) rotate(33.97)\" d=\"M-5 -6 L3 0 L-5 6\"></path>\n        </svg>\n        <div class=\"cx-node\" style=\"left:270px;top:58px;--k:color-mix(in srgb,var(--c1) 100%,var(--c2))\"><i>1</i>Establish</div>\n        <div class=\"cx-node\" style=\"left:460px;top:186px;--k:color-mix(in srgb,var(--c1) 67%,var(--c2))\"><i>2</i>Identify</div>\n        <div class=\"cx-node\" style=\"left:270px;top:314px;--k:color-mix(in srgb,var(--c1) 33%,var(--c2))\"><i>3</i>Optimize</div>\n        <div class=\"cx-node\" style=\"left:80px;top:186px;--k:color-mix(in srgb,var(--c1) 0%,var(--c2))\"><i>4</i>Validate</div>\n        <div class=\"cx-core\"><svg viewBox=\"0 0 18 18\"><use href=\"#p-foundryagent\"></use></svg><b>Your agent</b><span>What you ship becomes the new baseline</span></div>\n      </div>\n      <div class=\"pnl cx-ladder rv\" style=\"--d:.6s\">\n        <div class=\"cx-lh\"><span class=\"lbl\">Improve progressively</span><small>From skill improvements to model weights</small></div>\n        <div class=\"cx-bars\">\n          <div class=\"cx-bar\" style=\"height:52px;--k:color-mix(in srgb,var(--c1) 100%,var(--c2))\">Skill<br>optimization</div>\n          <div class=\"cx-bar\" style=\"height:68px;--k:color-mix(in srgb,var(--c1) 67%,var(--c2))\">Agent<br>optimizer</div>\n          <div class=\"cx-bar\" style=\"height:84px;--k:color-mix(in srgb,var(--c1) 33%,var(--c2))\">Managed<br>Training</div>\n          <div class=\"cx-bar\" style=\"height:100px;--k:color-mix(in srgb,var(--c1) 0%,var(--c2))\">Programmed<br>Training</div>\n        </div>\n        <div class=\"cx-cap\"><span>Lessons become skills</span><span>Instructions, skills and model choice</span><span>Train models on your data</span><span>Your recipes, serverless GPUs</span></div>\n        <div class=\"cx-brk\"><span style=\"--k:var(--c1)\">Improve the agent</span><span style=\"--k:var(--c2)\">Train the model</span></div>\n      </div>\n      <div class=\"pnl tint cx-steps rv\" style=\"--d:.75s\">\n        <span class=\"lbl\">How it works</span>\n        <h5>Each pass builds on the last</h5>\n        <div class=\"cx-leg\">Ignite 2026<span><i style=\"background:#7CF2B8\"></i>GA</span><span><i style=\"background:#9CC8FF\"></i>Preview</span></div>\n        <div class=\"cx-step\" style=\"--k:color-mix(in srgb,var(--c1) 100%,var(--c2))\"><i>1</i><div><h6>Establish<span>You decide what good looks like</span></h6><p>Evaluations score agent responses against criteria you choose</p><div class=\"tags\"><span class=\"tag cx-tg\">Multi-turn evaluation</span><span class=\"tag\">Rubric evaluators</span><span class=\"tag cx-tp\">Trace annotations</span><span class=\"tag cx-tp\">Golden datasets</span></div></div></div>\n        <div class=\"cx-step\" style=\"--k:color-mix(in srgb,var(--c1) 67%,var(--c2))\"><i>2</i><div><h6>Identify<span>Find areas where your agent can improve</span></h6><p>Production insights group recurring problems and point to a likely cause</p><div class=\"tags\"><span class=\"tag\">Traces</span><span class=\"tag cx-tg\">Insights</span><span class=\"tag cx-tg\">LangGraph, LangChain and CrewAI</span></div></div></div>\n        <div class=\"cx-step\" style=\"--k:color-mix(in srgb,var(--c1) 33%,var(--c2))\"><i>3</i><div><h6>Optimize<span>Make a good agent better</span></h6><p>Every candidate change is tested. Your team decides what ships.</p><div class=\"tags\"><span class=\"tag cx-tg\">Agent optimizer</span><span class=\"tag cx-tp\">Insights to optimizer</span><span class=\"tag cx-tp\">Skill optimization</span><span class=\"tag cx-tp\">Cost optimization</span></div></div></div>\n        <div class=\"cx-step\" style=\"--k:color-mix(in srgb,var(--c1) 0%,var(--c2))\"><i>4</i><div><h6>Validate and repeat<span>Prove the improvement</span></h6><p>Statistical tests show whether a difference is real or just noise</p><div class=\"tags\"><span class=\"tag\">GitHub Actions</span><span class=\"tag\">Azure DevOps</span><span class=\"tag\">Continuous evaluation</span><span class=\"tag\">Dashboards and alerts</span></div></div></div>\n      </div>",
    "footHtml": "<span class=\"lbl\">Customer results</span>\n      <span class=\"pill c\"><b>81.2% \u2192 91.1%</b>Alaska Airlines classification evaluation after tuning</span>\n      <span class=\"pill c\"><b>87%</b>estimated lower cost per note, Heidi</span>\n      <span class=\"pill c\"><b>90%</b>lower AI processing costs, Docusign</span>\n      <span class=\"d-src\">Figures: Continuous improvement blog</span>",
    "igniteDate": "Announced November 2026",
    "igniteHeadingHtml": "What's new in <span>Continuous improvement</span>",
    "igniteSource": "Sources: Continuous improvement in Foundry blog \u00b7 Book of News",
    "igniteItems": [
      {
        "title": "Agent optimizer",
        "href": "https://azure.microsoft.com/en-us/blog/continuous-improvement-comes-to-microsoft-foundry/#:~:text=tests%20every%20candidate%20change%20against%20your%20evaluations",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Tests every candidate change against your evaluations"
      },
      {
        "title": "Insights",
        "href": "https://azure.microsoft.com/en-us/blog/continuous-improvement-comes-to-microsoft-foundry/#:~:text=groups%20the%20problems%20that%20keep%20recurring",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Groups recurring problems, shows evidence and a likely cause"
      },
      {
        "title": "Multi-turn evaluation",
        "href": "https://news.microsoft.com/events/ignite/2026/book-of-news/#turning-production-experience-into-better-agents",
        "statusClass": "ga",
        "status": "GA",
        "desc": "Scores entire conversations against your quality standards"
      },
      {
        "title": "LangGraph, LangChain and CrewAI",
        "href": "https://azure.microsoft.com/en-us/blog/continuous-improvement-comes-to-microsoft-foundry/#:~:text=bring%20the%20same%20visibility%20to%20agents%20built%20outside%20Foundry",
        "statusClass": "ga",
        "status": "GA",
        "desc": "The same visibility for agents built outside Foundry"
      },
      {
        "title": "Annotations on traces",
        "href": "https://azure.microsoft.com/en-us/blog/continuous-improvement-comes-to-microsoft-foundry/#:~:text=experts%20review%20real%20conversations",
        "statusClass": "pv",
        "status": "Preview",
        "desc": "Experts mark what worked and what the agent should have done"
      },
      {
        "title": "Golden datasets",
        "href": "https://azure.microsoft.com/en-us/blog/continuous-improvement-comes-to-microsoft-foundry/#:~:text=the%20benchmark%20each%20new%20version%20has%20to%20beat",
        "statusClass": "pv",
        "status": "Preview",
        "desc": "The benchmark each new version has to beat"
      },
      {
        "title": "Insights to agent optimizer",
        "href": "https://azure.microsoft.com/en-us/blog/continuous-improvement-comes-to-microsoft-foundry/#:~:text=turns%20a%20problem%20found%20in%20production%20into%20a%20fix%20in%20one%20step",
        "statusClass": "pv",
        "status": "Preview",
        "desc": "Turns a problem found in production into a fix in one step"
      },
      {
        "title": "Skill optimization",
        "href": "https://azure.microsoft.com/en-us/blog/continuous-improvement-comes-to-microsoft-foundry/#:~:text=helps%20agents%20learn%20from%20experience",
        "statusClass": "pv",
        "status": "Preview",
        "desc": "Turns repeated mistakes and expert feedback into skills"
      },
      {
        "title": "Cost optimization",
        "href": "https://azure.microsoft.com/en-us/blog/continuous-improvement-comes-to-microsoft-foundry/#:~:text=finds%20cost%2Defficient%20ways%20to%20run%20your%20agent",
        "statusClass": "pv",
        "status": "Preview",
        "desc": "Cost-efficient ways to run your agent, like a smaller model"
      },
      {
        "title": "Programmed Training",
        "href": "https://azure.microsoft.com/en-us/blog/continuous-improvement-comes-to-microsoft-foundry/#:~:text=write%20their%20own%20training%20recipes%20in%20Python",
        "statusClass": "pv",
        "status": "Preview",
        "desc": "Write training recipes in Python, run on serverless GPUs"
      }
    ]
  }
};

export const SLIDE_LABELS: Record<SlideKey, string> = {
  overview: 'Microsoft IQ',
  work: 'Work IQ',
  fabric: 'Fabric IQ',
  foundry: 'Foundry IQ',
  web: 'Web IQ',
  third: '3rd-party IQ',
  copilot: 'Copilot',
  agent365: 'Agent 365',
  plugins: 'Business plugins',
  ci: 'Continuous improvement',
};

export interface TourStep {
  slide: SlideKey;
  targets: string[];
  title: string;
  body: string;
  welcome?: boolean;
}

export const TOUR_STEPS: TourStep[] = [
  {
    slide: 'overview',
    targets: [],
    welcome: true,
    title: 'An interactive guide to Microsoft IQ',
    body: '<p>Explore the unified enterprise AI intelligence layer with instant, interruptible semantic zoom.</p><p class="tour-note">Independent educational guide reconstructed and performance-optimized from public Microsoft Ignite 2026 sources (as of Dec 10, 2026).</p><p class="tour-note">Press <kbd>?</kbd> for this guide or <kbd>K</kbd> anytime for instant quick-jump &amp; search across all 82 Ignite 2026 updates.</p>',
  },
  {
    slide: 'overview',
    targets: ['.plugins'],
    title: 'Spotlight any IQ pillar',
    body: '<p>Click any tile inside <b>Business plugins</b> to brush-and-link its live Bezier data cable and bottom card — dimming everything else without leaving the map.</p>',
  },
  {
    slide: 'overview',
    targets: ['#cards .card[data-iq="work"]', '.side.left', '.side.right', '.ci-pill', '.plugins-label'],
    title: 'Click to semantic-zoom into 9 deep dives',
    body: '<p>Click any of the five bottom <b>IQ cards</b>, <b>Copilot</b>, <b>Agent 365</b>, <b>Business plugins</b>, or <b>Continuous improvement</b> to zoom straight into its architecture slide. Transitions are fully interruptible — never locked.</p>',
  },
  {
    slide: 'work',
    targets: ['.slide[data-slide="work"] .d-main'],
    title: 'Interactive architecture diagrams',
    body: '<p>Inside detail slides, click architecture layers, ontology nodes, reasoning-effort dials, or flywheel stages to highlight live relationships across the diagram.</p>',
  },
  {
    slide: 'work',
    targets: ['.slide[data-slide="work"] .ignite'],
    title: 'Every Ignite 2026 item links to its source',
    body: '<p>Every announcement in the right-hand panel links straight to the verifying sentence in Microsoft\'s official blog or docs using <b>URL text fragments</b>.</p>',
  },
  {
    slide: 'work',
    targets: ['.minimap', '.crumb'],
    title: 'Navigate spatially with the minimap',
    body: '<p>The top-right <b>spatial minimap</b> mirrors the overview topology so you can hop between any two pillars without losing orientation, or click the breadcrumb / press <kbd>Esc</kbd> to zoom back out.</p>',
  },
  {
    slide: 'overview',
    targets: [],
    title: 'Presenter shortcuts',
    body: '<p>Use <kbd>←</kbd> <kbd>→</kbd> or <kbd>Space</kbd> to step through slides, <kbd>1</kbd>–<kbd>9</kbd> to jump directly, <kbd>K</kbd> to search all 82 updates, <kbd>M</kbd> to pause motion, and <kbd>F</kbd> for fullscreen.</p>',
  },
];
