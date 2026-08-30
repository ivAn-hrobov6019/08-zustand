import { api } from "./axiosInstance";
import type { Note } from "@/types/note";

export interface FetchNotesParams {
  page?: number;
  perPage?: number;
  search?: string;
  tag?: string;
}

// Форма відповіді API для списку нотаток — це не сутність нотатки,
// тому тип живе тут, а не в types/note.ts
export interface NoteListResponse {
  notes: Note[];
  totalPages: number;
}

export const fetchNotes = async ({
  page = 1,
  perPage = 12,
  search = "",
  tag,
}: FetchNotesParams): Promise<NoteListResponse> => {
  const params: Record<string, string | number> = { page, perPage };

  if (search.trim() !== "") {
    params.search = search.trim();
  }

  // бекенд не очікує тег "all" — його взагалі не передаємо в запиті
  if (tag) {
    params.tag = tag;
  }

  const { data } = await api.get<NoteListResponse>("/notes", { params });
  return data;
};
