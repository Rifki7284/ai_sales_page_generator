import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;

  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  if (!token) {
    return NextResponse.json(
      { error: "Unauthorized - no token" },
      { status: 401 },
    );
  }

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_LARAVEL_API_URL}/pages/${id}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    },
  );

  // 🔥 IMPORTANT: jangan langsung parse JSON
  const contentType = response.headers.get("content-type");

  let data: any = null;

  if (contentType?.includes("application/json")) {
    data = await response.json();
  } else {
    const text = await response.text();
    return NextResponse.json(
      {
        error: "Invalid response from server",
        raw: text,
      },
      { status: 500 },
    );
  }

  // ❌ handle Laravel error (404 / 500)
  if (!response.ok) {
    return NextResponse.json(
      {
        error: data?.message || "Failed to fetch data",
      },
      { status: response.status },
    );
  }

  return NextResponse.json({
    message: "Success get data",
    data: data.data,
  });
}
