'use client';
import { type Editor, EditorContent, useEditorState } from '@tiptap/react';
import { useEffect, useId } from 'react';
import { cn } from '@/lib/utils';
import { Toolbar, ToolbarButton } from '@/registry/dhatu/ui/toolbar';

type RichTextEditorProps = {
  editor: Editor | null;
  label: string;
  toolbarLabel?: string;
  boldLabel?: string;
  italicLabel?: string;
  listLabel?: string;
  className?: string;
};
function RichTextEditor({
  editor,
  label,
  toolbarLabel = 'Formatting',
  boldLabel = 'Bold',
  italicLabel = 'Italic',
  listLabel = 'Bulleted list',
  className,
}: RichTextEditorProps) {
  const id = useId();
  useEffect(() => {
    if (!editor || editor.isDestroyed) return;
    const element = editor.view.dom;
    const attributes = {
      role: 'textbox',
      'aria-multiline': 'true',
      'aria-labelledby': id,
      'data-slot': 'rich-text-editor-content',
    };
    const previous = Object.keys(attributes).map((name) => [name, element.getAttribute(name)] as const);
    for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
    return () => {
      for (const [name, value] of previous) {
        if (value === null) element.removeAttribute(name);
        else element.setAttribute(name, value);
      }
    };
  }, [editor, id]);
  const state = useEditorState({
    editor,
    selector: ({ editor }) => ({
      bold: editor?.isActive('bold'),
      italic: editor?.isActive('italic'),
      list: editor?.isActive('bulletList'),
      editable: editor?.isEditable,
    }),
  });
  return (
    <div data-slot="rich-text-editor" className={cn('grid w-full gap-2', className)}>
      <span id={id} className="text-sm font-medium">
        {label}
      </span>
      <Toolbar aria-label={toolbarLabel} className="justify-self-start">
        <ToolbarButton
          disabled={!state?.editable}
          aria-pressed={state?.bold}
          onClick={() => editor?.chain().focus().toggleBold().run()}
        >
          {boldLabel}
        </ToolbarButton>
        <ToolbarButton
          disabled={!state?.editable}
          aria-pressed={state?.italic}
          onClick={() => editor?.chain().focus().toggleItalic().run()}
        >
          {italicLabel}
        </ToolbarButton>
        <ToolbarButton
          disabled={!state?.editable}
          aria-pressed={state?.list}
          onClick={() => editor?.chain().focus().toggleBulletList().run()}
        >
          {listLabel}
        </ToolbarButton>
      </Toolbar>
      <EditorContent
        editor={editor}
        className="[&_.tiptap]:min-h-28 [&_.tiptap]:rounded-md [&_.tiptap]:border [&_.tiptap]:p-3 [&_.tiptap:focus-visible]:outline-2 [&_.tiptap:focus-visible]:outline-ring [&_ul]:list-disc [&_ol]:list-decimal [&_ul]:ps-5 [&_ol]:ps-5"
      />
    </div>
  );
}

export { RichTextEditor, type RichTextEditorProps };
