import type { ChartValue } from '@tanstack/charts';
import { type ChartDefinition, Chart as ChartSurface } from '@tanstack/charts/react';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

// --chart-height is the height of the viewport. Override it in className for a taller chart.
// The --ts-chart-* variables theme TanStack Charts: series colours in order, then the tooltip.
const chartVariants = cva(
  [
    'grid w-full min-w-0 gap-3 [--chart-height:16rem]',
    '[--ts-chart-1:var(--primary)] [--ts-chart-2:var(--chart-series-2)] [--ts-chart-3:var(--chart-series-3)] [--ts-chart-4:var(--chart-series-4)] [--ts-chart-5:var(--chart-series-5)] [--ts-chart-6:var(--primary)]',
    '[--ts-chart-focus-fill:var(--card)] [--ts-chart-crosshair-label-halo:var(--card)] [--ts-chart-crosshair-marker-fill:var(--card)]',
    '[--ts-chart-tooltip-background:var(--popover)] [--ts-chart-tooltip-color:var(--popover-foreground)] [--ts-chart-tooltip-border:1px_solid_var(--border)] [--ts-chart-tooltip-border-radius:var(--radius-md)] [--ts-chart-tooltip-shadow:var(--shadow-md)]',
    '[--ts-chart-tooltip-font:500_var(--dhatu-caption)/var(--dhatu-caption-leading)_var(--font-sans)]',
  ],
  {
    variants: {
      variant: {
        outline: 'rounded-xl border border-border bg-card p-5 text-card-foreground shadow-xs',
        ghost: '',
      },
    },
    defaultVariants: {
      variant: 'outline',
    },
  },
);

type ChartProps<
  TDatum,
  TXValue extends ChartValue = ChartValue,
  TYValue extends ChartValue = ChartValue,
> = VariantProps<typeof chartVariants> & {
  /** The caption, and the accessible name of the chart. */
  title: string;
  /** A line under the title: the period, the unit or the source. Also the accessible description of the chart. */
  description?: string;
  /** A TanStack Charts definition from `defineChart`. Leave colours out: series take the theme palette. */
  definition: ChartDefinition<TDatum, TXValue, TYValue>;
  /** The values behind the chart, as a `ChartTable` or a definition list. Shown in the data disclosure. */
  children: ReactNode;
  /** The label of the data disclosure. */
  dataLabel?: string;
  className?: string;
};

type ChartTableProps = Omit<ComponentProps<'table'>, 'children'> & {
  /** The column headings, in order. */
  columns: string[];
  /** One array per row. The first cell is the row heading. */
  rows: (string | number)[][];
};

function Chart<TDatum, TXValue extends ChartValue = ChartValue, TYValue extends ChartValue = ChartValue>({
  title,
  description,
  definition,
  children,
  variant,
  dataLabel = 'View chart data',
  className,
}: ChartProps<TDatum, TXValue, TYValue>) {
  return (
    <figure data-slot="chart" className={cn(chartVariants({ variant }), className)}>
      <figcaption className="grid gap-0.5">
        <span data-slot="chart-title" className={cn(typeScale.body, 'font-semibold tracking-tight')}>
          {title}
        </span>
        {description && (
          <span data-slot="chart-description" className={cn(typeScale.bodySmall, 'text-muted-foreground')}>
            {description}
          </span>
        )}
      </figcaption>
      <div data-slot="chart-viewport" className="w-full min-w-0 text-foreground">
        <ChartSurface
          definition={definition}
          ariaLabel={title}
          {...(description ? { ariaDescription: description } : {})}
          style={{ height: 'var(--chart-height)' }}
          className="[&_.ts-chart]:rounded-sm [&_.ts-chart:focus-visible]:outline-2 [&_.ts-chart:focus-visible]:outline-ring"
        />
      </div>
      <details data-slot="chart-data" className={cn(typeScale.bodySmall, 'group border-t border-border pt-3')}>
        <summary className="inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-sm font-medium text-muted-foreground transition-[color] duration-(--dhatu-duration) ease-out hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none">
          {dataLabel}
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="size-4 transition-transform duration-(--dhatu-duration) group-open:rotate-180 motion-reduce:transition-none"
          >
            <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </summary>
        <div className="mt-3 overflow-x-auto">{children}</div>
      </details>
    </figure>
  );
}

function ChartTable({ columns, rows, className, ...props }: ChartTableProps) {
  return (
    <table
      data-slot="chart-table"
      className={cn('w-full border-collapse text-left tabular-nums', className)}
      {...props}
    >
      <thead>
        <tr className="border-b border-border">
          {columns.map((column) => (
            <th key={column} scope="col" className="py-1.5 pr-4 font-medium text-muted-foreground">
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([heading, ...cells]) => (
          <tr key={heading} className="border-b border-border last:border-b-0">
            <th scope="row" className="py-1.5 pr-4 font-medium">
              {heading}
            </th>
            {cells.map((cell, index) => (
              <td key={columns[index + 1] ?? index} className="py-1.5 pr-4">
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export { Chart, type ChartProps, ChartTable, type ChartTableProps, chartVariants };
