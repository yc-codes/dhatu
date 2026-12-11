import Link from 'fumadocs-core/link';
import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/registry/dhatu/ui/accordion';
import { body, eyebrow, sectionTitle, textLink } from './styles';

const linkClass =
  'underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';

const questions: { id: string; question: string; answer: ReactNode }[] = [
  {
    id: 'what',
    question: 'What is Dhatu?',
    answer:
      'A set of styled React components for application screens: forms, dialogs, tables and the layouts made from them. Each one is a source file you install into your project and own.',
  },
  {
    id: 'shadcn',
    question: 'How is it different from shadcn/ui?',
    answer:
      'It installs with the same CLI and uses the same token names, but the components are built on Base UI and have their own props. Button separates emphasis (variant) from meaning (intent), loading states are built in, and spacing, type and motion are tokens as well as colour.',
  },
  {
    id: 'together',
    question: 'Can I use it alongside shadcn/ui components?',
    answer:
      'Yes. Dhatu components read the theme a shadcn project already has, and the few tokens Dhatu adds install without changing existing colours. A Dhatu component with the same file name as a shadcn one replaces it, so the CLI asks first.',
  },
  {
    id: 'base-ui',
    question: 'How does it relate to Base UI?',
    answer:
      'Base UI supplies the behaviour: focus management, keyboard handling and ARIA. Dhatu supplies the styling, variants and composition on top. Every part still accepts the props of the Base UI part it wraps.',
  },
  {
    id: 'updates',
    question: 'How do I get updates?',
    answer: (
      <>
        There is no package to upgrade. Run the install command for a component again and review the diff before it
        replaces your file. The{' '}
        <Link href="/docs/changelog" className={linkClass}>
          changelog
        </Link>{' '}
        lists what changed.
      </>
    ),
  },
  {
    id: 'not',
    question: 'What does it not do?',
    answer:
      'It is React and Tailwind CSS v4 only. It has no animation library, no data fetching and no form state library. It is early: APIs can still change, and there is no paid support.',
  },
  {
    id: 'licence',
    question: 'What is the licence?',
    answer: 'MIT. Use it in personal and commercial projects.',
  },
];

export function HomeFaq() {
  return (
    <section
      aria-labelledby="home-faq"
      className="grid gap-x-10 gap-y-6 border-t border-border py-8 lg:grid-cols-[1fr_1.4fr]"
    >
      <div className="grid content-start justify-items-start gap-4">
        <p className={eyebrow}>FAQ</p>
        <h2 id="home-faq" className={sectionTitle}>
          Questions, answered.
        </h2>
        <p className={body}>What Dhatu is, where it fits, and what it leaves to you.</p>
        <Link href="/docs" className={textLink}>
          Read the docs <ArrowUpRight size={14} />
        </Link>
      </div>
      <Accordion variant="ghost" size="lg" defaultValue={[questions[0].id]} className="border-y border-border">
        {questions.map(({ id, question, answer }) => (
          <AccordionItem key={id} value={id}>
            <AccordionHeader>
              <AccordionTrigger className="hover:text-primary">{question}</AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel className="max-w-prose text-pretty pe-8">{answer}</AccordionPanel>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
