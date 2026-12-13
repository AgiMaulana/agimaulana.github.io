export interface Project {
  slug: string;
  name: string;
  kind: string;
  builtWith: string;
  summary: string;
  status: string;
  repo: string;
  site?: string;
}

export const projects: Project[] = [
  {
    slug: 'proxymaxx',
    name: 'ProxyMaxx',
    kind: 'Debugging proxy',
    builtWith: 'Swift · SwiftUI · SwiftNIO',
    summary:
      'Intercepts HTTP/HTTPS on the Mac, decrypts TLS, and shows the traffic, WebSockets and Local Override responses — native, with no licence key, account or paid tier.',
    status: 'MIT licence',
    repo: 'https://github.com/AgiMaulana/ProxyMaxx',
    site: 'https://agimaulana.github.io/ProxyMaxx/',
  },
  {
    slug: 'xenv',
    name: 'xenv',
    kind: 'Secret CLI',
    builtWith: 'Go',
    summary:
      'Lets AI agents and tools discover which secrets exist and run commands that need them, while the value never reaches stdout, a log or a transcript.',
    status: 'Public source',
    repo: 'https://github.com/AgiMaulana/xenv',
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)!;
