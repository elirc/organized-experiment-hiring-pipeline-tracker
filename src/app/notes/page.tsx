import { NotesScreen } from "@/features/notes/components/notes-screen";
import { getNotesPageData } from "@/features/notes/server/get-notes-page-data";

export default async function NotesPage() {
  const data = await getNotesPageData();

  return <NotesScreen {...data} />;
}
