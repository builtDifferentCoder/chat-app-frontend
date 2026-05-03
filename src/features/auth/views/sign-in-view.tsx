
import Image from "next/image"
export function SignInView(){
    return <div className="min-h-screen flex items-center justify-center">

         <div className="h-[calc(100vh-2rem)] sm:h-[calc(100vh-3rem)] lg:h-[calc(100vh-4rem)] w-6xl overflow-hidden rounded-[32px] bg-white shadow-xl">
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
                      <span className="text-lg font-bold text-white">Tasky</span>
                    </div>
        
                    <Image
                      src="/background.png"
                      alt="preview"
                      width={900}
                      height={700}
                      className="absolute right-[-22%] top-1/2 z-10 w-[120%] -translate-y-1/2"
                    />
                  </div>
                  </div>
                      {/* RIGHT SIDE */}
<div className="flex w-full flex-col bg-[var(--color-background)] lg:w-1/2">
  {/* form content */}
  <div className="flex flex-1 items-center justify-center px-6 py-8 sm:px-10 lg:px-16">
    <div className="w-full max-w-[420px]">
      <div className="mb-10 text-center">
        <h1 className="p-10 text-[28px] leading-[36px] font-semibold text-[var(--color-text-primary)]">
          Welcome to Tasky!
        </h1>

        <p className="text-[var(--text-md)] leading-[24px] text-[var(--grey-400)]">
          Register now and start your adventure.
        </p>
      </div>

      <Button
        type="button"
        variant="outline"
        className="mb-8 h-11 w-full rounded-[12px] border border-[var(--grey-100)] bg-transparent px-3 text-[var(--text-md)] font-medium text-[var(--grey-500)] hover:bg-[var(--grey-50)]"
      >
        <svg viewBox="0 0 24 24" className="mr-2 h-5 w-5" aria-hidden="true">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
        </svg>
        Register with Google
      </Button>

      <div className="relative mb-8">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-[var(--grey-100)]" />
        </div>

        <div className="relative flex justify-center">
          <span className="bg-[var(--color-background)] px-4 text-[var(--text-sm)] text-[var(--grey-400)]">
            or
          </span>
        </div>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="mb-2 block text-sm font-medium text-[var(--grey-500)]">
                    Name
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder="Your name..."
                      className="h-11 rounded-[12px] border border-[var(--grey-100)] px-4 text-sm placeholder:text-[var(--grey-300)] focus-visible:ring-0"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="mb-2 block text-sm font-medium text-[var(--grey-500)]">
                    Username
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder="Your username..."
                      className="h-11 rounded-[12px] border border-[var(--grey-100)] px-4 text-sm placeholder:text-[var(--grey-300)] focus-visible:ring-0"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="mb-2 block text-sm font-medium text-[var(--grey-500)]">
                  Email
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder="Email..."
                    className="h-11 rounded-[12px] border border-[var(--grey-100)] px-4 text-sm placeholder:text-[var(--grey-300)] focus-visible:ring-0"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="mb-2 block text-sm font-medium text-[var(--grey-500)]">
                  Password
                </FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input
                      {...field}
                      type={showPassword ? "text" : "password"}
                      placeholder="Your password..."
                      className="h-11 rounded-[12px] border border-[var(--grey-100)] px-4 pr-11 text-sm placeholder:text-[var(--grey-300)] focus-visible:ring-0"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--grey-400)] hover:text-[var(--grey-500)]"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="agreeToTerms"
            render={({ field }) => (
              <FormItem className="flex flex-row items-start space-x-2 space-y-0 pt-1">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    className="mt-0.5 border-[var(--grey-200)]"
                  />
                </FormControl>

                <FormLabel className="text-sm font-normal text-[var(--grey-400)]">
                  I agree to all the{" "}
                  <Link
                    href="#"
                    className="font-medium text-[var(--blue-500)] hover:underline"
                  >
                    Terms
                  </Link>{" "}
                  &{" "}
                  <Link
                    href="#"
                    className="font-medium text-[var(--blue-500)] hover:underline"
                  >
                    Privacy Policy
                  </Link>
                </FormLabel>
              </FormItem>
            )}
          />

          <Button
            type="submit"
            className="h-11 w-full rounded-[12px] bg-[var(--color-primary)] text-[18px] font-medium text-white hover:bg-[var(--color-primary-hover)]"
          >
            Register
          </Button>
        </form>
      </Form>

      <p className="mt-5 text-center text-sm text-[var(--grey-400)]">
        Already have an account?{" "}
        <Link
          href="/sign-in"
          className="font-medium text-[var(--blue-500)] hover:underline"
        >
          Log in
        </Link>
      </p>
    </div>
  </div>

  <div className="mb-6 text-center text-[var(--text-xs)] text-[var(--grey-400)]">
    © 2025 Made For Test Task
  </div>
</div>
          </div>
    </div>
}