// 'use client';

// import { MessageCard } from '@/components/MessageCard';
// import { Button } from '@/components/ui/button';
// import { Separator } from '@/components/ui/separator';
// import { Switch } from '@/components/ui/switch';
// import { toast as toastManager } from '@/components/ui/toast';
// import type { Message } from '@/types/message';
// import type { ApiResponse } from '@/types/ApiResponse';
// import { zodResolver } from '@hookform/resolvers/zod';
// import axios, { AxiosError } from 'axios';
// import { Copy, Inbox, Link2, Loader2, RefreshCcw, Sparkles } from 'lucide-react';
// import { User } from 'next-auth';
// import { useSession } from 'next-auth/react';
// import React, { useCallback, useEffect, useState } from 'react';
// import { useForm } from 'react-hook-form';
// import { acceptMessageSchema } from '@/schemas/acceptMessageSchema';

// type ToastOptions = {
//   title: string;
//   description?: string;
//   variant?: 'default' | 'destructive';
// };

// function UserDashboard() {
//   const [messages, setMessages] = useState<Message[]>([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [isSwitchLoading, setIsSwitchLoading] = useState(false);

//   const toast = useCallback((options: ToastOptions) => {
//     toastManager.add({
//       title: options.title,
//       description: options.description,
//       type: options.variant === 'destructive' ? 'error' : 'success',
//     });
//   }, []);

//   const handleDeleteMessage = (messageId: string) => {
//     setMessages((current) => current.filter((message) => message._id !== messageId));
//   };

//   const { data: session } = useSession();

//   const form = useForm<{ acceptMessage: boolean }>({
//     resolver: zodResolver(acceptMessageSchema),
//     defaultValues: { acceptMessage: false },
//   });

//   const { register, watch, setValue } = form;
//   const acceptMessages = watch('acceptMessage');

//   const fetchAcceptMessages = useCallback(async () => {
//     setIsSwitchLoading(true);
//     try {
//       const response = await axios.get<ApiResponse>('/api/accept-messages');
//       setValue('acceptMessage', response.data.isAcceptingMessage ?? false);
//     } catch (error) {
//       const axiosError = error as AxiosError<ApiResponse>;
//       toast({
//         title: 'Error',
//         description:
//           axiosError.response?.data.message ??
//           'Failed to fetch message settings',
//         variant: 'destructive',
//       });
//     } finally {
//       setIsSwitchLoading(false);
//     }
//   }, [setValue, toast]);

//   const fetchMessages = useCallback(
//     async (refresh: boolean = false) => {
//       setIsLoading(true);
//       setIsSwitchLoading(false);
//       try {
//         const response = await axios.get<ApiResponse>('/api/get-messages');
//         setMessages(response.data.messages || []);
//         if (refresh) {
//           toast({
//             title: 'Refreshed Messages',
//             description: 'Showing latest messages',
//           });
//         }
//       } catch (error) {
//         const axiosError = error as AxiosError<ApiResponse>;
//         toast({
//           title: 'Error',
//           description:
//             axiosError.response?.data.message ?? 'Failed to fetch messages',
//           variant: 'destructive',
//         });
//       } finally {
//         setIsLoading(false);
//         setIsSwitchLoading(false);
//       }
//     },
//     [setIsLoading, setMessages, toast]
//   );

//   // Fetch initial state from the server
//   useEffect(() => {
//     if (!session || !session.user) return;

//     fetchMessages();

//     fetchAcceptMessages();
//   }, [session, setValue, toast, fetchAcceptMessages, fetchMessages]);

//   // Handle switch change
//   const handleSwitchChange = async (nextValue: boolean) => {
//     try {
//       const response = await axios.post<ApiResponse>('/api/accept-messages', {
//         acceptMessages: nextValue,
//       });
//       setValue('acceptMessage', nextValue);
//       toast({
//         title: response.data.message,
//         variant: 'default',
//       });
//     } catch (error) {
//       const axiosError = error as AxiosError<ApiResponse>;
//       toast({
//         title: 'Error',
//         description:
//           axiosError.response?.data.message ??
//           'Failed to update message settings',
//         variant: 'destructive',
//       });
//     }
//   };

