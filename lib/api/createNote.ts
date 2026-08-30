import { api } from "./axiosInstance";
import type { CreateNotePayload, Note } from "@/types/note";

export const createNote = async (payload: CreateNotePayload): Promise<Note> => {
  const { data } = await api.post<Note>("/notes", payload);
  return data;
};
