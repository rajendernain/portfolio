import { NextResponse } from "next/server";
import { connectionDb } from "@/db/config";
import MessageModel from "@/models/portfolio/message.model";
import { sendEmail } from "@/utils/mail";
import { ApiError } from "@/utils/apiError";

export async function POST(request) {
    try {
        await connectionDb();
        const reqBody = await request.json();
        const { name, email, subject, message } = reqBody;

        // Validation
        const requiredFields = { name, email, subject, message };
        const missingFields = Object.entries(requiredFields)
            .filter(([_, value]) => !value || value.trim() === "")
            .map(([key]) => key);

        if (missingFields.length > 0) {
            const fieldError = ApiError.from(
                request,
                400,
                "Validation error: required fields missing",
                missingFields.map(f => ({
                    code: "FIELD_REQUIRED",
                    field: f,
                    message: `${f} is required`,
                }))
            );
            return NextResponse.json(fieldError.toJSON(), { status: 400 });
        }

        // Save to Database
        const newMessage = new MessageModel({
            name,
            email,
            subject,
            message,
        });
        await newMessage.save();

        // Send Email Notification to Admin
        const adminEmail = process.env.EMAIL_USER;
        const emailContent = `
            <h3>New Contact Form Submission</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subject:</strong> ${subject}</p>
            <p><strong>Message:</strong></p>
            <p>${message}</p>
        `;

        await sendEmail({
            to: adminEmail,
            subject: `Portfolio: ${subject}`,
            html: emailContent,
        });

        return NextResponse.json({
            success: true,
            message: "Message sent successfully",
        }, { status: 201 });

    } catch (err) {
        console.error("Error in submitMessage:", err);
        const fallback = ApiError.from(request, 500, err?.message || "Internal server error");
        return NextResponse.json(fallback.toJSON(), { status: 500 });
    }
}
