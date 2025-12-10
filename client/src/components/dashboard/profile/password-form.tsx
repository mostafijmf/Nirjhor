"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input, PasswordInput } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { updateUserPasswordById } from "@/fetch-api/user";
import { IUser } from "@/types";
import { ChangePasswordInput, changePasswordSchema } from "@/validators/profile-settings-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronRight, Lock } from "lucide-react";
import { useState } from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { toast } from "sonner";

const PasswordForm = ({ user }: { user: IUser }) => {
  const [isEdit, setIsEdit] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const methods = useForm<ChangePasswordInput>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      oldPassword: "",
      password: "",
      confirmPassword: "",
    },
  });
  const { handleSubmit, control, setError, reset } = methods;

  const handleClose = () => {
    setIsEdit(false);
    reset();
  };

  const onSubmit: SubmitHandler<ChangePasswordInput> = async (formData) => {
    if (!user._id) return;
    try {
      setIsLoading(true);
      const { data, error, message, success } = await updateUserPasswordById(user?._id, formData);
      console.log(data);
      if (success) {
        toast.success(message);
        handleClose();
      }
      if (error) toast.error(message);
    } catch (error: any) {
      toast.error(error?.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const InputField = ({
    inputName,
    inputLabel,
    placeholder,
  }: {
    inputName: keyof ChangePasswordInput;
    inputLabel: string;
    placeholder: string;
  }) => (
    <div className="p-4 rounded-lg bg-muted">
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-md text-foreground bg-foreground/5">
          <Lock className="size-5" />
        </div>
        <div className="w-full">
          <Controller
            name={inputName}
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="gap-1">
                <FieldLabel htmlFor={field.name} className="text-sm text-muted-foreground">
                  {inputLabel}
                </FieldLabel>
                <PasswordInput
                  {...field}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder={placeholder}
                  className={"w-full bg-background shadow-none"}
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
        </div>
      </div>
    </div>
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Card className="border-border shadow-none w-full mt-5">
        <CardHeader className="gap-1 relative">
          <CardTitle className="font-normal text-lg">Password Update</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {isEdit ? (
            <>
              <InputField inputName="oldPassword" inputLabel="Old Password" placeholder="Enter old password" />
              <InputField inputName="password" inputLabel="New Password" placeholder="Enter new password" />
              <InputField
                inputName="confirmPassword"
                inputLabel="Confirm Password"
                placeholder="Enter confirm password"
              />

              <div className="flex gap-x-4 pt-2">
                <Button disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Spinner /> Saving...
                    </>
                  ) : (
                    "Update Password"
                  )}
                </Button>
                <Button variant={"outline"} onClick={handleClose}>
                  Cancel
                </Button>
              </div>
            </>
          ) : (
            <button
              onClick={() => setIsEdit(true)}
              className="p-4 rounded-lg bg-muted cursor-pointer w-full text-start flex items-center justify-between transition hover:bg-muted/50"
            >
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-md text-foreground bg-foreground/5">
                  <Lock className="size-5" />
                </div>
                <div className="w-full">
                  <p className="text-sm text-muted-foreground">Password</p>
                  <p>Change Password</p>
                </div>
              </div>
              <ChevronRight className="size-6" />
            </button>
          )}
        </CardContent>
      </Card>
    </form>
  );
};

export default PasswordForm;
