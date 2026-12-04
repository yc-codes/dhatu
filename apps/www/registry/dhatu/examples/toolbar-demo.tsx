import { Copy, Download, Printer, Send } from 'lucide-react';
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarLink, ToolbarSeparator } from '@/registry/dhatu/ui/toolbar';

export default function ToolbarDemo() {
  return (
    <Toolbar aria-label="Invoice actions">
      <ToolbarGroup aria-label="Share">
        <ToolbarButton>
          <Send />
          Send
        </ToolbarButton>
        <ToolbarButton>
          <Download />
          Download
        </ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup aria-label="Copy and print">
        <ToolbarButton aria-label="Duplicate invoice">
          <Copy />
        </ToolbarButton>
        <ToolbarButton aria-label="Print invoice" disabled>
          <Printer />
        </ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarLink href="/invoices/history">History</ToolbarLink>
    </Toolbar>
  );
}
