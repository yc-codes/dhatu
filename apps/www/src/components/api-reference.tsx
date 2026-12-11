'use client';

import { useDocsContent } from '@/components/docs-content';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/dhatu/ui/table';

function InlineCode({ text }: { text: string }) {
  return text.split(/(`[^`]+`)/).map((piece, index) =>
    piece.startsWith('`') ? (
      // biome-ignore lint/suspicious/noArrayIndexKey: the pieces of one static sentence never reorder.
      <code key={index}>{piece.slice(1, -1)}</code>
    ) : (
      piece
    ),
  );
}

/**
 * Per-part props tables for a registry component, generated from its types by scripts/build-api.ts. The data is
 * looked up at build time by the docs page, so the reference JSON isn't shipped to the browser.
 */
export function ApiReference({ name }: { name: string }) {
  const data = useDocsContent().api[name];
  if (!data) throw new Error(`No API reference for "${name}" on this page.`);
  const { parts, plain } = data;
  return (
    <>
      {parts
        .filter((part) => part.props.length > 0)
        .map((part) => (
          <section key={part.name} aria-label={`${part.name} props`}>
            <h4>
              <code>{part.name}</code>
            </h4>
            <TableContainer aria-label={`${part.name} props table`} className="shell-table not-prose">
              <Table>
                <TableHeader className="border-0 bg-transparent">
                  <TableRow>
                    <TableHead scope="col">Prop</TableHead>
                    <TableHead scope="col">Type and behaviour</TableHead>
                    <TableHead scope="col">Default</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="divide-y-0">
                  {part.props.map((prop) => (
                    <TableRow key={prop.name} className="align-top">
                      <TableHead scope="row">
                        <code>{prop.name}</code>
                        {prop.required && <span className="block font-normal">Required</span>}
                      </TableHead>
                      <TableCell className="min-w-48">
                        <code className="wrap-anywhere text-primary">{prop.type}</code>
                        {prop.description && (
                          <p className="mt-1 text-muted-foreground">
                            <InlineCode text={prop.description} />
                          </p>
                        )}
                      </TableCell>
                      <TableCell className="whitespace-nowrap">
                        <code>{prop.default ?? '—'}</code>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </section>
        ))}
      {plain && (
        <p>
          <InlineCode text={plain} />
        </p>
      )}
    </>
  );
}
