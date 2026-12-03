'use client'

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { toast } from "@/components/ui/toast"
import { verifySchema } from "@/schemas/verifySchema"
import { ApiResponse } from "@/types/ApiResponse"
import { zodResolver } from "@hookform/resolvers/zod"
import axios from "axios"
import { useParams, useRouter } from "next/navigation"
import { Controller, useForm } from "react-hook-form"
import z from "zod"

export default function Page() {
    const params = useParams<{ username: string }>()
    const router = useRouter()

    const form = useForm<z.infer<typeof verifySchema>>({
        resolver: zodResolver(verifySchema),
        defaultValues: { code: "" },
    })

    const onSubmit = async (data: z.infer<typeof verifySchema>) => {
        try {
            const response = await axios.post("/api/verify-code", {
                username: params.username,
                code: data.code
            })
            toast.add({
                title: "Success",
                description: response.data.message,
            })
            router.replace("/sign-in")

        } catch (error) {
            console.log("Error while verifying user", error)

            if (axios.isAxiosError<ApiResponse>(error)) {
                const errorMessage = error.response?.data.message
                toast.add({
                    title: "Signup Failed",
                    description: errorMessage || "Something went wrong.",
                    type: "error",
                })
            } else {
                toast.add({
                    title: "Signup Failed",
                    description: "Something went wrong. Please try again.",
                    type: "error",
                })
            }
        }
    }


    return (
        <div className="relative min-h-screen overflow-hidden bg-[#F8F7FF] px-4 py-10 sm:px-6 lg:px-8">

            {/* Funky background blobs */}
            <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#FFD8BE] opacity-60 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 -right-16 h-96 w-96 rounded-full bg-[#9381FF] opacity-20 blur-3xl" />
            <div className="pointer-events-none absolute right-10 top-24 h-24 w-24 rotate-12 rounded-3xl bg-[#B8B8FF] opacity-40 blur-md" />

            <div className="relative mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-lg items-center justify-center">
                <div className="w-full overflow-hidden rounded-[2rem] border border-[#B8B8FF]/40 bg-white shadow-2xl shadow-[#9381FF]/20">

                    {/* Header */}
                    <div className="relative border-b border-[#FFD8BE] bg-[#FFEEDD] px-6 py-8 sm:px-8">
                        <div className="absolute right-6 top-6 h-10 w-10 rotate-6 rounded-2xl bg-[#9381FF] shadow-lg shadow-[#9381FF]/30" />

                        <div className="mb-3 inline-flex items-center rounded-full bg-[#9381FF] px-3 py-1 text-xs font-bold text-white">
                            Verify Email
                        </div>

                        <h1 className="text-2xl font-extrabold tracking-tight text-[#2c2350] sm:text-3xl">
                            Enter Verification Code
                        </h1>

                        <p className="mt-2 text-sm leading-relaxed text-[#6b638f]">
                            We sent a code to your email. Enter it below to continue.
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={form.handleSubmit(onSubmit)}>
                        <div className="px-6 py-8 sm:px-8">
                            <Controller
                                name="code"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid} className="space-y-2">
                                        <FieldLabel
                                            htmlFor={field.name}
                                            className="text-sm font-semibold text-[#2c2350]"
                                        >
                                            Verification Code
                                        </FieldLabel>
                                        <Input
                                            {...field}
                                            id={field.name}
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Paste code here to verify"
                                            className="h-14 rounded-xl border-[#B8B8FF] bg-[#F8F7FF] px-4 text-center text-lg font-bold tracking-[0.5em] text-[#2c2350] placeholder:text-[#a9a3c9] placeholder:tracking-normal placeholder:font-normal focus-visible:border-[#9381FF] focus-visible:ring-[#9381FF]/40"
                                        />
                                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                    </Field>
                                )}
                            />
                        </div>

                        {/* Submit Btn */}
                        <div className="border-t border-[#B8B8FF]/30 bg-[#F8F7FF] px-6 py-6 sm:px-8">
                            <Button
                                type="submit"
                                className="h-12 w-full rounded-full bg-[#9381FF] font-bold text-white shadow-lg shadow-[#9381FF]/30 transition-transform hover:bg-[#8170f0] hover:scale-[1.01] active:scale-[0.99]"
                            >
                                Sign Up
                            </Button>
                        </div>
                    </form>

                </div>
            </div>
        </div>

    )
}
