import { api } from "./axiosInstance";
import type { Note } from "@/types/note";

export const deleteNote = async (id: string): Promise<Note> => {
  const { data } = await api.delete<Note>(`/notes/${id}`);
  return data;
};
