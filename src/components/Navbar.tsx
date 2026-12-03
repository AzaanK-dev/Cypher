// "use client"
// import { signOut, useSession } from "next-auth/react"
// import { User } from "next-auth"
// import Link from "next/link"
// import { Button } from "./ui/button"

// export const Navbar = () => {
//     const {data:session} = useSession()
//     const user: User = session?.user as User

//     return (
//         <div>
//             <Link href="/">Cypher</Link>
//             {session ? (
//                 <div>
//                     <div>Welcome, {user?.username || user?.email}!</div>
//                     <Button onClick={() => signOut()}>Logout</Button>
//                 </div>
//             ):(
//                 <Link href="/sign-in">Login</Link>
//             )}
//         </div>
//     )
// }





"use client"
import { signOut, useSession } from "next-auth/react"
import { User } from "next-auth"
import Link from "next/link"
import { LogIn, LogOut, Sparkles } from "lucide-react"
import { Button } from "./ui/button"

export const Navbar = () => {
    const {data:session} = useSession()
    const user: User = session?.user as User

    return (
        <nav className="sticky top-0 z-40 w-full border-b border-[#B8B8FF]/40 bg-[#F8F7FF]/80 backdrop-blur-xl">
            <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">

                {/* Logo */}
                <Link href="/" className="group flex items-center gap-2.5">
                    <span className="flex h-9 w-9 rotate-6 items-center justify-center rounded-xl bg-[#9381FF] shadow-lg shadow-[#9381FF]/30 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                        <Sparkles className="h-4 w-4 text-white" />
                    </span>
                    <span className="text-xl font-extrabold tracking-tight text-[#2c2350]">
                        Cypher<span className="text-[#9381FF]">.</span>
                    </span>
                </Link>

                {session ? (
                    <div className="flex items-center gap-3">
                        <div className="hidden max-w-[16rem] items-center gap-2 truncate rounded-full border border-[#FFD8BE] bg-[#FFEEDD] px-4 py-2 text-sm font-semibold text-[#2c2350] sm:flex">
                            <span className="relative flex h-2.5 w-2.5 shrink-0">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#9381FF] opacity-60" />
                                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#9381FF]" />
                            </span>
                            <span className="truncate">Welcome, {user?.username || user?.email}!</span>
                        </div>
                        <Button
                            onClick={() => signOut()}
                            className="h-10 rounded-full bg-[#2c2350] px-5 font-bold text-white shadow-lg shadow-[#2c2350]/20 transition-all hover:scale-[1.03] hover:bg-[#9381FF] active:scale-[0.98]"
                        >
                            <LogOut className="mr-2 h-4 w-4" />
                            Logout
                        </Button>
                    </div>
                ):(
                    <Link
                        href="/sign-in"
                        className="inline-flex h-10 items-center rounded-full bg-[#9381FF] px-5 text-sm font-bold text-white shadow-lg shadow-[#9381FF]/30 transition-all hover:scale-[1.03] hover:bg-[#8170f0] active:scale-[0.98]"
                    >
                        <LogIn className="mr-2 h-4 w-4" />
                        Login
                    </Link>
                )}
            </div>
        </nav>
    )
}