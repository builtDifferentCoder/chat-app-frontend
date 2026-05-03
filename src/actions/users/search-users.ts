"use server";
import { cookies } from "next/headers";
export async function searchUsersAction(query: string) {
  try {
    const token = (await cookies()).get("token")?.value;

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/users?search=${query}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await res.json();

    return { success: true, data };
  } catch {
    return { success: false };
  }
}