//   if (!session || !session.user) {
//     return <div></div>;
//   }

//   const { username } = session.user as User;

//   const baseUrl = `${window.location.protocol}//${window.location.host}`;
//   const profileUrl = `${baseUrl}/u/${username}`;

//   const copyToClipboard = () => {
//     navigator.clipboard.writeText(profileUrl);
//     toast({
//       title: 'URL Copied!',
//       description: 'Profile URL has been copied to clipboard.',
//     });
//   };

//   return (
//     <main className="relative flex-1 overflow-hidden bg-[#f8f7ff]">
//       {/* Background blobs */}
//       <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#b8b8ff]/50 blur-3xl" />
//       <div className="pointer-events-none absolute -right-28 top-40 h-96 w-96 rounded-full bg-[#ffd8be]/60 blur-3xl" />
//       <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-[#9381ff]/20 blur-3xl" />

//       <div className="relative mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
//         {/* Header panel */}
//         <section className="relative overflow-hidden rounded-3xl border-2 border-[#9381ff]/20 bg-[#ffeedd] p-6 shadow-[0_20px_60px_-20px_rgba(147,129,255,0.45)] sm:p-10">
//           <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#ffd8be]" />
//           <div className="pointer-events-none absolute -bottom-12 right-24 h-28 w-28 rounded-full bg-[#b8b8ff]/70" />

//           <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
//             <div>
//               <span className="mb-4 inline-flex -rotate-2 items-center gap-1.5 rounded-full bg-[#9381ff] px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-white shadow-lg shadow-[#9381ff]/40">
//                 <Sparkles className="h-3.5 w-3.5" />
//                 Your inbox
//               </span>
//               <h1 className="text-4xl font-black tracking-tight text-[#2b2250] sm:text-5xl">
//                 User{' '}
//                 <span className="relative inline-block">
//                   <span className="relative z-10">Dashboard</span>
//                   <span className="absolute inset-x-0 bottom-1 z-0 h-3 -rotate-1 rounded-full bg-[#b8b8ff]" />
//                 </span>
//               </h1>
//               <p className="mt-3 max-w-md text-base font-medium text-[#2b2250]/70">
//                 Anonymous notes people have sent you. Read, smile, delete.
//               </p>
//             </div>

//             <div className="flex rotate-2 flex-col items-center rounded-2xl border-2 border-[#9381ff]/30 bg-[#f8f7ff] px-6 py-3 shadow-lg shadow-[#9381ff]/20">
//               <span className="text-3xl font-black text-[#9381ff]">
//                 {isLoading ? '–' : messages.length}
//               </span>
//               <span className="text-[11px] font-bold uppercase tracking-widest text-[#2b2250]/60">
//                 {messages.length === 1 ? 'Message' : 'Messages'}
//               </span>
//             </div>
//           </div>
//         </section>

//         {/* Link + Switch */}
//         <section className="mt-8 grid gap-5 lg:grid-cols-3">
//           {/* Unique link */}
//           <div className="relative overflow-hidden rounded-3xl border-2 border-[#9381ff]/20 bg-[#f8f7ff] p-6 shadow-lg shadow-[#9381ff]/10 lg:col-span-2">
//             <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#b8b8ff]/40" />
//             <div className="relative">
//               <div className="mb-3 flex items-center gap-2">
//                 <div className="flex h-9 w-9 -rotate-6 items-center justify-center rounded-xl bg-[#9381ff] text-white shadow-md shadow-[#9381ff]/40">
//                   <Link2 className="h-4 w-4" />
//                 </div>
//                 <h2 className="text-lg font-black text-[#2b2250]">
//                   Copy Your Unique Link
//                 </h2>
//               </div>
//               <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
//                 <input
//                   type="text"
//                   value={profileUrl}
//                   disabled
//                   className="w-full rounded-xl border-2 border-[#b8b8ff]/60 bg-[#ffeedd] px-4 py-2.5 text-sm font-semibold text-[#2b2250]/80 outline-none"
//                 />
//                 <Button
//                   onClick={copyToClipboard}
//                   className="h-11 shrink-0 rounded-xl bg-[#9381ff] px-6 font-bold text-white shadow-lg shadow-[#9381ff]/40 transition-all hover:-translate-y-0.5 hover:bg-[#7f6bff] hover:shadow-xl hover:shadow-[#9381ff]/50"
//                 >
//                   <Copy className="mr-2 h-4 w-4" />
//                   Copy
//                 </Button>
//               </div>
//             </div>
//           </div>

