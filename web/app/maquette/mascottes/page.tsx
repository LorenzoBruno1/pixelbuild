/** Shared SVG filters: `plush` frays the outline and adds a fuzzy grain, like a soft toy; `felt` is a tighter, flatter grain. */
function Defs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
      <defs>
        <filter id="plush" x="-15%" y="-15%" width="130%" height="130%">
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="9" result="d" />
          <feTurbulence type="fractalNoise" baseFrequency="1.5" numOctaves="2" seed="9" result="g" />
          <feColorMatrix in="g" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.6 0 0 0 -0.55" result="gw" />
          <feComposite in="gw" in2="d" operator="in" result="gi" />
          <feMerge><feMergeNode in="d" /><feMergeNode in="gi" /></feMerge>
        </filter>
        <filter id="felt" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="1" seed="2" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.5" result="d" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.9 0 0 0 -0.32" result="gk" />
          <feComposite in="gk" in2="d" operator="in" result="gi" />
          <feMerge><feMergeNode in="d" /><feMergeNode in="gi" /></feMerge>
        </filter>
        <radialGradient id="mo" cx="0.4" cy="0.3" r="0.85"><stop offset="0" stopColor="#e3f26b" /><stop offset="0.6" stopColor="#b5d63a" /><stop offset="1" stopColor="#7fa51f" /></radialGradient>
        <linearGradient id="wi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b8ffe6" /><stop offset="0.5" stopColor="#3fd9a8" /><stop offset="1" stopColor="#0f9a78" stopOpacity="0.15" /></linearGradient>
      </defs>
    </svg>
  );
}

/** 1. Mousse: the soft-toy direction. A lumpy chartreuse plush, two bead eyes far apart, no mouth, a sewn brand label. */
function Mousse() {
  return (
    <svg viewBox="0 0 200 200" className="ms">
      <ellipse cx="100" cy="178" rx="62" ry="7" fill="#000" opacity="0.35" />
      <g className="ms-squash">
        <path filter="url(#plush)" fill="url(#mo)" d="M30 150 Q22 112 52 104 Q50 66 84 66 Q96 42 118 62 Q152 58 152 98 Q182 108 172 150 Q168 172 100 172 Q34 172 30 150Z" />
        <circle cx="76" cy="122" r="5" fill="#141a10" /><circle cx="77.6" cy="120.2" r="1.5" fill="#fff" />
        <circle cx="128" cy="122" r="5" fill="#141a10" /><circle cx="129.6" cy="120.2" r="1.5" fill="#fff" />
        {/* the sewn label, like on a soft toy */}
        <g transform="rotate(14 168 150)"><rect x="160" y="140" width="24" height="15" rx="2" fill="#f4f6ee" /><path d="M166 144h7M169.500 144v7M175 144h3.500a2 2 0 0 1 0 3.500H175zM175 147.500h4a2 2 0 0 1 0 3.500H175z" stroke="#2f8a4f" strokeWidth="1.6" fill="none" /></g>
      </g>
    </svg>
  );
}

/** 2. Le sorcier: almost all hat. Deep emerald felt with visible stitches, half-closed sleepy eyes, a potion in hand. */
function Sorcier() {
  return (
    <svg viewBox="0 0 200 200" className="ms">
      <ellipse cx="100" cy="182" rx="58" ry="7" fill="#000" opacity="0.35" />
      <g className="ms-bob">
        <path filter="url(#felt)" d="M56 178 Q50 136 100 134 Q150 136 144 178 Q100 186 56 178Z" fill="#17634a" />
        <ellipse cx="100" cy="140" rx="36" ry="24" fill="#f0e9cf" />
        {/* sleepy eyes: a lid over each */}
        <circle cx="86" cy="142" r="7" fill="#20170f" /><path d="M78 142 a8 8 0 0 1 16 0z" fill="#f0e9cf" /><path d="M78 142h16" stroke="#20170f" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="114" cy="142" r="7" fill="#20170f" /><path d="M106 142 a8 8 0 0 1 16 0z" fill="#f0e9cf" /><path d="M106 142h16" stroke="#20170f" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M95 155 q5 3 10 0" stroke="#20170f" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <g className="ms-hat">
          <path filter="url(#felt)" fill="#1f7a5a" d="M52 124 Q74 60 96 30 Q110 10 136 14 Q160 20 154 44 Q146 34 132 38 Q124 70 148 124Z" />
          <ellipse filter="url(#felt)" cx="100" cy="124" rx="74" ry="15" fill="#1a6a4e" />
          <path d="M34 124 Q100 148 166 124" fill="none" stroke="#e9e2c4" strokeWidth="2" strokeDasharray="5 5" strokeLinecap="round" />
          <rect x="88" y="66" width="26" height="24" rx="3" transform="rotate(-10 101 78)" fill="#e0a93b" />
          <rect x="88" y="66" width="26" height="24" rx="3" transform="rotate(-10 101 78)" fill="none" stroke="#20170f" strokeOpacity="0.55" strokeWidth="1.6" strokeDasharray="3 3" />
        </g>
        {/* the potion he sells */}
        <g className="ms-tilt"><rect x="143" y="146" width="8" height="9" rx="1.500" fill="#cfd8c8" /><path d="M136 176 q-4 -14 7 -20 h8 q11 6 7 20 q-11 6 -22 0z" fill="#dff3ff" fillOpacity="0.35" stroke="#eaf6ff" strokeWidth="1.6" /><path d="M136.500 168 q10 -5 21.500 0 q1 6 -0.500 8 q-10.500 6 -21.500 0z" fill="#b6f24a" /><circle cx="143" cy="171" r="1.600" fill="#fff" /></g>
      </g>
    </svg>
  );
}

