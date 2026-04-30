import { cookies } from "next/headers";
import { SalesPageResponse } from "../types/salesPageResponse";

export async function getPreview(id: string): Promise<SalesPageResponse> {
  const cookieStore = await cookies();
  const allCookies = cookieStore.toString();

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/preview/${id}`,
    {
      headers: {
        Cookie: allCookies,
      },
      cache: "no-store",
    },
  );

  return res.json();
}
export async function getPages() {
  const cookieStore = await cookies();
  const allCookies = cookieStore.toString();
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/projects`, {
    headers: {
      Cookie: allCookies,
    },
    cache: "no-store",
  });

  return res.json();
}
