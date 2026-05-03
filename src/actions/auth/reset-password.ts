"use server";

export async function resetPasswordAction(formData: FormData) {
  try {
    const payload = {
      token: formData.get("token"),
      password: formData.get("password"),
    };

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/auth/reset-password`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );

    const data = await res.json();

    return { success: res.ok, message: data.message };
  } catch {
    return { success: false, message: "Reset failed" };
  }
}