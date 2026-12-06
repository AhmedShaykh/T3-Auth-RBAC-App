"use server";
import { generatePasswordResetToken } from "@/lib/tokens";
import { sendPasswordResetEmail } from "@/lib/mail";
import { ResetSchema } from "@/lib/schemas";
import { getUserByEmail } from "@/lib/user";
import * as z from "zod";

export const reset = async (values: z.infer<typeof ResetSchema>) => {

    const validatedFields = ResetSchema.safeParse(values);

    if (!validatedFields.success) return { error: "Invalid email!" };

    const { email } = validatedFields.data;

    const existingUser = await getUserByEmail(email);

    if (!existingUser) return { error: "Email not found!" };

    const passwordResetToken = await generatePasswordResetToken(email);

    await sendPasswordResetEmail(passwordResetToken.email, passwordResetToken.token);

    return { success: "Reset email sent!" };

};