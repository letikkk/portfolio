export type ProjectCategory = 'All' | 'Gameplay & Combat' | 'Systems & UI' | 'Tech Demos';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  duration: string;
  videoSrc: string;
  posterSrc: string;
  aspectRatio: number;
  featured?: boolean;
  summary: string;
  systems: string[];
  tags: string[];
}

export interface StudioGroup {
  id: number;
  name: string;
  initials: string;
  role: string;
  memberCount: number;
  membersLabel: string;
  url: string;
}

export interface OpenSourceRepo {
  name: string;
  label: string;
  description: string;
  url: string;
  featured?: boolean;
}

export interface RateTier {
  id: string;
  title: string;
  price: string;
  cadence: string;
  summary: string;
  highlight?: boolean;
}

export interface StackGroup {
  title: string;
  subtitle: string;
  items: string[];
}

export const PROFILE = {
  name: 'Letik',
  role: 'Full-Stack Roblox Scripter',
  experienceYears: 4,
  visitsLabel: '25M+',
  studioMembersLabel: '447K+',
  timezone: 'GMT+3',
  discordHandle: '@letikgg',
  githubHandle: 'letikkk',
  githubUrl: 'https://github.com/letikkk',
  boostyHandle: 'letikcomms',
  boostyUrl: 'https://boosty.to/letikcomms',
  commissionsOpen: true,
  hourlyRateLabel: '$25-$40/hr',
  headline: 'Modular Luau and Roblox-TS systems built for live games.',
  bio: 'Full-stack Roblox scripter with 4 years of production experience and contributions to 25M+ visit titles. Modular Luau and Roblox-TS architecture, server-authoritative gameplay loops, and Rojo + Git studio workflows.',
} as const;

export const ROBLOX_GROUPS: StudioGroup[] = [
  {
    id: 35291438,
    name: 'Tempest Realm',
    initials: 'TR',
    role: 'Contributor',
    memberCount: 418951,
    membersLabel: '418.9K+',
    url: 'https://www.roblox.com/communities/35291438/Tempest-Realm#!/about',
  },
  {
    id: 2703315,
    name: 'Ninty Studios',
    initials: 'NS',
    role: 'Developer',
    memberCount: 25744,
    membersLabel: '25.7K+',
    url: 'https://www.roblox.com/communities/2703315/Ninty-Studios#!/about',
  },
  {
    id: 452639438,
    name: 'Soy Games!',
    initials: 'SG',
    role: 'Lead Dev',
    memberCount: 2955,
    membersLabel: '2.9K+',
    url: 'https://www.roblox.com/communities/452639438/Soy-Games#!/about',
  },
];

export const STUDIO_ARCHIVE_NOTE =
  'Most legacy games under these studios have since been retired or removed, so group pages and member counts serve as live verification of past team roles.';

