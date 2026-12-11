import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

// Static illustrations avoid hydrating twelve extra charts, tooltips and data tables on the index.
const ink = 'var(--primary)';
const paper = 'var(--print-paper)';
const spot = 'var(--chart-series-2)';
const tint = (amount: number) => `color-mix(in oklab, ${ink} ${amount}%, ${paper})`;
const grid = <path d="M4 12H236 M4 42H236 M4 72H236 M4 102H236" stroke="var(--border)" strokeDasharray="3 4" />;
const bars = [32, 64, 40, 72, 54, 92, 60, 76, 42, 58, 85, 69];

function Plot({ name }: { name: string }) {
  switch (name) {
    case 'area':
      return (
        <>
          {grid}
          <path fill={tint(24)} d="M4 72Q21 64 36 38T66 32T105 42T145 25T180 34T212 46T236 20V102H4Z" />
          <path fill={tint(53)} d="M4 89Q20 83 36 59T73 63T112 59T148 53T183 62T216 49T236 54V102H4Z" />
          <path fill={ink} d="M4 95Q19 94 39 82T80 83T118 78T156 73T196 81T236 62V102H4Z" />
        </>
      );
    case 'bar':
    case 'combined':
      return (
        <>
          {grid}
          {bars.map((height, i) => (
            <rect
              key={height}
              x={6 + i * 19.5}
              y={102 - height}
              width="13"
              height={height}
              rx="1.5"
              fill={name === 'combined' ? tint(34) : i === 5 ? spot : ink}
            />
          ))}
          {name === 'combined' && (
            <path
              d="M12 67 32 54 51 55 71 66 90 49 110 55 129 30 149 19 168 46 188 42 207 32 227 14"
              fill="none"
              strokeWidth="3"
              stroke={ink}
            />
          )}
        </>
      );
    case 'line':
      return (
        <g fill="none">
          {grid}
          <path d="M4 83 33 69 62 78 91 53 120 66 149 58 178 74 207 61 236 49" stroke={tint(46)} strokeWidth="2.5" />
          <path d="M4 62 33 44 62 55 91 32 120 43 149 15 178 30 207 23 236 35" strokeWidth="3" stroke={ink} />
          <path d="M149 15V102" stroke={spot} strokeDasharray="3 4" />
          <circle cx="149" cy="15" r="6" fill={spot} stroke={paper} strokeWidth="2" />
        </g>
      );
    case 'pie':
      return (
        <g transform="rotate(-90 120 57)" fill="none" strokeWidth="27">
          <circle cx="120" cy="57" r="38" pathLength="100" stroke={ink} strokeDasharray="41 59" />
          <circle
            cx="120"
            cy="57"
            r="38"
            pathLength="100"
            stroke={tint(55)}
            strokeDasharray="28 72"
            strokeDashoffset="-42"
          />
          <circle
            cx="120"
            cy="57"
            r="38"
            pathLength="100"
            stroke={tint(25)}
            strokeDasharray="17 83"
            strokeDashoffset="-71"
          />
          <circle
            cx="120"
            cy="57"
            r="38"
            pathLength="100"
            stroke={spot}
            strokeDasharray="10 90"
            strokeDashoffset="-89"
          />
        </g>
      );
    case 'radar':
      return (
        <g transform="translate(120 57)" fill="none" stroke={tint(30)}>
          {[1, 0.75, 0.5, 0.25].map((scale) => (
            <path key={scale} transform={`scale(${scale})`} d="M0 -55 48 -27 48 27 0 55 -48 27 -48 -27Z" />
          ))}
          <path d="M0 -55V55 M-48 -27 48 27 M-48 27 48 -27" />
          <path
            d="M0 -29 43 -24 21 12 0 47 -29 16 -33 -19Z"
            fill={ink}
            fillOpacity=".25"
            stroke={ink}
            strokeWidth="2.5"
          />
          <path
            d="M0 -46 18 -10 37 21 0 19 -42 24 -17 -10Z"
            fill={spot}
            fillOpacity=".1"
            stroke={spot}
            strokeWidth="2"
          />
        </g>
      );
    case 'radial':
      return (
        <g transform="rotate(-90 120 57)" fill="none" strokeWidth="9">
          {[84, 64, 43, 28].map((amount, i) => (
            <g key={amount}>
              <circle cx="120" cy="57" r={48 - 12 * i} stroke={tint(10)} />
              <circle
                cx="120"
                cy="57"
                r={48 - 12 * i}
                stroke={i === 3 ? spot : tint(100 - 22 * i)}
                pathLength="100"
                strokeDasharray={`${amount} 100`}
                strokeLinecap="round"
              />
            </g>
          ))}
        </g>
      );
    case 'scatter':
      return (
        <>
          {grid}
          {Array.from({ length: 54 }, (_, i) => {
            const x = 12 + ((i * 67) % 214);
            return (
              <circle
                key={x}
                cx={x}
                cy={86 - x * 0.27 + 11 * Math.sin(i) + 13 * Math.cos(i * 3)}
                r={(i % 5) + 2}
                fill={i % 7 ? ink : spot}
                fillOpacity=".7"
              />
            );
          })}
        </>
      );
    case 'funnel':
      return (
        <g stroke={paper} strokeWidth="3">
          <path fill={ink} d="M22 5H218L191 34H49Z" />
          <path fill={tint(70)} d="M49 34H191L166 61H74Z" />
          <path fill={tint(42)} d="M74 61H166L146 85H94Z" />
          <path fill={spot} d="M94 85H146L133 108H107Z" />
        </g>
      );
    case 'heatmap':
      return (
        <>
          {Array.from({ length: 14 * 6 }, (_, i) => {
            const x = 9 + (i % 14) * 16;
            const y = 10 + Math.floor(i / 14) * 16;
            return (
              <rect
                key={`${x}-${y}`}
                x={x}
                y={y}
                width="14"
                height="14"
                rx="2"
                fill={tint(12 + (((i + 3) * (i + 7)) % 89))}
              />
            );
          })}
        </>
      );
    case 'sankey':
      return (
        <>
          <g fill="none">
            <path d="M26 33C96 33 90 77 156 77S181 43 214 43" stroke={tint(48)} strokeWidth="30" />
            <path d="M26 59C79 59 92 17 155 17S174 17 214 17" stroke={ink} strokeWidth="18" />
            <path d="M26 90C77 90 97 39 155 39S178 90 214 90" stroke={spot} strokeWidth="12" />
          </g>
          <path
            fill={ink}
            d="M20 18H28V68H20Z M20 84H28V96H20Z M142 8H150V45H142Z M142 62H150V92H142Z M212 8H220V58H212Z M212 84H220V96H212Z"
          />
        </>
      );
    case 'candlestick':
      return (
        <>
          {grid}
          {bars.map((height, i) => (
            <g
              key={height}
              transform={`translate(${12 + i * 19.5} ${70 - i * 3 + 12 * Math.sin(i * 1.6)})`}
              color={i % 3 === 1 ? spot : ink}
            >
              <path d="M0 -27V27" stroke="currentColor" strokeWidth="2" />
              <rect x="-5" y={-height / 5} width="10" height={height / 2.5} rx="1" fill="currentColor" />
            </g>
          ))}
        </>
      );
    default:
      throw new Error(`No illustration for chart: ${name}`);
  }
}

export function ChartCatalog({ items }: { items: { title: string; url: string; count: number }[] }) {
  return (
    <ul className="catalog-grid chart-grid" aria-label="Chart types">
      {items.map(({ title, url, count }) => (
        <li key={url}>
          <a href={url} className="catalog-entry">
            <span className="catalog-paper">
              <svg aria-hidden="true" viewBox="0 0 240 114" className="w-3/4">
                <Plot name={url.slice(url.lastIndexOf('/') + 1)} />
              </svg>
            </span>
            <span className={cn(typeScale.body, 'catalog-caption')}>
              {title}
              <ArrowUpRight size={15} aria-hidden="true" />
              <span className={cn(typeScale.caption, 'ms-auto font-normal text-muted-foreground tabular-nums')}>
                {count} {count === 1 ? 'example' : 'examples'}
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
