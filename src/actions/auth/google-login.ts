"use server";
import {cookies} from "next/headers"

export async function googleLoginAction(token: string) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/auth/google`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      }
    );

    const data = await res.json();

    if (!res.ok) return { success: false, message: data.message };

    (await cookies()).set("token", data.token, {
      httpOnly: true,
      secure: true,
      path: "/",
    });

    return { success: true, data };
  } catch {
    return { success: false, message: "Google login failed" };
  }
}