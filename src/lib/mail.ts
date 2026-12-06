import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const domain = process.env.NEXT_PUBLIC_APP_URL;

const fromEmail = process.env.EMAIL_FROM ?? "onboarding@resend.dev";

const sendMail = async (to: string, subject: string, html: string) => {

    const { data, error } = await resend.emails.send({
        from: fromEmail,
        to,
        subject,
        html
    });

    if (error) {

        console.error("Email resend error:", error);

        throw new Error(error.message);

    }

    console.log("Email sent:", data?.id);

};

export const sendPasswordResetEmail = async (email: string, token: string) => {

    const resetLink = `${domain}/auth/new-password?token=${token}`;

    await sendMail(
        email,
        "Reset your password",
        `<p>Click <a href="${resetLink}">here</a> to reset password.</p>`
    );
};

export const sendVerificationEmail = async (email: string, token: string) => {

    const confirmLink = `${domain}/auth/new-verification?token=${token}`;

    await sendMail(
        email,
        "Confirm your email",
        `<p>Click <a href="${confirmLink}">here</a> to confirm email.</p>`
    );
};

export const sendTwoFactorTokenEmail = async (email: string, token: string) => {

    await sendMail(
        email,
        "2FA Code",
        `<p>Your 2FA code: ${token}</p>`
    );
};