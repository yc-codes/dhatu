/** A small two-ink illustration for each index, drawn in the visitor's palette. */
export function CatalogPrint({ charts }: { charts: boolean }) {
  return (
    <svg aria-hidden="true" className="catalog-print" viewBox="0 0 360 132" fill="none">
      <circle cx={charts ? 239 : 291} cy={charts ? 42 : 35} r="29" fill="var(--print-sun)" />
      {charts ? (
        <g stroke="currentColor" strokeWidth="1.25">
          {Array.from({ length: 28 }, (_, row) => {
            const t = row / 27;
            return (
              <path
                key={t}
                d={`M4 ${93 + t * 16} C60 ${93 + t * 16} 65 ${17 + t * 82} 116 ${17 + t * 82} S174 ${93 - t * 26} 213 ${93 - t * 26} S279 ${18 + t * 78} 356 ${18 + t * 78}`}
              />
            );
          })}
        </g>
      ) : (
        <g stroke="currentColor" strokeLinejoin="round">
          {Array.from({ length: 30 }, (_, row) => {
            const t = row / 29;
            const wave = Math.sin(t * 2 * Math.PI);
            return (
              <path
                key={t}
                d="M-66 30 0 -34 66 30Z"
                transform={`translate(${90 + t * 163},${63 + wave * 21}) rotate(${wave * 12})`}
                fill="var(--background)"
                strokeWidth="1.5"
              />
            );
          })}
        </g>
      )}
    </svg>
  );
}
