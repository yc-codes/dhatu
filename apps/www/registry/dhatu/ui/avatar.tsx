import { Avatar as Primitive } from '@base-ui/react/avatar';
import { cn } from '@/lib/utils';

function Avatar({ className, ...props }: Primitive.Root.Props) {
  return (
    <Primitive.Root
      data-slot="avatar"
      {...props}
      className={cn(
        'inline-flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted text-muted-foreground',
        className,
      )}
    />
  );
}

function AvatarImage({ className, ...props }: Primitive.Image.Props) {
  return <Primitive.Image data-slot="avatar-image" {...props} className={cn('size-full object-cover', className)} />;
}

function AvatarFallback({ className, ...props }: Primitive.Fallback.Props) {
  return <Primitive.Fallback data-slot="avatar-fallback" {...props} className={cn('text-sm font-medium', className)} />;
}

export { Avatar, AvatarFallback, AvatarImage };
