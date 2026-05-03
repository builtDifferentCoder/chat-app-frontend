"use server";
import { cookies } from "next/headers";

export async function getChatsAction() {
  try {
    const token = (await cookies()).get("token")?.value;

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/chat`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    const data = await res.json();

    return { success: true, data };
  } catch {
    return { success: false };
  }
}