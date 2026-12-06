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
  const axis = {
    axisLabel: { color: token('muted-foreground') },
    axisLine: { lineStyle: { color: token('border') } },
    splitLine: { lineStyle: { color: token('border') } },
  };
  return {
    color: ['primary', 'success', 'warning', 'destructive', 'foreground'].map(token),
    textStyle: { color: token('foreground'), fontFamily: token('font-sans') },
    legend: { textStyle: { color: token('muted-foreground') } },
    tooltip: {
      backgroundColor: token('popover'),
      borderColor: token('border'),
      borderWidth: 1,
      textStyle: { color: token('popover-foreground') },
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
    const chart = init(node, chartTheme(node), { renderer: 'svg' });
    instance.current = chart;
    const resize = new ResizeObserver(() => chart.resize());
    resize.observe(node);
    const observer = new MutationObserver(() => chart.setTheme(chartTheme(node)));
    for (let ancestor: HTMLElement | null = node; ancestor; ancestor = ancestor.parentElement) {
      observer.observe(ancestor, { attributes: true, attributeFilter: ['class', 'data-theme', 'style'] });
    }
    return () => {
      observer.disconnect();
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
        <span data-slot="chart-title" className="text-base font-semibold tracking-tight">
          {title}
        </span>
        {description && (
          <span data-slot="chart-description" className="text-sm text-muted-foreground">
            {description}
          </span>
        )}
      </figcaption>
      <div data-slot="chart-viewport" ref={viewport} role="img" aria-label={title} className="h-64 w-full min-w-0" />
      <details data-slot="chart-data" className="group border-t border-border pt-3 text-sm">
        <summary className="inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-sm font-medium text-muted-foreground transition-[color] duration-150 ease-out hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none">
          {dataLabel}
        </summary>
        <div className="mt-3 overflow-x-auto">{children}</div>
      </details>
    </figure>
  );
}

export { Chart, type ChartProps, chartVariants };
