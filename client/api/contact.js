const nodemailer = require("nodemailer");

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.statusCode = 405;
    return res.json({ error: "Method not allowed" });
  }

  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    res.statusCode = 400;
    return res.json({ error: "Missing fields" });
  }

  const MAIL_USER = process.env.MAIL_USER;
  const MAIL_PASS = process.env.MAIL_PASS;
  const MAIL_TO = process.env.MAIL_TO || MAIL_USER;

  if (!MAIL_USER || !MAIL_PASS) {
    res.statusCode = 500;
    return res.json({ error: "Server email is not configured" });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: MAIL_USER, pass: MAIL_PASS }
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${MAIL_USER}>`,
      to: MAIL_TO,
      replyTo: email,
      subject: `New portfolio message from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
      html: `<p><strong>From:</strong> ${name} &lt;${email}&gt;</p><p>${String(
        message
      ).replace(/\n/g, "<br/>")}</p>`
    });

    res.statusCode = 200;
    return res.json({ success: true });
  } catch (err) {
    console.error("Error sending contact mail:", err);
    res.statusCode = 500;
    return res.json({ error: "Failed to send message" });
  }
};

