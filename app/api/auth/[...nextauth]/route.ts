import NextAuth, { NextAuthOptions } from "next-auth";
import GithubProvider from "next-auth/providers/github";

export const authOptions: NextAuthOptions = {
  // ✅ Configure one or more authentication providers
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID ?? "",
      clientSecret: process.env.GITHUB_SECRET ?? "",
    }),
  ],
};

// ✅ Create the NextAuth handler
const handler = NextAuth(authOptions);

// ✅ Export handlers for both GET and POST methods
export { handler as GET, handler as POST };
