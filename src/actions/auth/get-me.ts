"use server";
import {cookies} from "next/headers"

export async function getMeAction() {
  try {
    const token = (await cookies()).get("token")?.value;

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    const data = await res.json();

    return { success: res.ok, data };
  } catch {
    return { success: false };
  }
}