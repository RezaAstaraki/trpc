"use client";

import { loginCredential } from "@/actions";
import { FormEvent, FormEventHandler } from "react";

type Props = {};

export default function LoginCredentials({}: Props) {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault;
    const t = e.target;
    const formData = new FormData(e.currentTarget);
    loginCredential(formData);
    console.log(t);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-6 p-4 rounded-b-md border "
    >
      <div className="">login</div>
      <input
        className="border p-2 rounded-b-sm"
        type="email"
        name=""
        id=""
        placeholder="email"
      />
      <input
        className="border p-2 rounded-b-sm"
        type="password"
        name=""
        id=""
        placeholder="password"
      />

      <button
        type="submit"
        className="rounded-2xl px-2 py-3 text-2xl font-semibold  bg-amber-200 text-black"
      >
        login
      </button>
    </form>
  );
}
