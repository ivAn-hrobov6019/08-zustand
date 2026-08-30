import { api } from "./axiosInstance";
import type { Note } from "@/types/note";

export const fetchNoteById = async (id: string): Promise<Note> => {
  const { data } = await api.get<Note>(`/notes/${id}`);
  return data;
};
