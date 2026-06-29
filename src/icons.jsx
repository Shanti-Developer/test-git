import React from "react";

/* Monoline SVG icons. Stroke uses currentColor so they inherit text color.
   Keyed by lesson id (one signature glyph per lesson) plus a few UI glyphs. */

const P = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const paths = {
  // ── UI ──
  menu: <path {...P} d="M3 6h18M3 12h18M3 18h18" />,
  copy: (
    <g {...P}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </g>
  ),
  check: <path {...P} d="M20 6 9 17l-5-5" />,
  alert: (
    <g {...P}>
      <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9v4M12 17h.01" />
    </g>
  ),

  // ── Lessons ──
  "terminal-commands": (
    <g {...P}>
      <rect x="2.5" y="4" width="19" height="16" rx="2.5" />
      <path d="m6 9 3 3-3 3M12.5 15H17" />
    </g>
  ),
  "git-github": (
    <g {...P}>
      <path d="M7 8V5a2 2 0 0 1 2-2h8M7 8l-3-3M7 8l3-3" />
      <path d="M17 16v3a2 2 0 0 1-2 2H7M17 16l3 3M17 16l-3 3" />
    </g>
  ),
  "install-config": (
    <g {...P}>
      <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
      <circle cx="8" cy="12" r="2.2" />
      <path d="M13 10h5M13 14h5" />
    </g>
  ),
  "ssh-setup": (
    <g {...P}>
      <circle cx="7.5" cy="8.5" r="4" />
      <path d="m10.5 11.5 7 7M15 16l2-2M17 18l2-2" />
    </g>
  ),
  "ssh-config-remote": (
    <g {...P}>
      <path d="M9.5 14.5 14.5 9.5" />
      <path d="M7 12 4.5 14.5a3.5 3.5 0 0 0 5 5L12 17" />
      <path d="M17 12l2.5-2.5a3.5 3.5 0 0 0-5-5L12 7" />
    </g>
  ),
  repository: (
    <g {...P}>
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
      <path d="M12 11v5M9.5 13.5 12 11l2.5 2.5" />
    </g>
  ),
  "working-tree": (
    <g {...P}>
      <circle cx="6" cy="6" r="2.4" />
      <circle cx="6" cy="18" r="2.4" />
      <circle cx="18" cy="12" r="2.4" />
      <path d="M6 8.4v7.2M8.2 6.6 15.8 11M8.2 17.4 15.8 13" />
    </g>
  ),
  staging: (
    <g {...P}>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 13 9 5 9-5M3 16l9 5 9-5" opacity="0.6" />
    </g>
  ),
  commit: (
    <g {...P}>
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 3v5M12 16v5" />
    </g>
  ),
  "push-remote": (
    <g {...P}>
      <path d="M12 20V7M7 11l5-5 5 5" />
      <path d="M5 4h14" />
    </g>
  ),
  branch: (
    <g {...P}>
      <circle cx="7" cy="6" r="2.4" />
      <circle cx="7" cy="18" r="2.4" />
      <circle cx="17" cy="8" r="2.4" />
      <path d="M7 8.4v7.2M17 10.4c0 4-3 3.6-6 5.6" />
    </g>
  ),
  "pull-request": (
    <g {...P}>
      <circle cx="6.5" cy="6.5" r="2.4" />
      <circle cx="6.5" cy="17.5" r="2.4" />
      <circle cx="17.5" cy="17.5" r="2.4" />
      <path d="M6.5 8.9v6.2M17.5 15.1V11a3 3 0 0 0-3-3h-2.5M14.5 5.5 12 8l2.5 2.5" />
    </g>
  ),
  merge: (
    <g {...P}>
      <circle cx="6.5" cy="6.5" r="2.4" />
      <circle cx="6.5" cy="17.5" r="2.4" />
      <circle cx="17.5" cy="12" r="2.4" />
      <path d="M6.5 8.9v6.2M8.7 7.5c2 4.5 4 5.2 6.5 4.5" />
    </g>
  ),
  rebase: (
    <g {...P}>
      <path d="M4 8a8 8 0 0 1 14-3" />
      <path d="M18 3v3h-3" />
      <path d="M20 16a8 8 0 0 1-14 3" />
      <path d="M6 21v-3h3" />
    </g>
  ),
  conflict: (
    <g {...P}>
      <path d="m8 4 8 16M16 4 8 20" />
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
    </g>
  ),
  "cheat-sheet": (
    <g {...P}>
      <path d="M4 5h4M4 12h4M4 19h4" />
      <path d="M11 5h9M11 12h9M11 19h9" opacity="0.7" />
    </g>
  ),
};

export function Icon({ name }) {
  const glyph = paths[name];
  if (!glyph) return null;
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      {glyph}
    </svg>
  );
}
