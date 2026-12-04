import { badgeVariants } from '@/registry/dhatu/ui/badge';

export default function BadgeLink() {
  return (
    <a className={badgeVariants({ variant: 'outline', intent: 'primary' })} href="https://base-ui.com">
      Built on Base UI
    </a>
  );
}