export const OPEN_SOURCE_REPOS: OpenSourceRepo[] = [
  {
    name: 'letiks-hitbox-v2',
    label: "Letik's Hitbox V2",
    description:
      'Strict-typed Luau hitbox library with Block/Sphere/Cylinder queries, ping-clamped velocity prediction, and shared Heartbeat scheduling',
    url: 'https://github.com/letikkk/letiks-hitbox-v2',
    featured: true,
  },
  {
    name: 'Utils',
    label: 'Utils',
    description: 'Cooldown manager & number conversion helpers',
    url: 'https://github.com/letikkk/Utils',
  },
  {
    name: 'new-abbreviation',
    label: 'new-abbreviation',
    description: 'Luau large-number formatter (K to DDEC)',
    url: 'https://github.com/letikkk/new-abbreviation',
  },
  {
    name: 'my-oop-sctructure-w-example',
    label: 'OOP Luau Pattern',
    description: 'Strict-typed Luau class architecture example',
    url: 'https://github.com/letikkk/my-oop-sctructure-w-example',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Gameplay & Combat',
  'Systems & UI',
  'Tech Demos',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'katana-combat',
    title: 'Melee Combat & AoE VFX',
    subtitle: 'Katana Combat Prototype',
    category: 'Gameplay & Combat',
    duration: '0:32',
    videoSrc: './videos/katana-combat.mp4',
    posterSrc: './posters/katana-combat.webp',
    aspectRatio: 2.54,
    featured: true,
    summary:
      'Responsive katana melee combat featuring M1 slash chains, spatial hitbox validation, knockback physics on R15 rigs, and an AoE shockwave ability with radial debris.',
    systems: [
      'Custom weapon state machine with cooldown & combo gating',
      'Server-authoritative hitbox verification with debug bounding overlay',
      'Radial shockwave & tweened rock debris VFX replication',
    ],
    tags: ['Combat', 'Hitboxes', 'Client-Server', 'VFX'],
  },
  {
    id: 'pixelated-post-processor',
    title: 'Real-Time Pixelation Post-Processor',
    subtitle: 'Pixelated',
    category: 'Tech Demos',
    duration: '0:31',
    videoSrc: './videos/pixelated-post-processor.mp4',
    posterSrc: './posters/pixelated-post-processor.webp',
    aspectRatio: 2.56,
    summary:
      'Live split-screen pixelation post-processing rendered through an EditableImage pixel buffer, paired with an interactive vertical wipe divider to compare pixelated output against native 3D.',
    systems: [
      'Real-time EditableImage pixel buffer updates synchronized to live camera motion',
      'Interactive split-screen clip mask with draggable vertical comparison divider',
      'Dynamic resolution downsampling preserving scene lighting, shadows, and avatars',
    ],
    tags: ['EditableImage', 'Post-Processing', 'Clip Mask', 'UI Systems'],
  },
  {
    id: 'tycoon-engine',
    title: 'Tycoon Progression Engine',
    subtitle: "Builder's Empire",
    category: 'Systems & UI',
    duration: '0:50',
    videoSrc: './videos/tycoon-engine.mp4',
    posterSrc: './posters/tycoon-engine.webp',
    aspectRatio: 1.71,
    summary:
      'Data-driven tycoon loop with scaling cash-per-second income, ProximityPrompt purchase nodes, directional guidance beam, animated building unlocks, and a custom player leaderboard.',
    systems: [
      'Dynamic cash/sec multiplier scaling per unlocked node',
      'ProximityPrompt-driven structure & interactive garage door sequence',
      'Live directional beam guiding players to the next affordable upgrade',
      'Custom Money & Rebirths leaderboard integration',
    ],
    tags: ['Luau', 'Tycoon Loop', 'ProximityPrompts', 'Replica'],
  },
  {
    id: 'raycast-renderer',
    title: 'Real-Time Raycast Pixel Renderer',
    subtitle: 'DecentRaycast',
    category: 'Tech Demos',
    duration: '0:19',
    videoSrc: './videos/raycast-renderer.mp4',
    posterSrc: './posters/raycast-renderer.webp',
    aspectRatio: 2.47,
    summary:
      '3D-to-2D viewport surface renderer projecting world geometry onto a movable in-world pixel grid via live raycasts, shading depth and material colors dynamically.',
    systems: [
      'Real-time surface grid raycasting relative to part CFrame & orientation',
      'Per-pixel hit color & distance sampling updated on spatial movement',
    ],
    tags: ['Raycasting', 'CFrame Math', 'Optimization'],
  },
  {
    id: 'drawing-canvas',
    title: '2D Freehand Drawing Canvas',
    subtitle: 'Custom UI Canvas',
    category: 'Tech Demos',
    duration: '0:34',
    videoSrc: './videos/drawing-canvas.mp4',
    posterSrc: './posters/drawing-canvas.webp',
    aspectRatio: 2.38,
    summary:
      'Smooth freehand UI painting system with an interactive color palette and continuous interpolated strokes across rapid pointer motion.',
    systems: [
      'Pointer interpolation preventing stroke gaps during fast cursor movement',
      'Palette state binding & bounded canvas coordinate mapping',
    ],
    tags: ['UI Systems', 'Input Handling', '2D Canvas'],
  },
];

