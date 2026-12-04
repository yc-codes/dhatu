'use client';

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

type ChartProps = {
  title: string;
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
    color: ['primary', 'success', 'destructive', 'warning', 'foreground'].map(token),
    textStyle: { color: token('foreground') },
    legend: { textStyle: { color: token('foreground') } },
    categoryAxis: axis,
    valueAxis: axis,
    timeAxis: axis,
    logAxis: axis,
  };
}

function Chart({ title, option, children, dataLabel = 'View chart data', className }: ChartProps) {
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
      observer.observe(ancestor, { attributes: true, attributeFilter: ['class', 'data-theme'] });
    }
    return () => {
      observer.disconnect();
      resize.disconnect();
      chart.dispose();
      instance.current = null;
    };
  }, []);
  useEffect(() => {
    instance.current?.setOption({ ...option, animation: false }, { notMerge: true });
  }, [option]);
  return (
    <figure data-slot="chart" className={cn('grid w-full min-w-0 gap-3', className)}>
      <figcaption data-slot="chart-title" className="font-medium">
        {title}
      </figcaption>
      <div data-slot="chart-viewport" ref={viewport} role="img" aria-label={title} className="h-64 w-full min-w-0" />
      <details data-slot="chart-data" className="text-sm">
        <summary className="w-fit cursor-pointer rounded-sm text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring">
          {dataLabel}
        </summary>
        <div className="mt-2 overflow-x-auto">{children}</div>
      </details>
    </figure>
  );
}

export { Chart, type ChartProps };
