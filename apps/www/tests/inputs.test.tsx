import { afterEach, expect, mock, test } from 'bun:test';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ColorPicker } from '@/registry/dhatu/ui/color-picker';
import { FilePicker } from '@/registry/dhatu/ui/file-picker';
import { PasswordInput } from '@/registry/dhatu/ui/password-input';

afterEach(cleanup);

test('ColorPicker commits presets and hex edits once, and reverts invalid drafts', () => {
  const onValueChange = mock();
  const onChange = mock();
  const { container } = render(
    <ColorPicker defaultValue="#ABCDEF" presets={['#123456']} onValueChange={onValueChange} onChange={onChange} />,
  );
  const native = container.querySelector<HTMLInputElement>('input[type=color]');
  if (!native) throw new Error('Missing native color input');
  const hex = screen.getByRole<HTMLInputElement>('textbox', { name: 'Hex color value' });
  expect(native.value).toBe('#abcdef');
  fireEvent.click(screen.getByRole('button', { name: 'Select color #123456' }));
  expect(native.value).toBe('#123456');
  expect(onValueChange.mock.calls).toEqual([['#123456']]);
  expect(onChange).toHaveBeenCalledTimes(1);
  fireEvent.change(hex, { target: { value: '#fedcba' } });
  fireEvent.blur(hex);
  expect(onValueChange.mock.calls).toEqual([['#123456'], ['#fedcba']]);
  expect(onChange).toHaveBeenCalledTimes(2);
  fireEvent.change(hex, { target: { value: '#invalid' } });
  fireEvent.blur(hex);
  expect(hex.value).toBe('#fedcba');
});

test('ColorPicker normalizes controlled values and updates its draft on rerender', () => {
  const { container, rerender } = render(<ColorPicker value="#AABBCC" />);
  expect(container.querySelector<HTMLInputElement>('input[type=color]')?.value).toBe('#aabbcc');
  rerender(<ColorPicker value="#FF0000" />);
  expect(screen.getByRole<HTMLInputElement>('textbox').value).toBe('#ff0000');
});

function transfer(...files: File[]) {
  const data = new DataTransfer();
  for (const file of files) data.items.add(file);
  return data;
}

test('FilePicker filters drops, keeps duplicate selections removable and syncs native changes', () => {
  const onFilesChange = mock();
  const onChange = mock();
  const { container } = render(
    <FilePicker
      aria-label="Documents"
      variant="dropzone"
      multiple
      accept=".pdf,image/*"
      onFilesChange={onFilesChange}
      onChange={onChange}
    />,
  );
  const native = screen.getByLabelText<HTMLInputElement>('Documents');
  const dropzone = container.querySelector<HTMLButtonElement>('[data-slot=file-picker]');
  if (!dropzone) throw new Error('Missing dropzone');
  const pdf = new File(['pdf'], 'REPORT.PDF', { type: 'application/pdf' });
  const photo = new File(['photo'], 'photo.png', { type: 'image/png' });
  const rejected = new File(['text'], 'note.txt', { type: 'text/plain' });
  fireEvent.drop(dropzone, { dataTransfer: transfer(pdf, photo, rejected) });
  expect(Array.from(native.files ?? [])).toEqual([pdf, photo]);
  expect(onChange).toHaveBeenCalledTimes(1);
  expect(onFilesChange).toHaveBeenCalledTimes(1);
  fireEvent.drop(dropzone, { dataTransfer: transfer(pdf) });
  expect(native.files?.length).toBe(3);
  fireEvent.click(screen.getAllByRole('button', { name: 'Remove file REPORT.PDF' })[0]);
  expect(Array.from(native.files ?? [])).toEqual([photo, pdf]);
  expect(onChange).toHaveBeenCalledTimes(3);
  expect(onFilesChange).toHaveBeenCalledTimes(3);
});

test('FilePicker native selection and clear update form files', () => {
  const onFilesChange = mock();
  const onChange = mock();
  render(<FilePicker aria-label="File" onChange={onChange} onFilesChange={onFilesChange} />);
  const native = screen.getByLabelText<HTMLInputElement>('File');
  native.files = transfer(new File(['text'], 'file.txt')).files;
  fireEvent.change(native);
  expect(native.files?.length).toBe(1);
  fireEvent.click(screen.getByRole('button', { name: 'Clear selected files' }));
  expect(native.files?.length).toBe(0);
  expect(onFilesChange).toHaveBeenCalledTimes(2);
  expect(onChange).toHaveBeenCalledTimes(2);
});

