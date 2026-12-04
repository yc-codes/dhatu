import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from '@/registry/dhatu/ui/meter';

export default function MeterDemo() {
  return (
    <Meter value={65} className="w-64">
      <MeterLabel>Storage used</MeterLabel>
      <MeterValue />
      <MeterTrack>
        <MeterIndicator />
      </MeterTrack>
    </Meter>
  );
}
