"use client";
import { useState, useTransition } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useCurrentUser } from "@/hooks/use-current-user";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { settings } from "@/actions/settings";
import { useSession } from "next-auth/react";
import { UserRole } from "@prisma/client";
import { SettingsSchema } from "@/lib/schemas";
import { Button } from "@/components/ui/button";
import {
    Field,
    FieldContent,
    FieldDescription,
    FieldError,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import FormError from "@/components/FormError";
import FormSuccess from "@/components/FormSuccess";
import * as z from "zod";

const SettingsPage = () => {

    const [error, setError] = useState<string | undefined>();

    const [success, setSuccess] = useState<string | undefined>();

    const [isPending, startTransition] = useTransition();

    const { update } = useSession();

    const user = useCurrentUser();

    const form = useForm<z.infer<typeof SettingsSchema>>({
        resolver: zodResolver(SettingsSchema),
        defaultValues: {
            name: user?.name || undefined,
            email: user?.email || undefined,
            password: undefined,
            newPassword: undefined,
            role: user?.role || undefined,
            isTwoFactorEnabled: user?.isTwoFactorEnabled || undefined
        }
    });

    const onSubmit = (values: z.infer<typeof SettingsSchema>) => {

        setError(undefined);

        setSuccess(undefined);

        startTransition(() => {
            settings(values)
                .then((data) => {
                    if (data.error) {
                        setError(data.error);
                    }

                    if (data.success) {
                        update();
                        setSuccess(data.success);
                    }
                })
                .catch(() => setError("Something went wrong!"));
        });

    };

    return (
        <Card className="w-full max-w-[600px] shadow-md">
            <CardHeader>
                <p className="text-center text-2xl font-semibold">Settings</p>
            </CardHeader>

            <CardContent>
                <form
                    className="space-y-6"
                    onSubmit={form.handleSubmit(onSubmit)}
                >
                    <div className="space-y-4">
                        <Controller
                            control={form.control}
                            name="name"
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="name">Name</FieldLabel>

                                    <Input
                                        {...field}
                                        id="name"
                                        value={field.value ?? ""}
                                        placeholder="John Doe"
                                        disabled={isPending}
                                        aria-invalid={fieldState.invalid}
                                    />

                                    <FieldError errors={[fieldState.error]} />
                                </Field>
                            )}
                        />

                        {user?.isOAuth === false && (
                            <>
                                <Controller
                                    control={form.control}
                                    name="email"
                                    render={({ field, fieldState }) => (
                                        <Field data-invalid={fieldState.invalid}>
                                            <FieldLabel htmlFor="email">Email</FieldLabel>

                                            <Input
                                                {...field}
                                                id="email"
                                                value={field.value ?? ""}
                                                placeholder="john.doe@example.com"
                                                type="email"
                                                disabled={isPending}
                                                aria-invalid={fieldState.invalid}
                                            />

                                            <FieldError errors={[fieldState.error]} />
                                        </Field>
                                    )}
                                />

                                <Controller
                                    control={form.control}
                                    name="password"
                                    render={({ field, fieldState }) => (
                                        <Field data-invalid={fieldState.invalid}>
                                            <FieldLabel htmlFor="password">
                                                Password
                                            </FieldLabel>

                                            <Input
                                                {...field}
                                                id="password"
                                                value={field.value ?? ""}
                                                placeholder="••••••••"
                                                type="password"
                                                disabled={isPending}
                                                aria-invalid={fieldState.invalid}
                                            />

                                            <FieldError errors={[fieldState.error]} />
                                        </Field>
                                    )}
                                />

                                <Controller
                                    control={form.control}
                                    name="newPassword"
                                    render={({ field, fieldState }) => (
                                        <Field data-invalid={fieldState.invalid}>
                                            <FieldLabel htmlFor="newPassword">
                                                New Password
                                            </FieldLabel>

                                            <Input
                                                {...field}
                                                id="newPassword"
                                                value={field.value ?? ""}
                                                placeholder="••••••••"
                                                type="password"
                                                disabled={isPending}
                                                aria-invalid={fieldState.invalid}
                                            />

                                            <FieldError errors={[fieldState.error]} />
                                        </Field>
                                    )}
                                />
                            </>
                        )}

                        <Controller
                            control={form.control}
                            name="role"
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="role">Role</FieldLabel>

                                    <Select
                                        disabled={isPending}
                                        onValueChange={field.onChange}
                                        value={field.value}
                                    >
                                        <SelectTrigger
                                            id="role"
                                            aria-invalid={fieldState.invalid}
                                        >
                                            <SelectValue placeholder="Select a role" />
                                        </SelectTrigger>

                                        <SelectContent>
                                            <SelectItem value={UserRole.ADMIN}>
                                                Admin
                                            </SelectItem>

                                            <SelectItem value={UserRole.USER}>
                                                User
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>

                                    <FieldError errors={[fieldState.error]} />
                                </Field>
                            )}
                        />

                        {user?.isOAuth === false && (
                            <Controller
                                control={form.control}
                                name="isTwoFactorEnabled"
                                render={({ field, fieldState }) => (
                                    <Field
                                        orientation="horizontal"
                                        data-invalid={fieldState.invalid}
                                        className="rounded-lg border p-3 shadow-sm"
                                    >
                                        <FieldContent>
                                            <FieldLabel htmlFor="isTwoFactorEnabled">
                                                Two Factor Authentication
                                            </FieldLabel>

                                            <FieldDescription>
                                                Enable two factor authentication for your account
                                            </FieldDescription>

                                            <FieldError errors={[fieldState.error]} />
                                        </FieldContent>

                                        <Switch
                                            id="isTwoFactorEnabled"
                                            disabled={isPending}
                                            checked={field.value ?? false}
                                            onCheckedChange={field.onChange}
                                            aria-invalid={fieldState.invalid}
                                        />
                                    </Field>
                                )}
                            />
                        )}
                    </div>

                    <FormError message={error} />

                    <FormSuccess message={success} />

                    <Button
                        type="submit"
                        disabled={isPending}
                        className="w-full"
                    >
                        Save
                    </Button>
                </form>
            </CardContent>
        </Card>
    )
};

export default SettingsPage;