test('PasswordInput moves width to its wrapper and toggles accessible visibility', async () => {
  const { container, rerender } = render(
    <PasswordInput
      aria-label="Password"
      className="w-64"
      inputClassName="font-mono"
      showLabel="Reveal"
      hideLabel="Mask"
    />,
  );
  const input = screen.getByLabelText<HTMLInputElement>('Password');
  expect(container.querySelector('[data-slot=password-input-group]')?.classList.contains('w-64')).toBe(true);
  expect(input.classList.contains('font-mono')).toBe(true);
  expect(input.type).toBe('password');
  await userEvent.setup().click(screen.getByRole('button', { name: 'Reveal' }));
  expect(input.type).toBe('text');
  expect(screen.getByRole('button', { name: 'Mask' }).getAttribute('aria-pressed')).toBe('true');
  rerender(<PasswordInput aria-label="Password" disabled />);
  expect(screen.getByRole<HTMLButtonElement>('button').disabled).toBe(true);
});

test('ColorPicker native colour changes emit once and controlled values remain authoritative', () => {
  const onValueChange = mock();
  const onChange = mock();
  const { rerender } = render(
    <ColorPicker aria-label="Color" defaultValue="#000000" onValueChange={onValueChange} onChange={onChange} />,
  );
  const native = screen.getByLabelText<HTMLInputElement>('Color');
  fireEvent.change(native, { target: { value: '#123456' } });
  expect(onValueChange.mock.calls).toEqual([['#123456']]);
  expect(onChange).toHaveBeenCalledTimes(1);
  expect(screen.getByRole<HTMLInputElement>('textbox').value).toBe('#123456');
  rerender(
    <ColorPicker
      aria-label="Color"
      value="#ABCDEF"
      onValueChange={onValueChange}
      onChange={onChange}
      presets={['#fedcba']}
    />,
  );
  fireEvent.click(screen.getByRole('button', { name: 'Select color #fedcba' }));
  expect(native.value).toBe('#abcdef');
  expect(screen.getByRole<HTMLInputElement>('textbox').value).toBe('#abcdef');
  expect(onValueChange.mock.calls).toEqual([['#123456'], ['#fedcba']]);
  expect(onChange).toHaveBeenCalledTimes(2);
});

test('FilePicker keeps drag state over children and rejects disabled and invalid drops', () => {
  const onChange = mock();
  const { container, rerender } = render(
    <FilePicker variant="dropzone" aria-label="File" accept="application/pdf" onChange={onChange} />,
  );
  const dropzone = container.querySelector<HTMLButtonElement>('[data-slot=file-picker]');
  const child = dropzone?.querySelector('span');
  if (!dropzone || !child) throw new Error('Missing dropzone or its child');
  fireEvent.dragOver(dropzone);
  expect(dropzone.hasAttribute('data-dragging')).toBe(true);
  // Happy DOM's DragEvent constructor does not keep relatedTarget.
  const leave = new Event('dragleave', { bubbles: true });
  Object.defineProperty(leave, 'relatedTarget', { value: child });
  fireEvent(dropzone, leave);
  expect(dropzone.hasAttribute('data-dragging')).toBe(true);
  const exit = new Event('dragleave', { bubbles: true });
  Object.defineProperty(exit, 'relatedTarget', { value: document.body });
  fireEvent(dropzone, exit);
  expect(dropzone.hasAttribute('data-dragging')).toBe(false);
  fireEvent.drop(dropzone, { dataTransfer: transfer(new File(['text'], 'note.txt', { type: 'text/plain' })) });
  expect(onChange).not.toHaveBeenCalled();
  rerender(<FilePicker variant="dropzone" aria-label="File" disabled onChange={onChange} />);
  fireEvent.drop(dropzone, { dataTransfer: transfer(new File(['pdf'], 'report.pdf', { type: 'application/pdf' })) });
  expect(onChange).not.toHaveBeenCalled();
});
