const G = ({ id }: { id: string }) => (
  <defs>
    <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b6dc78" /><stop offset="0.55" stopColor="#5db35f" /><stop offset="1" stopColor="#2f8a4f" /></linearGradient>
    <radialGradient id={`${id}r`} cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor="#c9ec9a" /><stop offset="0.5" stopColor="#5db35f" /><stop offset="1" stopColor="#1f6b3a" /></radialGradient>
    <radialGradient id={`${id}o`} cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff3c4" /><stop offset="0.5" stopColor="#f0c45a" /><stop offset="1" stopColor="#b9772a" /></radialGradient>
  </defs>
);
const Eye = ({ x, y, r = 9 }: { x: number; y: number; r?: number }) => (
  <g className="ms-eye" style={{ transformOrigin: `${x}px ${y}px` }}><ellipse cx={x} cy={y} rx={r * 0.82} ry={r} fill="#0e1210" /><circle cx={x + r * 0.28} cy={y - r * 0.36} r={r * 0.3} fill="#fff" /></g>
);

/** 1. Points: no face drawn, only dots. A big one and three small ones that hop in turn, like a build being picked. */
function Points() {
  return (
    <svg viewBox="0 0 200 200" className="ms"><G id="a" />
      <ellipse cx="100" cy="176" rx="46" ry="6" fill="#000" opacity="0.35" />
      <g className="ms-bob"><circle cx="100" cy="112" r="50" fill="url(#ag)" />
        <g className="ms-look"><circle cx="84" cy="106" r="7" fill="#0e1210" /><circle cx="116" cy="106" r="7" fill="#0e1210" /></g></g>
      <circle className="ms-hop" style={{ animationDelay: "0s" }} cx="48" cy="46" r="11" fill="#b6dc78" />
      <circle className="ms-hop" style={{ animationDelay: "0.18s" }} cx="100" cy="30" r="8" fill="#5db35f" />
      <circle className="ms-hop" style={{ animationDelay: "0.36s" }} cx="152" cy="46" r="13" fill="#9dd18c" />
    </svg>
  );
}
/** 2. Bulle: an item bubble come alive. Glass shine, big eyes, tiny feet. */
function Bulle() {
  return (
    <svg viewBox="0 0 200 200" className="ms"><G id="b" />
      <ellipse cx="100" cy="180" rx="48" ry="6" fill="#000" opacity="0.35" />
      <g className="ms-bob">
        <ellipse cx="80" cy="170" rx="13" ry="8" fill="#2f8a4f" /><ellipse cx="120" cy="170" rx="13" ry="8" fill="#2f8a4f" />
        <circle cx="100" cy="106" r="66" fill="url(#br)" />
        <circle cx="100" cy="106" r="65" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="2" />
        <path d="M52 86 A54 54 0 0 1 92 50" fill="none" stroke="#fff" strokeOpacity="0.75" strokeWidth="7" strokeLinecap="round" />
        <circle cx="50" cy="100" r="4" fill="#fff" opacity="0.7" />
        <Eye x={78} y={112} r={13} /><Eye x={122} y={112} r={13} />
        <ellipse cx="60" cy="130" rx="9" ry="5" fill="#ff9f9f" opacity="0.55" /><ellipse cx="140" cy="130" rx="9" ry="5" fill="#ff9f9f" opacity="0.55" />
        <path d="M92 132 Q100 140 108 132" fill="none" stroke="#0e1210" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}
/** 3. Le petit sorcier marchand: round, green, a hat too big for him, a staff topped with a golden item, a satchel of wares. */
function Sorcier() {
  return (
    <svg viewBox="0 0 200 200" className="ms"><G id="c" />
      <ellipse cx="100" cy="184" rx="52" ry="6" fill="#000" opacity="0.35" />
      <g className="ms-bob">
        {/* staff and its item */}
        <rect x="158" y="70" width="6" height="110" rx="3" fill="#8a6a3c" />
        <g className="ms-glow"><circle cx="161" cy="60" r="17" fill="url(#co)" /><circle cx="161" cy="60" r="17" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.5" /><circle cx="155" cy="53" r="4" fill="#fff" opacity="0.8" /></g>
        {/* robe body */}
        <path d="M44 178 Q40 108 100 104 Q160 108 156 178 Q100 190 44 178Z" fill="url(#cg)" />
        <path d="M70 110 L128 172" stroke="#8a6a3c" strokeWidth="6" strokeLinecap="round" />
        <rect x="116" y="150" width="30" height="24" rx="7" fill="#a9824a" /><rect x="116" y="150" width="30" height="9" rx="4.5" fill="#8a6a3c" /><circle cx="131" cy="160" r="3" fill="#f0c45a" />
        {/* face */}
        <ellipse cx="100" cy="118" rx="42" ry="30" fill="#c9ec9a" />
        <Eye x={84} y={120} r={10} /><Eye x={116} y={120} r={10} />
        <path d="M94 134 Q100 139 106 134" fill="none" stroke="#0e1210" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="68" cy="130" rx="7" ry="4" fill="#ff9f9f" opacity="0.6" /><ellipse cx="132" cy="130" rx="7" ry="4" fill="#ff9f9f" opacity="0.6" />
        {/* hat */}
        <g className="ms-hat">
          <path d="M58 96 Q86 30 132 14 Q120 40 138 96Z" fill="#1f6b3a" />
          <path d="M132 14 Q150 16 152 34 Q142 26 128 30Z" fill="#1f6b3a" />
          <ellipse cx="98" cy="96" rx="62" ry="13" fill="#2f8a4f" />
          <path d="M62 88 Q98 100 136 88 L134 78 Q98 90 66 78Z" fill="#b6dc78" />
          <path d="M100 52 l3.2 6.6 7.2 1 -5.2 5 1.2 7.2 -6.4 -3.4 -6.4 3.4 1.2 -7.2 -5.2 -5 7.2 -1z" fill="#f0c45a" />
        </g>
      </g>
    </svg>
  );
}
/** 4. Pousse: a seed with two leaves, eyes shut in a smile. The calmest of the four. */
function Pousse() {
  return (
    <svg viewBox="0 0 200 200" className="ms"><G id="d" />
      <ellipse cx="100" cy="182" rx="44" ry="6" fill="#000" opacity="0.35" />
      <g className="ms-bob">
        <g className="ms-leaf"><path d="M100 70 Q100 44 100 40" stroke="#2f8a4f" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M100 44 Q62 40 52 12 Q92 8 100 44Z" fill="url(#dg)" /><path d="M100 44 Q140 44 152 18 Q112 6 100 44Z" fill="#5db35f" /></g>
        <path d="M100 62 Q160 70 158 126 Q156 178 100 178 Q44 178 42 126 Q40 70 100 62Z" fill="#dff2bf" />
        <path d="M100 62 Q160 70 158 126 Q156 178 100 178 Q44 178 42 126 Q40 70 100 62Z" fill="url(#dg)" opacity="0.5" />
        <path d="M58 100 Q62 80 82 74" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="6" strokeLinecap="round" />
        <path d="M68 124 Q78 112 88 124" fill="none" stroke="#0e1210" strokeWidth="4.5" strokeLinecap="round" /><path d="M112 124 Q122 112 132 124" fill="none" stroke="#0e1210" strokeWidth="4.5" strokeLinecap="round" />
        <ellipse cx="62" cy="138" rx="9" ry="5" fill="#ff9f9f" opacity="0.6" /><ellipse cx="138" cy="138" rx="9" ry="5" fill="#ff9f9f" opacity="0.6" />
        <path d="M90 140 Q100 152 110 140Z" fill="#0e1210" />
      </g>
    </svg>
  );
}

const LIST = [
  { n: "1 · Points", d: "La piste « dots » : presque abstraite, juste des points. Un gros avec deux yeux, trois petits qui sautent tour à tour comme des objets qu'on choisit.", C: Points },
  { n: "2 · Bulle", d: "Une bulle d'objet devenue vivante : reflet de verre, grands yeux, petits pieds. La plus proche des bulles du site.", C: Bulle },
  { n: "3 · Le petit sorcier", d: "Le marchand : tout rond, un chapeau trop grand, un bâton coiffé d'un objet doré et sa sacoche de marchandises.", C: Sorcier },
  { n: "4 · Pousse", d: "Une graine avec deux feuilles, les yeux fermés en sourire. La plus douce et la plus calme.", C: Pousse },
];

/** Four mascot directions to compare, each large and at icon size. Drawn by hand in SVG: sketches of character, not final art. */
export default function Mascottes() {
  return (
    <main className="ms-page">
      <h1>Pistes de mascotte</h1>
      <div className="ms-grid">
        {LIST.map(({ n, d, C }) => (
          <section key={n} className="ms-card">
            <div className="ms-big"><C /></div>
            <div className="ms-small"><C /><C /></div>
            <h2>{n}</h2>
            <p>{d}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
