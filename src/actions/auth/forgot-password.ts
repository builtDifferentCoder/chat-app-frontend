"use server";

export async function forgotPasswordAction(formData: FormData) {
  try {
    const email = formData.get("email");

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/auth/forgot-password`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      }
    );

    const data = await res.json();

    return { success: res.ok, message: data.message };
  } catch {
    return { success: false, message: "Request failed" };
  }
}