"use client";

/* ── Bespoke 3D-style product emblem thumbnails ──────────────────────────
   One tailored emblem per Aman product, drawn from its name/description:
   shield-leaf immunity, bloom, dual-defense seaweed, microbe colony,
   ocean roots, compost cycle, essence droplet, NPK orbs, soil terraces,
   granules + gel. Pure inline SVG (gradients, highlights, soft shadows,
   depth layers) in the deep-green / cream / gold Mix palette — no fake
   packaging; real posters stay in the same thumbnail frame beside these.
   ──────────────────────────────────────────────────────────────────────── */

const PALETTES: Array<[string, string, string]> = [
  ["#0d3b2a", "#1e5b43", "#e7d3a7"], // BioVaccine
  ["#3d2a12", "#8b5e3c", "#ffd9a0"], // BioCocktail
  ["#0a2e33", "#17616b", "#bfe8d8"], // Bacillus
  ["#123828", "#2e7d5b", "#ffe9b8"], // BioCocktail Plus
  ["#082f3a", "#14707e", "#c9f0e4"], // Oceanus
  ["#2c2114", "#6e4a2f", "#e7d3a7"], // TerraDigest
  ["#1d2b12", "#4a6b2f", "#f2e6b8"], // TerraEssence
  ["#0d3b2a", "#8b5e3c", "#ffe9b8"], // TerraNPK
  ["#241708", "#7a4a21", "#ffd9a0"], // Terraformer
  ["#0a3328", "#1e7a63", "#d8f3dc"], // TopCare & TerraBooster
];

function Leaf({ x, y, s = 1, r = 0, fill = "#7fc98f" }: { x: number; y: number; s?: number; r?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M0,-34 C26,-26 34,4 18,30 C8,45 -14,44 -24,28 C-36,8 -24,-26 0,-34 Z" fill={fill} />
      <path d="M-2,34 C0,10 2,-12 8,-30" fill="none" stroke="rgba(8,28,20,0.35)" strokeWidth="3" strokeLinecap="round" />
      <path d="M-14,-16 C-4,-22 10,-24 20,-18" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

function Microbe({ x, y, r, fill }: { x: number; y: number; r: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <line key={a} x1="0" y1={-r} x2="0" y2={-r - 9} stroke={fill} strokeWidth="4" strokeLinecap="round" transform={`rotate(${a})`} />
      ))}
      <circle r={r} fill={fill} />
      <circle cx={-r * 0.35} cy={-r * 0.4} r={r * 0.32} fill="rgba(255,255,255,0.55)" />
      <circle cx={r * 0.25} cy={r * 0.2} r={r * 0.28} fill="rgba(8,28,20,0.22)" />
    </g>
  );
}

function Seaweed({ x, y, s = 1, stroke = "#57b98a" }: { x: number; y: number; s?: number; stroke?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={stroke} strokeWidth="9" strokeLinecap="round">
      <path d="M0,52 C-18,30 14,12 0,-12 C-12,-32 10,-44 2,-62" />
      <path d="M26,52 C12,34 40,16 28,-6 C18,-24 36,-36 30,-52" opacity="0.65" />
      <path d="M-26,52 C-38,36 -14,20 -24,0 C-32,-16 -16,-28 -20,-44" opacity="0.45" />
    </g>
  );
}

function Droplet({ x, y, s = 1, fill = "#9fd8c9" }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0,-46 C22,-16 34,4 34,22 A34,34 0 1 1 -34,22 C-34,4 -22,-16 0,-46 Z" fill={fill} />
      <ellipse cx="-12" cy="14" rx="8" ry="15" fill="rgba(255,255,255,0.55)" transform="rotate(-18 -12 14)" />
    </g>
  );
}