//           {/* Accept messages */}
//           <div className="relative flex flex-col justify-center overflow-hidden rounded-3xl border-2 border-[#9381ff]/20 bg-[#ffd8be]/50 p-6 shadow-lg shadow-[#9381ff]/10">
//             <div className="pointer-events-none absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-[#ffeedd]" />
//             <div className="relative flex items-center justify-between gap-4">
//               <div>
//                 <p className="text-xs font-bold uppercase tracking-widest text-[#2b2250]/60">
//                   Accept Messages
//                 </p>
//                 <p className="mt-1 text-2xl font-black text-[#2b2250]">
//                   {acceptMessages ? 'On' : 'Off'}
//                 </p>
//               </div>
//               <Switch
//                 {...register('acceptMessage')}
//                 checked={acceptMessages}
//                 onCheckedChange={handleSwitchChange}
//                 disabled={isSwitchLoading}
//                 className="scale-125 data-[state=checked]:bg-[#9381ff] data-[state=unchecked]:bg-[#b8b8ff]/60"
//               />
//             </div>
//           </div>
//         </section>

//         <Separator className="my-8 bg-[#9381ff]/20" />

//         {/* Content */}
//         <section>
//           <div className="mb-6 flex items-center justify-between">
//             <h2 className="text-2xl font-black text-[#2b2250]">Inbox</h2>
//             <Button
//               variant="outline"
//               onClick={(e) => {
//                 e.preventDefault();
//                 fetchMessages(true);
//               }}
//               className="h-11 w-11 rounded-xl border-2 border-[#9381ff]/40 bg-[#f8f7ff] p-0 text-[#9381ff] shadow-md shadow-[#9381ff]/20 transition-all hover:-translate-y-0.5 hover:rotate-12 hover:bg-[#b8b8ff]/40 hover:text-[#9381ff]"
//             >
//               {isLoading ? (
//                 <Loader2 className="h-4 w-4 animate-spin" />
//               ) : (
//                 <RefreshCcw className="h-4 w-4" />
//               )}
//             </Button>
//           </div>

