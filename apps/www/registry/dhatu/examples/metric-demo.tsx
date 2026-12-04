import { Metric, MetricDelta, MetricDescription, MetricLabel, MetricValue } from '@/registry/dhatu/ui/metric';

export default function MetricDemo() {
  return (
    <Metric className="w-64">
      <MetricLabel>Completed appointments</MetricLabel>
      <MetricValue>128</MetricValue>
      <MetricDelta intent="success">+12 vs last week</MetricDelta>
      <MetricDescription>Monday to Friday, all practitioners</MetricDescription>
    </Metric>
  );
}
