'use client';

import { cva, type VariantProps } from 'class-variance-authority';
import {
  BarChart,
  CandlestickChart,
  FunnelChart,
  GaugeChart,
  HeatmapChart,
  LineChart,
  PieChart,
  RadarChart,
  SankeyChart,
  ScatterChart,
} from 'echarts/charts';
import {
  DatasetComponent,
  GridComponent,
  LegendComponent,
  MarkLineComponent,
  PolarComponent,
  RadarComponent,
  TooltipComponent,
  VisualMapComponent,
} from 'echarts/components';
import { type EChartsCoreOption, init, use } from 'echarts/core';
import { SVGRenderer } from 'echarts/renderers';
import { type ComponentProps, type ReactNode, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

use([
  BarChart,
  CandlestickChart,
  FunnelChart,
  GaugeChart,
  HeatmapChart,
  LineChart,
  PieChart,
  RadarChart,
  SankeyChart,
  ScatterChart,
  DatasetComponent,
  GridComponent,
  LegendComponent,
  MarkLineComponent,
  PolarComponent,
  RadarComponent,
  TooltipComponent,
  VisualMapComponent,
  SVGRenderer,
]);

// --chart-height is the height of the viewport. Override it in className for a taller chart.
const chartVariants = cva('grid w-full min-w-0 gap-3 [--chart-height:16rem]', {
  variants: {
    variant: {
      outline: 'rounded-xl border border-border bg-card p-5 text-card-foreground shadow-xs',
      ghost: '',
    },
  },
  defaultVariants: {
    variant: 'outline',
  },
});

type ChartProps = VariantProps<typeof chartVariants> & {
  /** The caption, and the accessible name of the chart. */
  title: string;
  /** A line under the title: the period, the unit or the source. */
  description?: string;
  /** The Apache ECharts option. Colours, fonts, axes and the tooltip are themed from the tokens. */
  option: EChartsCoreOption;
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

function chartTheme(node: HTMLElement) {
  const styles = getComputedStyle(node);
  const token = (name: string) => styles.getPropertyValue(`--${name}`).trim();
  // zrender's color arithmetic understands sRGB, not CSS Color 4 spaces like OKLCH.
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  const cache = new Map<string, string>();
  function color(name: string) {
    const value = token(name);
    if (!context || !value || !CSS.supports('color', value)) return value;
    const cached = cache.get(value);
    if (cached) return cached;
    context.clearRect(0, 0, 1, 1);
    context.fillStyle = value;
    context.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data;
    const resolved = `rgba(${r}, ${g}, ${b}, ${a / 255})`;
    cache.set(value, resolved);
    return resolved;
  }
  const axis = {
    axisLabel: { color: color('muted-foreground') },
    axisLine: { lineStyle: { color: color('border') } },
    splitLine: { lineStyle: { color: color('border') } },
  };
  const label = { color: color('muted-foreground') };
  const line = { lineStyle: { color: color('border') } };
  const rising = color('success');
  const falling = color('destructive');
  return {
    color: ['primary', 'success', 'warning', 'destructive', 'foreground'].map(color),
    textStyle: { color: color('foreground'), fontFamily: token('font-sans') },
    legend: { textStyle: label },
    tooltip: {
      backgroundColor: color('popover'),
      borderColor: color('border'),
      borderWidth: 1,
      textStyle: { color: color('popover-foreground') },
    },
    categoryAxis: axis,
    valueAxis: axis,
    timeAxis: axis,
    logAxis: axis,
    // Polar axes: the rings and spokes of a radial bar chart.
    angleAxis: axis,
    radiusAxis: axis,
    radar: { axisName: label, axisLine: line, splitLine: line, splitArea: { show: false } },
    visualMap: { textStyle: label, inRange: { color: [color('muted'), color('primary')] } },
    markLine: { lineStyle: { color: color('muted-foreground') }, label },
    pie: {
      label: { color: color('foreground') },
      labelLine: line,
      itemStyle: { borderColor: color('card'), borderWidth: 2 },
    },
    funnel: { label, labelLine: line, itemStyle: { borderColor: color('card'), borderWidth: 2 } },
    heatmap: { itemStyle: { borderColor: color('card'), borderWidth: 2 } },
    sankey: { label, lineStyle: { color: color('muted-foreground') } },
    candlestick: { itemStyle: { color: rising, borderColor: rising, color0: falling, borderColor0: falling } },
    gauge: {
      axisLine: { lineStyle: { color: [[1, color('muted')]] } },
      axisLabel: label,
      title: label,
      detail: { color: color('foreground') },
      pointer: { itemStyle: { color: color('foreground') } },
    },
  };
}

function Chart({
  title,
  description,
  option,
  children,
  variant,
  dataLabel = 'View chart data',
  className,
}: ChartProps) {
  const viewport = useRef<HTMLDivElement>(null);
  const instance = useRef<ReturnType<typeof init> | null>(null);

  useEffect(() => {
    const node = viewport.current;
    if (!node) return;
    let theme = chartTheme(node);
    const chart = init(node, theme, { renderer: 'svg' });
    instance.current = chart;
    const resize = new ResizeObserver(() => chart.resize());
    resize.observe(node);
    const updateTheme = () => {
      const next = chartTheme(node);
      if (JSON.stringify(next) === JSON.stringify(theme)) return;
      theme = next;
      chart.setTheme(next);
    };
    const observer = new MutationObserver(updateTheme);
    // The preset builder replaces style text rather than changing ancestor attributes.
    const stylesObserver = new MutationObserver((records) => {
      if (
        records.some(
          (record) =>
            (record.target instanceof Element ? record.target : record.target.parentElement)?.closest('style') ||
            [...record.addedNodes, ...record.removedNodes].some(
              (child) => child instanceof Element && (child.matches('style') || child.querySelector('style')),
            ),
        )
      )
        updateTheme();
    });
    stylesObserver.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
    for (let ancestor: HTMLElement | null = node; ancestor; ancestor = ancestor.parentElement) {
      observer.observe(ancestor, { attributes: true, attributeFilter: ['class', 'data-theme', 'style'] });
    }
    return () => {
      observer.disconnect();
      stylesObserver.disconnect();
      resize.disconnect();
      chart.dispose();
      instance.current = null;
    };
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    instance.current?.setOption(
      {
        ...option,
        tooltip: { trigger: 'axis', ...((option.tooltip as Record<string, unknown> | undefined) ?? {}) },
        animation: !reduced && option.animation !== false,
        animationDuration: 300,
      },
      { notMerge: true },
    );
  }, [option]);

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
      <div
        data-slot="chart-viewport"
        ref={viewport}
        role="img"
        aria-label={title}
        className="h-(--chart-height) w-full min-w-0"
      />
      <details data-slot="chart-data" className={cn(typeScale.bodySmall, 'group border-t border-border pt-3')}>
        <summary className="inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-sm font-medium text-muted-foreground transition-[color] duration-(--dhatu-duration) ease-out hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none">
          {dataLabel}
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
