/* Night-forest hero backdrop — replaces NuStrips' sky photo */
export default function HeroArt() {
  return (
    <svg viewBox="0 0 1440 1000" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="hsky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#160c33" />
          <stop offset=".45" stopColor="#35217a" />
          <stop offset=".78" stopColor="#7c4dd8" />
          <stop offset="1" stopColor="#e08bd0" />
        </linearGradient>
        <radialGradient id="moonGlow" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#e9ddff" stopOpacity=".9" />
          <stop offset="1" stopColor="#e9ddff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1440" height="1000" fill="url(#hsky)" />
      {/* stars */}
      {[
        [80,120],[190,60],[300,180],[430,90],[560,140],[700,60],[830,120],[960,70],[1090,150],[1220,90],[1350,160],[1430,50],
        [140,300],[260,380],[520,260],[660,330],[760,230],[1180,260],[1300,330],[40,430],[1380,420],[980,220],[350,290],
      ].map(([x,y],i)=>(
        <circle key={i} cx={x} cy={y} r={i%3===0?2.4:1.5} fill="#fff" opacity={0.5 + (i%4)*0.12} />
      ))}
      {[[180,220],[620,90],[1040,180],[1260,290],[420,160]].map(([x,y],i)=>(
        <path key={i} d={`M${x} ${y-10} L${x+2.4} ${y-2.4} L${x+10} ${y} L${x+2.4} ${y+2.4} L${x} ${y+10} L${x-2.4} ${y+2.4} L${x-10} ${y} L${x-2.4} ${y-2.4} Z`} fill="#ffd66b" opacity=".95" />
      ))}
      {/* moon */}
      <circle cx="1140" cy="220" r="150" fill="url(#moonGlow)" />
      <circle cx="1140" cy="220" r="92" fill="#f0e7ff" />
      <circle cx="1112" cy="196" r="14" fill="#d9c8f5" />
      <circle cx="1168" cy="242" r="9" fill="#d9c8f5" />
      <circle cx="1158" cy="184" r="6" fill="#d9c8f5" />
      {/* far mountains */}
      <path d="M0 640 L180 500 L340 590 L520 460 L720 580 L900 480 L1120 590 L1300 510 L1440 580 L1440 1000 L0 1000 Z" fill="#3d2a80" opacity=".8"/>
      {/* near mountains with snow caps */}
      <path d="M0 740 L220 580 L360 680 L560 560 L760 690 L960 590 L1180 700 L1360 620 L1440 660 L1440 1000 L0 1000 Z" fill="#241447" />
      <path d="M220 580 l30 26 -22 8 -16 -12z M560 560 l34 30 -26 10 -20 -14z M960 590 l30 26 -22 8 -16 -12z" fill="#e9ddff" opacity=".85" />
      {/* pine forest line */}
      <path d="M0 800 h1440 v200 H0z" fill="#160c33" />
      {Array.from({ length: 26 }).map((_, i) => {
        const x = i * 58 + (i % 2) * 14;
        const h = 60 + (i % 5) * 22;
        return <path key={i} d={`M${x} 800 L${x + 16} ${800 - h} L${x + 32} 800 Z`} fill="#160c33" />;
      })}
      {/* howling wolf on ridge */}
      <g transform="translate(1210,560) scale(2.1)" fill="#0d0620">
        <path d="M6 60 L8 34 Q6 22 16 14 L26 8 Q32 4 38 8 L44 2 L52 -4 L50 6 L58 10 L48 18 Q42 24 42 32 L40 44 L44 60 Z" />
      </g>
      <circle cx="1296" cy="548" r="30" fill="none" stroke="#a875ff" strokeWidth="3" opacity=".4" />
      <circle cx="1296" cy="548" r="48" fill="none" stroke="#a875ff" strokeWidth="2" opacity=".2" />
    </svg>
  );
}