//           {isLoading ? (
//             <div role="status" aria-label="Loading messages">
//               <div className="mb-6 flex items-center justify-center gap-2 text-sm font-semibold text-[#9381ff]">
//                 <Loader2 className="h-5 w-5 animate-spin" />
//                 Fetching your messages…
//               </div>
//               <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
//                 {Array.from({ length: 3 }).map((_, i) => (
//                   <div
//                     key={i}
//                     className="h-40 animate-pulse rounded-2xl border-2 border-[#b8b8ff]/40 bg-gradient-to-br from-[#ffeedd] to-[#b8b8ff]/30"
//                   />
//                 ))}
//               </div>
//             </div>
//           ) : messages.length === 0 ? (
//             <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl border-2 border-dashed border-[#9381ff]/40 bg-[#f8f7ff]/80 p-10 text-center backdrop-blur">
//               <div className="mx-auto mb-5 flex h-16 w-16 -rotate-6 items-center justify-center rounded-2xl bg-[#9381ff] text-white shadow-xl shadow-[#9381ff]/40">
//                 <Inbox className="h-8 w-8" />
//               </div>
//               <h2 className="text-xl font-black text-[#2b2250]">
//                 It&apos;s quiet in here
//               </h2>
//               <p className="mt-2 text-sm font-medium text-[#2b2250]/60">
//                 No messages to display. Share your link and watch them roll in.
//               </p>
//             </div>
//           ) : (
//             <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 [&>*]:rounded-2xl [&>*]:border-2 [&>*]:border-[#9381ff]/20 [&>*]:bg-[#f8f7ff] [&>*]:shadow-lg [&>*]:shadow-[#9381ff]/10 [&>*]:transition-all [&>*]:duration-300 hover:[&>*]:-translate-y-1 hover:[&>*]:border-[#9381ff]/60 hover:[&>*]:shadow-xl hover:[&>*]:shadow-[#9381ff]/30 [&>*:nth-child(3n+2)]:bg-[#ffeedd] [&>*:nth-child(3n)]:bg-[#ffd8be]/50">
//               {messages.map((message) => (
//                 <MessageCard
//                   key={message._id}
//                   message={message}
//                   onMessageDelete={handleDeleteMessage}
//                 />
//               ))}
//             </div>
//           )}
//         </section>
//       </div>
//     </main>
//   );
// }

// export default UserDashboard;










'use client';

