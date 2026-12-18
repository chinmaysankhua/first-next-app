
import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";

export const { handlers, auth, signIn, signOut } = NextAuth({

     secret: process.env.AUTH_SECRET,
  providers: [
    Google,

    Credentials({
      credentials: {
        username: {
          label: "Username or Email",
          type: "text",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },

      async authorize(credentials) {
        const username = credentials?.username;
        const password = credentials?.password;

        const validUsername =
          username === process.env.DEMO_USERNAME ||
          username === process.env.DEMO_EMAIL;

        const validPassword =
          password === process.env.DEMO_PASSWORD;

        if (validUsername && validPassword) {
          return {
            id: "1",
            name: "Chinmay",
            email: process.env.DEMO_EMAIL,
          };
        }

        return null;
      },
    }),
  ],

  session: {
    strategy: "jwt",
  },

  pages: {
    signIn: "/login",
  },
});
