/* Fairway Wolf — SVG icon & illustration library */

export function WolfMark({ color = "currentColor" }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path
        d="M9 7 L23 18 L41 18 L55 7 L59 33 L32 60 L5 33 Z"
        fill={color}
      />
      <path d="M13 12 L22 19 L14 24 Z" fill="#fff" opacity=".28" />
      <path d="M51 12 L42 19 L50 24 Z" fill="#fff" opacity=".28" />
      <path d="M20 30 L28 33 L20 36 Z" fill="#fff" />
      <path d="M44 30 L36 33 L44 36 Z" fill="#fff" />
      <path d="M32 52 L27 45 L37 45 Z" fill="#fff" />
      <rect x="29.5" y="40" width="5" height="8" rx="2" fill="#fff" />
    </svg>
  );
}

export function LogoGlyph({ color = "currentColor" }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      {/* FW monogram badge */}
      <rect x="6" y="6" width="52" height="52" rx="8" fill="none" stroke={color} strokeWidth="4" />
      <path d="M17 18 L17 46 L23 46 L23 36 L34 36 L34 30 L23 30 L23 24 L36 24 L36 18 Z" fill={color} />
      <path d="M37 18 L41 46 L46 46 L48.5 28 L51 46 L56 46 L60 18 L54.5 18 L53 38 L50.5 18 L46.5 18 L44 38 L42.5 18 Z" fill={color} />
      {/* flagstick notch */}
      <path d="M6 32 h8" stroke={color} strokeWidth="3" />
      <path d="M6 32 l-5 4 v-8 z" fill={color} />
    </svg>
  );
}

export const MenuIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
    <path d="M3 6h18M3 12h18M3 18h18" />
  </svg>
);

export const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
    <path d="M5 5l14 14M19 5L5 19" />
  </svg>
);

export const CartIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 7h12l1.5 13.5a1 1 0 0 1-1 1.1H5.5a1 1 0 0 1-1-1.1L6 7z" />
    <path d="M9 10V6a3 3 0 0 1 6 0v4" />
  </svg>
);

export const ArrowIcon = ({ width = 18 }) => (
  <svg width={width} height={width} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="arrow">
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);

export const CheckIcon = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 12.5l5 5L20 6.5" />
  </svg>
);

export const CheckCirc = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M7.5 12.5l3 3 6-7" />
  </svg>
);

export const XCirc = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="x">
    <circle cx="12" cy="12" r="10" />
    <path d="M8.5 8.5l7 7M15.5 8.5l-7 7" />
  </svg>
);

export const VerifiedIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 1l2.6 2.3 3.4-.4 1 3.3 3 1.7-1.3 3.1 1.3 3.1-3 1.7-1 3.3-3.4-.4L12 21l-2.6-2.3-3.4.4-1-3.3-3-1.7 1.3-3.1L2 7.9l3-1.7 1-3.3 3.4.4L12 1z" />
    <path d="M8.7 12.2l2.2 2.2 4.4-4.7" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ChevL = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 5l-7 7 7 7" />
  </svg>
);
export const ChevR = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 5l7 7-7 7" />
  </svg>
);

export function Stars({ n = 5, className = "" }) {
  return (
    <span className={`stars ${className}`} aria-label={`${n} out of 5 stars`}>
      {"★".repeat(n)}
      <span style={{ opacity: 0.3 }}>{"★".repeat(5 - n)}</span>
    </span>
  );
}

export function Laurel() {
  return (
    <svg viewBox="0 0 90 60" className="clinBadge__laurel" fill="none">
      <path d="M24 8 C10 18 8 38 20 52" stroke="#6EE7B7" strokeWidth="3" strokeLinecap="round" />
      <path d="M66 8 C80 18 82 38 70 52" stroke="#6EE7B7" strokeWidth="3" strokeLinecap="round" />
      {[-36, -18, 0, 18, 36].map((r, i) => (
        <ellipse key={i} cx={16 + i * 2} cy={16 + i * 8} rx="5" ry="2.6" fill="#6EE7B7" transform={`rotate(${r - 60} ${16 + i * 2} ${16 + i * 8})`} />
      ))}
      {[-36, -18, 0, 18, 36].map((r, i) => (
        <ellipse key={i} cx={74 - i * 2} cy={16 + i * 8} rx="5" ry="2.6" fill="#6EE7B7" transform={`rotate(${60 - r} ${74 - i * 2} ${16 + i * 8})`} />
      ))}
      <text x="45" y="30" textAnchor="middle" fontSize="9.5" fill="#fff" fontFamily="Georgia, serif" fontStyle="italic">Pack-</text>
      <text x="45" y="41" textAnchor="middle" fontSize="9.5" fill="#fff" fontFamily="Georgia, serif" fontStyle="italic">Approved</text>
    </svg>
  );
}

