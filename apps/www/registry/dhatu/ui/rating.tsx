import { Radio as Primitive } from '@base-ui/react/radio';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { RadioGroup, type RadioGroupProps } from '@/registry/dhatu/ui/radio-group';

// `size` sets two variables on the group: the side of each option and the size of the star in it.
const ratingVariants = cva('inline-flex flex-wrap gap-1', {
  variants: {
    size: {
      sm: '[--rating-size:--spacing(8)] [--rating-star:--spacing(4)]',
      md: '[--rating-size:--spacing(9)] [--rating-star:--spacing(5)]',
      lg: '[--rating-size:--spacing(11)] [--rating-star:--spacing(6)]',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

type RatingProps = Omit<RadioGroupProps<number>, 'children' | 'orientation'> &
  VariantProps<typeof ratingVariants> & {
    /** One accessible name per score, lowest first. The number of labels is the number of stars. */
    labels: readonly string[];
  };

function Rating({ labels, className, size, ...props }: RatingProps) {
  return (
    <RadioGroup
      data-slot="rating"
      {...props}
      orientation="horizontal"
      className={cn(ratingVariants({ size }), className)}
    >
      {labels.map((label, index) => (
        <Primitive.Root
          data-slot="rating-option"
          key={label}
          value={index + 1}
          aria-label={label}
          className={cn(
            'group/rating-option grid size-(--rating-size) place-items-center rounded-md border border-input text-muted-foreground',
            'transition-[color,border-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
            'data-checked:border-primary data-checked:text-primary has-[~[data-checked]]:text-primary has-[~[data-checked]]:[&_svg]:fill-current',
            'data-disabled:cursor-not-allowed data-disabled:opacity-50',
          )}
        >
          <svg
            aria-hidden="true"
            className="size-(--rating-star) group-data-checked/rating-option:fill-current"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          >
            <path d="M12 3.1l2.35 6.26 6.69.3-5.24 4.18 1.78 6.45L12 16.6l-5.58 3.69 1.78-6.45-5.24-4.18 6.69-.3z" />
          </svg>
        </Primitive.Root>
      ))}
    </RadioGroup>
  );
}

export { Rating, type RatingProps, ratingVariants };
