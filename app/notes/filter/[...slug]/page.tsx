import type { Metadata } from "next";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { fetchNotes } from "@/lib/api/fetchNotes";
import NotesClient from "./Notes.client";

const INITIAL_PAGE = 1;
const PER_PAGE = 12;
const BASE_URL = "https://notehub.com";

interface NotesFilterPageProps {
  params: Promise<{ slug?: string[] }>;
}

export async function generateMetadata({
  params,
}: NotesFilterPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tagLabel = !slug || slug[0] === "all" ? "All notes" : slug[0];
  const tagSlug = !slug || slug[0] === "all" ? "all" : slug[0];

  const title = `${tagLabel} | NoteHub`;
  const description = `Browse notes filtered by "${tagLabel}" on NoteHub.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `${BASE_URL}/notes/filter/${tagSlug}`,
      images: [
        {
          url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
          width: 1200,
          height: 630,
          alt: "NoteHub application preview",
        },
      ],
    },
  };
}

export default async function NotesFilterPage({
  params,
}: NotesFilterPageProps) {
  const { slug } = await params;
  // "all" (або відсутній slug) означає без фільтра — тег у запит не передаємо
  const tag = !slug || slug[0] === "all" ? undefined : slug[0];

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["notes", INITIAL_PAGE, "", tag ?? "all"],
    queryFn: () =>
      fetchNotes({ page: INITIAL_PAGE, perPage: PER_PAGE, search: "", tag }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient tag={tag} />
    </HydrationBoundary>
  );
}
