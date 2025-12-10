"use client";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input, PasswordInput } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import Link from "next/link";
import SocialLogin from "./social-login";
import { LoginInput, loginSchema } from "@/validators/login-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { Field, FieldError, FieldLabel } from "../ui/field";
import { toast } from "sonner";
import { Spinner } from "../ui/spinner";
import { useLoginMutation } from "@/store/api/auth";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/lib/routes";

export function LoginForm() {
  const [handleLogin, { data, error, isLoading }] = useLoginMutation();
  const router = useRouter();

  const methods = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      isRemember: false,
    },
  });
  const { handleSubmit, control, setError } = methods;

  useEffect(() => {
    if (data) {
      toast.success(data?.message);
      router.push(ROUTES.dashboard.dashboard);
    }
    if (error) {
      const err = (error as FetchBaseQueryError).data as any;
      const inputError = err?.inputError;
      if (inputError) setError(inputError?.email ? "email" : "password", { message: err?.message });
      else toast.error(err?.message);
    }
  }, [data, router, error, setError]);

  const onSubmit: SubmitHandler<LoginInput> = async (formData) => {
    await handleLogin(formData);
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-4">
          <Controller
            name="email"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="gap-1">
                <FieldLabel htmlFor={field.name}>Email address</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder="john@example.com"
                  className="h-12"
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
          <Controller
            name="password"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="gap-1">
                <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                <PasswordInput
                  {...field}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter your password"
                  className="h-12"
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
        </div>

        <div className="flex items-center justify-between">
          <Controller
            name="isRemember"
            control={control}
            render={({ field, fieldState }) => (
              <div className="flex items-center gap-2">
                <Checkbox id={field.name} checked={field.value} onCheckedChange={field.onChange} />
                <Label htmlFor={field.name} className="text-base font-normal cursor-pointer">
                  Remember me
                </Label>
              </div>
            )}
          />
          <Link href="/forgot-password" className="text-base font-medium text-primary hover:underline">
            Forgot password?
          </Link>
        </div>

        <Button type="submit" className="w-full h-12" disabled={isLoading}>
          {isLoading ? (
            <>
              <Spinner /> Loading...
            </>
          ) : (
            "Login"
          )}
        </Button>
      </form>
      <SocialLogin />
    </div>
  );
}
