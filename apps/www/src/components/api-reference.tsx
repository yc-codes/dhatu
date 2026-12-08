import { TypeTable } from 'fumadocs-ui/components/type-table';
import { apiParts, plainParts } from '@/lib/api-reference';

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

/** Per-part props tables for a registry component, generated from its types by scripts/build-api.ts. */
export function ApiReference({ name }: { name: string }) {
  const parts = apiParts(name);
  const plain = plainParts(name);
  return (
    <>
      {parts
        .filter((part) => part.props.length > 0)
        .map((part) => (
          <section key={part.name} aria-label={`${part.name} props`}>
            <h4>
              <code>{part.name}</code>
            </h4>
            <TypeTable
              type={Object.fromEntries(
                part.props.map((prop) => [
                  prop.name,
                  {
                    type: prop.type,
                    default: prop.default,
                    required: prop.required,
                    description: prop.description ? <InlineCode text={prop.description} /> : undefined,
                  },
                ]),
              )}
            />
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