/** 4. Lueur: a will-o'-the-wisp. Translucent, glowing teal, one big eye, no body to speak of. The strangest and the most "magic shop". */
function Lueur() {
  return (
    <svg viewBox="0 0 200 200" className="ms">
      <ellipse cx="100" cy="186" rx="34" ry="5" fill="#3fd9a8" opacity="0.25" />
      <g className="ms-float">
        <path className="ms-wisp" fill="url(#wi)" d="M100 16 Q112 46 138 68 Q164 94 152 130 Q146 150 150 172 Q134 160 126 172 Q114 160 100 174 Q88 160 76 172 Q66 160 50 172 Q56 150 48 130 Q36 94 62 68 Q88 46 100 16Z" />
        <circle cx="100" cy="106" r="30" fill="#f4fff9" />
        <g className="ms-look"><circle cx="100" cy="108" r="17" fill="#0c6e58" /><circle cx="100" cy="108" r="9" fill="#06241d" /><circle cx="107" cy="100" r="5" fill="#fff" /></g>
        <path className="ms-lid" d="M68 106 a32 32 0 0 1 64 0z" fill="#3fd9a8" />
      </g>
      <circle className="ms-hop" style={{ animationDelay: "0.2s" }} cx="40" cy="60" r="4" fill="#b8ffe6" />
      <circle className="ms-hop" style={{ animationDelay: "0.9s" }} cx="164" cy="46" r="3" fill="#b8ffe6" />
      <circle className="ms-hop" style={{ animationDelay: "1.4s" }} cx="170" cy="120" r="2.500" fill="#b8ffe6" />
    </svg>
  );
}

/* ── Third round: one character, a tiny ball of fluff in Mousse's line. Round, bead eyes set low and wide, almost nothing else. ── */
function Fluff({ mood = "calm", hat = false, tag = false }: { mood?: "calm" | "joy"; hat?: boolean; tag?: boolean }) {
  return (
    <svg viewBox="0 0 200 200" className="ms">
      <ellipse cx="100" cy="180" rx="50" ry="6" fill="#000" opacity="0.35" />
      <g className={mood === "joy" ? "ms-jump" : "ms-squash"}>
        <ellipse cx="82" cy="172" rx="13" ry="8" fill="#7fa51f" /><ellipse cx="118" cy="172" rx="13" ry="8" fill="#7fa51f" />
        <g filter="url(#plush)" fill="url(#mo)">
          {mood === "joy" && <><ellipse cx="38" cy="96" rx="13" ry="9" transform="rotate(-35 38 96)" /><ellipse cx="162" cy="96" rx="13" ry="9" transform="rotate(35 162 96)" /></>}
          {!hat && <path d="M84 62 Q88 38 100 52 Q108 34 116 60Z" />}
          <circle cx="100" cy="114" r="60" />
        </g>
        {mood === "joy"
          ? <><path d="M68 124 Q76 114 84 124M116 124 Q124 114 132 124" fill="none" stroke="#141a10" strokeWidth="4" strokeLinecap="round" /><path d="M92 134 Q100 146 108 134Z" fill="#141a10" /></>
          : <><g className="ms-eye" style={{ transformOrigin: "100px 124px" }}><circle cx="76" cy="124" r="5.500" fill="#141a10" /><circle cx="124" cy="124" r="5.500" fill="#141a10" /><circle cx="77.800" cy="122" r="1.700" fill="#fff" /><circle cx="125.800" cy="122" r="1.700" fill="#fff" /></g>
            <path d="M95 133 Q100 137 105 133" fill="none" stroke="#141a10" strokeWidth="2.600" strokeLinecap="round" /></>}
        {tag && <g transform="rotate(14 160 150)"><rect x="150" y="142" width="24" height="15" rx="2" fill="#f4f6ee" /><path d="M156 146h7M159.500 146v7M165 146h3.500a2 2 0 0 1 0 3.500H165zM165 149.500h4a2 2 0 0 1 0 3.500H165z" stroke="#2f8a4f" strokeWidth="1.600" fill="none" /></g>}
        {hat && <g className="ms-hat" style={{ transformOrigin: "100px 70px" }} transform="rotate(-8 100 70)">
          <path filter="url(#felt)" fill="#1f7a5a" d="M68 74 Q84 34 100 18 Q112 6 128 12 Q138 18 134 30 Q128 24 120 28 Q116 48 130 74Z" />
          <ellipse filter="url(#felt)" cx="99" cy="74" rx="46" ry="10" fill="#1a6a4e" />
          <rect x="92" y="42" width="15" height="14" rx="2" transform="rotate(-10 99 49)" fill="#e0a93b" />
        </g>}
      </g>
    </svg>
  );
}
const NEW = [
  { n: "Mousse, toute ronde", d: "La même idée que Mousse, en plus chou : une boule de poils parfaitement ronde, deux perles basses et écartées, un mini sourire, deux petits pieds, une houppette et son étiquette.", C: () => <Fluff tag /> },
  { n: "Mousse en marchand", d: "Le « skin » sorcier : le même personnage avec un petit chapeau de feutrine de travers, rapiécé d'or. On peut imaginer d'autres chapeaux selon les pages.", C: () => <Fluff hat /> },
  { n: "Mousse contente", d: "Une expression : yeux fermés, bouche ouverte, petits bras en l'air, elle sautille. Pour un build trouvé ou une victoire.", C: () => <Fluff mood="joy" /> },
];