function Motif({ index }: { index: number }) {
  switch (index) {
    case 0: // BioVaccine — shield + sprout, immunity ring
      return (
        <g>
          <path d="M200,66 L252,84 V140 C252,182 230,208 200,224 C170,208 148,182 148,140 V84 Z" fill="#f4e8c8" />
          <path d="M200,78 L240,92 V140 C240,174 224,196 200,210 C176,196 160,174 160,140 V92 Z" fill="#1e5b43" />
          <Leaf x={200} y={140} s={0.95} fill="#9be15d" />
          <path d="M200,196 V156" stroke="#e7d3a7" strokeWidth="6" strokeLinecap="round" />
        </g>
      );
    case 1: // BioCocktail — blooming flower + fruit, golden pollen
      return (
        <g>
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <ellipse key={a} cx="200" cy="102" rx="24" ry="44" fill="#f6c177" transform={`rotate(${a} 200 142)`} opacity="0.92" />
          ))}
          <circle cx="200" cy="142" r="27" fill="#b85c38" />
          <circle cx="191" cy="133" r="9" fill="rgba(255,255,255,0.55)" />
          <path d="M200,170 C200,196 196,210 188,224" fill="none" stroke="#57b98a" strokeWidth="8" strokeLinecap="round" />
          <Leaf x={166} y={206} s={0.62} r={-38} />
          <circle cx="252" cy="196" r="17" fill="#d96f4e" />
          <circle cx="246" cy="189" r="5" fill="rgba(255,255,255,0.6)" />
          {[[146, 92], [258, 84], [272, 140]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="5" fill="#ffe9b8" className="gaia-thumb-spark" style={{ animationDelay: `${i * 0.5}s` }} />
          ))}
        </g>
      );
    case 2: // Bacillus — dual shield + seaweed + microbes
      return (
        <g>
          <Seaweed x={200} y={168} s={1.05} />
          <path d="M162,74 L200,62 L200,222 C176,208 162,184 162,146 Z" fill="rgba(244,232,200,0.92)" />
          <path d="M238,74 L200,62 L200,222 C224,208 238,184 238,146 Z" fill="rgba(23,97,107,0.88)" />
          <Microbe x={182} y={128} r={15} fill="#57b98a" />
          <Microbe x={222} y={158} r={12} fill="#e7d3a7" />
          <Microbe x={206} y={104} r={9} fill="#9fd8c9" />
        </g>
      );
    case 3: // BioCocktail Plus — microbe colony + vigor leaf + plus spark
      return (
        <g>
          <Microbe x={172} y={158} r={30} fill="#57b98a" />
          <Microbe x={228} y={122} r={22} fill="#e7d3a7" />
          <Microbe x={238} y={182} r={16} fill="#9be15d" />
          <Leaf x={206} y={196} s={0.7} r={24} fill="#7fc98f" />
          <g stroke="#ffe9b8" strokeWidth="11" strokeLinecap="round">
            <line x1="262" y1="72" x2="262" y2="108" />
            <line x1="244" y1="90" x2="280" y2="90" />
          </g>
        </g>
      );
    case 4: // Oceanus — wave + seaweed + roots
      return (
        <g>
          <path d="M128,118 C164,88 196,132 232,104 C254,88 272,96 282,112 C262,132 238,124 214,140 C184,160 150,146 128,118 Z" fill="#9fd8c9" />
          <path d="M122,150 C160,122 194,164 232,138 C254,124 272,130 284,144" fill="none" stroke="#e7d3a7" strokeWidth="7" strokeLinecap="round" />
          <Seaweed x={200} y={196} s={0.95} stroke="#57b98a" />
          <path d="M200,214 C186,228 168,232 152,230 M200,214 C200,230 194,240 184,248 M200,214 C214,228 232,232 248,230" fill="none" stroke="#c8a96e" strokeWidth="5" strokeLinecap="round" />
          <Droplet x={258} y={86} s={0.42} />
        </g>
      );
    case 5: // TerraDigest — compost cycle
      return (
        <g>
          <path d="M200,66 A76,76 0 1 1 126,158" fill="none" stroke="#e7d3a7" strokeWidth="13" strokeLinecap="round" />
          <path d="M112,132 L124,166 L156,148 Z" fill="#e7d3a7" />
          <path d="M200,218 A76,76 0 0 1 276,128" fill="none" stroke="#57b98a" strokeWidth="13" strokeLinecap="round" opacity="0.85" />
          <path d="M290,154 L276,120 L246,140 Z" fill="#57b98a" />
          <ellipse cx="200" cy="196" rx="58" ry="20" fill="#4a2f1b" />
          <ellipse cx="200" cy="186" rx="46" ry="16" fill="#6e4a2f" />
          <Leaf x={200} y={150} s={0.85} fill="#9be15d" />
          <Microbe x={158} y={196} r={9} fill="#e7d3a7" />
          <Microbe x={244} y={200} r={8} fill="#57b98a" />
        </g>
      );
    case 6: // TerraEssence — essence droplet + microbes + balance
      return (
        <g>
          <Droplet x={200} y={138} s={1.25} fill="#b7e4c7" />
          <Microbe x={186} y={150} r={13} fill="#2e7d5b" />
          <Microbe x={218} y={176} r={10} fill="#c8a96e" />
          <Microbe x={210} y={116} r={8} fill="#57b98a" />
          <path d="M132,222 C168,206 232,206 268,222" fill="none" stroke="#e7d3a7" strokeWidth="7" strokeLinecap="round" />
          <Leaf x={146} y={196} s={0.55} r={-30} />
          <Leaf x={256} y={196} s={0.55} r={30} />
        </g>
      );
    case 7: // TerraNPK — N / P / K orbs orbiting a root
      return (
        <g>
          <ellipse cx="200" cy="142" rx="86" ry="34" fill="none" stroke="rgba(231,211,167,0.75)" strokeWidth="4" strokeDasharray="8 9" className="gaia-thumb-orbit" />
          <Leaf x={200} y={118} s={0.9} fill="#9be15d" />
          <path d="M200,150 C192,178 176,196 156,206 M200,150 C200,182 196,202 186,220 M200,150 C210,178 226,196 246,206" fill="none" stroke="#c8a96e" strokeWidth="6" strokeLinecap="round" />
          {[
            { x: 122, y: 116, label: "N", fill: "#57b98a" },
            { x: 200, y: 208, label: "P", fill: "#d96f4e" },
            { x: 278, y: 116, label: "K", fill: "#c8a96e" },
          ].map((o) => (
            <g key={o.label}>
              <circle cx={o.x} cy={o.y} r="27" fill={o.fill} />
              <circle cx={o.x - 9} cy={o.y - 10} r="8" fill="rgba(255,255,255,0.55)" />
              <text x={o.x} y={o.y + 9} textAnchor="middle" fontSize="28" fontWeight="800" fill="#fffdf8">{o.label}</text>
            </g>
          ))}
        </g>
      );
    case 8: // Terraformer — soil strata terraces + sprout
      return (
        <g>
          <path d="M118,222 L282,222 L262,192 L138,192 Z" fill="#4a2f1b" />
          <path d="M138,192 L262,192 L244,164 L156,164 Z" fill="#6e4a2f" />
          <path d="M156,164 L244,164 L230,140 L170,140 Z" fill="#8b5e3c" />
          <path d="M170,140 L230,140 L218,120 L182,120 Z" fill="#a9713f" />
          {[[168, 206], [214, 206], [196, 178], [228, 178], [200, 152]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="4.5" fill="#e7d3a7" opacity="0.8" />
          ))}
          <path d="M200,120 C200,102 198,92 192,80" fill="none" stroke="#57b98a" strokeWidth="7" strokeLinecap="round" />
          <Leaf x={176} y={82} s={0.62} r={-34} fill="#9be15d" />
          <Leaf x={222} y={76} s={0.68} r={30} fill="#7fc98f" />
        </g>
      );
    default: // TopCare & TerraBooster — granules + gel droplet + seaweed
      return (
        <g>
          <Seaweed x={158} y={178} s={0.9} />
          <Droplet x={248} y={122} s={0.95} fill="#9fd8c9" />
          {[
            [150, 222, 17, "#c8a96e"], [188, 232, 21, "#8b5e3c"], [228, 224, 16, "#e7d3a7"],
            [262, 234, 13, "#57b98a"], [120, 238, 12, "#57b98a"],
          ].map(([x, y, r, fill], i) => (
            <g key={i}>
              <circle cx={x as number} cy={y as number} r={r as number} fill={fill as string} />
              <circle cx={(x as number) - (r as number) * 0.35} cy={(y as number) - (r as number) * 0.4} r={(r as number) * 0.3} fill="rgba(255,255,255,0.55)" />
            </g>
          ))}
          <path d="M248,66 C262,52 282,56 290,70" fill="none" stroke="#ffe9b8" strokeWidth="6" strokeLinecap="round" />
        </g>
      );
  }
}

