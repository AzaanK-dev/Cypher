// "use client"
// import axios, { AxiosError } from "axios";
// import { useParams } from "next/navigation";
// import { Button } from "@/components/ui/button";
// import { useState } from "react";
// import { Controller, useForm } from "react-hook-form";
// import { messageSchema } from "@/schemas/messageSchema";
// import { zodResolver } from "@hookform/resolvers/zod";
// import z from "zod";
// import { ApiResponse } from "@/types/ApiResponse";
// import { toast } from "@/components/ui/toast";
// import { Field, FieldLabel } from "@/components/ui/field";
// import { Input } from "@/components/ui/input";
// import { Loader2, Send, Sparkles, Wand2 } from "lucide-react";
// import Link from "next/link";
// import { ArrowRight, UserPlus } from "lucide-react";

// function SendMessagePage() {
//     const params = useParams();
//     const username = params.username;
//     const [suggestions, setSuggestions] = useState([])

//     const form = useForm<z.infer<typeof messageSchema>>({
//         resolver: zodResolver(messageSchema),
//         defaultValues: { content: "" },
//     })
//     const messageContent = form.watch("content")

//     const handleMessageClick = (message: string) => {
//         form.setValue("content", message)
//     }
//     const [isLoading, setIsLoading] = useState(false)

//     const onSubmit = async (data: z.infer<typeof messageSchema>) => {
//         setIsLoading(true)
//         try {
//             const response = await axios.post<ApiResponse>("/api/send-message", {
//                 ...data,
//                 username
//             });

//             toast.add({
//                 title: response.data.message,
//                 type: 'success',
//             });
//             form.reset({ ...form.getValues(), content: '' });

//         } catch (error) {
//             const axiosError = error as AxiosError<ApiResponse>;
//             toast.add({
//                 title: 'Error',
//                 description:
//                     axiosError.response?.data.message ?? 'Failed to sent message',
//                 type: 'destructive',
//             });
//         } finally {
//             setIsLoading(false)
//         }

//     }



//     const fetchSuggestMessages = async () => {
//         try {
//             const response = await axios.post("/api/suggest-messages")
//             setSuggestions(response.data.suggestions || []);
//         } catch (error) {
//             console.error("Error suggesting messages:", error);
//         }
//     }

//     return (
//         <main className="relative flex-1 overflow-hidden bg-[#f8f7ff]">
//             {/* Background blobs */}
//             <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#b8b8ff]/50 blur-3xl" />
//             <div className="pointer-events-none absolute -right-28 top-40 h-96 w-96 rounded-full bg-[#ffd8be]/60 blur-3xl" />
//             <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-[#9381ff]/20 blur-3xl" />

//             <div className="relative mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
//                 {/* Header panel */}
//                 <section className="relative overflow-hidden rounded-3xl border-2 border-[#9381ff]/20 bg-[#ffeedd] p-6 shadow-[0_20px_60px_-20px_rgba(147,129,255,0.45)] sm:p-10">
//                     <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#ffd8be]" />
//                     <div className="pointer-events-none absolute -bottom-12 right-24 h-28 w-28 rounded-full bg-[#b8b8ff]/70" />

//                     <div className="relative">
//                         <span className="mb-4 inline-flex -rotate-2 items-center gap-1.5 rounded-full bg-[#9381ff] px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-white shadow-lg shadow-[#9381ff]/40">
//                             <Sparkles className="h-3.5 w-3.5" />
//                             Cypher
//                         </span>
//                         <h1 className="text-4xl font-black tracking-tight text-[#2b2250] sm:text-5xl">
//                             Slide into{" "}
//                             <span className="relative inline-block">
//                                 <span className="relative z-10">@{username}</span>
//                                 <span className="absolute inset-x-0 bottom-1 z-0 h-3 -rotate-1 rounded-full bg-[#b8b8ff]" />
//                             </span>
//                             &apos;s inbox
//                         </h1>
//                         <p className="mt-3 max-w-md text-base font-medium text-[#2b2250]/70">
//                             No name. No trace. Just say what you&apos;ve been holding in.
//                         </p>
//                     </div>
//                 </section>

