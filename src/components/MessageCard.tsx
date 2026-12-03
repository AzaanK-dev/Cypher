// "use client"
// import { Button } from "@/components/ui/button"
// import {
//     Card,
//     CardDescription,
//     CardHeader,
//     CardTitle,
// } from "@/components/ui/card"

// import {
//   AlertDialog,
//   AlertDialogAction,
//   AlertDialogCancel,
//   AlertDialogContent,
//   AlertDialogDescription,
//   AlertDialogFooter,
//   AlertDialogHeader,
//   AlertDialogTitle,
//   AlertDialogTrigger,
// } from "@/components/ui/alert-dialog"
// import { X } from "lucide-react"
// import { toast } from "@/components/ui/toast"
// import type { ApiResponse } from "@/types/ApiResponse"
// import type { Message } from "@/types/message"
// import axios from "axios"

// type MessageCardProps = {
//     message: Message;
//     onMessageDelete: (messageId: string) => void;
// }

// export const MessageCard = ({ message, onMessageDelete}: MessageCardProps) => {
//     const handleConfirmDelete = async () => {
//         try {
//             const response = await axios.delete<ApiResponse>(`/api/delete-message/${message._id}`)
//             toast.add({
//                 title: response.data.message,
//                 description: "The message was removed.",
//                 type: "success",
//             })
//             onMessageDelete(message._id)
//         } catch {
//             toast.add({
//                 title: "Could not delete message",
//                 description: "Please try again.",
//                 type: "error",
//             })
//         }
//     }
//     return (
//         <Card>
//             <CardHeader>
//                 <CardTitle>Message</CardTitle>
//                 <CardDescription>{message.content}</CardDescription>
//                 <AlertDialog>
//                     <AlertDialogTrigger render={<Button variant="destructive" />}>
//                         <X className="h-4 w-4" />
//                     </AlertDialogTrigger>
//                     <AlertDialogContent>
//                         <AlertDialogHeader>
//                             <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
//                             <AlertDialogDescription>
//                                 This will permanently delete this message.
//                             </AlertDialogDescription>
//                         </AlertDialogHeader>
//                         <AlertDialogFooter>
//                             <AlertDialogCancel>Cancel</AlertDialogCancel>
//                             <AlertDialogAction
//                                 onClick={handleConfirmDelete}
//                             >
//                                 Delete message
//                             </AlertDialogAction>
//                         </AlertDialogFooter>
//                     </AlertDialogContent>
//                 </AlertDialog>
//             </CardHeader>
//         </Card>
//     )
// }





"use client"
import { useState } from "react"
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Mail, X } from "lucide-react"
import { toast } from "@/components/ui/toast"
import type { ApiResponse } from "@/types/ApiResponse"
import type { Message } from "@/types/message"
import axios from "axios"

type MessageCardProps = {
    message: Message;
    onMessageDelete: (messageId: string) => void;
}

const PARTICLES = ["✨", "💌", "💜", "⭐", "🧡", "🎉", "💥", "✉️", "💫", "🩷"]

