/* Misty forest + wolf + fairway hero backdrop — Fairway Wolf brand scene */
export default function HeroArt() {
  return (
    <svg viewBox="0 0 1440 1000" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="fsky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#04100A" />
          <stop offset=".5" stopColor="#0A2417" />
          <stop offset=".82" stopColor="#123B24" />
          <stop offset="1" stopColor="#07130C" />
        </linearGradient>
        <radialGradient id="fmist" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#B9EBD0" stopOpacity=".26" />
          <stop offset=".65" stopColor="#B9EBD0" stopOpacity=".08" />
          <stop offset="1" stopColor="#B9EBD0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="feye" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#6EE7B7" stopOpacity=".9" />
          <stop offset="1" stopColor="#6EE7B7" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="fairway" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1E5C35" />
          <stop offset="1" stopColor="#0A2417" />
        </linearGradient>
      </defs>
      <rect width="1440" height="1000" fill="url(#fsky)" />

      {/* giant wolf face emerging from the mist */}
      <g opacity=".9">
        <ellipse cx="720" cy="330" rx="330" ry="240" fill="url(#fmist)" />
        {/* head silhouette */}
        <path
          d="M720 190
             C640 190 585 235 565 300
             C545 235 505 190 470 175
             C505 140 555 128 600 148
             C630 105 680 88 720 88
             C760 88 810 105 840 148
             C885 128 935 140 970 175
             C935 190 895 235 875 300
             C855 235 800 190 720 190 Z"
          fill="#0A2417"
        />
        {/* muzzle */}
        <path
          d="M720 190
             C660 190 615 240 610 305
             C606 355 640 405 690 425
             C700 429 710 430 720 430
             C730 430 740 429 750 425
             C800 405 834 355 830 305
             C825 240 780 190 720 190 Z"
          fill="#0D2C1B"
        />
        {/* ears */}
        <path d="M565 300 C545 235 505 190 470 175 C505 140 555 128 600 148 C585 195 578 245 565 300 Z" fill="#071C10" />
        <path d="M875 300 C895 235 935 190 970 175 C935 140 885 128 840 148 C855 195 862 245 875 300 Z" fill="#071C10" />
        {/* nose */}
        <path d="M694 396 Q720 384 746 396 Q740 416 720 420 Q700 416 694 396 Z" fill="#04100A" />
        {/* glowing mint eyes */}
        <ellipse cx="655" cy="298" rx="58" ry="26" fill="url(#feye)" />
        <ellipse cx="785" cy="298" rx="58" ry="26" fill="url(#feye)" />
        <path d="M622 292 Q652 274 690 294 Q656 312 622 292 Z" fill="#6EE7B7" />
        <path d="M818 292 Q788 274 750 294 Q784 312 818 292 Z" fill="#6EE7B7" />
        <ellipse cx="657" cy="292" rx="9" ry="5.5" fill="#04100A" />
        <ellipse cx="783" cy="292" rx="9" ry="5.5" fill="#04100A" />
      </g>

      {/* fireflies / dew sparkles */}
      {[
        [110, 150], [220, 260], [360, 120], [520, 80], [920, 90], [1080, 160], [1230, 110], [1350, 240],
        [140, 430], [1290, 420], [430, 520], [1010, 500], [60, 640], [1380, 610],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 2.4 : 1.4} fill="#6EE7B7" opacity={0.25 + (i % 4) * 0.15} />
      ))}

      {/* mist banks */}
      <ellipse cx="420" cy="560" rx="520" ry="120" fill="#B9EBD0" opacity=".07" />
      <ellipse cx="1050" cy="620" rx="480" ry="110" fill="#B9EBD0" opacity=".06" />

      {/* tree line — layered pines */}
      <g fill="#071C10">
        {Array.from({ length: 30 }).map((_, i) => {
          const x = i * 50 - 20;
          const h = 150 + (i % 5) * 46 + (i * 37 % 60);
          return <path key={i} d={`M${x} 720 L${x + 24} ${720 - h} L${x + 48} 720 Z`} />;
        })}
      </g>
      <g fill="#04100A" opacity=".92">
        {Array.from({ length: 24 }).map((_, i) => {
          const x = i * 64 + 10;
          const h = 110 + (i % 4) * 40;
          return <path key={i} d={`M${x} 750 L${x + 28} ${750 - h} L${x + 56} 750 Z`} />;
        })}
      </g>

      {/* fairway sweeping to a distant flagstick */}
      <path d="M0 760 C360 700 1080 700 1440 770 L1440 1000 L0 1000 Z" fill="url(#fairway)" />
      <path d="M500 1000 C560 860 660 800 720 780 C640 830 560 900 520 1000 Z" fill="#DFF7EA" opacity=".14" />
      {/* mowing stripes */}
      <path d="M0 800 C400 740 1040 740 1440 805 L1440 830 C1040 765 400 765 0 826 Z" fill="#6EE7B7" opacity=".05" />
      <path d="M0 880 C420 815 1020 815 1440 880 L1440 905 C1020 840 420 840 0 906 Z" fill="#6EE7B7" opacity=".05" />
      {/* green + flagstick */}
      <ellipse cx="1050" cy="838" rx="120" ry="16" fill="#2E7A4E" opacity=".85" />
      <line x1="1050" y1="838" x2="1050" y2="742" stroke="#DFF7EA" strokeWidth="4" />
      <path d="M1050 744 L1116 760 L1050 776 Z" fill="#C4362A" />
      <circle cx="1050" cy="740" r="5" fill="#DFF7EA" />
      {/* ball */}
      <circle cx="985" cy="846" r="6" fill="#fff" opacity=".9" />

      {/* foreground rough vignette */}
      <path d="M0 1000 L0 920 C300 960 1140 960 1440 920 L1440 1000 Z" fill="#04100A" opacity=".8" />
    </svg>
  );
}
