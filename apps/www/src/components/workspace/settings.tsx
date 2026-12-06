'use client';

import { useState } from 'react';
import { useStudio } from '@/components/workspace/studio';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Button } from '@/registry/dhatu/ui/button';
import { Field, FieldDescription, FieldLabel } from '@/registry/dhatu/ui/field';
import {
  Select,
  SelectIcon,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectList,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/dhatu/ui/select';

const locales = [
  { value: 'en-GB', label: 'English (United Kingdom)' },
  { value: 'en-US', label: 'English (United States)' },
  { value: 'de-DE', label: 'Deutsch (Deutschland)' },
];
export default function Settings() {
  const { locale, setLocale } = useStudio();
  const [draft, setDraft] = useState(locale);
  const [message, setMessage] = useState('');
  return (
    <>
      <h1 className={typography.pageTitle}>Workspace settings</h1>
      <form
        className="grid min-w-0 max-w-md grid-cols-1 gap-section-gap"
        onSubmit={(event) => {
          event.preventDefault();
          setLocale(draft);
          setMessage('Display preferences saved.');
        }}
      >
        <section className="grid grid-cols-1 gap-form-gap">
          <h2 className={typography.sectionTitle}>Display preferences</h2>
          <Field>
            <FieldLabel>Date format</FieldLabel>
            <Select
              value={draft}
              items={locales}
              onValueChange={(value) => {
                if (value) {
                  setDraft(value);
                  setMessage('');
                }
              }}
            >
              <SelectTrigger>
                <SelectValue />
                <SelectIcon />
              </SelectTrigger>
              <SelectPopup>
                <SelectList>
                  {locales.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      <SelectItemText>{item.label}</SelectItemText>
                      <SelectItemIndicator />
                    </SelectItem>
                  ))}
                </SelectList>
              </SelectPopup>
            </Select>
            <FieldDescription>Used for booking dates throughout this demo session.</FieldDescription>
          </Field>
        </section>
        <div className="flex flex-wrap gap-2">
          <Button type="submit" focusableWhenDisabled disabled={draft === locale}>
            Save changes
          </Button>
          <Button
            variant="ghost"
            intent="neutral"
            focusableWhenDisabled
            disabled={draft === locale}
            onClick={() => {
              setDraft(locale);
              setMessage('Changes discarded.');
            }}
          >
            Cancel
          </Button>
        </div>
        <p role="status" className={typography.bodySmall}>
          {message}
        </p>
      </form>
    </>
  );
}