import { MessageCard } from '@/components/MessageCard';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { toast as toastManager } from '@/components/ui/toast';
import type { Message } from '@/types/message';
import type { ApiResponse } from '@/types/ApiResponse';
import { zodResolver } from '@hookform/resolvers/zod';
import axios, { AxiosError } from 'axios';
import { Copy, Inbox, Link2, Loader2, RefreshCcw, Sparkles } from 'lucide-react';
import { User } from 'next-auth';
import { useSession } from 'next-auth/react';
import React, { useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { acceptMessageSchema } from '@/schemas/acceptMessageSchema';

type ToastOptions = {
  title: string;
  description?: string;
  variant?: 'default' | 'destructive';
};

/* ------------------------------------------------------------------ */
/* Funky toggle (pure CSS, zero extra packages)                        */
/* ------------------------------------------------------------------ */
function FunkyToggle({
  checked,
  disabled,
  onChange,
}: {
  checked: boolean;
  disabled?: boolean;
  onChange: (next: boolean) => void;
}) {
  const [burst, setBurst] = useState(0);
  const [squish, setSquish] = useState(0);

  const handleClick = () => {
    if (disabled) return;
    const next = !checked;
    setSquish((s) => s + 1);
    if (next) setBurst((b) => b + 1);
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(next ? [18, 30, 18] : 12);
    }
    onChange(next);
  };

  const particles = Array.from({ length: 14 });

  return (
    <>
      <style>{`
        @keyframes ft-squish {
          0%   { transform: scale(1, 1); }
          25%  { transform: scale(1.45, 0.65); }
          55%  { transform: scale(0.8, 1.25); }
          80%  { transform: scale(1.1, 0.92); }
          100% { transform: scale(1, 1); }
        }
        @keyframes ft-burst {
          0%   { transform: translate(-50%, -50%) rotate(var(--a)) translateX(0) scale(0.3); opacity: 1; }
          70%  { opacity: 1; }
          100% { transform: translate(-50%, -50%) rotate(var(--a)) translateX(var(--d)) scale(1.3) rotate(220deg); opacity: 0; }
        }
        @keyframes ft-zzz {
          0%   { transform: translate(0, 0) scale(0.6); opacity: 0; }
          20%  { opacity: 1; }
          100% { transform: translate(14px, -38px) scale(1.2); opacity: 0; }
        }
        @keyframes ft-float {
          0%   { transform: translateY(20px) rotate(-10deg) scale(0.7); opacity: 0; }
          25%  { opacity: 0.9; }
          100% { transform: translateY(-70px) rotate(14deg) scale(1.1); opacity: 0; }
        }
        @keyframes ft-wiggle {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-12deg); }
          75% { transform: rotate(12deg); }
        }
        @keyframes ft-ring {
          0%   { transform: scale(0.6); opacity: 0.7; }
          100% { transform: scale(2.4); opacity: 0; }
        }
        .ft-squish { animation: ft-squish 0.55s cubic-bezier(.34,1.56,.64,1); }
        .ft-wiggle { animation: ft-wiggle 0.5s ease-in-out; }
        @media (prefers-reduced-motion: reduce) {
          .ft-anim, .ft-anim * { animation: none !important; transition-duration: 0.01ms !important; }
        }
      `}</style>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label="Accept messages"
        disabled={disabled}
        onClick={handleClick}
        className="ft-anim group relative flex min-h-[72px] w-full touch-manipulation select-none items-center justify-between gap-4 overflow-visible rounded-2xl text-left outline-none transition-transform duration-150 active:scale-95 disabled:cursor-wait disabled:opacity-80 focus-visible:ring-4 focus-visible:ring-[#9381ff]/40"
      >
        {/* Rolling label */}
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-widest text-[#2b2250]/60">
            Accept Messages
          </p>
          <div className="relative mt-1 h-9 overflow-hidden">
            <div
              className="transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)]"
              style={{ transform: checked ? 'translateY(0)' : 'translateY(-50%)' }}
            >
              <p className="h-9 text-3xl font-black leading-9 text-[#9381ff]">Open</p>
              <p className="h-9 text-3xl font-black leading-9 text-[#2b2250]/50">Closed 💤</p>
            </div>
          </div>
        </div>

        {/* Track */}
        <div className="relative h-16 w-[132px] shrink-0">
          {/* Floating mails when ON */}
          {checked &&
            [0, 1, 2].map((i) => (
              <span
                key={i}
                className="pointer-events-none absolute bottom-full text-lg"
                style={{
                  left: `${20 + i * 30}%`,
                  animation: `ft-float 2.4s ease-out ${i * 0.7}s infinite`,
                }}
              >
                ✉️
              </span>
            ))}

          {/* Zzz when OFF */}
          {!checked &&
            ['z', 'Z', 'z'].map((z, i) => (
              <span
                key={i}
                className="pointer-events-none absolute left-[22%] top-0 text-sm font-black text-[#9381ff]/70"
                style={{ animation: `ft-zzz 2.2s ease-out ${i * 0.7}s infinite` }}
              >
                {z}
              </span>
            ))}

          {/* Track body */}
          <div
            className={`absolute inset-0 overflow-hidden rounded-full border-2 shadow-inner transition-colors duration-500 ${
              checked ? 'border-[#9381ff]' : 'border-[#b8b8ff]/70'
            } bg-[#f8f7ff]`}
          >
            {/* Liquid fill */}
            <span
              className="absolute inset-0 bg-gradient-to-r from-[#9381ff] to-[#b8b8ff] transition-[clip-path] duration-700 ease-out"
              style={{
                clipPath: checked
                  ? 'circle(150% at 75% 50%)'
                  : 'circle(0% at 25% 50%)',
              }}
            />
            {/* Labels */}
            <span
              className={`absolute left-4 top-1/2 -translate-y-1/2 text-xs font-black uppercase tracking-widest text-white transition-all duration-500 ${
                checked ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
              }`}
            >
              On
            </span>
            <span
              className={`absolute right-4 top-1/2 -translate-y-1/2 text-xs font-black uppercase tracking-widest text-[#2b2250]/50 transition-all duration-500 ${
                checked ? 'translate-x-4 opacity-0' : 'translate-x-0 opacity-100'
              }`}
            >
              Off
            </span>
          </div>

          {/* Knob */}
          <div
            className="absolute left-1 top-1 h-14 w-14 transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)]"
            style={{ transform: checked ? 'translateX(68px)' : 'translateX(0)' }}
          >
            <div
              key={squish}
              className={`${squish > 0 ? 'ft-squish' : ''} flex h-full w-full items-center justify-center rounded-full border-2 border-white bg-[#ffeedd] text-2xl shadow-lg shadow-[#9381ff]/50`}
            >
              <span key={String(checked)} className="ft-wiggle inline-block">
                {checked ? '🤩' : '😴'}
              </span>
            </div>
          </div>

          {/* Burst particles + shock ring */}
          {burst > 0 && (
            <div key={burst} className="pointer-events-none absolute left-[75%] top-1/2">
              <span
                className="absolute left-0 top-0 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-[#9381ff]"
                style={{ animation: 'ft-ring 0.7s ease-out forwards' }}
              />
              {particles.map((_, i) => (
                <span
                  key={i}
                  className="absolute left-0 top-0 text-base"
                  style={
                    {
                      '--a': `${i * (360 / particles.length)}deg`,
                      '--d': `${70 + (i % 3) * 22}px`,
                      animation: `ft-burst ${0.8 + (i % 3) * 0.12}s cubic-bezier(.2,.8,.3,1) forwards`,
                    } as React.CSSProperties
                  }
                >
                  {['✨', '💌', '💜', '⭐', '🎉', '🧡'][i % 6]}
                </span>
              ))}
            </div>
          )}
        </div>
      </button>
    </>
  );
}

function UserDashboard() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSwitchLoading, setIsSwitchLoading] = useState(false);

  const toast = useCallback((options: ToastOptions) => {
    toastManager.add({
      title: options.title,
      description: options.description,
      type: options.variant === 'destructive' ? 'error' : 'success',
    });
  }, []);

  const handleDeleteMessage = (messageId: string) => {
    setMessages((current) => current.filter((message) => message._id !== messageId));
  };

  const { data: session } = useSession();
  const hasSession = Boolean(session?.user);

  const form = useForm<{ acceptMessage: boolean }>({
    resolver: zodResolver(acceptMessageSchema),
    defaultValues: { acceptMessage: false },
  });

  const { watch, setValue } = form;
  const acceptMessages = watch('acceptMessage');

  const fetchAcceptMessages = useCallback(async () => {
    setIsSwitchLoading(true);
    try {
      const response = await axios.get<ApiResponse>('/api/accept-messages');
      setValue('acceptMessage', response.data.isAcceptingMessage ?? false);
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponse>;
      toast({
        title: 'Error',
        description:
          axiosError.response?.data.message ??
          'Failed to fetch message settings',
        variant: 'destructive',
      });
    } finally {
      setIsSwitchLoading(false);
    }
  }, [setValue, toast]);

  const fetchMessages = useCallback(
    async (refresh: boolean = false) => {
      setIsLoading(true);
      try {
        const response = await axios.get<ApiResponse>('/api/get-messages');
        setMessages(response.data.messages || []);
        if (refresh) {
          toast({
            title: 'Refreshed Messages',
            description: 'Showing latest messages',
          });
        }
      } catch (error) {
        const axiosError = error as AxiosError<ApiResponse>;
        toast({
          title: 'Error',
          description:
            axiosError.response?.data.message ?? 'Failed to fetch messages',
          variant: 'destructive',
        });
      } finally {
        setIsLoading(false);
      }
    },
    [toast]
  );

  // Fetch initial state once the session exists (keyed on a boolean so session
  // refetches on window focus don't re-run this and overwrite the toggle)
  useEffect(() => {
    if (!hasSession) return;

    fetchMessages();
    fetchAcceptMessages();
  }, [hasSession, fetchAcceptMessages, fetchMessages]);

  // Handle switch change (optimistic, rolls back on failure)
  const handleSwitchChange = async (nextValue: boolean) => {
    setValue('acceptMessage', nextValue);
    setIsSwitchLoading(true);
    try {
      const response = await axios.post<ApiResponse>('/api/accept-messages', {
        acceptMessages: nextValue,
      });
      toast({
        title: response.data.message,
        variant: 'default',
      });
    } catch (error) {
      setValue('acceptMessage', !nextValue);
      const axiosError = error as AxiosError<ApiResponse>;
      toast({
        title: 'Error',
        description:
          axiosError.response?.data.message ??
          'Failed to update message settings',
        variant: 'destructive',
      });
    } finally {
      setIsSwitchLoading(false);
    }
  };

  if (!session || !session.user) {
    return <div></div>;
  }

  const { username } = session.user as User;

  const baseUrl = `${window.location.protocol}//${window.location.host}`;
  const profileUrl = `${baseUrl}/u/${username}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(profileUrl);
    toast({
      title: 'URL Copied!',
      description: 'Profile URL has been copied to clipboard.',
    });
  };

  return (
    <main className="relative flex-1 overflow-hidden bg-[#f8f7ff]">
      {/* Background blobs */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#b8b8ff]/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-28 top-40 h-96 w-96 rounded-full bg-[#ffd8be]/60 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-[#9381ff]/20 blur-3xl" />

      <div className="relative mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Header panel */}
        <section className="relative overflow-hidden rounded-3xl border-2 border-[#9381ff]/20 bg-[#ffeedd] p-6 shadow-[0_20px_60px_-20px_rgba(147,129,255,0.45)] sm:p-10">
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#ffd8be]" />
          <div className="pointer-events-none absolute -bottom-12 right-24 h-28 w-28 rounded-full bg-[#b8b8ff]/70" />

          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="mb-4 inline-flex -rotate-2 items-center gap-1.5 rounded-full bg-[#9381ff] px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-white shadow-lg shadow-[#9381ff]/40">
                <Sparkles className="h-3.5 w-3.5" />
                Your inbox
              </span>
              <h1 className="text-4xl font-black tracking-tight text-[#2b2250] sm:text-5xl">
                User{' '}
                <span className="relative inline-block">
                  <span className="relative z-10">Dashboard</span>
                  <span className="absolute inset-x-0 bottom-1 z-0 h-3 -rotate-1 rounded-full bg-[#b8b8ff]" />
                </span>
              </h1>
              <p className="mt-3 max-w-md text-base font-medium text-[#2b2250]/70">
                Anonymous notes people have sent you. Read, smile, delete.
              </p>
            </div>

            <div className="flex w-fit rotate-2 flex-col items-center rounded-2xl border-2 border-[#9381ff]/30 bg-[#f8f7ff] px-6 py-3 shadow-lg shadow-[#9381ff]/20">
              <span className="text-3xl font-black text-[#9381ff]">
                {isLoading ? '–' : messages.length}
              </span>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#2b2250]/60">
                {messages.length === 1 ? 'Message' : 'Messages'}
              </span>
            </div>
          </div>
        </section>

        {/* Link + Switch */}
        <section className="mt-8 grid gap-5 lg:grid-cols-3">
          {/* Unique link */}
          <div className="relative overflow-hidden rounded-3xl border-2 border-[#9381ff]/20 bg-[#f8f7ff] p-6 shadow-lg shadow-[#9381ff]/10 lg:col-span-2">
            <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#b8b8ff]/40" />
            <div className="relative">
              <div className="mb-3 flex items-center gap-2">
                <div className="flex h-9 w-9 -rotate-6 items-center justify-center rounded-xl bg-[#9381ff] text-white shadow-md shadow-[#9381ff]/40">
                  <Link2 className="h-4 w-4" />
                </div>
                <h2 className="text-lg font-black text-[#2b2250]">
                  Copy Your Unique Link
                </h2>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <input
                  type="text"
                  value={profileUrl}
                  disabled
                  className="w-full rounded-xl border-2 border-[#b8b8ff]/60 bg-[#ffeedd] px-4 py-2.5 text-sm font-semibold text-[#2b2250]/80 outline-none"
                />
                <Button
                  onClick={copyToClipboard}
                  className="h-11 shrink-0 rounded-xl bg-[#9381ff] px-6 font-bold text-white shadow-lg shadow-[#9381ff]/40 transition-all hover:-translate-y-0.5 hover:bg-[#7f6bff] hover:shadow-xl hover:shadow-[#9381ff]/50"
                >
                  <Copy className="mr-2 h-4 w-4" />
                  Copy
                </Button>
              </div>
            </div>
          </div>

          {/* Accept messages */}
          <div
            className={`relative flex flex-col justify-center overflow-hidden rounded-3xl border-2 p-5 shadow-lg shadow-[#9381ff]/10 transition-colors duration-700 sm:p-6 ${
              acceptMessages
                ? 'border-[#9381ff]/40 bg-[#ffd8be]/60'
                : 'border-[#9381ff]/20 bg-[#b8b8ff]/25'
            }`}
          >
            <div
              className={`pointer-events-none absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-[#ffeedd] transition-transform duration-700 ${
                acceptMessages ? 'scale-150' : 'scale-100'
              }`}
            />
            <div
              className={`pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-[#9381ff]/20 transition-transform duration-700 ${
                acceptMessages ? 'scale-[2]' : 'scale-75'
              }`}
            />
            <div className="relative">
              <FunkyToggle
                checked={Boolean(acceptMessages)}
                disabled={isSwitchLoading}
                onChange={handleSwitchChange}
              />
            </div>
          </div>
        </section>

        <Separator className="my-8 bg-[#9381ff]/20" />

        {/* Content */}
        <section>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-black text-[#2b2250]">Inbox</h2>
            <Button
              variant="outline"
              onClick={(e) => {
                e.preventDefault();
                fetchMessages(true);
              }}
              className="h-11 w-11 rounded-xl border-2 border-[#9381ff]/40 bg-[#f8f7ff] p-0 text-[#9381ff] shadow-md shadow-[#9381ff]/20 transition-all hover:-translate-y-0.5 hover:rotate-12 hover:bg-[#b8b8ff]/40 hover:text-[#9381ff]"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <RefreshCcw className="h-4 w-4" />
              )}
            </Button>
          </div>

          {isLoading ? (
            <div role="status" aria-label="Loading messages">
              <div className="mb-6 flex items-center justify-center gap-2 text-sm font-semibold text-[#9381ff]">
                <Loader2 className="h-5 w-5 animate-spin" />
                Fetching your messages…
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-40 animate-pulse rounded-2xl border-2 border-[#b8b8ff]/40 bg-gradient-to-br from-[#ffeedd] to-[#b8b8ff]/30"
                  />
                ))}
              </div>
            </div>
          ) : messages.length === 0 ? (
            <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl border-2 border-dashed border-[#9381ff]/40 bg-[#f8f7ff]/80 p-10 text-center backdrop-blur">
              <div className="mx-auto mb-5 flex h-16 w-16 -rotate-6 items-center justify-center rounded-2xl bg-[#9381ff] text-white shadow-xl shadow-[#9381ff]/40">
                <Inbox className="h-8 w-8" />
              </div>
              <h2 className="text-xl font-black text-[#2b2250]">
                It&apos;s quiet in here
              </h2>
              <p className="mt-2 text-sm font-medium text-[#2b2250]/60">
                No messages to display. Share your link and watch them roll in.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 [&>*]:rounded-2xl [&>*]:border-2 [&>*]:border-[#9381ff]/20 [&>*]:bg-[#f8f7ff] [&>*]:shadow-lg [&>*]:shadow-[#9381ff]/10 [&>*]:transition-all [&>*]:duration-300 hover:[&>*]:-translate-y-1 hover:[&>*]:border-[#9381ff]/60 hover:[&>*]:shadow-xl hover:[&>*]:shadow-[#9381ff]/30 [&>*:nth-child(3n+2)]:bg-[#ffeedd] [&>*:nth-child(3n)]:bg-[#ffd8be]/50">
              {messages.map((message) => (
                <MessageCard
                  key={message._id}
                  message={message}
                  onMessageDelete={handleDeleteMessage}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default UserDashboard;