"use server";

import { signIn } from "@/auth/authConfig";

export async function loginCredential(data: FormData) {
  const res = await signIn("credentials", { redirect: false });
  console.log({ res });
}
