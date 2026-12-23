import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, name } = body;

    // Fake mock registration success
    return NextResponse.json(
      { 
        message: "User registered successfully!", 
        user: { id: "mock-user-123", email, name } 
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ error: "Failed to register" }, { status: 500 });
  }
}