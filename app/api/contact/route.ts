import { NextRequest, NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate the request body
    const result = contactFormSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed",
          errors: result.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, company, phone, email, vehicleCount, message } = result.data;

    // Log the contact form submission (in production, this would send an email or store in database)
    console.log("Contact Form Submission:");
    console.log("------------------------");
    console.log(`Name: ${name}`);
    console.log(`Company: ${company || "N/A"}`);
    console.log(`Phone: ${phone}`);
    console.log(`Email: ${email}`);
    console.log(`Vehicle Count: ${vehicleCount}`);
    console.log(`Message: ${message}`);
    console.log("------------------------");
    console.log(`Timestamp: ${new Date().toISOString()}`);

    // In a real implementation, you would:
    // 1. Store the submission in a database
    // 2. Send an email notification to the sales team
    // 3. Optionally send a confirmation email to the user
    // 4. Integrate with CRM systems

    // Example email sending (would need nodemailer or similar):
    // await sendEmail({
    //   to: "sales@crescenttracking.com",
    //   subject: `New Contact Form Submission from ${name}`,
    //   body: `...`,
    // });

    return NextResponse.json(
      {
        success: true,
        message: "Thank you for your message. We will get back to you soon.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "An error occurred while processing your request.",
      },
      { status: 500 }
    );
  }
}

// Optional: Add GET method for testing
export async function GET() {
  return NextResponse.json(
    {
      message: "Contact API endpoint. Use POST to submit contact form.",
    },
    { status: 200 }
  );
}
