'use client';

import { cva, type VariantProps } from 'class-variance-authority';
import { BarChart, FunnelChart, HeatmapChart, LineChart, PieChart } from 'echarts/charts';
import {
  DatasetComponent,
  GridComponent,
  LegendComponent,
  TooltipComponent,
  VisualMapComponent,
} from 'echarts/components';
import { type EChartsCoreOption, init, use } from 'echarts/core';
import { SVGRenderer } from 'echarts/renderers';
import { type ReactNode, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

use([
  BarChart,
  FunnelChart,
  HeatmapChart,
  LineChart,
  PieChart,
  DatasetComponent,
  GridComponent,
  LegendComponent,
  TooltipComponent,
  VisualMapComponent,
  SVGRenderer,
]);

const chartVariants = cva('grid w-full min-w-0 gap-3', {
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
  title: string;
  description?: string;
  option: EChartsCoreOption;
  children: ReactNode;
  dataLabel?: string;
  className?: string;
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
  return {
    color: ['primary', 'success', 'warning', 'destructive', 'foreground'].map(color),
    textStyle: { color: color('foreground'), fontFamily: token('font-sans') },
    legend: { textStyle: { color: color('muted-foreground') } },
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
        tooltip: { trigger: 'axis', ...((option.tooltip as Record<string, unknown> | undefined) ?? {}) },
        ...option,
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
      <div data-slot="chart-viewport" ref={viewport} role="img" aria-label={title} className="h-64 w-full min-w-0" />
      <details data-slot="chart-data" className={cn(typeScale.bodySmall, 'group border-t border-border pt-3')}>
        <summary className="inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-sm font-medium text-muted-foreground transition-[color] duration-(--dhatu-duration) ease-out hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none">
          {dataLabel}
        </summary>
        <div className="mt-3 overflow-x-auto">{children}</div>
      </details>
    </figure>
  );
}

export { Chart, type ChartProps, chartVariants };
