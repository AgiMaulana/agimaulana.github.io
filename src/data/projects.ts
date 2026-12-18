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
  {
    slug: 'orca-compose-preview',
    name: 'Compose Preview for Orca',
    kind: 'Orca plugin',
    builtWith: 'JavaScript · Android CLI',
    summary:
      'Browses and renders Jetpack Compose @Preview functions inside Orca using the Android CLI, with host-side PNG caching and no emulator required.',
    status: 'MIT licence',
    repo: 'https://github.com/AgiMaulana/orca-compose-preview',
    site: 'https://orca.dev/plugins/agimaulana/orca-compose-preview',
  },
  {
    slug: 'orca-kotlin-lsp',
    name: 'Kotlin LSP for Orca',
    kind: 'Orca plugin',
    builtWith: 'TypeScript · CodeMirror 6 · MCP',
    summary:
      'Brings JetBrains kotlin-lsp navigation, refactoring and compiler diagnostics to Orca, sharing one warm workspace daemon with a 9-tool MCP server.',
    status: 'MIT licence',
    repo: 'https://github.com/AgiMaulana/orca-kotlin-lsp',
    site: 'https://orca.dev/plugins/agimaulana/orca-kotlin-lsp',
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)!;
