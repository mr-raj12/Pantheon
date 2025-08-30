import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";
import bcrypt from "bcryptjs";
import type { Session, User } from "next-auth";
import type { JWT } from "next-auth/jwt";
import { prisma } from '@/lib/prisma';

export const authOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        try {
          const user = await prisma.user.findUnique({
            where: {
              email: credentials.email
            }
          });

          if (!user || !user.password) {
            return null;
          }

          const isValid = await bcrypt.compare(credentials.password, user.password);
          if (!isValid) {
            return null;
          }

          return user;
        } catch (error) {
          console.error('Prisma error:', error);
          return null;
        }
      }
    })
  ],
  callbacks: {
    async session({ session, user, token }: { session: Session; user: User; token: JWT }) {
      if (session?.user) {
        (session.user as { id?: unknown }).id = (user as { id?: unknown })?.id || (token as { id?: unknown })?.id;
        (session.user as { role?: unknown }).role = (user as { role?: unknown })?.role || (token as { role?: unknown })?.role;
        (session.user as { email?: unknown }).email = (user as { email?: unknown })?.email || (token as { email?: unknown })?.email;
        (session.user as { image?: unknown }).image = (user as { image?: unknown })?.image || (token as { image?: unknown })?.image;
        (session.user as { name?: unknown }).name = (user as { name?: unknown })?.name || (token as { name?: unknown })?.name;
      }
      return session;
    },
    async jwt({ token, user }: { token: JWT; user: User }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.email = user.email;
        token.image = user.image;
        token.name = user.name;
      }
      return token;
    }
  },
  pages: {
    signIn: "/auth/signin",
  },
  session: {
    strategy: "jwt" as const,
  },
  secret: process.env.NEXTAUTH_SECRET,
  debug: process.env.NODE_ENV === 'development',
};
