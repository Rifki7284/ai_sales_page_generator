import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const page = searchParams.get("page") || "1"; // Ambil query page

  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  if (!token)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_LARAVEL_API_URL}/pages?page=${page}`, // Teruskan page ke Laravel
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    },
  );

  const data = await response.json();

  if (!response.ok) {
    return NextResponse.json(
      { error: data?.message || "Failed" },
      { status: response.status },
    );
  }
  return NextResponse.json(data);
}
