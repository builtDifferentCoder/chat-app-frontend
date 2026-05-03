"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

const signUpSchema = z.object({
  name: z.string().min(2),
  username: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(8),
  agreeToTerms: z.literal(true),
});

type SignUpFormValues = z.infer<typeof signUpSchema>;

export function SignUpView() {
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      username: "",
      email: "",
      password: "",
    },
  });

  function onSubmit(data: SignUpFormValues) {
    console.log(data);
  }

 return (
  <div className="flex min-h-screen items-center justify-center px-4 py-4 sm:px-6 sm:py-6">
    <div className="h-[calc(100vh-2rem)] w-full max-w-[1200px] overflow-hidden rounded-[32px] bg-white shadow-xl sm:h-[calc(100vh-3rem)] lg:h-[calc(100vh-4rem)]">
      <div className="flex h-full">
        {/* LEFT SIDE */}
        <div className="relative hidden w-1/2 overflow-hidden bg-[var(--blue-500)] lg:block">
          <Image
            src="/Frame.png"
            alt="background"
            fill
            priority
            className="object-cover"
          />

          <div className="absolute left-8 top-8 z-20 flex items-center gap-2">
            <Image
              src="/logo.svg"
              alt="logo"
              width={28}
              height={28}
            />
            <span className="text-lg font-bold text-white">
              Tasky
            </span>
          </div>

          <Image
            src="/background.png"
            alt="preview"
            width={900}
            height={900}
            className="absolute right-[-22%] top-1/2 z-10 w-[120%] -translate-y-1/2"
          />
        </div>

        {/* RIGHT SIDE */}
        <div className="flex h-full w-full items-center justify-center px-6 py-8 sm:px-10 md:px-12 lg:w-1/2 lg:px-16 xl:px-20">
          <div className="w-full max-w-[420px]">
            <div className="text-center">
              <h1 className="text-[28px] leading-[36px] font-semibold text-black p-6">
              Welcome to Tasky!
            </h1>
            <p className="mt-6 text-sm text-gray-500">
              Register now and start your adventure.
            </p>
            </div>
            <Button
        type="button"
        variant="outline"
        className="m-12 h-8 w-full rounded-[10px] border border-[var(--grey-100)] bg-transparent px-3 text-[var(--text-md)] font-medium text-[var(--grey-500)] hover:bg-[var(--grey-50)]"
      >
        <svg viewBox="0 0 24 24" className="mr-2 h-5 w-5" aria-hidden="true">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
        </svg>
        Register with Google
      </Button>
          </div>
        </div>
      </div>
    </div>
  </div>
);

}
