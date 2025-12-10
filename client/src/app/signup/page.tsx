import { Metadata } from "next";
import bgImage from "@/../public/images/happy-people-shopping-online-with-packages.jpg";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { SITE_NAME } from "@/lib/secret";
import { SignupForm } from "@/components/auth/signup-form";

export const metadata: Metadata = {
  title: "Signup",
};

const SignupPage = () => {
  return (
    <main className="min-h-screen flex">
      {/* Left side - Image/Branding */}
      <section className="hidden lg:flex flex-1 bg-green-700 items-center justify-center p-12">
        <div className="max-w-md space-y-6 text-center">
          <div className="space-y-4">
            <h2 className="text-5xl font-bold text-balance leading-tight text-foreground">
              Join our community of style enthusiasts
            </h2>
            <p className="text-lg text-muted">
              Create an account to unlock exclusive perks, early access to sales, and personalized shopping experiences.
            </p>
          </div>
          <div className="pt-8">
            <Image src={bgImage} alt="Shopping community" className="rounded-2xl shadow-2xl" />
          </div>
        </div>
      </section>

      {/* Right side - Form */}
      <section className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          <div className="space-y-2">
            <Link href="/" className="inline-flex items-center gap-2 text-primary">
              <ShoppingBag className="size-8" />
              <span className="text-2xl font-semibold">{SITE_NAME}</span>
            </Link>
            <h1 className="text-4xl font-bold tracking-tight text-balance mt-8">Create your account</h1>
            <p className="text-muted-foreground text-lg">Start your shopping journey with us today</p>
          </div>

          <SignupForm />

          <p className="text-center text-base text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-primary hover:underline">
              Login
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
};

export default SignupPage;
