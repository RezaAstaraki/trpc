import NextAuth, { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";

const authOptions: NextAuthConfig = {
  providers: [
    Credentials({
      credentials: {
        username: { label: "Username" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        console.log({ credentials });
        // const response = await fetch(request)
        // if (!response.ok) return null
        // return (await response.json()) ?? null

        return null;
      },
    }),
  ],
};

export const { auth, handlers, signIn, signOut } = NextAuth(authOptions);
