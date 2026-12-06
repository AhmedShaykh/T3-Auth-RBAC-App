"use client";
import { useState, useTransition } from "react";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { register } from "@/actions/register";
import { RegisterSchema } from "@/lib/schemas";
import CardWrapper from "./CardWrapper";
import FormSuccess from "./FormSuccess";
import FormError from "./FormError";
import * as z from "zod";

const RegisterForm = () => {

    const [error, setError] = useState<string | undefined>("");

    const [sucess, setSucess] = useState<string | undefined>("");

    const [isPending, startTransition] = useTransition();

    const form = useForm<z.infer<typeof RegisterSchema>>({
        resolver: zodResolver(RegisterSchema),
        defaultValues: {
            email: "",
            password: "",
            name: ""
        }
    });

    const onSubmit = (values: z.infer<typeof RegisterSchema>) => {

        setError("");

        setSucess("");

        startTransition(() => {
            register(values)
                .then((data) => {
                    setError(data.error);
                    setSucess(data.success);
                });
        });
    };

    return (
        <CardWrapper
            headerLabel="Create an account"
            backButtonLabel="Already have an account?"
            backButtonHref="/auth/login"
            showSocial
        >
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FieldGroup>
                    <Controller
                        name="name"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>

                                <FieldLabel htmlFor="register-name">Name</FieldLabel>

                                <Input
                                    {...field}
                                    id="register-name"
                                    disabled={isPending}
                                    placeholder="John Doe"
                                    aria-invalid={fieldState.invalid}
                                />

                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}

                            </Field>
                        )}
                    />

                    <Controller
                        name="email"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>

                                <FieldLabel htmlFor="register-email">Email</FieldLabel>

                                <Input
                                    {...field}
                                    id="register-email"
                                    disabled={isPending}
                                    placeholder="john.doe@example.com"
                                    type="email"
                                    aria-invalid={fieldState.invalid}
                                />

                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}

                            </Field>
                        )}
                    />

                    <Controller
                        name="password"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>

                                <FieldLabel htmlFor="register-password">Password</FieldLabel>

                                <Input
                                    {...field}
                                    id="register-password"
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

                <FormSuccess message={sucess} />

                <Button disabled={isPending} type="submit" className="w-full">
                    Create an account
                </Button>
            </form>
        </CardWrapper>
    );
};

export default RegisterForm;