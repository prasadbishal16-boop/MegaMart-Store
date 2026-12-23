import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Email validation simulate karte hain
    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
    }

    // Har login attempt ko mock token ke sath succeed karwate hain
    return NextResponse.json(
      {
        message: "Login successful!",
        user: {
          id: "mock-user-123",
          email: email,
          name: "Bishal Prasad", // Tumhara pyaara naam
        },
        token: "mock-jwt-token-xyz-987"
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json({ error: "Failed to login" }, { status: 500 });
  }
}