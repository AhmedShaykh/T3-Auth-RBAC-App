import { getTwoFactorConfirmationByUserId } from "@/lib/two-factor-confirmation";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { getAccountByUserId } from "@/lib/account";
import { UserRole } from "@prisma/client";
import { getUserById } from "@/lib/user";
import authConfig from "./auth.config";
import NextAuth from "next-auth";
import { db } from "@/lib/db";

export const {
    handlers: { GET, POST },
    auth,
    signIn,
    signOut
} = NextAuth({
    adapter: PrismaAdapter(db),
    session: { strategy: "jwt" },
    pages: {
        signIn: "/auth/login",
        error: "/auth/error"
    },
    events: {
        async linkAccount({ user }) {

            await db.user.update({
                where: { id: user.id },
                data: { emailVerified: new Date() }
            });

        }
    },
    callbacks: {
        async signIn({ user, account }) {

            if (account?.provider !== "credentials") return true;

            const existingUser = await getUserById(user.id as string);

            if (!existingUser?.emailVerified) return false;

            if (existingUser.isTwoFactorEnabled) {

                const twoFactorConfirmation = await getTwoFactorConfirmationByUserId(existingUser.id);

                if (!twoFactorConfirmation) return false;

                await db.twoFactorConfirmation.delete({
                    where: { id: twoFactorConfirmation.id }
                });

            }

            return true;

        },
        async session({ token, session }) {

            if (token.sub && session.user) {

                session.user.id = token.sub;

            }

            if (token.role && session.user) {

                session.user.role = token.role as UserRole;

            }

            if (session.user) {

                session.user.name = token.name as string;

                session.user.email = token.email as string;

                session.user.isOAuth = token.isOAuth as boolean;

                session.user.isTwoFactorEnabled = token.isTwoFactorEnabled as boolean;

            }

            return session;

        },
        async jwt({ token }) {

            if (!token.sub) return token;

            const existingUser = await getUserById(token.sub);

            if (!existingUser) return token;

            const existingAccount = await getAccountByUserId(existingUser.id);

            token.isOAuth = !!existingAccount;

            token.name = existingUser.name;

            token.email = existingUser.email;

            token.role = existingUser.role;

            token.isTwoFactorEnabled = existingUser.isTwoFactorEnabled;

            return token;

        }
    },
    ...authConfig
});