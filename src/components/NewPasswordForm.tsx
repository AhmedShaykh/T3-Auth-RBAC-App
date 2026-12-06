"use client";
import { useState, useTransition } from "react";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { useSearchParams } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { newPassword } from "@/actions/new-password";
import { NewPasswordSchema } from "@/lib/schemas";
import FormSuccess from "./FormSuccess";
import CardWrapper from "./CardWrapper";
import FormError from "./FormError";
import * as z from "zod";

const NewPasswordForm = () => {

    const [error, setError] = useState<string | undefined>("");

    const [success, setSuccess] = useState<string | undefined>("");

    const [isPending, startTransition] = useTransition();

    const searchParams = useSearchParams();

    const token = searchParams.get("token");

    const form = useForm<z.infer<typeof NewPasswordSchema>>({
        resolver: zodResolver(NewPasswordSchema),
        defaultValues: {
            password: ""
        }
    });

    const onSubmit = (values: z.infer<typeof NewPasswordSchema>) => {

        setError("");

        setSuccess("");

        startTransition(() => {
            newPassword(values, token)
                .then((data) => {
                    setError(data?.error);
                    setSuccess(data?.success);
                });
        });

    };

    return (
        <CardWrapper
            headerLabel="Enter a new password"
            backButtonLabel="Back to login"
            backButtonHref="/auth/login"
        >
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FieldGroup>
                    <Controller
                        name="password"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>

                                <FieldLabel htmlFor="new-password">Password</FieldLabel>

                                <Input
                                    {...field}
                                    id="new-password"
                                    disabled={isPending}
                                    placeholder="******"
                                    type="password"
                                    aria-invalid={fieldState.invalid}
                                />

                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                            </Field>
                        )}
                    />
                </FieldGroup>

                <FormError message={error} />

                <FormSuccess message={success} />

                <Button disabled={isPending} type="submit" className="w-full">
                    Reset password
                </Button>
            </form>
        </CardWrapper>
    );
};

export default NewPasswordForm;