/* ------- benefit icons ------- */
const wrap = (children) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{children}</svg>
);
export const BIcon = {
  moon: () => wrap(<><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" /><path d="M17 4l.7 1.8L19.5 6.5l-1.8.7L17 9l-.7-1.8-1.8-.7 1.8-.7z" fill="currentColor" stroke="none" /></>),
  bed: () => wrap(<><path d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7" /><path d="M3 18h18M5 9V6h14v3M8 12h3" /></>),
  sun: () => wrap(<><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7" /></>),
  paw: () => wrap(<><ellipse cx="8" cy="7.5" rx="1.7" ry="2.2" /><ellipse cx="16" cy="7.5" rx="1.7" ry="2.2" /><ellipse cx="4.8" cy="12" rx="1.5" ry="1.9" /><ellipse cx="19.2" cy="12" rx="1.5" ry="1.9" /><path d="M12 11c-3 0-5.5 2.4-5.5 5 0 1.7 1.3 3 3 3 1 0 1.6-.5 2.5-.5s1.5.5 2.5.5c1.7 0 3-1.3 3-3 0-2.6-2.5-5-5.5-5z" /></>),
  bolt: () => wrap(<path d="M13 2 5 13h5l-1 9 8-11h-5z" />),
  target: () => wrap(<><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.4" fill="currentColor" /></>),
  shield: () => wrap(<><path d="M12 2l8 3v6c0 5-3.5 9.4-8 11-4.5-1.6-8-6-8-11V5z" /><path d="M8.5 12l2.4 2.4L15.5 9.8" /></>),
  leaf: () => wrap(<><path d="M5 19C5 9 11 4 21 4c0 10-5 16-14 15" /><path d="M5 19c3-5 7-9 12-11" /></>),
  sparkle: () => wrap(<><path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9z" /><path d="M19 15l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z" fill="currentColor" stroke="none" /></>),
  root: () => wrap(<><path d="M12 3v9m0 0c-2 0-4 2-4 5m4-5c2 0 4 2 4 5m-4-5v8" /><path d="M9 6c0-2 1.5-3 3-3s3 1 3 3" /></>),
  berry: () => wrap(<><circle cx="9" cy="14" r="4.5" /><circle cx="15.5" cy="11" r="4" /><path d="M12 7c0-2.5 2-4 4.5-4" /></>),
  banana: () => wrap(<><path d="M6 4c.5 8 5 14 13 15.5 1 .2 1.3-1.4.3-1.9C12.5 14.5 9 9.5 8.3 4.4 8.2 3.5 6.8 3.2 6 4z" /></>),
  flask: () => wrap(<><path d="M9 3h6M10 3v5L4.5 18a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 8V3" /><path d="M7 15h10" /></>),
  ribbon: () => wrap(<><circle cx="12" cy="9" r="6" /><path d="M8.5 14L7 22l5-3 5 3-1.5-8" /><path d="M9.5 9l1.7 1.7 3.2-3.4" /></>),
  clock: () => wrap(<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>),
  pack: () => wrap(<><rect x="5" y="7" width="14" height="13" rx="2" /><path d="M9 7V4h6v3M9 12h6M9 15.5h4" /></>),
  vegan: () => wrap(<><path d="M4 20C4 10 10 4 21 4c0 11-6 16-17 16z" /><path d="M8 12V8m4 5V8m4 5V8" /></>),
};

/* ------- trust-grid icons ------- */
export const TIcon = {
  patent: () => wrap(<><path d="M7 3h10v18l-5-3.5L7 21z" /><path d="M10 7.5h4M10 11h4" /></>),
  facility: () => wrap(<><circle cx="12" cy="9" r="5.5" /><path d="M9 13.5L7.5 21l4.5-2.5L16.5 21 15 13.5" /></>),
  lab: () => wrap(<><path d="M9 3h6M10 3v5L4.5 18a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 8V3" /><path d="M6.5 14h11" /></>),
  fillers: () => wrap(<><path d="M4 20C4 10 10 4 21 4c0 11-6 16-17 16z" /><path d="M15 9l-9 9" /><path d="M17 5l2-2M19 8l2-2" /></>),
};

/* ------- socials ------- */
export const Social = {
  ig: () => wrap(<><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" /></>),
  x: () => wrap(<path d="M4 4l16 16M20 4L4 20" />),
  tt: () => wrap(<><path d="M9 17.5a3.5 3.5 0 1 0 3.5-3.5" /><path d="M15 4v10.5A3.5 3.5 0 0 1 11.5 18" /><path d="M15 4c.4 2.7 2.3 4.7 5 5" /></>),
  fb: () => wrap(<path d="M14 8h3V4.5h-3c-2.2 0-4 1.8-4 4V11H7v3.5h3V21h3.5v-6.5h3l.5-3.5h-3.5V8.7c0-.4.3-.7.5-.7z" />),
};

/* ------- howling wolf band ------- */
export function WolfBand() {
  return (
    <svg viewBox="0 0 1440 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="1440" height="320" fill="#0A2417" />
      <circle cx="1120" cy="90" r="64" fill="#DFF7EA" />
      <circle cx="1098" cy="74" r="10" fill="#B9EBD0" />
      <circle cx="1136" cy="104" r="7" fill="#B9EBD0" />
      <circle cx="1150" cy="70" r="5" fill="#B9EBD0" />
      {[
        [90, 60], [220, 130], [380, 50], [560, 90], [700, 40], [880, 110], [980, 44], [1240, 150], [1340, 70], [480, 140], [60, 170], [1290, 210],
      ].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y - 7} L${x + 1.8} ${y - 1.8} L${x + 7} ${y} L${x + 1.8} ${y + 1.8} L${x} ${y + 7} L${x - 1.8} ${y + 1.8} L${x - 7} ${y} L${x - 1.8} ${y - 1.8} Z`} fill="#6EE7B7" opacity=".9" />
      ))}
      {/* rolling hills → fairway */}
      <path d="M0 320 L180 190 L320 260 L470 160 L640 250 L830 170 L1010 250 L1180 190 L1440 280 L1440 320 Z" fill="#0B2416" />
      <path d="M0 320 L240 240 L430 300 L660 230 L900 300 L1120 250 L1330 300 L1440 270 L1440 320 Z" fill="#07130C" />
      {/* pine line */}
      {Array.from({ length: 18 }).map((_, i) => {
        const x = i * 82 + 8;
        const h = 60 + (i % 4) * 20;
        return <path key={i} d={`M${x} 306 L${x + 15} ${306 - h} L${x + 30} 306 Z`} fill="#04100A" />;
      })}
      {/* flagstick on the green */}
      <line x1="1010" y1="292" x2="1010" y2="212" stroke="#DFF7EA" strokeWidth="4" />
      <path d="M1010 214 L1062 226 L1010 240 Z" fill="#C4362A" />
      <ellipse cx="1010" cy="292" rx="66" ry="9" fill="#12402A" />
      {/* howling wolf silhouette */}
      <g fill="#04100A">
        <path d="M250 320 L262 250 Q258 214 286 196 L310 178 Q322 170 336 174 L352 160 L372 148 L366 166 L382 172 L364 188 Q352 200 350 216 L346 246 L354 320 Z" transform="translate(330,-18) scale(1.35)" />
      </g>
      {/* sound rings */}
      <circle cx="860" cy="140" r="70" fill="none" stroke="#6EE7B7" strokeWidth="4" opacity=".55" />
      <circle cx="860" cy="140" r="110" fill="none" stroke="#6EE7B7" strokeWidth="3" opacity=".3" />
      <circle cx="860" cy="140" r="150" fill="none" stroke="#6EE7B7" strokeWidth="2" opacity=".15" />
      {/* strip in the sky */}
      <g transform="rotate(-14 720 90)">
        <rect x="688" y="80" width="72" height="22" rx="6" fill="#6EE7B7" />
        <rect x="688" y="80" width="72" height="22" rx="6" fill="none" stroke="#07130C" strokeWidth="2.5" />
        <path d="M700 91h48" stroke="#07130C" strokeWidth="2" strokeDasharray="5 5" />
      </g>
    </svg>
  );
}

/* ------- mascot: wolf-eared strip box character ------- */
export function Mascot({ main = "#1F7A46", accent = "#DFF7EA", bg = "#d3b8f7" }) {
  return (
    <svg viewBox="0 0 400 320" aria-hidden="true">
      <rect width="400" height="320" rx="24" fill={bg} />
      {/* halo */}
      <circle cx="200" cy="150" r="118" fill="none" stroke={accent} strokeWidth="2" opacity=".5" strokeDasharray="4 8" />
      {/* body = strip box with wolf ears + wings */}
      <g>
        {/* golf cap instead of wings */}
        <path d="M148 96 Q200 60 252 96 L252 104 L148 104 Z" fill="#fff" opacity=".92" />
        <rect x="148" y="98" width="132" height="12" rx="6" fill="#fff" />
        <path d="M280 100 q34 2 44 12 q-20 6 -44 -2z" fill="#fff" />
        {/* legs */}
        <path d="M176 240 q-4 24 -12 34 q10 6 20 0 q4-16 4-34z" fill={main} />
        <path d="M224 240 q4 24 12 34 q-10 6 -20 0 q-4-16 -4-34z" fill={main} />
        <ellipse cx="170" cy="278" rx="16" ry="8" fill="#fff" />
        <ellipse cx="230" cy="278" rx="16" ry="8" fill="#fff" />
        {/* arm waving */}
        <path d="M124 150 Q90 132 96 100" fill="none" stroke={main} strokeWidth="11" strokeLinecap="round" />
        <circle cx="98" cy="92" r="13" fill="#fff" />
        <path d="M92 88 q6-6 12 0 M91 96 q7-4 13 1" stroke={main} strokeWidth="2" fill="none" />
        {/* other arm */}
        <path d="M276 150 Q306 168 300 198" fill="none" stroke={main} strokeWidth="11" strokeLinecap="round" />
        <circle cx="299" cy="204" r="13" fill="#fff" />
        {/* box body */}
        <rect x="124" y="96" width="152" height="150" rx="14" fill={main} stroke="#07130C" strokeWidth="4" />
        {/* ears */}
        <path d="M140 100 L150 62 L178 92 Z" fill={main} stroke="#07130C" strokeWidth="4" strokeLinejoin="round" />
        <path d="M260 100 L250 62 L222 92 Z" fill={main} stroke="#07130C" strokeWidth="4" strokeLinejoin="round" />
        <path d="M148 92 L153 74 L166 88 Z" fill={accent} />
        <path d="M252 92 L247 74 L234 88 Z" fill={accent} />
        {/* face */}
        <ellipse cx="172" cy="150" rx="16" ry="19" fill="#fff" />
        <ellipse cx="228" cy="150" rx="16" ry="19" fill="#fff" />
        <circle cx="174" cy="152" r="8" fill="#07130C" />
        <circle cx="226" cy="152" r="8" fill="#07130C" />
        <circle cx="177" cy="149" r="2.5" fill="#fff" />
        <circle cx="229" cy="149" r="2.5" fill="#fff" />
        <path d="M186 198 q14 10 28 0" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
        {/* strip tongue */}
        <rect x="192" y="196" width="16" height="24" rx="4" fill="#6EE7B7" stroke="#07130C" strokeWidth="2.5" />
        <text x="200" y="272" textAnchor="middle" fontSize="12" fill="#fff" fontFamily="Arial Black, sans-serif" fontWeight="900" letterSpacing="1">FAIRWAY WOLF</text>
        {/* sparkles */}
        <path d="M64 60 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#6EE7B7" />
        <path d="M340 200 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#6EE7B7" />
        <path d="M330 250 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5z" fill="#fff" />
      </g>
    </svg>
  );
}

/* ------- avatar illustration ------- */
const AV = [
  ["#A8D8C4", "#12402A", "f"],
  ["#C4E8D4", "#1F7A46", "f2"],
  ["#a8d8c9", "#14604a", "m"],
  ["#f7d29d", "#2E6E4E", "m2"],
  ["#B8DCC8", "#2c3e8f", "f3"],
  ["#C9E8D2", "#8f3d24", "m3"],
];
export function Avatar({ i = 0 }) {
  const [bg, hair, kind] = AV[i % AV.length];
  const female = kind.startsWith("f");
  return (
    <svg viewBox="0 0 200 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="200" height="160" fill={bg} />
      <circle cx="160" cy="30" r="26" fill="#fff" opacity=".3" />
      <circle cx="30" cy="130" r="34" fill="#fff" opacity=".25" />
      <circle cx="100" cy="88" r="38" fill="#f6c9a0" />
      {female ? (
        <path d="M100 34c-30 0-46 22-46 50 0 26 8 44 14 54 2-18 4-30 4-44-8-8-8-24 4-32 6 12 18 18 28 18s22-6 28-18c12 8 12 24 4 32 0 14 2 26 4 44 6-10 14-28 14-54 0-28-16-50-46-50z" fill={hair} />
      ) : (
        <path d="M100 44c-24 0-36 16-36 36l6-4c4-14 14-20 30-20s26 6 30 20l6 4c0-20-12-36-36-36z" fill={hair} />
      )}
      <circle cx="86" cy="88" r="4" fill="#0B1A12" />
      <circle cx="114" cy="88" r="4" fill="#0B1A12" />
      <path d="M90 108q10 8 20 0" stroke="#0B1A12" strokeWidth="3" fill="none" strokeLinecap="round" />
      {!female && <path d="M88 106q12 6 24 0q-2 10-12 10t-12-10z" fill={hair} opacity=".85" />}
      <rect x="70" y="140" width="60" height="30" rx="10" fill={hair} opacity=".9" />
    </svg>
  );
}

/* ------- UGC scene card ------- */
export function UgcArt({ i = 0 }) {
  const scenes = [
    { a: "#0D2115", b: "#1F7A46", moon: true, label: "BACK NINE.", skin: "#f6c9a0", hair: "#12402A" },
    { a: "#5E1F16", b: "#C4362A", moon: false, label: "FIRST TEE.", skin: "#e8b48a", hair: "#6EE7B7" },
    { a: "#0D2115", b: "#2e7a46", moon: false, label: "ONE STRIP.", skin: "#d89a6a", hair: "#0B1A12" },
    { a: "#123A28", b: "#1F7A46", moon: true, label: "PURE.", skin: "#f6c9a0", hair: "#1F7A46" },
    { a: "#16304B", b: "#1E4166", moon: false, label: "18 HOLES.", skin: "#e8b48a", hair: "#12402A" },
  ];
  const s = scenes[i % scenes.length];
  return (
    <svg viewBox="0 0 180 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`ug${i}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={s.b} /><stop offset="1" stopColor={s.a} />
        </linearGradient>
      </defs>
      <rect width="180" height="280" fill={`url(#ug${i})`} />
      {s.moon && <circle cx="140" cy="44" r="20" fill="#DFF7EA" opacity=".9" />}
      {s.moon && <circle cx="132" cy="38" r="4" fill="#A8DCBC" />}
      {[...Array(6)].map((_, k) => (
        <circle key={k} cx={18 + k * 27} cy={18 + (k % 3) * 14} r="1.6" fill="#fff" opacity=".8" />
      ))}
      {/* person */}
      <circle cx="90" cy="130" r="34" fill={s.skin} />
      <path d="M90 90c-24 0-38 18-38 40 0 20 6 34 11 42 2-14 3-24 3-36-6-6-6-19 3-26 5 10 14 15 21 15s16-5 21-15c9 7 9 20 3 26 0 12 1 22 3 36 5-8 11-22 11-42 0-22-14-40-38-40z" fill={s.hair} />
      <ellipse cx="90" cy="140" rx="10" ry="13" fill="#0B1A12" opacity=".85" />
      <rect x="72" y="150" width="14" height="26" rx="4" fill="#6EE7B7" transform="rotate(-16 79 163)" />
      <path d="M30 280 Q90 210 150 280Z" fill="#fff" opacity=".14" />
      {/* caption bar */}
      <rect x="30" y="228" width="120" height="24" rx="6" fill="#07130C" opacity=".8" />
      <text x="90" y="244" textAnchor="middle" fontSize="9" fill="#fff" fontFamily="Arial, sans-serif" fontWeight="700">{s.label}</text>
    </svg>
  );
}

/* ------- exploded strip layers ------- */
export function StripLayers() {
  return (
    <svg viewBox="0 0 520 340" aria-hidden="true">
      <rect width="520" height="340" rx="24" fill="#EDF5EE" />
      {[
        { y: 60, c: "#6EE7B7", l: "ACTIVE NUTRIENTS" },
        { y: 130, c: "#DFF7EA", l: "PULLULAN BASE" },
        { y: 200, c: "#6EE7B7", l: "FLAVOR LAYER" },
        { y: 270, c: "#A8DCBC", l: "SEALED BACKING" },
      ].map((l, i) => (
        <g key={i}>
          <rect x={140 - i * 8} y={l.y} width="240" height="34" rx="8" fill={l.c} stroke="#0B1A12" strokeWidth="2.5" transform="skewX(-14)" />
          <text x={398} y={l.y + 22} fontSize="10.5" fill="#0B1A12" fontFamily="Arial, sans-serif" fontWeight="800" letterSpacing="1">{l.l}</text>
          <line x1={368} y1={l.y + 17} x2={390} y2={l.y + 17} stroke="#0B1A12" strokeWidth="1.4" strokeDasharray="3 3" />
        </g>
      ))}
      <text x="60" y="40" fontSize="12" fill="#0B1A12" fontFamily="Arial, sans-serif" fontWeight="800" letterSpacing="2">IN A STRIP™ TECHNOLOGY</text>
    </svg>
  );
}

/* ------- certification badge ring ------- */
export function BadgeRing({ label, sub }) {
  return (
    <svg viewBox="0 0 90 90" aria-hidden="true">
      <circle cx="45" cy="45" r="42" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="45" cy="45" r="34" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" />
      <path d="M45 26l4 9 10 1-7.5 7 2 10-8.5-5-8.5 5 2-10-7.5-7 10-1z" fill="currentColor" />
      <text x="45" y="66" textAnchor="middle" fontSize="9" fontFamily="Arial, sans-serif" fontWeight="800" fill="currentColor">{label}</text>
      <text x="45" y="76" textAnchor="middle" fontSize="6.5" fontFamily="Arial, sans-serif" fill="currentColor" opacity=".7">{sub}</text>
    </svg>
  );
}

/* ------- sealed pouch art ------- */
export function PouchArt() {
  return (
    <svg viewBox="0 0 460 340" aria-hidden="true">
      <rect width="460" height="340" fill="#0D2115" />
      {[...Array(10)].map((_, i) => (
        <circle key={i} cx={30 + i * 44} cy={30 + (i % 3) * 18} r="1.8" fill="#6EE7B7" opacity=".7" />
      ))}
      {/* big pouch */}
      <rect x="120" y="60" width="220" height="240" rx="10" fill="#DFF7EA" stroke="#07130C" strokeWidth="4" />
      <path d="M120 74h220M120 88h220" stroke="#07130C" strokeWidth="2" strokeDasharray="8 6" />
      <path d="M120 286h220M120 272h220" stroke="#07130C" strokeWidth="2" strokeDasharray="8 6" />
      <WolfMark color="#12402A" />
      <g transform="translate(185,116) scale(1.4)"><path d="M9 7 L23 18 L41 18 L55 7 L59 33 L32 60 L5 33 Z" fill="#12402A"/><path d="M20 30 L28 33 L20 36 Z" fill="#DFF7EA"/><path d="M44 30 L36 33 L44 36 Z" fill="#DFF7EA"/><path d="M32 52 L27 45 L37 45 Z" fill="#DFF7EA"/></g>
      <text x="230" y="222" textAnchor="middle" fontSize="16" fill="#12402A" fontFamily="Arial Black, sans-serif" fontWeight="900">19TH HOLE</text>
      <text x="230" y="244" textAnchor="middle" fontSize="10" fill="#7a6ba8" fontFamily="Arial, sans-serif" letterSpacing="2">1 STRIP = 1 DOSE · 0.1mm</text>
      {/* strip peeking out */}
      <rect x="210" y="28" width="44" height="34" rx="5" fill="#6EE7B7" stroke="#07130C" strokeWidth="3" transform="rotate(8 232 45)" />
      <path d="M216 42l36 5" stroke="#07130C" strokeWidth="2" strokeDasharray="5 4" transform="rotate(8 232 45)" />
      <text x="230" y="330" textAnchor="middle" fontSize="11" fill="#B9EBD0" fontFamily="Arial, sans-serif" letterSpacing="3">INDIVIDUALLY SEALED · FULL STRENGTH</text>
    </svg>
  );
}

/* ------- ingredient art ------- */
export function IngArt({ kind }) {
  const common = { "aria-hidden": true };
  switch (kind) {
    case "moon":
      return (
        <svg viewBox="0 0 120 120" {...common}>
          <circle cx="60" cy="66" r="34" fill="#6EE7B7" />
          <circle cx="48" cy="58" r="6" fill="#4FBF8A" /><circle cx="70" cy="76" r="8" fill="#4FBF8A" /><circle cx="74" cy="52" r="4" fill="#4FBF8A" />
          <path d="M24 30l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fff" />
          <path d="M96 24l2.4 5.6 5.6 2.4-5.6 2.4-2.4 5.6-2.4-5.6-5.6-2.4 5.6-2.4z" fill="#fff" />
        </svg>
      );
    case "root":
      return (
        <svg viewBox="0 0 120 120" {...common}>
          <path d="M60 30c8 0 12 6 12 14 0 10-6 14-6 24v22" stroke="#4E8A66" strokeWidth="10" fill="none" strokeLinecap="round" />
          <path d="M60 68c-10 0-16 8-18 20M60 68c10 0 16 8 18 20" stroke="#3A7454" strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M48 34c0-10 6-16 12-16s12 6 12 16c-6-4-18-4-24 0z" fill="#7fae6b" />
          <path d="M60 18c-8 0-14 4-16 10 6-2 10 0 10 0z" fill="#5f9151" />
        </svg>
      );
    case "leaf":
      return (
        <svg viewBox="0 0 120 120" {...common}>
          <path d="M22 92C22 46 52 22 100 22c0 50-30 76-70 70" fill="#7fae6b" />
          <path d="M22 92c16-26 38-44 66-54" stroke="#4c7a3d" strokeWidth="4" fill="none" />
          <path d="M96 96l6 6M24 100v8" stroke="#4c7a3d" strokeWidth="4" />
        </svg>
      );
    case "banana":
      return (
        <svg viewBox="0 0 120 120" {...common}>
          <path d="M28 26c4 40 26 66 66 72 6 1 8-7 2-10C62 76 44 54 40 24c-1-6-9-5-12 2z" fill="#6EE7B7" />
          <path d="M40 24c4 30 22 52 56 64" stroke="#4FBF8A" strokeWidth="4" fill="none" />
          <rect x="24" y="20" width="14" height="8" rx="3" fill="#2E6E4E" transform="rotate(-14 31 24)" />
        </svg>
      );
    case "bolt":
      return (
        <svg viewBox="0 0 120 120" {...common}>
          <path d="M70 14 34 66h22l-8 40 38-56H62z" fill="#6EE7B7" stroke="#4FBF8A" strokeWidth="3" />
          <path d="M26 30l2.4 5.6 5.6 2.4-5.6 2.4-2.4 5.6-2.4-5.6-5.6-2.4 5.6-2.4z" fill="#fff" />
        </svg>
      );
    case "berry":
      return (
        <svg viewBox="0 0 120 120" {...common}>
          <circle cx="46" cy="72" r="24" fill="#1F7A46" /><circle cx="78" cy="60" r="20" fill="#3FA96B" />
          <circle cx="40" cy="64" r="6" fill="#8FD4B0" /><circle cx="72" cy="52" r="5" fill="#8FD4B0" />
          <path d="M60 44c0-14 10-22 24-24" stroke="#4c7a3d" strokeWidth="5" fill="none" />
          <path d="M84 20c-8 0-14 4-16 10 6-2 10 0 10 0z" fill="#7fae6b" />
        </svg>
      );
    case "sun":
      return (
        <svg viewBox="0 0 120 120" {...common}>
          <circle cx="60" cy="60" r="26" fill="#6EE7B7" />
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i * Math.PI) / 4;
            const x1 = 60 + Math.cos(a) * 34, y1 = 60 + Math.sin(a) * 34;
            const x2 = 60 + Math.cos(a) * 46, y2 = 60 + Math.sin(a) * 46;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#4FBF8A" strokeWidth="6" strokeLinecap="round" />;
          })}
          <circle cx="52" cy="56" r="3" fill="#2E6E4E" /><circle cx="68" cy="56" r="3" fill="#2E6E4E" />
          <path d="M52 68q8 6 16 0" stroke="#2E6E4E" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );
    case "sparkle":
    default:
      return (
        <svg viewBox="0 0 120 120" {...common}>
          <path d="M60 16l9 27 27 9-27 9-9 27-9-27-27-9 27-9z" fill="#DFF7EA" stroke="#6EE7B7" strokeWidth="2" />
          <path d="M94 70l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#6EE7B7" />
          <path d="M28 74l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#6EE7B7" />
        </svg>
      );
  }
}

/* ------- play icon ------- */
export const PlayIcon = () => (
  <svg viewBox="0 0 24 24" fill="#fff"><path d="M7 4.5v15l13-7.5z" /></svg>
);

/* ------- kit art (3 boxes) ------- */
export function KitArt() {
  return (
    <svg viewBox="0 0 560 380" aria-hidden="true">
      <rect width="560" height="380" fill="#D8EEE0" />
      <circle cx="90" cy="70" r="40" fill="#fff" opacity=".35" />
      <circle cx="480" cy="300" r="56" fill="#fff" opacity=".3" />
      <path d="M60 320 h440" stroke="#9FD4B8" strokeWidth="3" />
      <g transform="translate(64,96) rotate(-6)"><MiniBox main="#16304B" label="19TH" sub="HOLE" /></g>
      <g transform="translate(210,70)"><MiniBox main="#C4362A" label="FIRST" sub="TEE" /></g>
      <g transform="translate(356,96) rotate(6)"><MiniBox main="#1E7A45" label="FAIRWAY" sub="FOCUS" /></g>
      <g transform="translate(0,0)">
        <rect x="180" y="240" width="200" height="110" rx="10" fill="#fff" stroke="#0B1A12" strokeWidth="3" />
        <text x="280" y="276" textAnchor="middle" fontSize="15" fontFamily="Arial, sans-serif" fill="#0B1A12" fontWeight="700">Welcome to</text>
        <text x="280" y="296" textAnchor="middle" fontSize="15" fontFamily="Arial, sans-serif" fill="#0B1A12" fontWeight="700">the pack.</text>
        <text x="280" y="318" textAnchor="middle" fontSize="12" fontFamily="Georgia, serif" fontStyle="italic" fill="#1F9E63">Melt one. Feel it work.</text>
        <text x="280" y="336" textAnchor="middle" fontSize="12" fontFamily="Georgia, serif" fontStyle="italic" fill="#1F9E63">That&apos;s the ritual.</text>
      </g>
    </svg>
  );
}

function MiniBox({ main, label, sub }) {
  return (
    <g>
      <rect x="0" y="8" width="130" height="176" rx="10" fill={main} stroke="#07130C" strokeWidth="3" />
      <rect x="0" y="8" width="130" height="26" rx="10" fill="#000" opacity=".18" />
      <text x="65" y="26" textAnchor="middle" fontSize="11" fill="#fff" fontFamily="Georgia, serif" fontWeight="700">FairwayWolf</text>
      <text x="65" y="66" textAnchor="middle" fontSize="21" fill="#fff" fontFamily="Arial Black, sans-serif" fontWeight="900" textLength="112" lengthAdjust="spacingAndGlyphs">{label}</text>
      <text x="65" y="90" textAnchor="middle" fontSize="21" fill="#fff" fontFamily="Arial Black, sans-serif" fontWeight="900" textLength="112" lengthAdjust="spacingAndGlyphs">{sub}</text>
      <g transform="translate(41,102) scale(0.75)">
        <path d="M9 7 L23 18 L41 18 L55 7 L59 33 L32 60 L5 33 Z" fill="#fff" opacity=".92" />
        <path d="M20 30 L28 33 L20 36 Z" fill={main} /><path d="M44 30 L36 33 L44 36 Z" fill={main} />
      </g>
      <text x="65" y="168" textAnchor="middle" fontSize="12" fill="#fff" fontFamily="Arial, sans-serif" letterSpacing="1">IN A STRIP®</text>
      <circle cx="112" cy="46" r="13" fill="#6EE7B7" stroke="#07130C" strokeWidth="2" />
      <text x="112" y="50" textAnchor="middle" fontSize="9" fontFamily="Arial, sans-serif" fontWeight="800" fill="#07130C">30</text>
    </g>
  );
}
