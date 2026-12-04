import { Checkbox } from '@/registry/dhatu/ui/checkbox';
import { CheckboxGroup } from '@/registry/dhatu/ui/checkbox-group';

export default function CheckboxGroupDemo() {
  return (
    <CheckboxGroup aria-label="Delivery methods" defaultValue={['email']}>
      <label>
        <Checkbox value="email" /> Email
      </label>
      <label>
        <Checkbox value="sms" /> SMS
      </label>
    </CheckboxGroup>
  );
}
