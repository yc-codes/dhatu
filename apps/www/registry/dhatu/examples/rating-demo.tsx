import { Rating } from '@/registry/dhatu/ui/rating';

export default function RatingDemo() {
  return (
    <Rating
      aria-label="Visit experience"
      defaultValue={4}
      labels={['Poor', 'Fair', 'Good', 'Very good', 'Excellent']}
    />
  );
}
