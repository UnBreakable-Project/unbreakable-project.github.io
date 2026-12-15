// Static spider webs tucked into the page corners for the Halloween season
// (see lib/season.js). Decorative only, pointer-events disabled. Each corner is
// the same top-left web, flipped by CSS (see styles/halloween.css).
function CornerWeb() {
  return (
    <svg viewBox="0 0 170 170" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.1" strokeLinecap="round">
        <line x1="0" y1="0" x2="180" y2="0" />
        <line x1="0" y1="0" x2="171.2" y2="55.6" />
        <line x1="0" y1="0" x2="145.6" y2="105.8" />
        <line x1="0" y1="0" x2="105.8" y2="145.6" />
        <line x1="0" y1="0" x2="55.6" y2="171.2" />
        <line x1="0" y1="0" x2="0" y2="180" />
        <path d="M42 0 Q29.9 4.7 39.9 13 Q26.9 13.7 34 24.7 Q21.4 21.4 24.7 34 Q13.7 26.9 13 39.9 Q4.7 29.9 0 42" />
        <path d="M80 0 Q56.9 9 76.1 24.7 Q51.3 26.1 64.7 47 Q40.7 40.7 47 64.7 Q26.1 51.3 24.7 76.1 Q9 56.9 0 80" />
        <path d="M120 0 Q85.3 13.5 114.1 37.1 Q77 39.2 97.1 70.5 Q61.1 61.1 70.5 97.1 Q39.2 77 37.1 114.1 Q13.5 85.3 0 120" />
        <path d="M162 0 Q115.2 18.2 154.1 50.1 Q103.9 53 131.1 95.2 Q82.5 82.5 95.2 131.1 Q53 103.9 50.1 154.1 Q18.2 115.2 0 162" />
      </g>
    </svg>
  );
}

export default function Cobwebs() {
  return (
    <div className="cobwebs" aria-hidden="true">
      <span className="cobweb cobweb-tl">
        <CornerWeb />
      </span>
      <span className="cobweb cobweb-tr">
        <CornerWeb />
      </span>
      <span className="cobweb cobweb-bl">
        <CornerWeb />
      </span>
      <span className="cobweb cobweb-br">
        <CornerWeb />
      </span>
    </div>
  );
}
