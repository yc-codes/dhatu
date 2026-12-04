import { buttonVariants } from '@/registry/dhatu/ui/button';

export default function ButtonLink() {
  return (
    <a className={buttonVariants({ variant: 'outline', intent: 'neutral' })} href="https://base-ui.com">
      Read the Base UI docs
    </a>
  );
}
