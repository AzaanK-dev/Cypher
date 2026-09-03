'use client'

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { useDebounceValue } from 'usehooks-ts'
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema } from "@/schemas/signUpSchema"
import z from "zod"
import axios from "axios"
import { toast } from "@/components/ui/toast"
import { ApiResponse } from "@/types/ApiResponse"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"

export default function Page() {
  const [username, setUsername] = useState("")
  const [usernameMessage, setUsernameMessage] = useState("")
  const [isCheckingUsername, setisCheckingUsername] = useState(false)
  const [isSubmitting, setisSubmitting] = useState(false)

  // debounce value is used bcz i dont want to make request to backend on each click
  const [debouncedUsername, setDebouncedUsername] = useDebounceValue(username, 300)  // default,delay 

  const router = useRouter()
  // zod implimentation
  const form = useForm<z.infer<typeof signUpSchema>>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      username: '',
      email: '',
      password: ''
    }
  })

  
  useEffect(() => {
    const checkUsernameAvailability = async () => {
      if (debouncedUsername) {
        setisCheckingUsername(true)
        setUsernameMessage("")

        try {
          const response = await axios.get(`/api/check-username-availability?username=${debouncedUsername}`)
          console.log(response)
          setUsernameMessage(response.data.message)
        } catch (error) {
          if (axios.isAxiosError<ApiResponse>(error)) {
            setUsernameMessage(
              error.response?.data.message ?? "Error while checking username availability"
            )
          } else {
            setUsernameMessage("Error while checking username availability")
          }
          console.log("Error while checking username availability", error);
        } finally {
          setisCheckingUsername(false)
        }
      }
    }
    checkUsernameAvailability()
  }, [debouncedUsername])


  const onSubmit = async (data: z.infer<typeof signUpSchema>) => {
    setisSubmitting(true)
    try {
      const response = await axios.post("/api/sign-up", data)
      toast.add({
        title: "Success",
        description: response.data.message,
      })
      router.replace(`/verify/${username}`)

    } catch (error) {
      console.log("Error while signup", error)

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
    } finally {
      setisSubmitting(false)
    }


  }


  return (
    <div className="relative min-h-screen overflow-hidden bg-[#F8F7FF] px-4 py-10 sm:px-6 lg:px-8">

      {/* background blobs */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#FFD8BE] opacity-80 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-42 -left-16 h-96 w-96 rounded-full bg-[#9381FF] opacity-30 blur-3xl" />
      <div className="pointer-events-none absolute bottom-8 -right-2 h-72 w-72 rounded-full bg-[#FFD8BE] opacity-40 blur-3xl" />
      <div className="pointer-events-none absolute right-10 top-24 h-24 w-24 rotate-12 rounded-3xl bg-[#B8B8FF] opacity-40 blur-md" />

      <div className="relative mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-lg items-center justify-center">
        <div className="w-full overflow-hidden rounded-[2rem] border border-[#B8B8FF]/40 bg-white shadow-2xl shadow-[#9381FF]/20">

          {/* Header */}
          <div className="relative border-b border-[#FFD8BE] bg-[#FFEEDD] px-6 py-8 sm:px-8">
            {/* sticker accent */}
            <div className="absolute right-6 top-6 h-10 w-10 rotate-6 rounded-2xl bg-[#9381FF] shadow-lg shadow-[#9381FF]/30" />

            <div className="mb-3 inline-flex items-center rounded-full bg-[#9381FF] px-3 py-1 text-xs font-bold text-white">
              Create Account
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-[#2c2350] sm:text-3xl">
              Create Your Profile
            </h1>

            <p className="mt-2 text-sm leading-relaxed text-[#6b638f]">
              Enter your details below to create your account.
            </p>
          </div>

          {/* Form */}
          <form action="" onSubmit={form.handleSubmit(onSubmit)}>
            <div className="px-6 py-8 sm:px-8">
              <div className="space-y-6">

                <Controller
                  name="username"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid} className="space-y-2">
                      <FieldLabel
                        htmlFor={field.name}
                        className="text-sm font-semibold text-[#2c2350]"
                      >
                        Username
                      </FieldLabel>

                      <Input
                        {...field}
                        id={field.name}
                        aria-invalid={fieldState.invalid}
                        placeholder="someguy123"
                        autoComplete="off"
                        className="h-12 rounded-xl border-[#B8B8FF] bg-[#F8F7FF] px-4 text-[#2c2350] placeholder:text-[#a9a3c9] focus-visible:border-[#9381FF] focus-visible:ring-[#9381FF]/40"
                        onChange={(e) => {
                          field.onChange(e)
                          setUsername(e.target.value)
                        }}
                      />

                      {/* Username message */}
                      {isCheckingUsername &&
                        <div className="flex items-center gap-2 -mt-1">
                          <Loader2 className="animate-spin" />
                        </div>
                      }
                      <p
                        className={`text-sm 
                        ${usernameMessage === "Username is available" 
                          ? "text-green-500" : "text-red-500"}`
                        }
                      >
                        {usernameMessage}
                      </p>

                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />


                <Controller
                  name="email"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid} className="space-y-2">
                      <FieldLabel
                        htmlFor={field.name}
                        className="text-sm font-semibold text-[#2c2350]"
                      >
                        Email
                      </FieldLabel>
                      <Input
                        {...field}
                        id={field.name}
                        type="email"
                        aria-invalid={fieldState.invalid}
                        placeholder="someguy@abcmail.com"
                        autoComplete="off"
                        className="h-12 rounded-xl border-[#B8B8FF] bg-[#F8F7FF] px-4 text-[#2c2350] placeholder:text-[#a9a3c9] focus-visible:border-[#9381FF] focus-visible:ring-[#9381FF]/40"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                <Controller
                  name="password"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid} className="space-y-2">
                      <FieldLabel
                        htmlFor={field.name}
                        className="text-sm font-semibold text-[#2c2350]"
                      >
                        Password
                      </FieldLabel>
                      <Input
                        {...field}
                        id={field.name}
                        type="password"
                        aria-invalid={fieldState.invalid}
                        placeholder="••••••••"
                        autoComplete="off"
                        className="h-12 rounded-xl border-[#B8B8FF] bg-[#F8F7FF] px-4 text-[#2c2350] placeholder:text-[#a9a3c9] focus-visible:border-[#9381FF] focus-visible:ring-[#9381FF]/40"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

              </div>
            </div>

            {/* Submit Btn */}
            <div className="border-t border-[#B8B8FF]/30 bg-[#F8F7FF] px-6 py-6 sm:px-8">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-12 w-full rounded-full bg-[#9381FF] font-bold text-white shadow-lg shadow-[#9381FF]/30 transition-transform hover:bg-[#8170f0] hover:scale-[1.01] active:scale-[0.99]"
              >
                {isSubmitting ? (
                  <div className="flex items-center">
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating User
                  </div>
                ) : (
                  "Sign Up"
                )}
              </Button>
            </div>
          </form>


          {/* Sign In */}
          <div className="border-t border-[#B8B8FF]/30 px-6 py-5 text-center text-sm text-[#6b638f]">
            Already have an account?{" "}
            <a
              href="/sign-in"
              className="font-bold text-[#9381FF] underline-offset-4 transition-colors hover:underline"
            >
              Sign In
            </a>
          </div>

        </div>
      </div>
    </div>

  )

}


