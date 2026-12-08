import { Tabs as TabsPrimitive } from '@base-ui/react/tabs';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

type TabsProps = TabsPrimitive.Root.Props;

function Tabs({ className, ...props }: TabsProps) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      {...props}
      className={cn('flex flex-col gap-3 data-[orientation=vertical]:flex-row', className)}
    />
  );
}

// `variant` is set on the list only. It styles the list and the moving indicator; the tabs
// themselves look the same in both, so a tab never needs to know which list it is in.
const tabsListVariants = cva(
  'relative isolate flex items-center gap-1 data-[orientation=vertical]:w-fit data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch',
  {
    variants: {
      variant: {
        underline: [
          'data-[orientation=horizontal]:w-full data-[orientation=horizontal]:pb-1 data-[orientation=horizontal]:shadow-[inset_0_-1px_0_var(--border)]',
          'data-[orientation=vertical]:pr-1 data-[orientation=vertical]:shadow-[inset_-1px_0_0_var(--border)]',
        ],
        pill: 'w-fit rounded-lg bg-muted p-1',
      },
    },
    defaultVariants: {
      variant: 'underline',
    },
  },
);

const tabsIndicatorVariants = cva(
  'absolute -z-1 transition-[translate] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
  {
    variants: {
      variant: {
        underline: [
          'bg-primary',
          'data-[orientation=horizontal]:bottom-0 data-[orientation=horizontal]:left-0 data-[orientation=horizontal]:h-0.5',
          'data-[orientation=horizontal]:w-(--active-tab-width) data-[orientation=horizontal]:translate-x-(--active-tab-left)',
          'data-[orientation=vertical]:top-0 data-[orientation=vertical]:right-0 data-[orientation=vertical]:w-0.5',
          'data-[orientation=vertical]:h-(--active-tab-height) data-[orientation=vertical]:translate-y-(--active-tab-top)',
        ],
        pill: [
          'top-0 left-0 h-(--active-tab-height) w-(--active-tab-width) rounded-md bg-background shadow-xs',
          'translate-x-(--active-tab-left) translate-y-(--active-tab-top)',
        ],
      },
    },
    defaultVariants: {
      variant: 'underline',
    },
  },
);

type TabsListProps = TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants>;

function TabsList({ className, variant, children, ...props }: TabsListProps) {
  return (
    <TabsPrimitive.List data-slot="tabs-list" {...props} className={cn(tabsListVariants({ variant }), className)}>
      {children}
      <TabsPrimitive.Indicator data-slot="tabs-indicator" className={tabsIndicatorVariants({ variant })} />
    </TabsPrimitive.List>
  );
}

type TabsTabProps = TabsPrimitive.Tab.Props;

function TabsTab({ className, ...props }: TabsTabProps) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-tab"
      {...props}
      className={cn(
        typeScale.label,
        'inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-md px-3 font-medium whitespace-nowrap text-muted-foreground select-none',
        'transition-[color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
        'hover:not-data-disabled:text-foreground data-active:text-foreground',
        'focus-visible:outline-2 focus-visible:outline-ring',
        'data-disabled:cursor-not-allowed data-disabled:opacity-50',
        'data-[orientation=vertical]:justify-start',
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
    />
  );
}

type TabsPanelProps = TabsPrimitive.Panel.Props;

function TabsPanel({ className, ...props }: TabsPanelProps) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-panel"
      {...props}
      className={cn(
        'min-w-0 flex-1 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    />
  );
}

export {
  Tabs,
  TabsList,
  type TabsListProps,
  TabsPanel,
  type TabsPanelProps,
  type TabsProps,
  TabsTab,
  type TabsTabProps,
  tabsListVariants,
};