export const MessageCard = ({ message, onMessageDelete }: MessageCardProps) => {
    const reduce = useReducedMotion()
    const [phase, setPhase] = useState<"idle" | "burst">("idle")

    // Stable per-card tilt so the grid looks hand-placed
    const seed = message._id.split("").reduce((a, c) => a + c.charCodeAt(0), 0)
    const restTilt = reduce ? 0 : ((seed % 5) - 2) * 0.8

    // Pointer-driven 3D tilt + glare (works with touch too)
    const px = useMotionValue(0.5)
    const py = useMotionValue(0.5)
    const rotateX = useSpring(useTransform(py, [0, 1], [10, -10]), { stiffness: 200, damping: 18 })
    const rotateY = useSpring(useTransform(px, [0, 1], [-12, 12]), { stiffness: 200, damping: 18 })
    const glareX = useTransform(px, [0, 1], [0, 100])
    const glareY = useTransform(py, [0, 1], [0, 100])
    const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.75), rgba(255,255,255,0) 55%)`

    const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (reduce || phase === "burst") return
        const r = e.currentTarget.getBoundingClientRect()
        px.set((e.clientX - r.left) / r.width)
        py.set((e.clientY - r.top) / r.height)
    }
    const handleLeave = () => {
        px.set(0.5)
        py.set(0.5)
    }

    const handleConfirmDelete = async () => {
        try {
            const response = await axios.delete<ApiResponse>(`/api/delete-message/${message._id}`)
            toast.add({
                title: response.data.message,
                description: "The message was removed.",
                type: "success",
            })
            if (reduce) {
                onMessageDelete(message._id)
            } else {
                setPhase("burst") // removal happens when the animation completes
            }
        } catch {
            toast.add({
                title: "Could not delete message",
                description: "Please try again.",
                type: "error",
            })
        }
    }

    return (
        <div className="relative" style={{ perspective: 900 }}>
            {/* Burst particles */}
            {phase === "burst" &&
                PARTICLES.map((p, i) => {
                    const angle = (i / PARTICLES.length) * Math.PI * 2
                    const dist = 90 + (i % 3) * 35
                    return (
                        <motion.span
                            key={i}
                            className="pointer-events-none absolute left-1/2 top-1/2 z-20 text-xl"
                            initial={{ x: 0, y: 0, scale: 0.3, opacity: 1, rotate: 0 }}
                            animate={{
                                x: Math.cos(angle) * dist,
                                y: Math.sin(angle) * dist,
                                scale: [0.3, 1.4, 0.8],
                                opacity: [1, 1, 0],
                                rotate: 260,
                            }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            {p}
                        </motion.span>
                    )
                })}

            <motion.div
                onPointerMove={handleMove}
                onPointerLeave={handleLeave}
                onPointerUp={handleLeave}
                initial={reduce ? false : { opacity: 0, y: 60, scale: 0.7, rotate: -8 }}
                animate={
                    phase === "burst"
                        ? {
                              scale: [1, 1.08, 0.92, 0],
                              rotate: [restTilt, -5, 7, -30],
                              opacity: [1, 1, 1, 0],
                              filter: ["blur(0px)", "blur(0px)", "blur(1px)", "blur(6px)"],
                          }
                        : { opacity: 1, y: 0, scale: 1, rotate: restTilt }
                }
                transition={
                    phase === "burst"
                        ? { duration: 0.7, times: [0, 0.25, 0.55, 1], ease: "easeInOut" }
                        : { type: "spring", stiffness: 260, damping: 18 }
                }
                onAnimationComplete={() => {
                    if (phase === "burst") onMessageDelete(message._id)
                }}
                whileTap={reduce || phase === "burst" ? undefined : { scale: 0.97 }}
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                className="group relative touch-manipulation overflow-hidden rounded-2xl"
            >
                {/* Glare that follows the pointer */}
                <motion.div
                    className="pointer-events-none absolute inset-0 z-10 opacity-0 mix-blend-soft-light transition-opacity duration-300 group-hover:opacity-100"
                    style={{ backgroundImage: glare }}
                />

                {/* Shine sweep on hover */}
                <motion.div
                    className="pointer-events-none absolute inset-y-0 -left-1/2 z-10 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "500%" }}
                    transition={{ duration: 0.9, ease: "easeInOut" }}
                />

                {/* Decorative blobs */}
                <motion.div
                    className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-[#b8b8ff]/50"
                    animate={reduce ? undefined : { scale: [1, 1.25, 1], x: [0, -4, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                    className="pointer-events-none absolute -bottom-8 -left-6 h-20 w-20 rounded-full bg-[#ffd8be]/70"
                    animate={reduce ? undefined : { scale: [1.2, 1, 1.2], y: [0, -4, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                />

                <div className="relative z-0 flex flex-col gap-4 p-5" style={{ transform: "translateZ(30px)" }}>
                    <div className="flex items-start justify-between gap-3">
                        {/* Floating mail badge */}
                        <motion.div
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#9381ff] text-white shadow-md shadow-[#9381ff]/40"
                            animate={reduce ? undefined : { y: [0, -5, 0], rotate: [-6, 4, -6] }}
                            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                            whileHover={reduce ? undefined : { rotate: 360, scale: 1.15 }}
                        >
                            <Mail className="h-5 w-5" />
                        </motion.div>

                        <AlertDialog>
                            <AlertDialogTrigger
                                render={
                                    <motion.button
                                        type="button"
                                        aria-label="Delete message"
                                        whileHover={reduce ? undefined : { rotate: 90, scale: 1.15 }}
                                        whileTap={{ scale: 0.8 }}
                                        transition={{ type: "spring", stiffness: 400, damping: 15 }}
                                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#9381ff]/30 bg-[#f8f7ff] text-[#9381ff] shadow-md shadow-[#9381ff]/20 outline-none hover:border-red-400 hover:bg-red-50 hover:text-red-500 focus-visible:ring-4 focus-visible:ring-[#9381ff]/40"
                                    />
                                }
                            >
                                <X className="h-4 w-4" />
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        This will permanently delete this message.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction onClick={handleConfirmDelete}>
                                        Delete message
                                    </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </div>

                    <div>
                        <span className="mb-2 inline-block -rotate-2 rounded-full bg-[#ffd8be] px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#2b2250]/70">
                            Anonymous
                        </span>
                        <motion.p
                            className="break-words text-base font-semibold leading-relaxed text-[#2b2250]"
                            initial={reduce ? false : { opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.25, duration: 0.5 }}
                        >
                            {message.content}
                        </motion.p>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}