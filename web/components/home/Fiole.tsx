/**
 * The home page's little helper, for now: a living potion flask holding a wand. Idle, it thinks (three dots rise from its
 * head, its eyes on the build below); with `cast`, it swings the wand; with `spark` too, the star bursts (kept for when a single item changes). A stand-in mascot: the
 * character is meant to be swapped, the perch and the casting stay.
 */
export function Fiole({ cast = false, spark = false }: { cast?: boolean; spark?: boolean }) {
  return (
    <svg viewBox="0 0 200 200" className={`fi${cast ? " fi-cast" : ""}${spark ? " fi-spark" : ""}`} aria-hidden>
      <defs>
        <clipPath id="fi-clip"><circle cx="100" cy="122" r="50" /></clipPath>
        <linearGradient id="fi-liq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d4f95e" /><stop offset="1" stopColor="#62b814" /></linearGradient>
      </defs>
      <g className="fi-think"><circle cx="150" cy="52" r="4" fill="#e6ff8f" /><circle cx="166" cy="34" r="6" fill="#e6ff8f" /><circle cx="186" cy="12" r="9" fill="#e6ff8f" /></g>
      <g className="fi-body">
        <ellipse cx="82" cy="178" rx="13" ry="8" fill="#8fd42a" /><ellipse cx="118" cy="178" rx="13" ry="8" fill="#8fd42a" />
        <ellipse cx="158" cy="130" rx="8" ry="13" transform="rotate(-28 158 130)" fill="#a8e645" />
        {/* the wand arm, on the build's side */}
        <g className="fi-arm">
          <path d="M42 132 L12 98" stroke="#f3e2b0" strokeWidth="5" strokeLinecap="round" />
          <path className="fi-star" d="M12 84 l3.600 8 8.600 1 -6.400 6 1.700 8.600 -7.500 -4.300 -7.500 4.300 1.700 -8.600 -6.400 -6 8.600 -1z" fill="#ffe27a" />
          <path className="fi-burst" d="M12 74v-10M-2 98h-10M26 98h10M2 86l-7 -7M22 86l7 -7" stroke="#ffe27a" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="42" cy="130" rx="8" ry="13" transform="rotate(28 42 130)" fill="#a8e645" />
        </g>
        <circle cx="100" cy="122" r="54" fill="#c9ffe0" fillOpacity="0.1" />
        <g clipPath="url(#fi-clip)">
          <g className="fi-slosh"><rect x="30" y="104" width="140" height="80" fill="url(#fi-liq)" /><ellipse cx="100" cy="104" rx="60" ry="7" fill="#e6ff8f" /></g>
          <circle className="fi-rise" cx="70" cy="160" r="4" fill="#f1ffc4" /><circle className="fi-rise" style={{ animationDelay: "0.9s" }} cx="128" cy="164" r="3" fill="#f1ffc4" /><circle className="fi-rise" style={{ animationDelay: "1.7s" }} cx="104" cy="168" r="2.400" fill="#f1ffc4" />
        </g>
        <circle cx="100" cy="122" r="54" fill="none" stroke="#e4fbea" strokeOpacity="0.75" strokeWidth="3" />
        <rect x="85" y="50" width="30" height="24" fill="#c9ffe0" fillOpacity="0.14" stroke="#e4fbea" strokeOpacity="0.75" strokeWidth="3" />
        <rect x="79" y="46" width="42" height="9" rx="4.500" fill="#e4fbea" fillOpacity="0.8" />
        <path d="M85 48 L88 24 Q100 19 112 24 L115 48Z" fill="#c99b63" /><path d="M88 24 Q100 19 112 24 Q100 30 88 24Z" fill="#e0b885" />
        <path d="M56 108 A48 48 0 0 1 80 80" fill="none" stroke="#fff" strokeOpacity="0.85" strokeWidth="6" strokeLinecap="round" />
        {/* eyes turned down towards the build */}
        <g className="fi-eyes"><circle cx="77" cy="134" r="6.500" fill="#17130c" /><circle cx="117" cy="134" r="6.500" fill="#17130c" /><circle cx="78" cy="132" r="2" fill="#fff" /><circle cx="118" cy="132" r="2" fill="#fff" /></g>
        <path className="fi-mouth" d="M92 145 Q98 148 104 145" fill="none" stroke="#17130c" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}
