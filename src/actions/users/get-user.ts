"use server";

import { cookies } from "next/headers";

export async function getUserAction(userId: string) {
  try {
    const token = (await cookies()).get("token")?.value;

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/users/${userId}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      }
    );

    const data = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: data.message || "Failed to fetch user",
      };
    }

    return {
      success: true,
      data,
    };
  } catch {
    return {
      success: false,
      message: "Failed to fetch user",
    };
  }
}
