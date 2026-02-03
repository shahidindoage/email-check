import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import { Resend } from "resend";

dotenv.config();

const app = express();
const resend = new Resend(process.env.RESEND_API_KEY);

app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("index");
});

app.post("/submit", async (req, res) => {
  const { name, email } = req.body;

  try {
    await resend.emails.send({
      from: process.env.FROM_EMAIL,
      to: [email], // array is safer
      subject: "Welcome to YourBrand 🎉",
      html: `
        <div style="font-family: Arial, sans-serif">
          <h2>Hi ${name},</h2>
          <p>Welcome to <strong>YourBrand</strong>!</p>
          <p>Your registration is successful.</p>
          <p>If you need help, just reply to this email.</p>
          <br/>
          <p>— Team YourBrand</p>
        </div>
      `,
    });

    res.render("success", { name });
  } catch (err) {
    console.error("Resend error:", err);
    res.status(500).send("Email sending failed");
  }
});

app.listen(process.env.PORT, () => {
  console.log(`🚀 Server running at http://localhost:${process.env.PORT}`);
});
