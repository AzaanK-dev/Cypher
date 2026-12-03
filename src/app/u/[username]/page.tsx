"use client"
import axios, { AxiosError } from "axios";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { messageSchema } from "@/schemas/messageSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { ApiResponse } from "@/types/ApiResponse";
import { toast } from "@/components/ui/toast";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Loader2, Send, Sparkles, Wand2 } from "lucide-react";
import Link from "next/link";
import { ArrowRight, UserPlus } from "lucide-react";

function SendMessagePage() {
    const params = useParams();
    const username = params.username;
    const [suggestions, setSuggestions] = useState([])

    const form = useForm<z.infer<typeof messageSchema>>({
        resolver: zodResolver(messageSchema),
        defaultValues: { content: "" },
    })
    const messageContent = form.watch("content")

    const handleMessageClick = (message: string) => {
        form.setValue("content", message)
    }
    const [isLoading, setIsLoading] = useState(false)

    const onSubmit = async (data: z.infer<typeof messageSchema>) => {
        setIsLoading(true)
        try {
            const response = await axios.post<ApiResponse>("/api/send-message", {
                ...data,
                username
            });

            toast.add({
                title: response.data.message,
                type: 'success',
            });
            form.reset({ ...form.getValues(), content: '' });

        } catch (error) {
            const axiosError = error as AxiosError<ApiResponse>;
            toast.add({
                title: 'Error',
                description:
                    axiosError.response?.data.message ?? 'Failed to sent message',
                type: 'destructive',
            });
        } finally {
            setIsLoading(false)
        }

    }



    const fetchSuggestMessages = async () => {
        try {
            const response = await axios.post("/api/suggest-messages")
            setSuggestions(response.data.suggestions || []);
        } catch (error) {
            console.error("Error suggesting messages:", error);
        }
    }

    return (
        <main className="relative flex-1 overflow-hidden bg-[#f8f7ff]">
            {/* Background blobs */}
            <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#b8b8ff]/50 blur-3xl" />
            <div className="pointer-events-none absolute -right-28 top-40 h-96 w-96 rounded-full bg-[#ffd8be]/60 blur-3xl" />
            <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-[#9381ff]/20 blur-3xl" />

            <div className="relative mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
                {/* Header panel */}
                <section className="relative overflow-hidden rounded-3xl border-2 border-[#9381ff]/20 bg-[#ffeedd] p-6 shadow-[0_20px_60px_-20px_rgba(147,129,255,0.45)] sm:p-10">
                    <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#ffd8be]" />
                    <div className="pointer-events-none absolute -bottom-12 right-24 h-28 w-28 rounded-full bg-[#b8b8ff]/70" />

                    <div className="relative">
                        <span className="mb-4 inline-flex -rotate-2 items-center gap-1.5 rounded-full bg-[#9381ff] px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-white shadow-lg shadow-[#9381ff]/40">
                            <Sparkles className="h-3.5 w-3.5" />
                            Cypher
                        </span>
                        <h1 className="text-4xl font-black tracking-tight text-[#2b2250] sm:text-5xl">
                            Slide into{" "}
                            <span className="relative inline-block">
                                <span className="relative z-10">@{username}</span>
                                <span className="absolute inset-x-0 bottom-1 z-0 h-3 -rotate-1 rounded-full bg-[#b8b8ff]" />
                            </span>
                            &apos;s inbox
                        </h1>
                        <p className="mt-3 max-w-md text-base font-medium text-[#2b2250]/70">
                            No name. No trace. Just say what you&apos;ve been holding in.
                        </p>
                    </div>
                </section>

                {/* Form card */}
                <section className="relative mt-8 overflow-hidden rounded-3xl border-2 border-[#9381ff]/20 bg-[#f8f7ff] p-6 shadow-lg shadow-[#9381ff]/10 sm:p-8">
                    <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#b8b8ff]/40" />

                    <form onSubmit={(e) => {
                        e.preventDefault();
                        void form.handleSubmit(onSubmit)(e);
                    }}
                        method="post"
                        className="relative">

                        <Controller
                            name="content"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} className="space-y-2">
                                    <FieldLabel
                                        htmlFor={field.name}
                                        className="text-sm font-black uppercase tracking-widest text-[#2b2250]"
                                    >
                                        Send a message to {username}
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id={field.name}
                                        aria-invalid={fieldState.invalid}
                                        placeholder="Type your secret here…"
                                        autoComplete="off"
                                        className="h-14 rounded-2xl border-2 border-[#b8b8ff]/60 bg-[#ffeedd] px-5 font-semibold text-[#2b2250] shadow-inner placeholder:text-[#2b2250]/40 focus-visible:border-[#9381ff] focus-visible:ring-[#9381ff]/40"
                                    />
                                </Field>
                            )}
                        />
                        <Button
                            type="submit"
                            disabled={isLoading}
                            className="mt-5 h-12 w-full rounded-xl bg-[#9381ff] px-6 font-bold text-white shadow-lg shadow-[#9381ff]/40 transition-all hover:-translate-y-0.5 hover:bg-[#7f6bff] hover:shadow-xl hover:shadow-[#9381ff]/50 sm:w-auto"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Sending...
                                </>
                            ) : (
                                <>
                                    <Send className="mr-2 h-4 w-4" />
                                    Send message
                                </>
                            )}
                        </Button>
                    </form>
                </section>

                {/* Suggestions */}
                <section className="relative mt-8 overflow-hidden rounded-3xl border-2 border-[#9381ff]/20 bg-[#ffd8be]/50 p-6 shadow-lg shadow-[#9381ff]/10 sm:p-8">
                    <div className="pointer-events-none absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-[#ffeedd]" />

                    <div className="relative">
                        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <h2 className="text-xl font-black text-[#2b2250]">
                                    Out of words?
                                </h2>
                                <p className="text-sm font-medium text-[#2b2250]/60">
                                    Let us spark something. Tap one to use it.
                                </p>
                            </div>
                            <Button
                                onClick={fetchSuggestMessages}
                                className="h-11 shrink-0 rounded-xl border-2 border-[#9381ff]/40 bg-[#f8f7ff] px-5 font-bold text-[#9381ff] shadow-md shadow-[#9381ff]/20 transition-all hover:-translate-y-0.5 hover:bg-[#b8b8ff]/40 hover:text-[#9381ff]"
                            >
                                <Wand2 className="mr-2 h-4 w-4" />
                                Suggest Messages
                            </Button>
                        </div>

                        <div className="flex flex-col gap-3">
                            {suggestions.map((suggestion, index) => (
                                <Button
                                    key={index}
                                    onClick={() => {
                                        form.setValue("content", suggestion);
                                    }}
                                    className={`h-auto whitespace-normal rounded-2xl border-2 border-[#9381ff]/20 px-5 py-3 text-left font-semibold text-[#2b2250] shadow-md shadow-[#9381ff]/10 transition-all hover:-translate-y-0.5 hover:border-[#9381ff]/60 hover:bg-[#b8b8ff]/40 ${index % 2 === 0 ? "bg-[#f8f7ff]" : "bg-[#ffeedd]"
                                        }`}
                                >
                                    {suggestion}
                                </Button>
                            ))}
                        </div>
                    </div>
                </section>


                {/* Sign-up CTA */}
                <section className="relative mt-8 overflow-hidden rounded-3xl border-2 border-[#9381ff]/20 bg-[#ffeedd] p-6 shadow-[0_20px_60px_-20px_rgba(147,129,255,0.45)] sm:p-8">
                    <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#ffd8be]" />
                    <div className="pointer-events-none absolute -bottom-10 left-20 h-24 w-24 rounded-full bg-[#b8b8ff]/70" />

                    <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-start gap-4">
                            <div className="flex h-12 w-12 shrink-0 -rotate-6 items-center justify-center rounded-xl bg-[#9381ff] text-white shadow-md shadow-[#9381ff]/40">
                                <UserPlus className="h-5 w-5" />
                            </div>
                            <div>
                                <h2 className="text-xl font-black text-[#2b2250]">
                                    Want your own inbox?
                                </h2>
                                <p className="mt-1 text-sm font-medium text-[#2b2250]/70">
                                    Create your account, share your link, and let the secrets roll in.
                                </p>
                            </div>
                        </div>

                        <Button
                            className="h-12 shrink-0 rounded-xl bg-[#9381ff] px-6 font-bold text-white shadow-lg shadow-[#9381ff]/40 transition-all hover:-translate-y-0.5 hover:bg-[#7f6bff] hover:shadow-xl hover:shadow-[#9381ff]/50"
                        >
                            <Link href="/sign-up" className="flex items-center justify-center gap-2">
                                <p>Create account</p> <ArrowRight className="h-4 w-12" />
                            </Link>
                        </Button>
                    </div>
                </section>  
            </div>
        </main>
    )
}

export default SendMessagePage;