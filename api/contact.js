import nodemailer from "nodemailer"

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST")
    return res.status(405).json({
      error: "Method not allowed"
    })
  }

  const { name, email, message } = req.body || {}

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string" ||
    !name.trim() ||
    !email.trim() ||
    !message.trim() ||
    name.length > 100 ||
    email.length > 254 ||
    message.length > 2000 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    /[\r\n]/.test(name)
  ) {
    return res.status(400).json({
      error: "Invalid or missing fields"
    })
  }

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL,
        pass: process.env.APP_PASSWORD
      },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 10000
    })

    await transporter.sendMail({
      from: process.env.EMAIL,
      replyTo: email,
      to: process.env.EMAIL,
      subject: `AJimenez Studio - Message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`
    })

    return res.status(200).json({
      success: true
    })

  } catch (error) {
    console.error("EMAIL ERROR:", error)

    return res.status(500).json({
      error: "Unable to send message"
    })
  }
}