//                 {/* Form card */}
//                 <section className="relative mt-8 overflow-hidden rounded-3xl border-2 border-[#9381ff]/20 bg-[#f8f7ff] p-6 shadow-lg shadow-[#9381ff]/10 sm:p-8">
//                     <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#b8b8ff]/40" />

//                     <form onSubmit={(e) => {
//                         e.preventDefault();
//                         void form.handleSubmit(onSubmit)(e);
//                     }}
//                         method="post"
//                         className="relative">

//                         <Controller
//                             name="content"
//                             control={form.control}
//                             render={({ field, fieldState }) => (
//                                 <Field data-invalid={fieldState.invalid} className="space-y-2">
//                                     <FieldLabel
//                                         htmlFor={field.name}
//                                         className="text-sm font-black uppercase tracking-widest text-[#2b2250]"
//                                     >
//                                         Send a message to {username}
//                                     </FieldLabel>
//                                     <Input
//                                         {...field}
//                                         id={field.name}
//                                         aria-invalid={fieldState.invalid}
//                                         placeholder="Type your secret here…"
//                                         autoComplete="off"
//                                         className="h-14 rounded-2xl border-2 border-[#b8b8ff]/60 bg-[#ffeedd] px-5 font-semibold text-[#2b2250] shadow-inner placeholder:text-[#2b2250]/40 focus-visible:border-[#9381ff] focus-visible:ring-[#9381ff]/40"
//                                     />
//                                 </Field>
//                             )}
//                         />
//                         <Button
//                             type="submit"
//                             disabled={isLoading}
//                             className="mt-5 h-12 w-full rounded-xl bg-[#9381ff] px-6 font-bold text-white shadow-lg shadow-[#9381ff]/40 transition-all hover:-translate-y-0.5 hover:bg-[#7f6bff] hover:shadow-xl hover:shadow-[#9381ff]/50 sm:w-auto"
//                         >
//                             {isLoading ? (
//                                 <>
//                                     <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                                     Sending...
//                                 </>
//                             ) : (
//                                 <>
//                                     <Send className="mr-2 h-4 w-4" />
//                                     Send message
//                                 </>
//                             )}
//                         </Button>
//                     </form>
//                 </section>

//                 {/* Suggestions */}
//                 <section className="relative mt-8 overflow-hidden rounded-3xl border-2 border-[#9381ff]/20 bg-[#ffd8be]/50 p-6 shadow-lg shadow-[#9381ff]/10 sm:p-8">
//                     <div className="pointer-events-none absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-[#ffeedd]" />

//                     <div className="relative">
//                         <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//                             <div>
//                                 <h2 className="text-xl font-black text-[#2b2250]">
//                                     Out of words?
//                                 </h2>
//                                 <p className="text-sm font-medium text-[#2b2250]/60">
//                                     Let us spark something. Tap one to use it.
//                                 </p>
//                             </div>
//                             <Button
//                                 onClick={fetchSuggestMessages}
//                                 className="h-11 shrink-0 rounded-xl border-2 border-[#9381ff]/40 bg-[#f8f7ff] px-5 font-bold text-[#9381ff] shadow-md shadow-[#9381ff]/20 transition-all hover:-translate-y-0.5 hover:bg-[#b8b8ff]/40 hover:text-[#9381ff]"
//                             >
//                                 <Wand2 className="mr-2 h-4 w-4" />
//                                 Suggest Messages
//                             </Button>
//                         </div>

