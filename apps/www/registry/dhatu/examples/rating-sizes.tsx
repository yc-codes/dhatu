import { Rating } from '@/registry/dhatu/ui/rating';

const labels = ['Poor', 'Fair', 'Good', 'Very good', 'Excellent'];

export default function RatingSizes() {
  return (
    <div className="flex flex-col items-center gap-4">
      <Rating size="sm" aria-label="Small rating" defaultValue={3} labels={labels} />
      <Rating size="md" aria-label="Medium rating" defaultValue={3} labels={labels} />
      <Rating size="lg" aria-label="Large rating" defaultValue={3} labels={labels} />
    </div>
  );
}
