import { Button } from '@/registry/dhatu/ui/button';
import { Lightbox, LightboxPopup, LightboxTrigger } from '@/registry/dhatu/ui/lightbox';

export default function Demo() {
  return (
    <Lightbox>
      <LightboxTrigger render={<Button variant="outline" intent="neutral" />}>View previews</LightboxTrigger>
      <LightboxPopup
        title="Component previews"
        images={[
          { src: 'https://dhatu-9y2.pages.dev/og/docs/charts/image.png', alt: 'Dhatu Chart documentation cover' },
          {
            src: 'https://dhatu-9y2.pages.dev/og/docs/components/calendar/image.png',
            alt: 'Dhatu Calendar documentation cover',
          },
        ]}
      />
    </Lightbox>
  );
}
