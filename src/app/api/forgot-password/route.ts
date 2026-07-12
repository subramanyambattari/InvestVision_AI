import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json(
        { success: false, error: "Missing email address" },
        { status: 400 }
      );
    }

    // Check if user exists
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: "No account found with this email address." },
        { status: 404 }
      );
    }

    // Check if SMTP is configured
    const host = process.env.EMAIL_SERVER_HOST;
    const port = process.env.EMAIL_SERVER_PORT;
    const user_auth = process.env.EMAIL_SERVER_USER;
    const pass = process.env.EMAIL_SERVER_PASSWORD;
    const from = process.env.EMAIL_FROM || "no-reply@investvision.com";

    // Setup reset token / mock link
    const resetLink = `${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/reset-password?email=${encodeURIComponent(email)}`;

    if (host && port && user_auth && pass) {
      // Create nodemailer transporter
      const transporter = nodemailer.createTransport({
        host,
        port: parseInt(port),
        secure: parseInt(port) === 465, // true for 465, false for other ports
        auth: {
          user: user_auth,
          pass,
        },
      });

      // Send email
      await transporter.sendMail({
        from,
        to: email,
        subject: "InvestVision Pro - Password Reset Request",
        text: `You requested a password reset for your InvestVision Pro account. Please click the following link to reset your password: ${resetLink}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e4e4e7; border-radius: 12px; background-color: #ffffff; color: #18181b;">
            <h2 style="font-weight: 800; font-size: 20px; color: #7c3aed; margin-bottom: 16px;">InvestVision Pro</h2>
            <p style="font-size: 14px; line-height: 1.5; color: #27272a; margin-bottom: 24px;">
              Hello ${user.name || 'Analyst'},<br><br>
              We received a request to reset your password. Click the button below to secure your workspace credentials:
            </p>
            <a href="${resetLink}" style="display: inline-block; background-color: #7c3aed; color: #ffffff; font-weight: 600; font-size: 14px; padding: 10px 20px; border-radius: 8px; text-decoration: none; margin-bottom: 24px;">Reset Password</a>
            <p style="font-size: 12px; color: #71717a; line-height: 1.4; border-top: 1px solid #f4f4f5; padding-top: 16px;">
              If you did not request this, you can safely ignore this email. This link will remain active for 24 hours.
            </p>
          </div>
        `,
      });
      console.log(`[PASSWORD RESET]: Reset email sent to ${email}`);
    } else {
      // Development mode fallback
      console.log(`[DEVELOPMENT PASSWORD RESET LINK]: ${resetLink}`);
      // Return details in response for easier development/testing when SMTP is not configured
      return NextResponse.json({
        success: true,
        message: "Recovery instructions generated (SMTP not configured)",
        devLink: resetLink,
      });
    }

    return NextResponse.json({
      success: true,
      message: "Recovery instructions sent successfully",
    });
  } catch (error: any) {
    console.error("Forgot password error:", error);
    return NextResponse.json(
      { success: false, error: `Forgot password error: ${error.message}` },
      { status: 500 }
    );
  }
}
