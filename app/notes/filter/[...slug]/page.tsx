import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from '@tanstack/react-query';

import { fetchNotes } from '@/lib/api';
import NotesClient from './Notes.client';
import { notFound } from 'next/navigation';
import { tags } from '@/types/note';

type Props = {
  params: Promise<{
    slug?: string[];
  }>;
  searchParams: Promise<{
    search?: string;
    page?: string;
  }>;
};

const NotesPage = async ({ params, searchParams }: Props) => {
  const { slug } = await params;
  const { search, page } = await searchParams;

  const currentSearch = search ?? '';
  const currentPage = Number(page ?? 1);

  const tag = slug?.[0] === 'all' ? undefined : slug?.[0];

  if (tag && !tags.includes(tag)) {
    notFound();
  }

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ['notes', currentSearch, currentPage, tag],
    queryFn: () => fetchNotes(currentSearch, currentPage, tag),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient
        initialSearch={currentSearch}
        initialPage={currentPage}
        initialTag={tag}
      />
    </HydrationBoundary>
  );
};

export default NotesPage;
