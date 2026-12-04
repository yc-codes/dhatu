import { Metric, MetricLabel, MetricValue } from '@/registry/dhatu/ui/metric';

export default function Demo() {
  return (
    <Metric>
      <MetricLabel>Completed appointments</MetricLabel>
      <MetricValue>
        128 <span className="block text-sm font-normal text-muted-foreground">12 more than last week</span>
      </MetricValue>
    </Metric>
  );
}
