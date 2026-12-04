import { Radio as Primitive } from '@base-ui/react/radio';
import { cn } from '@/lib/utils';
import { RadioGroup } from '@/registry/dhatu/ui/radio-group';

type RatingProps = Omit<React.ComponentProps<typeof RadioGroup>, 'children'> & { labels: readonly string[] };
function Rating({ labels, className, ...props }: RatingProps) {
  return (
    <RadioGroup data-slot="rating" {...props} className={cn('inline-flex flex-wrap gap-1', className)}>
      {labels.map((label, index) => (
        <Primitive.Root
          data-slot="rating-option"
          key={label}
          value={index + 1}
          aria-label={label}
          className="group grid size-9 place-items-center rounded-md border text-muted-foreground data-checked:border-primary data-checked:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <span aria-hidden="true" className="text-xl group-data-checked:hidden">
            ☆
          </span>
          <span aria-hidden="true" className="hidden text-xl group-data-checked:inline">
            ★
          </span>
        </Primitive.Root>
      ))}
    </RadioGroup>
  );
}

export { Rating, type RatingProps };
