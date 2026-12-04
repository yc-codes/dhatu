import { Minus, TrendingUp } from 'lucide-react';
import { Metric, MetricDelta, MetricLabel, MetricValue } from '@/registry/dhatu/ui/metric';

export default function MetricDeltas() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-3">
      <Metric>
        <MetricLabel>New patients</MetricLabel>
        <MetricValue>42</MetricValue>
        <MetricDelta intent="success">
          <TrendingUp />
          +12% vs last month
        </MetricDelta>
      </Metric>
      <Metric>
        <MetricLabel>No-shows</MetricLabel>
        <MetricValue>9</MetricValue>
        <MetricDelta intent="destructive">
          <TrendingUp />
          +3 vs last month
        </MetricDelta>
      </Metric>
      <Metric>
        <MetricLabel>Average wait</MetricLabel>
        <MetricValue>11 min</MetricValue>
        <MetricDelta>
          <Minus />
          No change
        </MetricDelta>
      </Metric>
    </div>
  );
}
