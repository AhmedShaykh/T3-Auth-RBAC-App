"use client";
import { useState, useTransition } from "react";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import FormSuccess from "@/components/FormSuccess";
import { useSearchParams } from "next/navigation";
import FormError from "@/components/FormError";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LoginSchema } from "@/lib/schemas";
import { login } from "@/actions/login";
import CardWrapper from "./CardWrapper";
import Link from "next/link";
import * as z from "zod";

const LoginForm = () => {

    const [showTwoFactor, setShowTwoFactor] = useState(false);

    const [error, setError] = useState<string | undefined>("");

    const [success, setSuccess] = useState<string | undefined>("");

    const [isPending, startTransition] = useTransition();

    const searchParams = useSearchParams();

    const callbackUrl = searchParams.get("callbackUrl");

    const urlError = searchParams.get("error") === "OAuthAccountNotLinked" ? "Email already in use with different provider!" : "";

    const form = useForm<z.infer<typeof LoginSchema>>({
        resolver: zodResolver(LoginSchema),
        defaultValues: {
            email: "",
            password: "",
            code: ""
        }
    });

    const onSubmit = (values: z.infer<typeof LoginSchema>) => {

        setError("");

        setSuccess("");

        startTransition(() => {

            login(values, callbackUrl)
                .then((data) => {

                    if (data?.error) {

                        form.reset();

                        setError(data.error);

                    }

                    if (data?.success) {

                        form.reset();

                        setSuccess(data.success);

                    }

                    if (data?.twoFactor) setShowTwoFactor(true);

                })
                .catch(() => setError("Something went wrong!"));
        });
    };

    return (
        <CardWrapper
            headerLabel="Welcome back"
            backButtonLabel="Don't have an account?"
            backButtonHref="/auth/register"
            showSocial
        >
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FieldGroup>
                    {showTwoFactor && (
                        <Controller
                            name="code"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>

                                    <FieldLabel htmlFor="login-code">Two Factor Code</FieldLabel>

                                    <Input {...field} id="login-code" disabled={isPending} placeholder="123456" aria-invalid={fieldState.invalid} />

                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}

                                </Field>
                            )}
                        />
                    )}

                    {!showTwoFactor && (
                        <>
                            <Controller
                                name="email"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>

                                        <FieldLabel htmlFor="login-email">Email</FieldLabel>

                                        <Input {...field} id="login-email" disabled={isPending} placeholder="john.doe@example.com" type="email" aria-invalid={fieldState.invalid} />

                                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}

                                    </Field>
                                )}
                            />

                            <Controller
                                name="password"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>

                                        <FieldLabel htmlFor="login-password">Password</FieldLabel>

                                        <Input {...field} id="login-password" disabled={isPending} placeholder="******" type="password" aria-invalid={fieldState.invalid} />

                                        <Button size="sm" variant="link" asChild className="px-0 font-normal self-start">
                                            <Link href="/auth/reset">Forgot password?</Link>
                                        </Button>

                                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}

                                    </Field>
                                )}
                            />
                        </>
                    )}
                </FieldGroup>

                <FormError message={error || urlError} />

                <FormSuccess message={success} />

                <Button disabled={isPending} type="submit" className="w-full">
                    {showTwoFactor ? "Confirm" : "Login"}
                </Button>
            </form>
        </CardWrapper>
    );
};

export default LoginForm;