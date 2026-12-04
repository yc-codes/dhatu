import { Metric, MetricDelta, MetricLabel, MetricValue } from '@/registry/dhatu/ui/metric';

const sizes = ['sm', 'md', 'lg'] as const;

export default function MetricSizes() {
  return (
    <div className="grid w-full items-start gap-4 sm:grid-cols-3">
      {sizes.map((size) => (
        <Metric key={size} size={size}>
          <MetricLabel>Revenue this month</MetricLabel>
          <MetricValue>$18,420</MetricValue>
          <MetricDelta intent="success">+8.2%</MetricDelta>
        </Metric>
      ))}
    </div>
  );
}
