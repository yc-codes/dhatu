import { Button } from '@/registry/dhatu/ui/button';
import { ButtonGroup } from '@/registry/dhatu/ui/button-group';

export default function ButtonGroupDemo() {
  return (
    <ButtonGroup aria-label="Document links">
      <Button nativeButton={false} render={<a href="/docs" />}>
        Docs
      </Button>
      <Button nativeButton={false} variant="outline" render={<a href="/docs/theming" />}>
        Theming
      </Button>
    </ButtonGroup>
  );
}
