"use client";
import { useState, useTransition } from "react";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { reset } from "@/actions/reset";
import { ResetSchema } from "@/lib/schemas";
import CardWrapper from "./CardWrapper";
import FormError from "./FormError";
import FormSuccess from "./FormSuccess";
import * as z from "zod";

const ResetForm = () => {

    const [error, setError] = useState<string | undefined>("");

    const [success, setSuccess] = useState<string | undefined>("");

    const [isPending, startTransition] = useTransition();

    const form = useForm<z.infer<typeof ResetSchema>>({
        resolver: zodResolver(ResetSchema),
        defaultValues: {
            email: ""
        }
    });

    const onSubmit = (values: z.infer<typeof ResetSchema>) => {

        setError("");

        setSuccess("");

        startTransition(() => {
            reset(values)
                .then((data) => {
                    setError(data?.error);
                    setSuccess(data?.success);
                });
        });
    };

    return (
        <CardWrapper
            headerLabel="Forgot your password?"
            backButtonLabel="Back to login"
            backButtonHref="/auth/login"
        >
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FieldGroup>
                    <Controller
                        name="email"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor="reset-email">Email</FieldLabel>

                                <Input
                                    {...field}
                                    id="reset-email"
                                    disabled={isPending}
                                    placeholder="john.doe@example.com"
                                    type="email"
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
                    Send reset email
                </Button>
            </form>
        </CardWrapper>
    )
};

export default ResetForm;