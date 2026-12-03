import { dbConnect } from "@/lib/dbConnect"
import UserModel from "@/models/user";
import bcrypt from "bcryptjs";
import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials"

// from next-auth documentation in configuration/credentials
export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                identifier: { label: "Username or email", type: "text", placeholder: "jsmith" },
                password: { label: "Password", type: "password" }
            },

            async authorize(credentials: any): Promise<any> {
                await dbConnect();
                try {
                    const identifier = credentials?.identifier?.trim();
                    if (!identifier || !credentials?.password) return null;

                    const user = await UserModel.findOne({
                        $or: [
                            { email: identifier.toLowerCase() },
                            { username: identifier },
                        ]
                    })
                    if (!user || !user.isVerified) return null;

                    const isPasswordCorrect = await bcrypt.compare(credentials.password, user.password)
                    if (!isPasswordCorrect) return null;

                    return {
                        id: user._id.toString(),
                        _id: user._id.toString(),
                        username: user.username,
                        email: user.email,
                        isVerified: user.isVerified,
                        isAcceptingMessages: user.isAcceptingMessage,
                    };

                } catch (err) {
                    console.error("Credentials authorization failed", err);
                    return null;
                }
            }
        })
    ],

    callbacks: {
        async jwt({ token, user, }) {
            // `user` is only provided on the initial sign-in. Keep the values
            // already stored in the JWT on later session refreshes.
            if (user) {
                token._id = user._id?.toString();
                token.username = user.username;
                token.isVerified = user.isVerified;
                token.isAcceptingMessages = user.isAcceptingMessages;
            }
            return token
        },
        async session({ session, token }) {
            if (token) {
                session.user._id = token._id;
                session.user.username = token.username;
                session.user.isVerified = token.isVerified;
                session.user.isAcceptingMessages = token.isAcceptingMessages;
            }
            return session
        },
    },

    pages: {
        signIn: "/sign-in",
    },

    session: {
        strategy: "jwt"
    },
    
    secret: process.env.NEXTAUTH_SECRET,
}
