import styles from "./HomeAtmosphere.module.css";

// Two families of contour lines meet at the horizon. Keep the centre open
// for the variable-width headline, even when the page is very wide.
function Contours({ east = false }: { east?: boolean }) {
  return (
    <div className={east ? styles.east : styles.west}>
      <svg className={styles.contours} viewBox="0 0 520 390" preserveAspectRatio="none" fill="none" stroke="currentColor">
        <g strokeWidth=".75" className={styles.ridge}>
          {Array.from({ length: 28 }, (_, i) => {
            const d = east
              ? `M-10 ${102+i*7} C70 ${165+i*3} 106 ${42+i*9} 194 ${129+i*6} S326 ${268-i*1.1} 538 ${219+i*4}`
              : `M-5 ${58+i*7} C140 ${92+i*6} 162 ${258-i*3} 290 ${190+i*2} S432 ${145+i*5} 540 ${211+i*3}`;
            return <path key={i} d={d} opacity={0.65 - i*.017} />;
          })}
        </g>
        <g strokeWidth=".8" className={styles.near}>
          {Array.from({ length: 24 }, (_, i) => (
            <path key={i} opacity={0.76 - i*.029}
              d={east
                ? `M-5 ${63+i*8} C73 ${210+i*3} 165 ${128+i*6} 282 ${222+i*3} S431 ${263+i*3} 526 ${223+i*4}`
                : `M-5 ${211+i*6} C98 ${194+i*6} 151 ${115+i*9} 240 ${200+i*3} S399 ${211+i*5} 536 ${207+i*5}`} />
          ))}
        </g>
        <path className={styles.trace} pathLength="1"
          d={east ? "M-5 63 C73 210 165 128 282 222 S431 263 526 223" : "M-5 211 C98 194 151 115 240 200 S399 211 536 207"} />
      </svg>
      {east && <svg className={styles.sun} viewBox="-60 -60 120 120">
        <defs>
          <radialGradient id="dawn-halo">
            <stop stopColor="#ffb573" stopOpacity=".34" />
            <stop offset="1" stopColor="#ed8d4d" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="dawn-disc" x2="0" y2="1">
            <stop stopColor="#ffe2af" />
            <stop offset="1" stopColor="#ff9f62" />
          </linearGradient>
        </defs>
        <circle r="60" fill="url(#dawn-halo)" />
        <circle r="11" fill="url(#dawn-disc)" />
      </svg>}
    </div>
  );
}

export default function HomeAtmosphere({ contact = false }: { contact?: boolean }) {
  return <div className={contact ? `${styles.atmosphere} ${styles.contact}` : styles.atmosphere} aria-hidden="true">
    {!contact && <Contours />}
    <Contours east />
  </div>;
}
