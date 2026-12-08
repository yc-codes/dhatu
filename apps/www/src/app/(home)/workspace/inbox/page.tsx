import Screen from '@/components/workspace/inbox';

export const metadata = { title: 'Inbox' };

export default async function Page({ searchParams }: { searchParams: Promise<{ thread?: string }> }) {
  const { thread } = await searchParams;
  return <Screen initial={thread} />;
}
