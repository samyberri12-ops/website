import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, subject, message } = body

    // Validation
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address' },
        { status: 400 }
      )
    }

    // Length validation
    if (message.length < 10) {
      return NextResponse.json(
        { error: 'Message must be at least 10 characters long' },
        { status: 400 }
      )
    }

    // ==========================================
    // BACKEND LOGIC - This is where you would:
    // ==========================================
    // 
    // Option 1: Send email using a service like:
    // - Resend (https://resend.com)
    // - SendGrid
    // - AWS SES
    // - Nodemailer with SMTP
    //
    // Example with Resend:
    // import { Resend } from 'resend'
    // const resend = new Resend(process.env.RESEND_API_KEY)
    // await resend.emails.send({
    //   from: 'Portfolio <onboarding@resend.dev>',
    //   to: 'your-email@example.com',
    //   subject: `New Contact: ${subject}`,
    //   html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Message:</strong> ${message}</p>`,
    // })
    //
    // Option 2: Save to database (Prisma, Mongoose, etc.)
    // await prisma.contact.create({ data: { name, email, subject, message } })
    //
    // Option 3: Send to a webhook/CRM
    // await fetch('https://hooks.zapier.com/...', { method: 'POST', body: JSON.stringify({ name, email, subject, message }) })
    //
    // For now, we'll just log to console and return success
    // ==========================================

    console.log('📧 New Contact Form Submission:')
    console.log('  Name:', name)
    console.log('  Email:', email)
    console.log('  Subject:', subject)
    console.log('  Message:', message)
    console.log('  Timestamp:', new Date().toISOString())

    // Simulate a small delay for realism
    await new Promise((resolve) => setTimeout(resolve, 500))

    return NextResponse.json(
      { 
        success: true, 
        message: 'Message sent successfully! I will get back to you soon.' 
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Internal server error. Please try again later.' },
      { status: 500 }
    )
  }
}
