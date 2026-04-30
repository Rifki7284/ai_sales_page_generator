import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;
    const token = (await cookies()).get("auth_token")?.value;

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_LARAVEL_API_URL}/pages/${id}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      },
    );

    // Cek apakah response punya body (204 No Content tidak punya)
    const text = await response.text();
    const data = text ? JSON.parse(text) : null;

    if (!response.ok) {
      return NextResponse.json(
        // ✓ kirim string, bukan object Response
        { message: data?.message || "Gagal menghapus data" },
        { status: response.status },
      );
    }

    return NextResponse.json({
      message: "Success delete data",
      data: data,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      // ✓ kirim string, bukan object Error
      {
        message:
          error instanceof Error ? error.message : "Internal server error",
      },
      { status: 500 },
    );
  }
}