export function ProductEmblem({ index, name }: { index: number; name: string }) {
  const [deep, mid, accent] = PALETTES[index % PALETTES.length];
  const uid = `thumb-${index}`;
  return (
    <svg
      className="gaia-product-thumb-svg"
      viewBox="0 0 400 300"
      role="img"
      aria-label={name}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={mid} />
          <stop offset="55%" stopColor={deep} />
          <stop offset="100%" stopColor="#081c14" />
        </linearGradient>
        <radialGradient id={`${uid}-disc`} cx="0.38" cy="0.3" r="0.95">
          <stop offset="0%" stopColor="rgba(255,253,248,0.30)" />
          <stop offset="55%" stopColor="rgba(255,253,248,0.10)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.22)" />
        </radialGradient>
        <radialGradient id={`${uid}-glow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor={accent} stopOpacity="0.55" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${uid}-bg)`} />
      <circle cx="330" cy="34" r="130" fill={`url(#${uid}-glow)`} />
      {/* terraced contour arcs */}
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M-30,${216 + i * 26} C110,${176 + i * 26} 280,${246 + i * 22} 430,${196 + i * 26}`}
          fill="none"
          stroke={accent}
          strokeWidth="2"
          opacity={0.34 - i * 0.06}
        />
      ))}
      <ellipse cx="200" cy="252" rx="104" ry="17" fill="rgba(0,0,0,0.38)" />
      <circle cx="200" cy="146" r="104" fill={`url(#${uid}-disc)`} stroke={accent} strokeWidth="2.5" strokeOpacity="0.85" />
      <circle cx="200" cy="146" r="92" fill="none" stroke={accent} strokeWidth="2" strokeDasharray="4 10" opacity="0.55" className="gaia-thumb-ring" />
      <g className="gaia-thumb-float">
        <Motif index={index} />
      </g>
      {/* corner sparkles */}
      {[[52, 58], [348, 84], [64, 150]].map(([x, y], i) => (
        <path
          key={i}
          d={`M${x},${y - 10} L${x + 3},${y - 3} L${x + 10},${y} L${x + 3},${y + 3} L${x},${y + 10} L${x - 3},${y + 3} L${x - 10},${y} L${x - 3},${y - 3} Z`}
          fill={accent}
          className="gaia-thumb-spark"
          style={{ animationDelay: `${i * 0.7}s` }}
        />
      ))}
    </svg>
  );
}

/* ── Thematic outcome icons (gold medallion, replaces generic check) ── */

const OUTCOME_PATHS: string[][] = [
  ["M12 3v13", "M7 12l5 5 5-5", "M5 21h14"], // cost down
  ["M12 21v-8", "M12 13c0-4 3-7 8-7 0 5-3 8-8 7Z", "M12 13c0-4-3-7-8-7 0 5 3 8 8 7Z"], // yield up
  ["M7 4h10l3 5-8 11L4 9Z", "M4 9h16", "M12 20L9 9l3-5 3 5Z"], // quality gem
  ["M5 19C5 10 11 4 20 4c0 9-6 15-15 15Z", "M5 19c3-6 7-10 12-12"], // natural leaf
  ["M12 8a5 6 0 1 0 0 12 5 6 0 0 0 0-12Z", "M8 5C6 2 3 3 3 6c0 2 3 3 5 2", "M16 5c2-3 5-2 5 1 0 2-3 3-5 2", "M8 13h8"], // pollinator bee
  ["M20 12a8 8 0 1 1-2.3-5.6", "M20 3v5h-5"], // sustainability cycle
  ["M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6Z", "M9 12l2 2 4-4"], // immunity shield
  ["M9 3h6", "M12 3v4", "M8 7h8l1 13H7Z", "M4 4l16 16"], // fewer chemicals
  ["M12 11v9", "M12 11C8 11 5 8 5 4c4 0 7 3 7 7Z", "M12 11c4 0 7-3 7-7-4 0-7 3-7 7Z", "M7 21h10"], // biodiversity
  ["M4 11h16a8 8 0 0 1-16 0Z", "M9 7c0-2 2-2 2-4", "M14 7c0-2 2-2 2-4"], // nutrient-dense bowl
  ["M8 3c6 4 6 14 0 18", "M16 3c-6 4-6 14 0 18", "M9 7h6", "M9 17h6"], // hybrid vigor DNA
  ["M12 8v5l3 2", "M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18Z"], // quick turnover clock
];

export function OutcomeIcon({ index }: { index: number }) {
  const paths = OUTCOME_PATHS[index % OUTCOME_PATHS.length];
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#123828"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
