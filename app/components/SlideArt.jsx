import ProductBox from "./ProductBox";

/* Slide art for PDP gallery — each "kind" mirrors NuStrips' 8 image tiles */
export default function SlideArt({ kind, product: p }) {
  const { box, cardBg, bg, accent } = p;
  switch (kind) {
    case "box":
      return (
        <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice">
          <rect width="600" height="600" fill={cardBg} />
          {Array.from({ length: 8 }).map((_, i) => (
            <circle key={i} cx="300" cy="300" r={280 - i * 36} fill="none" stroke={bg} strokeWidth="14" opacity=".3" />
          ))}
          <g transform="translate(170,105) scale(1.3)"><ProductBoxInner p={p} /></g>
          <Sparkles color="#6EE7B7" />
        </svg>
      );
    case "facts":
      return (
        <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice">
          <rect width="600" height="600" fill="#fff" />
          <rect x="90" y="60" width="420" height="480" rx="10" fill="#fff" stroke="#0B1A12" strokeWidth="5" />
          <text x="120" y="115" fontSize="34" fontFamily="Arial Black, sans-serif" fontWeight="900" fill="#0B1A12">Supplement</text>
          <text x="120" y="152" fontSize="34" fontFamily="Arial Black, sans-serif" fontWeight="900" fill="#0B1A12">Facts</text>
          <line x1="90" y1="176" x2="510" y2="176" stroke="#0B1A12" strokeWidth="10" />
          <text x="120" y="200" fontSize="15" fill="#444" fontFamily="Arial">Serving Size: 1 Strip</text>
          <text x="120" y="220" fontSize="15" fill="#444" fontFamily="Arial">Servings Per Container: 30</text>
          <line x1="90" y1="238" x2="510" y2="238" stroke="#0B1A12" strokeWidth="4" />
          {p.facts.map((f, i) => (
            <g key={i}>
              <text x="120" y={268 + i * 38} fontSize="15" fontFamily="Arial" fontWeight="700" fill="#0B1A12">{f[0].split(" (")[0]}</text>
              <text x="400" y={268 + i * 38} fontSize="15" fontFamily="Arial" fill="#0B1A12" textAnchor="end">{f[1]}</text>
              <text x="486" y={268 + i * 38} fontSize="15" fontFamily="Arial" fill="#0B1A12" textAnchor="end">{f[2]}</text>
              <line x1="110" y1={280 + i * 38} x2="490" y2={280 + i * 38} stroke="#ccc" strokeWidth="1.5" />
            </g>
          ))}
          <text x="120" y={300 + p.facts.length * 38} fontSize="11" fill="#777" fontFamily="Arial">*Percent Daily Values based on a 2,000 calorie diet.</text>
        </svg>
      );
    case "benefits":
      return (
        <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice">
          <rect width="600" height="600" fill={bg} />
          {p.benefits.slice(0, 4).map((b, i) => (
            <g key={i}>
              <rect x={60 + (i % 2) * 250} y={70 + Math.floor(i / 2) * 250} width="220" height="220" rx="20" fill="#fff" opacity=".12" />
              <circle cx={170 + (i % 2) * 250} cy={150 + Math.floor(i / 2) * 250} r="34" fill="none" stroke="#fff" strokeWidth="3" />
              <text x={170 + (i % 2) * 250} y={160 + Math.floor(i / 2) * 250} textAnchor="middle" fontSize="30">{["🌙", "💤", "☀️", "🐾"][i]}</text>
              <text x={170 + (i % 2) * 250} y={225 + Math.floor(i / 2) * 250} textAnchor="middle" fontSize="15" fill="#fff" fontFamily="Arial Black, sans-serif" fontWeight="900">{b.title}</text>
            </g>
          ))}
          <Sparkles color="#fff" />
        </svg>
      );
    case "comparison":
      return (
        <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice">
          <rect width="600" height="600" fill={cardBg} />
          <rect x="70" y="90" width="460" height="420" rx="18" fill="#fff" stroke="#0B1A12" strokeWidth="4" />
          <rect x="230" y="90" width="150" height="420" rx="12" fill={bg} />
          <text x="305" y="150" textAnchor="middle" fontSize="15" fill="#fff" fontFamily="Arial Black" fontWeight="900" textLength="132" lengthAdjust="spacingAndGlyphs">Fairway Wolf</text>
          <text x="445" y="150" textAnchor="middle" fontSize="15" fill="#666" fontFamily="Arial" fontWeight="700">Gummies</text>
          <text x="530" y="150" textAnchor="middle" fontSize="15" fill="#666" fontFamily="Arial" fontWeight="700">Pills</text>
          {["Fast Absorption", "Convenient", "Pure Actives", "No Fillers", "Tastes Great"].map((r, i) => (
            <g key={i}>
              <text x="90" y={205 + i * 60} fontSize="13.5" fontFamily="Arial" fontWeight="700" fill="#0B1A12">{r}</text>
              <circle cx="305" cy={198 + i * 60} r="14" fill="none" stroke="#fff" strokeWidth="2.5" />
              <path d={`M298 ${198 + i * 60} l5 5 9-10`} stroke="#fff" strokeWidth="2.5" fill="none" />
              <path d={`M438 ${191 + i * 60} l14 14 M452 ${191 + i * 60} l-14 14`} stroke="#9DBBA8" strokeWidth="3" />
              <path d={`M523 ${191 + i * 60} l14 14 M537 ${191 + i * 60} l-14 14`} stroke="#9DBBA8" strokeWidth="3" />
            </g>
          ))}
        </svg>
      );
    case "stats":
      return (
        <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice">
          <rect width="600" height="600" fill={bg} />
          {[["5X", "FASTER RESULTS"], ["170%", "BETTER BIOAVAILABILITY"], ["30X", "PURE POTENCY"]].map(([n, l], i) => (
            <g key={i}>
              <text x="300" y={180 + i * 140} textAnchor="middle" fontSize="76" fontFamily="Arial Black" fontWeight="900" fill="#fff">{n}</text>
              <text x="300" y={218 + i * 140} textAnchor="middle" fontSize="17" fontFamily="Arial" fontWeight="700" fill={accent} letterSpacing="3">{l}</text>
            </g>
          ))}
          <Sparkles color={accent} />
        </svg>
      );
    case "tech":
      return (
        <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice">
          <rect width="600" height="600" fill="#EDF5EE" />
          {[["ACTIVE NUTRIENTS", "#6EE7B7", 110], ["PULLULAN BASE", "#DFF7EA", 210], ["FLAVOR LAYER", "#6EE7B7", 310], ["SEALED BACKING", "#A8DCBC", 410]].map(([l, c, y], i) => (
            <g key={i}>
              <rect x={140 - i * 10} y={y} width="300" height="46" rx="10" fill={c} stroke="#0B1A12" strokeWidth="3" transform="skewX(-12)" />
              <text x="478" y={y + 30} fontSize="12" fontFamily="Arial" fontWeight="800" fill="#0B1A12">{l}</text>
            </g>
          ))}
          <text x="70" y="70" fontSize="16" fontFamily="Arial Black" fontWeight="900" fill="#0B1A12" letterSpacing="2">IN A STRIP™ TECHNOLOGY</text>
        </svg>
      );
    case "pack":
      return (
        <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice">
          <rect width="600" height="600" fill={cardBg} />
          <g transform="translate(90,160) rotate(-8)"><ProductBoxInner p={p} scale={0.9} /></g>
          <g transform="translate(230,120)"><ProductBoxInner p={p} /></g>
          <g transform="translate(380,165) rotate(8)"><ProductBoxInner p={p} scale={0.9} /></g>
          <text x="300" y="540" textAnchor="middle" fontSize="20" fontFamily="Arial Black" fontWeight="900" fill={bg}>3-PACK · 90-DAY SUPPLY</text>
        </svg>
      );
    case "routine":
    default:
      return (
        <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice">
          <rect width="600" height="600" fill="#0D2115" />
          <circle cx="460" cy="110" r="70" fill="#DFF7EA" />
          <circle cx="440" cy="95" r="10" fill="#B9EBD0" /><circle cx="475" cy="125" r="7" fill="#B9EBD0" />
          {[...Array(16)].map((_, i) => (
            <circle key={i} cx={30 + i * 36} cy={30 + (i % 5) * 20} r="1.8" fill="#fff" opacity=".8" />
          ))}
          <path d="M0 480 L140 380 L300 460 L460 360 L600 460 L600 600 L0 600Z" fill="#0A1C12" />
          {Array.from({ length: 12 }).map((_, i) => (
            <path key={i} d={`M${i * 55} 480 l16 ${-50 - (i % 4) * 14} 16 ${50 + (i % 4) * 14}Z`} fill="#04100A" transform="translate(0,30)" />
          ))}
          <rect x="230" y="330" width="140" height="180" rx="12" fill={box} stroke="#07130C" strokeWidth="4" />
          <text x="300" y="390" textAnchor="middle" fontSize="19" fill="#fff" fontFamily="Arial Black" fontWeight="900">{p.short.toUpperCase()}</text>
          <text x="300" y="420" textAnchor="middle" fontSize="13" fill="#fff" fontFamily="Arial">IN A STRIP®</text>
          <rect x="272" y="290" width="56" height="20" rx="5" fill="#6EE7B7" stroke="#07130C" strokeWidth="2.5" transform="rotate(-10 300 300)" />
          <text x="300" y="560" textAnchor="middle" fontSize="16" fill="#DFF7EA" fontFamily="Georgia" fontStyle="italic">Your nightly ritual</text>
        </svg>
      );
  }
}

