import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import bgImage from "@/../public/images/elegant-shopping-bags-and-fashion-items.jpg";
import Image from "next/image";
import { LoginForm } from "@/components/auth/login-form";
import { SITE_NAME } from "@/lib/secret";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login",
};

const LoginPage = () => {
  return (
    <main className="min-h-screen flex">
      {/* Left side - Form */}
      <section className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          <div className="space-y-2">
            <Link href="/" className="inline-flex items-center gap-2 text-primary">
              <ShoppingBag className="size-8" />
              <span className="text-2xl font-semibold">{SITE_NAME}</span>
            </Link>
            <h1 className="text-4xl font-bold tracking-tight text-balance mt-8">Welcome back</h1>
            <p className="text-muted-foreground text-lg">Sign in to your account to continue shopping</p>
          </div>

          <LoginForm />

          <p className="text-center text-base text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="font-medium text-primary hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </section>

      {/* Right side - Image/Branding */}
      <section className="hidden lg:flex flex-1 bg-fuchsia-200 items-center justify-center p-12">
        <div className="max-w-md space-y-6 text-center">
          <div className="space-y-4">
            <h2 className="text-5xl font-bold text-balance leading-tight text-foreground">
              Discover your perfect style
            </h2>
            <p className="text-lg text-muted-foreground">
              Shop the latest trends with exclusive deals and personalized recommendations just for you.
            </p>
          </div>
          <div className="pt-8">
            <Image src={bgImage} alt="Shopping illustration" className="rounded-2xl shadow-2xl" />
          </div>
        </div>
      </section>
    </main>
  );
};

export default LoginPage;
