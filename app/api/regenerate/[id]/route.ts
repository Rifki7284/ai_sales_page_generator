import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function PUT(
  req: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;

    const token = (await cookies()).get("auth_token")?.value;
    const body = await req.json();
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_LARAVEL_API_URL}/pages/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { message: response },
        { status: response.status },
      );
    }

    return NextResponse.json({
      message: "Success regenerate data",
      data: data,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ message: error }, { status: 500 });
  }
}
