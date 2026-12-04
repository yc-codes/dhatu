import { Button } from '@/registry/dhatu/ui/button';
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/dhatu/ui/dialog';

const rules = [
  { title: 'Check-in', text: 'From 2 pm. Tell the host before noon if you will arrive after 9 pm.' },
  { title: 'Check-out', text: 'By 11 am. A late check-out until 2 pm costs half the nightly rate.' },
  { title: 'Guests', text: 'Only the guests named on the booking may stay overnight.' },
  { title: 'Visitors', text: 'Day visitors are welcome until 10 pm and must sign in at the desk.' },
  { title: 'Quiet hours', text: 'Keep noise down between 10 pm and 7 am, indoors and on the terrace.' },
  { title: 'Smoking', text: 'Not allowed indoors. There is a covered area beside the car park.' },
  { title: 'Pets', text: 'One dog or cat per room, by arrangement. A cleaning fee applies.' },
  { title: 'Kitchen', text: 'Shared between 7 am and 10 pm. Label your food and wash up after cooking.' },
  { title: 'Parking', text: 'One space per booking. Extra cars use the street, where a permit is needed.' },
  { title: 'Damage', text: 'Report breakages within a day. Repairs are charged at cost to the card on file.' },
  { title: 'Cancellation', text: 'Free until 24 hours before check-in. After that the first night is charged.' },
  { title: 'Lost keys', text: 'A replacement key card costs ₹500 and is added to the final invoice.' },
];

export default function DialogScrolling() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" intent="neutral" />}>Read house rules</DialogTrigger>
      <DialogPopup size="lg">
        <DialogHeader>
          <DialogTitle>House rules</DialogTitle>
          <DialogDescription>Every guest accepts these when they book.</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <dl className="flex flex-col gap-4 text-sm">
            {rules.map((rule) => (
              <div key={rule.title} className="flex flex-col gap-1">
                <dt className="font-medium">{rule.title}</dt>
                <dd className="text-muted-foreground">{rule.text}</dd>
              </div>
            ))}
          </dl>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" intent="neutral" />}>Decline</DialogClose>
          <DialogClose render={<Button />}>Accept rules</DialogClose>
        </DialogFooter>
      </DialogPopup>
    </Dialog>
  );
}