export function filterProjects(
  projects: readonly ProjectItem[],
  category: ProjectCategory,
): ProjectItem[] {
  if (category === 'All') {
    return [...projects];
  }
  return projects.filter((project) => project.category === category);
}

export const STACK_GROUPS: StackGroup[] = [
  {
    title: 'Core & Paradigms',
    subtitle: 'Foundational languages and architecture',
    items: ['Luau', 'Roblox-TS', 'OOP', 'ECS', 'Modular Client-Server'],
  },
  {
    title: 'Frameworks & Modules',
    subtitle: 'Battle-tested libraries for state, data & motion',
    items: [
      'Knit',
      'ProfileStore',
      'Replica',
      'Promise',
      'ZonePlus',
      'Trove / Maid',
      'Signals',
      'Springs',
      'Networking Modules',
    ],
  },
  {
    title: 'Workflow & Tooling',
    subtitle: 'External-editor pipeline and code hygiene',
    items: ['Rojo', 'Git', 'Wally', 'Aftman', 'Selene', 'StyLua', 'Roblox LSP'],
  },
];

export const RATE_TIERS: RateTier[] = [
  {
    id: 'hourly-retainer',
    title: 'Hourly / Studio Retainer',
    price: '$25 - $40',
    cadence: 'per hour',
    summary:
      'Ongoing feature engineering, ECS or Roblox-TS refactors, and weekly sprints with agreed hour caps.',
    highlight: true,
  },
  {
    id: 'standalone-systems',
    title: 'Standalone Systems',
    price: 'From $150',
    cadence: 'fixed scope',
    summary:
      'Combat, inventory, monetization, UI flows, or modular mechanics delivered ready to drop into your game.',
  },
  {
    id: 'core-loops',
    title: 'Full Core Game Loops',
    price: 'From $600',
    cadence: 'milestone based',
    summary:
      'End-to-end game architecture with ProfileStore persistence, Replica state sync, economy, and security.',
  },
];

export const COMMISSION_TERMS = {
  acceptedCurrencies: ['USD (preferred)', 'Robux (DevEx rate)'],
  robuxPolicy:
    'Robux payments are converted at the DevEx rate ($0.0035/R$, tax covered), starting around 43K R$ for $150 systems.',
  paymentStructure:
    '50% upfront to book your slot, 50% after live test-place verification before final file or repo handoff. Weekly invoicing for ongoing studio retainers.',
  deliveryStandards: [
    'Delivered via clean Rojo + Git repository or structured .rbxm / .rbxl file',
    'Live test-place demo or recorded walkthrough before final payment',
    'Includes 2 minor revision rounds within the agreed written scope',
  ],
  percentagePolicy:
    'Revenue share (%) is only considered alongside base pay or for live games with verified steady revenue.',
  outOfScope: [
    'Vehicles',
    'Advanced gun systems (simple guns are fine)',
    'Unpaid percentage-only deals on unreleased games',
  ],
  briefChecklist: [
    'Short summary of the system or role you need filled',
    'Stack preference (Luau, Roblox-TS, Rojo) and reference videos if any',
    'Target timeline and budget (USD or Robux at DevEx rate)',
  ],
  noBareGreetingsNote:
    'Avoid bare "hi" or "hello" messages - sharing your scope, budget, and timeline upfront gets a much faster reply.',
} as const;

export const DISCORD_BRIEF_TEMPLATE = `Hi Letik! Looking to hire you for a Roblox system:
Scope: [brief description of the system, features, or studio role]
Stack: [Luau / Roblox-TS / Rojo / Studio]
References: [links or videos, if any]
Budget & Payment: [USD or Robux at DevEx rate]
Timeline: [target deadline]`;
