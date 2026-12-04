'use client';
import { useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { RichTextEditor } from '@/registry/dhatu/ui/rich-text-editor';
export default function Demo() {
  const editor = useEditor({
    extensions: [StarterKit],
    immediatelyRender: false,
    content: '<p>Confirm the follow-up appointment.</p>',
  });
  return <RichTextEditor editor={editor} label="Appointment notes" />;
}
