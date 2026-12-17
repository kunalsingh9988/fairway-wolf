/* Fairway Wolf product box — SVG art in the NuStrips box layout */
export default function ProductBox({ product, shadow = true }) {
  const { box, boxLight, name, heroWord, short, facts, images } = product;
  if (images?.length) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img className="pbox-img" src={images[0]} alt={`Fairway Wolf ${name} tin`} />
    );
  }
  const line1 = name.split(" ")[0];
  const line2 = name.split(" ").slice(1).join(" ") || "";
  const ings = facts
    .map((f) => f[0].split(" (")[0].split(" ")[0] === "Vitamin" ? f[0].split(" ")[1] || f[0] : f[0].split(" (")[0].replace("KSM-66 ", ""))
    .join(", ");
  const uid = `pb${short}`;
  return (
    <svg viewBox="0 0 200 250" role="img" aria-label={`Fairway Wolf ${name} box`}>
      <defs>
        <linearGradient id={`${uid}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={box} />
          <stop offset="1" stopColor={box} stopOpacity=".82" />
        </linearGradient>
      </defs>
      {shadow && <ellipse cx="100" cy="242" rx="78" ry="8" fill="#07130C" opacity=".18" />}
      {/* side face */}
      <path d="M172 22 L186 32 L186 222 L172 232 Z" fill="#07130C" opacity=".38" />
      {/* front face */}
      <rect x="14" y="12" width="158" height="220" rx="10" fill={`url(#${uid}g)`} stroke="#07130C" strokeWidth="3.5" />
      {/* top flap */}
      <rect x="14" y="12" width="158" height="30" rx="10" fill="#000" opacity=".14" />
      <line x1="14" y1="42" x2="172" y2="42" stroke="#07130C" strokeWidth="2" opacity=".5" />
      {/* wordmark */}
      <text x="93" y="31" textAnchor="middle" fontSize="12" fill="#fff" fontFamily="Georgia, serif" fontWeight="700" letterSpacing=".3" textLength="126" lengthAdjust="spacingAndGlyphs">Fairway Wolf</text>
      {/* product name */}
      <text x="93" y="76" textAnchor="middle" fontSize="27" fill="#fff" fontFamily="'Arial Black','Archivo Black',sans-serif" fontWeight="900" letterSpacing="0.5" textLength={line1.length > 6 ? 140 : undefined} lengthAdjust="spacingAndGlyphs">{line1}</text>
      {line2 && (
        <text x="93" y="103" textAnchor="middle" fontSize="27" fill="#fff" fontFamily="'Arial Black','Archivo Black',sans-serif" fontWeight="900" letterSpacing="0.5" textLength={line2.length > 6 ? 140 : undefined} lengthAdjust="spacingAndGlyphs">{line2}</text>
      )}
      {/* wolf+strip emblem */}
      <g transform="translate(52,112)">
        <path d="M9 7 L23 18 L41 18 L55 7 L59 33 L32 60 L5 33 Z" fill={boxLight} />
        <path d="M20 30 L28 33 L20 36 Z" fill={box} />
        <path d="M44 30 L36 33 L44 36 Z" fill={box} />
        <path d="M32 52 L27 45 L37 45 Z" fill={box} />
        <rect x="27" y="40" width="10" height="14" rx="2.5" fill="#6EE7B7" stroke={box} strokeWidth="1.6" />
        <path d="M-6 6 l2.2 5.2 5.2 2.2 -5.2 2.2 -2.2 5.2 -2.2 -5.2 -5.2 -2.2 5.2 -2.2z" fill="#6EE7B7" />
        <path d="M76 2 l2 4.8 4.8 2 -4.8 2 -2 4.8 -2 -4.8 -4.8 -2 4.8 -2z" fill="#6EE7B7" />
        <circle cx="66" cy="46" r="9" fill="none" stroke={boxLight} strokeWidth="2" opacity=".8" />
        <circle cx="66" cy="46" r="5" fill={boxLight} opacity=".9" />
      </g>
      {/* supplement line */}
      <text x="20" y="126" fontSize="8" fill="#fff" fontFamily="Arial, sans-serif" opacity=".95">Vegan Dietary</text>
      <text x="20" y="136" fontSize="8" fill="#fff" fontFamily="Arial, sans-serif" opacity=".95">Supplement</text>
      {/* ORAL STRIPS */}
      <text x="93" y="196" textAnchor="middle" fontSize="26" fill="#fff" fontFamily="'Arial Black','Archivo Black',sans-serif" fontWeight="900" letterSpacing="0.5" textLength="142" lengthAdjust="spacingAndGlyphs">
        ORAL STRIPS
      </text>
      <text x="162" y="182" fontSize="9" fill="#fff" fontFamily="Arial, sans-serif">®</text>
      {/* ingredients line */}
      <text x="93" y="212" textAnchor="middle" fontSize="8.2" fill={boxLight} fontFamily="Arial, sans-serif" fontWeight="600">{ings}</text>
      {/* 30 badge */}
      <circle cx="152" cy="118" r="15" fill="#6EE7B7" stroke="#07130C" strokeWidth="2.4" />
      <text x="152" y="115" textAnchor="middle" fontSize="7" fill="#07130C" fontFamily="Arial, sans-serif" fontWeight="800">STRIPS</text>
      <text x="152" y="126" textAnchor="middle" fontSize="11" fill="#07130C" fontFamily="Arial, sans-serif" fontWeight="900">30</text>
      {/* side text */}
      <text x="180" y="60" fontSize="7" fill="#fff" fontFamily="Arial, sans-serif" letterSpacing="2" transform="rotate(90 180 60)" opacity=".8">FRESHNESS SEALED</text>
    </svg>
  );
}
