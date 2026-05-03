"use server";
import { cookies } from "next/headers";

export async function signupAction(formData: FormData) {
  try {
    const payload = {
      name: formData.get("name"),
      username: formData.get("username"),
      email: formData.get("email"),
      password: formData.get("password"),
    };

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    const data = await res.json();

    if (!res.ok) return { success: false, message: data.message };

    (await cookies()).set("token", data.token, {
      httpOnly: true,
      secure: true,
      path: "/",
    });

    return { success: true, data };
  } catch {
    return { success: false, message: "Signup failed" };
  }
}