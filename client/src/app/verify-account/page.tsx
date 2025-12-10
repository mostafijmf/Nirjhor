import { Button } from "@/components/ui/button";
import { verifyToken } from "@/fetch-api/auth";
import { ROUTES } from "@/lib/routes";
import { SITE_NAME } from "@/lib/secret";
import { CheckCircle2, ShoppingBag, XCircle } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Verify Account",
};

const VerifyPage = async ({ searchParams }: { searchParams: Promise<{ token: string | undefined }> }) => {
  const { token } = await searchParams;
  if (!token) return notFound();

  const { data, error, message, success } = await verifyToken(token);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-muted/20 to-accent/10">
      <div className="w-full max-w-md">
        <div className="bg-card rounded-2xl shadow-xl p-8 space-y-6 border border-border">
          {/* Logo */}
          <div className="flex justify-center pb-4">
            <Link href="/" className="inline-flex items-center gap-2 text-primary">
              <ShoppingBag className="size-8" />
              <span className="text-2xl font-semibold">{SITE_NAME}</span>
            </Link>
          </div>

          {success ? (
            <div className="text-center space-y-6 pb-7">
              <div className="flex justify-center">
                <div className="relative">
                  <div className="size-20 rounded-full bg-green-600/10 flex items-center justify-center animate-scale-in">
                    <CheckCircle2 className="size-10 text-green-600" />
                  </div>
                  {/* <div className="absolute inset-0 rounded-full bg-green-600/20 animate-ping" /> */}
                </div>
              </div>
              <div className="space-y-3">
                <h1 className="text-2xl font-semibold text-balance">Email verified successfully!</h1>
                <p className="text-muted-foreground">{message}</p>
              </div>
              <div className="pt-4 space-y-5">
                <Button asChild className="w-full" size="lg">
                  <Link href={ROUTES.login}>Continue to Login</Link>
                </Button>
                <Button asChild variant="outline" className="w-full bg-transparent" size="lg">
                  <Link href={ROUTES.shop}>Browse Products</Link>
                </Button>
              </div>
            </div>
          ) : error ? (
            <div className="text-center space-y-6 pb-7">
              <div className="flex justify-center">
                <div className="size-20 rounded-full bg-destructive/10 flex items-center justify-center animate-scale-in">
                  <XCircle className="size-10 text-destructive" />
                </div>
              </div>
              <div className="space-y-2">
                <h1 className="text-2xl font-semibold text-balance">Verification failed</h1>
                <p className="text-muted-foreground">{message}</p>
              </div>
              <div className="pt-4 space-y-5">
                <Button asChild className="w-full" size="lg">
                  <Link href={ROUTES.signup}>Request New Link</Link>
                </Button>
                <Button asChild variant="outline" className="w-full bg-transparent" size="lg">
                  <Link href={ROUTES.home}>Back to Home</Link>
                </Button>
              </div>
            </div>
          ) : null}

          {/* Footer */}
          <div className="pt-6 border-t border-border">
            <p className="text-center text-sm text-muted-foreground">
              Need help?{" "}
              <Link href={ROUTES.contact} className="font-medium text-primary hover:underline">
                Contact Support
              </Link>
            </p>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-6 text-center">
          <p className="text-sm text-muted-foreground">
            By verifying your email, you agree to our{" "}
            <Link href={ROUTES.termsAndConditions} className="text-primary hover:underline">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href={ROUTES.privacyPolicy} className="text-primary hover:underline">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default VerifyPage;
