import type { Palette } from '@/lib/presets';
import { typography } from '@/registry/dhatu/lib/foundations';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/dhatu/ui/table';

// Opaque registry OKLCH colours, converted to linear sRGB as in scripts/check-contrast.ts.
function luminance(value: string) {
  const [lightness, chroma, hue] = value.slice(6, -1).trim().split(/\s+/).map(Number);
  const a = chroma * Math.cos((hue * Math.PI) / 180),
    b = chroma * Math.sin((hue * Math.PI) / 180);
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const clip = (v: number) => Math.max(0, Math.min(1, v));
  return (
    0.2126 * clip(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s) +
    0.7152 * clip(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s) +
    0.0722 * clip(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s)
  );
}
export function Contrast({ palette }: { palette: Palette }) {
  return (
    <section className="grid gap-4">
      <div>
        <h2 className={typography.sectionTitle}>Colour contrast</h2>
        <p className="text-sm text-muted-foreground">WCAG AA requires 4.5:1 for normal text.</p>
      </div>
      <TableContainer aria-label="Token contrast ratios">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Token pair</TableHead>
              <TableHead>Light</TableHead>
              <TableHead>Dark</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {['background', 'primary', 'muted', 'secondary', 'accent', 'success', 'warning', 'destructive'].map(
              (surface) => {
                const ink = surface === 'background' ? 'foreground' : `${surface}-foreground`;
                return (
                  <TableRow key={surface}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="grid size-8 shrink-0 place-items-center rounded-md border border-border"
                          style={{ backgroundColor: `var(--${surface})`, color: `var(--${ink})` }}
                        >
                          Aa
                        </span>
                        <div className="font-mono text-xs">
                          {surface}
                          <span className="block text-muted-foreground">{ink}</span>
                        </div>
                      </div>
                    </TableCell>
                    {(['light', 'dark'] as const).map((mode) => {
                      const fg = luminance(palette[mode][ink] ?? palette.light[ink]),
                        bg = luminance(palette[mode][surface] ?? palette.light[surface]);
                      return (
                        <TableCell key={mode} className="font-mono text-xs">
                          {((Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05)).toFixed(2)}:1
                        </TableCell>
                      );
                    })}
                  </TableRow>
                );
              },
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </section>
  );
}
