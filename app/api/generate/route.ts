import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  try {
    const token = (await cookies()).get("auth_token")?.value;
    const body = await req.json();
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_LARAVEL_API_URL}/pages/generate`,
      {
        method: "POST",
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

    return NextResponse.json({ message: "Success generate data", data: data });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ message: error }, { status: 500 });
  }
}