// Generated illustrations (previews, 200px): concept art to pick a direction, to be redrawn or regenerated in full size once chosen.
const GEN = [
  { n: "Fiole", f: "fiole", d: "Une petite potion vivante : fiole ronde, liquide vert qui luit, bouchon de liège en guise de chapeau." },
  { n: "Le marchand", f: "marchand", d: "Un ourson de mousse en peluche, chapeau de sorcier à sa taille, et un sac à dos énorme plein de babioles à vendre." },
  { n: "Coffre", f: "coffre", d: "Un bébé coffre au trésor : son couvercle fait la bouche, un objet doré posé dessus." },
  { n: "Champi", f: "champi", d: "Un petit esprit de mousse coiffé d'un chapeau de champignon, qui porte une lanterne." },
];

const LIST = [
  { n: "1 · Mousse", d: "La piste doudou, dans l'esprit des dots : une peluche bosselée vert-jaune, deux perles pour les yeux, pas de bouche, et l'étiquette cousue de la marque.", C: Mousse },
  { n: "2 · Le sorcier", d: "Le marchand, presque tout en chapeau : feutrine vert émeraude, coutures apparentes, rapiéçage doré, yeux mi-clos, une potion à vendre.", C: Sorcier },
  { n: "3 · Lueur", d: "Un feu follet translucide qui luit, un seul grand œil, pas de corps. Le plus étrange, le plus « boutique magique ».", C: Lueur },
];

/** Four mascot directions to compare, each large and at icon size, deliberately unlike one another in shape, eyes, green and material. Hand-drawn SVG sketches, not final art. */
export default function Mascottes() {
  return (
    <main className="ms-page">
      <Defs />
      <h1>Pistes de mascotte</h1>
      <h3>Illustrations générées : quatre idées</h3>
      <div className="ms-grid">
        {GEN.map(({ n, d, f }) => (
          <section key={n} className="ms-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="ms-gen" src={`/mascots/${f}.png`} alt={n} width={200} height={200} />
            <h2>{n}</h2>
            <p>{d}</p>
          </section>
        ))}
      </div>
      <h3>Assise sur une bulle d'objet</h3>
      <div className="ms-perch-row">
        {NEW.map(({ n, C }, i) => (
          <div key={n} className="ms-perch">
            <div className="ms-sit"><C /></div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <span className="orb"><img src={`/items-hd/${[3089, 3031, 3157][i]}.webp`} alt="" width={72} height={72} /></span>
          </div>
        ))}
      </div>
      {[{ t: "Nouveaux jets : une boule de poils", l: NEW }, { t: "Jets précédents", l: LIST }].map(({ t, l }) => (
        <div key={t}>
          <h3>{t}</h3>
          <div className="ms-grid">
            {l.map(({ n, d, C }) => (
              <section key={n} className="ms-card">
                <div className="ms-big"><C /></div>
                <div className="ms-small"><C /><C /></div>
                <h2>{n}</h2>
                <p>{d}</p>
              </section>
            ))}
          </div>
        </div>
      ))}
    </main>
  );
}
