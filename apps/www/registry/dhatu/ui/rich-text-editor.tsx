'use client';

import { type Editor, EditorContent, useEditorState } from '@tiptap/react';
import { useEffect, useId } from 'react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from '@/registry/dhatu/ui/toolbar';

type RichTextEditorProps = {
  editor: Editor | null;
  label: string;
  toolbarLabel?: string;
  formattingGroupLabel?: string;
  structureGroupLabel?: string;
  historyGroupLabel?: string;
  boldLabel?: string;
  italicLabel?: string;
  codeLabel?: string;
  headingLabel?: string;
  listLabel?: string;
  orderedListLabel?: string;
  blockquoteLabel?: string;
  undoLabel?: string;
  redoLabel?: string;
  invalid?: boolean;
  className?: string;
};

function RichTextEditor({
  editor,
  label,
  toolbarLabel = 'Formatting',
  formattingGroupLabel = 'Text formatting',
  structureGroupLabel = 'Structure',
  historyGroupLabel = 'History',
  boldLabel = 'Bold',
  italicLabel = 'Italic',
  codeLabel = 'Code',
  headingLabel = 'Heading',
  listLabel = 'Bulleted list',
  orderedListLabel = 'Numbered list',
  blockquoteLabel = 'Blockquote',
  undoLabel = 'Undo',
  redoLabel = 'Redo',
  invalid = false,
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
      'aria-invalid': String(invalid),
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
  }, [editor, id, invalid]);

  const state = useEditorState({
    editor,
    selector: ({ editor: current }) => ({
      bold: current?.isActive('bold') ?? false,
      italic: current?.isActive('italic') ?? false,
      code: current?.isActive('code') ?? false,
      heading: current?.isActive('heading', { level: 2 }) ?? false,
      bulletList: current?.isActive('bulletList') ?? false,
      orderedList: current?.isActive('orderedList') ?? false,
      blockquote: current?.isActive('blockquote') ?? false,
      canUndo: current?.can().undo() ?? false,
      canRedo: current?.can().redo() ?? false,
      editable: current?.isEditable ?? false,
    }),
  });

  const editable = state?.editable ?? false;

  return (
    <div data-slot="rich-text-editor" className={cn('grid w-full gap-1.5', className)}>
      {/* biome-ignore lint/a11y/useKeyWithClickEvents lint/a11y/noStaticElementInteractions: the labelled textbox itself is keyboard focusable. */}
      <span id={id} className={cn(typeScale.label, 'font-medium')} onClick={() => editor?.commands.focus()}>
        {label}
      </span>
      <div
        data-invalid={invalid || undefined}
        data-disabled={!editable || undefined}
        className={cn(
          'overflow-hidden rounded-md border border-input bg-transparent shadow-xs',
          'transition-[border-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
          'has-[.tiptap:focus-visible]:outline-2 has-[.tiptap:focus-visible]:-outline-offset-1 has-[.tiptap:focus-visible]:outline-ring',
          'data-invalid:border-destructive has-[.tiptap:focus-visible]:data-invalid:outline-destructive',
          'data-disabled:opacity-60',
        )}
      >
        <Toolbar
          aria-label={toolbarLabel}
          variant="ghost"
          size="sm"
          className="w-full rounded-none border-b border-border bg-muted/40 px-2 py-1.5"
        >
          <ToolbarGroup aria-label={formattingGroupLabel}>
            <ToolbarButton
              type="button"
              disabled={!editable}
              aria-label={boldLabel}
              aria-pressed={state?.bold}
              onClick={() => editor?.chain().focus().toggleBold().run()}
              className="px-0"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8" />
              </svg>
            </ToolbarButton>
            <ToolbarButton
              type="button"
              disabled={!editable}
              aria-label={italicLabel}
              aria-pressed={state?.italic}
              onClick={() => editor?.chain().focus().toggleItalic().run()}
              className="px-0"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="19" x2="10" y1="4" y2="4" />
                <line x1="14" x2="5" y1="20" y2="20" />
                <line x1="15" x2="9" y1="4" y2="20" />
              </svg>
            </ToolbarButton>
            <ToolbarButton
              type="button"
              disabled={!editable}
              aria-label={codeLabel}
              aria-pressed={state?.code}
              onClick={() => editor?.chain().focus().toggleCode().run()}
              className="px-0"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
            </ToolbarButton>
          </ToolbarGroup>
          <ToolbarSeparator />
          <ToolbarGroup aria-label={structureGroupLabel}>
            <ToolbarButton
              type="button"
              disabled={!editable}
              aria-label={headingLabel}
              aria-pressed={state?.heading}
              onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}
              className="px-0"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 12h8" />
                <path d="M4 18V6" />
                <path d="M12 18V6" />
                <path d="M21 18h-4c0-4 4-3 4-6 0-1.5-2-2.5-4-1" />
              </svg>
            </ToolbarButton>
            <ToolbarButton
              type="button"
              disabled={!editable}
              aria-label={listLabel}
              aria-pressed={state?.bulletList}
              onClick={() => editor?.chain().focus().toggleBulletList().run()}
              className="px-0"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 12h.01" />
                <path d="M3 18h.01" />
                <path d="M3 6h.01" />
                <path d="M8 12h13" />
                <path d="M8 18h13" />
                <path d="M8 6h13" />
              </svg>
            </ToolbarButton>
            <ToolbarButton
              type="button"
              disabled={!editable}
              aria-label={orderedListLabel}
              aria-pressed={state?.orderedList}
              onClick={() => editor?.chain().focus().toggleOrderedList().run()}
              className="px-0"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M10 12h11" />
                <path d="M10 18h11" />
                <path d="M10 6h11" />
                <path d="M4 10h2" />
                <path d="M4 6h1v4" />
                <path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1" />
              </svg>
            </ToolbarButton>
            <ToolbarButton
              type="button"
              disabled={!editable}
              aria-label={blockquoteLabel}
              aria-pressed={state?.blockquote}
              onClick={() => editor?.chain().focus().toggleBlockquote().run()}
              className="px-0"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M17 6H3" />
                <path d="M21 12H8" />
                <path d="M21 18H8" />
                <path d="M3 12v6" />
              </svg>
            </ToolbarButton>
          </ToolbarGroup>
          <ToolbarSeparator />
          <ToolbarGroup aria-label={historyGroupLabel}>
            <ToolbarButton
              type="button"
              disabled={!editable || !state?.canUndo}
              aria-label={undoLabel}
              onClick={() => editor?.chain().focus().undo().run()}
              className="px-0"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 7v6h6" />
                <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" />
              </svg>
            </ToolbarButton>
            <ToolbarButton
              type="button"
              disabled={!editable || !state?.canRedo}
              aria-label={redoLabel}
              onClick={() => editor?.chain().focus().redo().run()}
              className="px-0"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 7v6h-6" />
                <path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7" />
              </svg>
            </ToolbarButton>
          </ToolbarGroup>
        </Toolbar>
        <EditorContent
          editor={editor}
          className={cn(
            typeScale.bodySmall,
            '[&_.tiptap]:min-h-32 [&_.tiptap]:p-3 [&_.tiptap]:outline-hidden',
            '[&_.tiptap_p+p]:mt-2 [&_.tiptap_h2]:mt-3 [&_.tiptap_h2]:mb-1.5 [&_.tiptap_h2]:text-base [&_.tiptap_h2]:font-semibold',
            '[&_.tiptap_ul]:my-2 [&_.tiptap_ul]:list-disc [&_.tiptap_ul]:ps-5',
            '[&_.tiptap_ol]:my-2 [&_.tiptap_ol]:list-decimal [&_.tiptap_ol]:ps-5',
            '[&_.tiptap_blockquote]:my-2 [&_.tiptap_blockquote]:border-s-2 [&_.tiptap_blockquote]:border-border [&_.tiptap_blockquote]:ps-3 [&_.tiptap_blockquote]:text-muted-foreground',
            '[&_.tiptap_code]:rounded-sm [&_.tiptap_code]:bg-muted [&_.tiptap_code]:px-1 [&_.tiptap_code]:py-0.5 [&_.tiptap_code]:font-mono [&_.tiptap_code]:text-xs',
          )}
        />
      </div>
    </div>
  );
}

export { RichTextEditor, type RichTextEditorProps };
