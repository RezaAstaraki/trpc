"use client";

import { loginCredential } from "@/actions";
import { FormEvent, FormEventHandler } from "react";

type Props = {};

export default function LoginForm({}: Props) {
  const onsubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    // Turn FormData into a plain object
    // const data = Object.fromEntries(formData.entries());

    loginCredential(formData); // Pass object to your action
  };

  return (
    <form onSubmit={onsubmit}>
      LoginForm
      <input type="email" name="email" placeholder="email" id="" />
      <input type="password" name="password" placeholder="pass" id="" />
      <button>login</button>
    </form>
  );
}