//                         <div className="flex flex-col gap-3">
//                             {suggestions.map((suggestion, index) => (
//                                 <Button
//                                     key={index}
//                                     onClick={() => {
//                                         form.setValue("content", suggestion);
//                                     }}
//                                     className={`h-auto whitespace-normal rounded-2xl border-2 border-[#9381ff]/20 px-5 py-3 text-left font-semibold text-[#2b2250] shadow-md shadow-[#9381ff]/10 transition-all hover:-translate-y-0.5 hover:border-[#9381ff]/60 hover:bg-[#b8b8ff]/40 ${index % 2 === 0 ? "bg-[#f8f7ff]" : "bg-[#ffeedd]"
//                                         }`}
//                                 >
//                                     {suggestion}
//                                 </Button>
//                             ))}
//                         </div>
//                     </div>
//                 </section>


//                 {/* Sign-up CTA */}
//                 <section className="relative mt-8 overflow-hidden rounded-3xl border-2 border-[#9381ff]/20 bg-[#ffeedd] p-6 shadow-[0_20px_60px_-20px_rgba(147,129,255,0.45)] sm:p-8">
//                     <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#ffd8be]" />
//                     <div className="pointer-events-none absolute -bottom-10 left-20 h-24 w-24 rounded-full bg-[#b8b8ff]/70" />

//                     <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
//                         <div className="flex items-start gap-4">
//                             <div className="flex h-12 w-12 shrink-0 -rotate-6 items-center justify-center rounded-xl bg-[#9381ff] text-white shadow-md shadow-[#9381ff]/40">
//                                 <UserPlus className="h-5 w-5" />
//                             </div>
//                             <div>
//                                 <h2 className="text-xl font-black text-[#2b2250]">
//                                     Want your own inbox?
//                                 </h2>
//                                 <p className="mt-1 text-sm font-medium text-[#2b2250]/70">
//                                     Create your account, share your link, and let the secrets roll in.
//                                 </p>
//                             </div>
//                         </div>

//                         <Button
//                             className="h-12 shrink-0 rounded-xl bg-[#9381ff] px-6 font-bold text-white shadow-lg shadow-[#9381ff]/40 transition-all hover:-translate-y-0.5 hover:bg-[#7f6bff] hover:shadow-xl hover:shadow-[#9381ff]/50"
//                         >
//                             <Link href="/sign-up" className="flex items-center justify-center gap-2">
//                                 <p>Create account</p> <ArrowRight className="h-4 w-12" />
//                             </Link>
//                         </Button>
//                     </div>
//                 </section>  
//             </div>
//         </main>
//     )
// }

// export default SendMessagePage;







"use client"
import axios, { AxiosError } from "axios";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import Link from "next/link";
import {
    AnimatePresence,
    motion,
    MotionConfig,
    type Variants,
} from "framer-motion";
import {
    ArrowRight,
    Check,
    Loader2,
    Send,
    Sparkles,
    UserPlus,
    Wand2,
} from "lucide-react";
import { messageSchema } from "@/schemas/messageSchema";
import { ApiResponse } from "@/types/ApiResponse";
import { toast } from "@/components/ui/toast";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type Status = "idle" | "sending" | "sent";

const spring = { type: "spring", stiffness: 260, damping: 22 } as const;

const PLACEHOLDERS = [
    "Type your secret here…",
    "Say the thing you never said…",
    "Be kind. Be honest. Be weird.",
    "Ask what they would never be asked…",
];

/* ---------- Hero text: masked letter-by-letter reveal ---------- */
const headlineVariants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
};
const wordVariants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.03 } },
};
const charVariants: Variants = {
    hidden: { y: "115%", rotate: 10, opacity: 0 },
    show: {
        y: 0,
        rotate: 0,
        opacity: 1,
        transition: { type: "spring", stiffness: 380, damping: 24 },
    },
};

function Words({ text }: { text: string }) {
    const words = text.split(" ");
    return (
        <>
            {words.map((word, wi) => (
                <span key={`${word}-${wi}`}>
                    <motion.span
                        variants={wordVariants}
                        className="inline-block overflow-hidden whitespace-nowrap pb-[0.14em] align-bottom"
                    >
                        {word.split("").map((char, ci) => (
                            <motion.span
                                key={ci}
                                variants={charVariants}
                                className="inline-block"
                            >
                                {char}
                            </motion.span>
                        ))}
                    </motion.span>
                    {wi < words.length - 1 ? " " : null}
                </span>
            ))}
        </>
    );
}

