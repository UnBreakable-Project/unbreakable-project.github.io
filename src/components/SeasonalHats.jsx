// Decorative seasonal hats drawn as inline SVG so they scale with the logo.
// They are always in the DOM but hidden by CSS; the Christmas / Halloween layers
// reveal the matching one in season (see styles/christmas.css, styles/halloween.css).

export function SantaHat() {
  return (
    <svg viewBox="0 0 64 48" fill="none">
      <path
        d="M9 41C6 22 16 7 30 9c15 2 27 6 25 14-1 5-8 8-12 18z"
        fill="#c0392f"
      />
      <path d="M30 9c15 2 27 6 25 14-1 5-8 8-12 18z" fill="#9e2b23" />
      <circle cx="55" cy="22" r="7.5" fill="#f4f8ff" />
      <rect x="4" y="37" width="46" height="12" rx="6" fill="#f4f8ff" />
      <rect
        x="7"
        y="39"
        width="40"
        height="4"
        rx="2"
        fill="#ffffff"
        opacity="0.65"
      />
    </svg>
  );
}

export function WitchHat() {
  return (
    <svg viewBox="0 0 64 64" fill="none">
      <ellipse cx="32" cy="55" rx="30" ry="7.5" fill="#1c1430" />
      <path d="M22 54C17 38 18 17 43 7c-2 15-7 26-1 47z" fill="#241a3d" />
      <path
        d="M43 7c-2 15-7 26-1 47-6 1-12 0-20 0 6-21 5-32-1-47 8-3 16-3 22 0z"
        fill="#2e2150"
      />
      <path d="M22.5 49c6 2 14 2 20 0l1.5-6c-7 3-16 3-23 0z" fill="#ff7a1a" />
      <rect x="29" y="43.5" width="7" height="7" rx="1" fill="#ffb24d" />
      <rect x="31" y="45.5" width="3" height="3" fill="#241a3d" />
    </svg>
  );
}
