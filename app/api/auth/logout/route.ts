import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;
    if (token) {
      await fetch(`${process.env.NEXT_PUBLIC_LARAVEL_API_URL}/auth/logout`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });
    }
    cookieStore.delete("auth_token");

    return NextResponse.json({ message: "Logout berhasil" });
  } catch (error) {
    return NextResponse.json(
      { message: "Terjadi kesalahan saat logout" },
      { status: 500 },
    );
  }
}