/* ---------- Drifting background blob ---------- */
function Blob({
    className,
    drift = 24,
    duration = 14,
}: {
    className: string;
    drift?: number;
    duration?: number;
}) {
    return (
        <motion.div
            aria-hidden
            className={`pointer-events-none absolute rounded-full blur-3xl ${className}`}
            animate={{ x: [0, drift, -drift, 0], y: [0, -drift, drift, 0] }}
            transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
        />
    );
}

/* ---------- Scroll reveal wrapper for sections ---------- */
function Panel({
    children,
    className,
    tilt = 0,
    delay = 0,
}: {
    children: React.ReactNode;
    className: string;
    tilt?: number;
    delay?: number;
}) {
    return (
        <motion.section
            initial={{ opacity: 0, y: 36, rotate: tilt, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ ...spring, delay }}
            className={className}
        >
            {children}
        </motion.section>
    );
}

function SendMessagePage() {
    const params = useParams();
    const username = Array.isArray(params.username)
        ? params.username[0]
        : params.username;

    const [suggestions, setSuggestions] = useState<string[]>([]);
    const [batch, setBatch] = useState(0);
    const [isSuggesting, setIsSuggesting] = useState(false);
    const [picked, setPicked] = useState<number | null>(null);
    const [status, setStatus] = useState<Status>("idle");
    const [focused, setFocused] = useState(false);
    const [placeholderIndex, setPlaceholderIndex] = useState(0);
    const formRef = useRef<HTMLFormElement>(null);

    const form = useForm<z.infer<typeof messageSchema>>({
        resolver: zodResolver(messageSchema),
        defaultValues: { content: "" },
    });
    const messageContent = form.watch("content");

    useEffect(() => {
        const id = setInterval(
            () => setPlaceholderIndex((i) => (i + 1) % PLACEHOLDERS.length),
            3200
        );
        return () => clearInterval(id);
    }, []);

    const onSubmit = async (data: z.infer<typeof messageSchema>) => {
        setStatus("sending");
        try {
            const response = await axios.post<ApiResponse>("/api/send-message", {
                ...data,
                username,
            });

            toast.add({
                title: response.data.message,
                type: "success",
            });
            form.reset({ ...form.getValues(), content: "" });
            setPicked(null);
            setStatus("sent");
            setTimeout(() => setStatus("idle"), 2200);
        } catch (error) {
            const axiosError = error as AxiosError<ApiResponse>;
            toast.add({
                title: "Error",
                description:
                    axiosError.response?.data.message ?? "Failed to sent message",
                type: "destructive",
            });
            setStatus("idle");
        }
    };

    const fetchSuggestMessages = async () => {
        setIsSuggesting(true);
        setPicked(null);
        try {
            const response = await axios.post("/api/suggest-messages");
            setSuggestions(response.data.suggestions || []);
            setBatch((b) => b + 1);
        } catch (error) {
            console.error("Error suggesting messages:", error);
        } finally {
            setIsSuggesting(false);
        }
    };

    const pickSuggestion = (suggestion: string, index: number) => {
        form.setValue("content", suggestion, {
            shouldValidate: true,
            shouldDirty: true,
        });
        setPicked(index);
        formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    };

    const isBusy = status === "sending";

    return (
        <MotionConfig reducedMotion="user">
            <main className="relative flex-1 overflow-hidden bg-[#f8f7ff]">
                {/* Background blobs */}
                <Blob className="-left-24 -top-24 h-72 w-72 bg-[#b8b8ff]/50 sm:h-96 sm:w-96" drift={30} />
                <Blob className="-right-28 top-40 h-72 w-72 bg-[#ffd8be]/60 sm:h-96 sm:w-96" drift={22} duration={18} />
                <Blob className="bottom-0 left-1/3 h-60 w-60 bg-[#9381ff]/20 sm:h-72 sm:w-72" drift={18} duration={16} />

                <div className="relative mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
                    {/* Header panel */}
                    <Panel
                        tilt={-1.5}
                        className="relative overflow-hidden rounded-3xl border-2 border-[#9381ff]/20 bg-[#ffeedd] p-5 shadow-[0_20px_60px_-20px_rgba(147,129,255,0.45)] sm:p-10"
                    >
                        <motion.div
                            aria-hidden
                            className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#ffd8be]"
                            animate={{ scale: [1, 1.08, 1] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        />
                        <motion.div
                            aria-hidden
                            className="pointer-events-none absolute -bottom-12 right-16 h-28 w-28 rounded-full bg-[#b8b8ff]/70 sm:right-24"
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        />

                        <div className="relative">
                            <motion.span
                                initial={{ opacity: 0, scale: 0.6, rotate: -12 }}
                                animate={{ opacity: 1, scale: 1, rotate: -2 }}
                                whileHover={{ rotate: 3, scale: 1.06 }}
                                transition={{ type: "spring", stiffness: 300, damping: 14, delay: 0.05 }}
                                className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-[#9381ff] px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-white shadow-lg shadow-[#9381ff]/40"
                            >
                                <motion.span
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                                    className="inline-flex"
                                >
                                    <Sparkles className="h-3.5 w-3.5" />
                                </motion.span>
                                Cypher
                            </motion.span>

                            <motion.h1
                                variants={headlineVariants}
                                initial="hidden"
                                animate="show"
                                className="text-[2.1rem] font-black leading-[1.05] tracking-tight text-[#2b2250] sm:text-5xl"
                            >
                                <Words text="Slide into" />{" "}
                                <span className="relative inline-block max-w-full break-all">
                                    <span className="relative z-10">
                                        <Words text={`@${username}`} />
                                    </span>
                                    <motion.span
                                        aria-hidden
                                        initial={{ scaleX: 0 }}
                                        animate={{ scaleX: 1 }}
                                        transition={{ delay: 0.9, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                                        className="absolute inset-x-0 bottom-1 z-0 h-3 origin-left -rotate-1 rounded-full bg-[#b8b8ff]"
                                    />
                                </span>
                                <Words text="’s inbox" />
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1.1, duration: 0.5 }}
                                className="mt-3 max-w-md text-base font-medium text-[#2b2250]/70"
                            >
                                No name. No trace. Just say what you’ve been holding in.
                            </motion.p>
                        </div>
                    </Panel>

                    {/* Form card */}
                    <Panel
                        tilt={1}
                        delay={0.05}
                        className="relative mt-6 overflow-hidden rounded-3xl border-2 border-[#9381ff]/20 bg-[#f8f7ff] p-5 shadow-lg shadow-[#9381ff]/10 sm:mt-8 sm:p-8"
                    >
                        <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#b8b8ff]/40" />

                        <form
                            ref={formRef}
                            onSubmit={(e) => {
                                e.preventDefault();
                                void form.handleSubmit(onSubmit)(e);
                            }}
                            method="post"
                            className="relative"
                        >
                            <Controller
                                name="content"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid} className="space-y-2">
                                        <div className="flex items-end justify-between gap-3">
                                            <FieldLabel
                                                htmlFor={field.name}
                                                className="text-sm font-black uppercase tracking-widest text-[#2b2250]"
                                            >
                                                Send a message to {username}
                                            </FieldLabel>
                                            <motion.span
                                                key={messageContent.length}
                                                initial={{ scale: 1.35, color: "#9381ff" }}
                                                animate={{ scale: 1, color: "rgba(43,34,80,0.45)" }}
                                                transition={{ duration: 0.25 }}
                                                className="shrink-0 text-xs font-bold tabular-nums"
                                            >
                                                {messageContent.length}
                                            </motion.span>
                                        </div>

                                        {/* Offset-shadow focus: the input lifts off the card */}
                                        <motion.div
                                            animate={{
                                                x: focused ? -3 : 0,
                                                y: focused ? -3 : 0,
                                                boxShadow: focused
                                                    ? "6px 6px 0px 0px #9381ff"
                                                    : "0px 0px 0px 0px #9381ff",
                                            }}
                                            transition={{ type: "spring", stiffness: 420, damping: 26 }}
                                            className="rounded-2xl"
                                        >
                                            <Input
                                                {...field}
                                                id={field.name}
                                                aria-invalid={fieldState.invalid}
                                                placeholder={PLACEHOLDERS[placeholderIndex]}
                                                autoComplete="off"
                                                onFocus={() => setFocused(true)}
                                                onBlur={() => {
                                                    setFocused(false);
                                                    field.onBlur();
                                                }}
                                                className="h-14 rounded-2xl border-2 border-[#b8b8ff]/60 bg-[#ffeedd] px-5 font-semibold text-[#2b2250] shadow-inner placeholder:text-[#2b2250]/40 focus-visible:border-[#9381ff] focus-visible:ring-0"
                                            />
                                        </motion.div>

                                        <AnimatePresence>
                                            {fieldState.error && (
                                                <motion.p
                                                    initial={{ opacity: 0, height: 0, x: 0 }}
                                                    animate={{
                                                        opacity: 1,
                                                        height: "auto",
                                                        x: [0, -8, 8, -5, 5, 0],
                                                    }}
                                                    exit={{ opacity: 0, height: 0 }}
                                                    transition={{ duration: 0.4 }}
                                                    className="overflow-hidden text-sm font-bold text-[#c2410c]"
                                                >
                                                    {fieldState.error.message}
                                                </motion.p>
                                            )}
                                        </AnimatePresence>
                                    </Field>
                                )}
                            />

                            {/* Send button: idle > sending > sent */}
                            <div className="relative mt-5 sm:w-fit">
                                <motion.div
                                    whileHover={{ y: -3 }}
                                    whileTap={{ scale: 0.96 }}
                                    transition={{ type: "spring", stiffness: 400, damping: 18 }}
                                >
                                    <button
                                        type="submit"
                                        disabled={isBusy}
                                        className={`relative flex h-12 w-full items-center justify-center overflow-hidden rounded-xl px-6 font-bold text-white shadow-lg shadow-[#9381ff]/40 transition-colors sm:w-auto sm:min-w-44 ${
                                            status === "sent"
                                                ? "bg-[#2b2250]"
                                                : "bg-[#9381ff] hover:bg-[#7f6bff]"
                                        } disabled:opacity-80`}
                                    >
                                        <AnimatePresence mode="wait" initial={false}>
                                            {status === "idle" && (
                                                <motion.span
                                                    key="idle"
                                                    initial={{ y: 22, opacity: 0 }}
                                                    animate={{ y: 0, opacity: 1 }}
                                                    exit={{ y: -22, opacity: 0 }}
                                                    transition={{ duration: 0.18 }}
                                                    className="flex items-center"
                                                >
                                                    <Send className="mr-2 h-4 w-4" />
                                                    Send message
                                                </motion.span>
                                            )}
                                            {status === "sending" && (
                                                <motion.span
                                                    key="sending"
                                                    initial={{ y: 22, opacity: 0 }}
                                                    animate={{ y: 0, opacity: 1 }}
                                                    exit={{ y: -22, opacity: 0 }}
                                                    transition={{ duration: 0.18 }}
                                                    className="flex items-center"
                                                >
                                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                    Sending...
                                                </motion.span>
                                            )}
                                            {status === "sent" && (
                                                <motion.span
                                                    key="sent"
                                                    initial={{ y: 22, opacity: 0, scale: 0.8 }}
                                                    animate={{ y: 0, opacity: 1, scale: 1 }}
                                                    exit={{ y: -22, opacity: 0 }}
                                                    transition={{ type: "spring", stiffness: 380, damping: 18 }}
                                                    className="flex items-center"
                                                >
                                                    <Check className="mr-2 h-4 w-4" />
                                                    Delivered
                                                </motion.span>
                                            )}
                                        </AnimatePresence>
                                    </button>
                                </motion.div>

                                {/* Paper plane launches off the button on success */}
                                <AnimatePresence>
                                    {status === "sent" && (
                                        <motion.span
                                            aria-hidden
                                            initial={{ x: 0, y: 0, opacity: 1, scale: 1, rotate: 0 }}
                                            animate={{ x: 180, y: -140, opacity: 0, scale: 0.5, rotate: -25 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                                            className="pointer-events-none absolute left-1/2 top-1/2 -ml-3 -mt-3 text-[#9381ff]"
                                        >
                                            <Send className="h-6 w-6" />
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </div>
                        </form>
                    </Panel>

                    {/* Suggestions */}
                    <Panel
                        tilt={-1}
                        delay={0.05}
                        className="relative mt-6 overflow-hidden rounded-3xl border-2 border-[#9381ff]/20 bg-[#ffd8be]/50 p-5 shadow-lg shadow-[#9381ff]/10 sm:mt-8 sm:p-8"
                    >
                        <div className="pointer-events-none absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-[#ffeedd]" />

                        <div className="relative">
                            <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                                <div>
                                    <h2 className="text-xl font-black text-[#2b2250]">
                                        Out of words?
                                    </h2>
                                    <p className="text-sm font-medium text-[#2b2250]/60">
                                        Let us spark something. Tap one to use it.
                                    </p>
                                </div>
                                <motion.button
                                    type="button"
                                    onClick={fetchSuggestMessages}
                                    disabled={isSuggesting}
                                    whileHover={{ y: -3 }}
                                    whileTap={{ scale: 0.95 }}
                                    transition={{ type: "spring", stiffness: 400, damping: 18 }}
                                    className="flex h-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#9381ff]/40 bg-[#f8f7ff] px-5 font-bold text-[#9381ff] shadow-md shadow-[#9381ff]/20 transition-colors hover:bg-[#b8b8ff]/40 disabled:opacity-70"
                                >
                                    <motion.span
                                        className="mr-2 inline-flex"
                                        animate={
                                            isSuggesting
                                                ? { rotate: [0, -25, 25, -15, 15, 0], scale: [1, 1.25, 1] }
                                                : { rotate: 0, scale: 1 }
                                        }
                                        transition={
                                            isSuggesting
                                                ? { duration: 0.9, repeat: Infinity }
                                                : { type: "spring", stiffness: 300, damping: 15 }
                                        }
                                    >
                                        <Wand2 className="h-4 w-4" />
                                    </motion.span>
                                    {suggestions.length ? "Shuffle ideas" : "Suggest Messages"}
                                </motion.button>
                            </div>

                            <div className="flex flex-col gap-3">
                                {/* Shimmer placeholders while loading */}
                                <AnimatePresence>
                                    {isSuggesting &&
                                        [0, 1, 2].map((i) => (
                                            <motion.div
                                                key={`skeleton-${i}`}
                                                initial={{ opacity: 0, scaleY: 0.6 }}
                                                animate={{ opacity: 1, scaleY: 1 }}
                                                exit={{ opacity: 0, scaleY: 0.6 }}
                                                transition={{ delay: i * 0.08 }}
                                                className="h-14 overflow-hidden rounded-2xl border-2 border-[#9381ff]/10 bg-[#f8f7ff]/60"
                                            >
                                                <motion.div
                                                    className="h-full w-full bg-[linear-gradient(110deg,transparent_30%,rgba(184,184,255,0.45)_50%,transparent_70%)] bg-[length:200%_100%]"
                                                    animate={{ backgroundPositionX: ["200%", "-200%"] }}
                                                    transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
                                                />
                                            </motion.div>
                                        ))}
                                </AnimatePresence>

                                {!isSuggesting &&
                                    suggestions.map((suggestion, index) => {
                                        const active = picked === index;
                                        return (
                                            <motion.button
                                                key={`${batch}-${index}`}
                                                type="button"
                                                onClick={() => pickSuggestion(suggestion, index)}
                                                initial={{ opacity: 0, y: 24, rotate: index % 2 === 0 ? -2 : 2 }}
                                                animate={{ opacity: 1, y: 0, rotate: 0 }}
                                                transition={{ ...spring, delay: index * 0.08 }}
                                                whileHover={{ y: -3, x: 2 }}
                                                whileTap={{ scale: 0.97 }}
                                                className={`relative flex w-full items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 text-left font-semibold text-[#2b2250] shadow-md shadow-[#9381ff]/10 transition-colors sm:px-5 ${
                                                    active
                                                        ? "border-[#9381ff] bg-[#b8b8ff]/50"
                                                        : "border-[#9381ff]/20 hover:border-[#9381ff]/60 hover:bg-[#b8b8ff]/40"
                                                } ${index % 2 === 0 && !active ? "bg-[#f8f7ff]" : ""} ${
                                                    index % 2 !== 0 && !active ? "bg-[#ffeedd]" : ""
                                                }`}
                                            >
                                                <span>{suggestion}</span>
                                                <AnimatePresence>
                                                    {active && (
                                                        <motion.span
                                                            initial={{ scale: 0, rotate: -90 }}
                                                            animate={{ scale: 1, rotate: 0 }}
                                                            exit={{ scale: 0 }}
                                                            transition={{ type: "spring", stiffness: 500, damping: 18 }}
                                                            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#9381ff] text-white"
                                                        >
                                                            <Check className="h-3.5 w-3.5" />
                                                        </motion.span>
                                                    )}
                                                </AnimatePresence>
                                            </motion.button>
                                        );
                                    })}
                            </div>
                        </div>
                    </Panel>

                    {/* Sign-up CTA */}
                    <Panel
                        tilt={1.5}
                        delay={0.05}
                        className="relative mt-6 overflow-hidden rounded-3xl border-2 border-[#9381ff]/20 bg-[#ffeedd] p-5 shadow-[0_20px_60px_-20px_rgba(147,129,255,0.45)] sm:mt-8 sm:p-8"
                    >
                        <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#ffd8be]" />
                        <div className="pointer-events-none absolute -bottom-10 left-20 h-24 w-24 rounded-full bg-[#b8b8ff]/70" />

                        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-start gap-4">
                                <motion.div
                                    whileHover={{ rotate: 12, scale: 1.12 }}
                                    animate={{ rotate: [-6, -2, -6] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#9381ff] text-white shadow-md shadow-[#9381ff]/40"
                                >
                                    <UserPlus className="h-5 w-5" />
                                </motion.div>
                                <div>
                                    <h2 className="text-xl font-black text-[#2b2250]">
                                        Want your own inbox?
                                    </h2>
                                    <p className="mt-1 text-sm font-medium text-[#2b2250]/70">
                                        Create your account, share your link, and let the secrets roll in.
                                    </p>
                                </div>
                            </div>

                            <motion.div
                                whileHover={{ y: -3 }}
                                whileTap={{ scale: 0.96 }}
                                transition={{ type: "spring", stiffness: 400, damping: 18 }}
                                className="shrink-0"
                            >
                                <Link
                                    href="/sign-up"
                                    className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#9381ff] px-6 font-bold text-white shadow-lg shadow-[#9381ff]/40 transition-colors hover:bg-[#7f6bff] sm:w-auto"
                                >
                                    <span>Create account</span>
                                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                                </Link>
                            </motion.div>
                        </div>
                    </Panel>
                </div>
            </main>
        </MotionConfig>
    );
}

export default SendMessagePage;