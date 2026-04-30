import { getPages } from "@/app/features/preview/services/pagesService";
import { HistoryClient } from "@/components/organism/HistoryClient";
export default async function Page() {
  const data = await getPages();
  return <HistoryClient initialData={data} />;
}
