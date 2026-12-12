
import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      return NextResponse.json(
        { message: "Invalid login details." },
        { status: 400 }
      );
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error || !data.user || !data.session) {
      return NextResponse.json(
        { message: "Incorrect email or password." },
        { status: 401 }
      );
    }

    if (data.user.app_metadata?.role !== "admin") {
      await supabase.auth.signOut();

      return NextResponse.json(
        { message: "You are not an admin." },
        { status: 403 }
      );
    }

    const response = NextResponse.json({
      message: "Login successful.",
    });

    response.cookies.set(
      "fizzora_access_token",
      data.session.access_token,
      {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: data.session.expires_in,
      }
    );

    response.cookies.set(
      "fizzora_refresh_token",
      data.session.refresh_token,
      {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      }
    );

    return response;
  } catch {
    return NextResponse.json(
      { message: "Login failed." },
      { status: 500 }
    );
  }
}
