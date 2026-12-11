import { ChevronDown } from 'lucide-react';
import { Children, isValidElement, type ReactNode } from 'react';
import { RevealDetails } from '@/components/reveal-details';

/**
 * Collapses a page's API section. It wraps the `## API` heading and everything under it; the
 * heading becomes the summary, so it keeps its anchor and its place in the table of contents.
 * The summary is one full-width row that says what is inside and what a click will do.
 */
export function ApiSection({ children }: { children: ReactNode }) {
  const [first, ...rest] = Children.toArray(children);
  const heading = isValidElement<{ id?: string; children?: ReactNode }>(first) && first.props.id ? first.props : null;
  return (
    <RevealDetails className="shell-api">
      <summary>
        <span className="shell-api-heading">
          <h2 id={heading?.id ?? 'api'}>{heading?.children ?? 'API'}</h2>
          <span className="shell-api-hint">Props and styling hooks</span>
        </span>
        <span className="shell-api-toggle">
          <span className="shell-api-show">Show</span>
          <span className="shell-api-hide">Hide</span>
          <ChevronDown size={16} aria-hidden="true" />
        </span>
      </summary>
      <div className="shell-api-body">{heading ? rest : children}</div>
    </RevealDetails>
  );
}