function Sparkles({ color }) {
  return (
    <>
      {[[80, 90], [520, 130], [90, 500], [510, 480]].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y - 9} L${x + 2.2} ${y - 2.2} L${x + 9} ${y} L${x + 2.2} ${y + 2.2} L${x} ${y + 9} L${x - 2.2} ${y + 2.2} L${x - 9} ${y} L${x - 2.2} ${y - 2.2} Z`} fill={color} />
      ))}
    </>
  );
}

function ProductBoxInner({ p, scale = 1 }) {
  return (
    <g transform={`scale(${scale})`}>
      <path d="M158 10 L178 22 L178 212 L158 222 Z" fill="#07130C" opacity=".35" />
      <rect x="10" y="0" width="150" height="210" rx="9" fill={p.box} stroke="#07130C" strokeWidth="3.5" />
      <rect x="10" y="0" width="150" height="28" rx="9" fill="#000" opacity=".14" />
      <text x="85" y="18" textAnchor="middle" fontSize="10" fill="#fff" fontFamily="Georgia, serif" fontWeight="700" textLength="120" lengthAdjust="spacingAndGlyphs">Fairway Wolf</text>
      <text x="85" y="62" textAnchor="middle" fontSize="21" fill="#fff" fontFamily="Arial Black" fontWeight="900" textLength="132" lengthAdjust="spacingAndGlyphs">{p.name.split(" ")[0]}</text>
      <text x="85" y="86" textAnchor="middle" fontSize="21" fill="#fff" fontFamily="Arial Black" fontWeight="900" textLength="132" lengthAdjust="spacingAndGlyphs">{p.name.split(" ").slice(1).join(" ")}</text>
      <g transform="translate(45,95)">
        <path d="M9 7 L23 18 L41 18 L55 7 L59 33 L32 60 L5 33 Z" fill={p.boxLight} transform="scale(0.85)" />
        <path d="M17 25.5 L23.8 28.3 L17 31.1Z" fill={p.box} />
        <path d="M37.4 25.5 L30.6 28.3 L37.4 31.1Z" fill={p.box} />
      </g>
      <text x="85" y="180" textAnchor="middle" fontSize="17" fill="#fff" fontFamily="Arial Black" fontWeight="900" textLength="128" lengthAdjust="spacingAndGlyphs">IN A STRIP®</text>
      <circle cx="140" cy="100" r="13" fill="#6EE7B7" stroke="#07130C" strokeWidth="2" />
      <text x="140" y="104" textAnchor="middle" fontSize="9" fontWeight="800" fill="#07130C">30</text>
    </g>
  );
}
