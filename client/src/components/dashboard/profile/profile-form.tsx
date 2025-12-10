"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { updateUserById } from "@/fetch-api/user";
import { IUser } from "@/types";
import { ProfileInput, profileSchema } from "@/validators/profile-settings-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Edit, Mail, Phone, User } from "lucide-react";
import { useState } from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { toast } from "sonner";

const ProfileForm = ({ user }: { user: IUser }) => {
  const [isEdit, setIsEdit] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const methods = useForm<ProfileInput>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || "",
    },
  });
  const { handleSubmit, control, reset } = methods;

  const handleClose = () => {
    setIsEdit(false);
    reset();
  };

  const onSubmit: SubmitHandler<ProfileInput> = async (formData) => {
    if (!user._id) return;
    try {
      setIsLoading(true);
      const { error, message, success } = await updateUserById(user?._id, formData);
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

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Card className="border-border shadow-none w-full mt-5">
        <CardHeader className="gap-1 relative">
          <CardTitle className="font-normal text-lg">Contact Information</CardTitle>
          <CardDescription>Update your personal details</CardDescription>

          {!isEdit && (
            <Button className="absolute top-0 right-5" variant={"ghost"} onClick={() => setIsEdit(true)}>
              <Edit className="size-5" /> Edit
            </Button>
          )}
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 rounded-lg bg-muted">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-md text-foreground bg-foreground/5">
                <User className="size-5" />
              </div>
              <div className="w-full">
                <Controller
                  name="name"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid} className="gap-1">
                      <FieldLabel htmlFor={field.name} className="text-sm text-muted-foreground">
                        Your Name
                      </FieldLabel>
                      {isEdit ? (
                        <>
                          <Input
                            {...field}
                            id={field.name}
                            aria-invalid={fieldState.invalid}
                            placeholder="Enter your full name"
                            className={"w-full bg-background shadow-none"}
                          />
                          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </>
                      ) : (
                        <input readOnly value={user?.name || "──"} className="outline-none" />
                      )}
                    </Field>
                  )}
                />
              </div>
            </div>
          </div>
          <div className="p-4 rounded-lg bg-muted">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-md text-foreground bg-foreground/5">
                <Mail className="size-5" />
              </div>
              <div className="w-full">
                <Controller
                  name="email"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid} className="gap-1">
                      <FieldLabel htmlFor={field.name} className="text-sm text-muted-foreground">
                        Email Address
                      </FieldLabel>
                      {isEdit ? (
                        <>
                          <Input
                            {...field}
                            id={field.name}
                            aria-invalid={fieldState.invalid}
                            placeholder="john@example.com"
                            className={"w-full bg-background shadow-none"}
                          />
                          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </>
                      ) : (
                        <input readOnly value={user?.email || "──"} className="outline-none" />
                      )}
                    </Field>
                  )}
                />
              </div>
            </div>
          </div>
          <div className="p-4 rounded-lg bg-muted">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-md text-foreground bg-foreground/5">
                <Phone className="size-5" />
              </div>
              <div className="w-full">
                <Controller
                  name="phone"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid} className="gap-1">
                      <FieldLabel htmlFor={field.name} className="text-sm text-muted-foreground">
                        Phone Number
                      </FieldLabel>
                      {isEdit ? (
                        <>
                          <Input
                            {...field}
                            id={field.name}
                            aria-invalid={fieldState.invalid}
                            placeholder="Phone number"
                            className={"w-full bg-background shadow-none"}
                          />
                          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </>
                      ) : (
                        <input readOnly value={user?.phone || "──"} className="outline-none" />
                      )}
                    </Field>
                  )}
                />
              </div>
            </div>
          </div>
          {isEdit && (
            <div className="flex gap-x-4 pt-2">
              <Button disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Spinner /> Saving...
                  </>
                ) : (
                  "Save Changes"
                )}
              </Button>
              <Button variant={"outline"} onClick={handleClose}>
                Cancel
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </form>
  );
};

export default ProfileForm;
