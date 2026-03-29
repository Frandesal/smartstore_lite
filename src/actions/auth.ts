"use server";

import { cookies } from "next/headers";
import { getSettings } from "@/actions/settings";

export async function loginAction(pin: string) {
  if (!pin || !/^\d+$/.test(pin)) {
    return { success: false, error: "Invalid PIN format." };
  }

  const settings = await getSettings();

  if (pin === settings.adminPin) {
    const cookieStore = await cookies();
    cookieStore.set("admin_session", "authenticated", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: "/",
    });
    return { success: true };
  }
  return { success: false, error: "Invalid PIN." };
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete("admin_session");
  return { success: true };
}
