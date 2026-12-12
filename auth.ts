import NextAuth from 'next-auth';
import { PrismaAdapter } from '@auth/prisma-adapter';
import { db } from '@/lib/db';
import authConfig from '@/auth.config';
import { dbGetUserById } from '@/data/dbUsers';

export const {
  handlers: { GET, POST },
  auth,
  signIn,
  signOut,
  unstable_update,
} = NextAuth({
  pages: {
    signIn: '/auth/login',
    error: '/auth/error',
  },
  callbacks: {
    async signIn({ user }) {
      const existingUser = user.id
        ? await dbGetUserById(parseInt(user.id))
        : null;
      if (!existingUser) return false;
      return true;
    },
    async session({ token, session }) {
      if (token.sub && session.user) session.user.id = token.sub;
      return session;
    },
    async jwt({ token, trigger, session }) {
      if (trigger === 'update' && session) {
        const { name, email, image } = session;
        if (name) token.name = name;
        if (email) token.email = email;
        if (image) token.picture = image;
      }
      return token;
    },
  },
  trustHost: true,
  adapter: PrismaAdapter(db),
  session: {
    strategy: 'jwt',
    maxAge: 2 * 60 * 60, // 2 hours
  },
  ...authConfig,
});
