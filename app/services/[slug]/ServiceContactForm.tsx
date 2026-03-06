"use client";

import React, { useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import toast from "react-hot-toast";

export default function ServiceContactForm() {
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);

  const handleCaptchaChange = (token: string | null) => setCaptchaToken(token);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!captchaToken) {
      toast.error("Please verify the captcha");
      return;
    }

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };

    try {
      await fetch("https://formspree.io/f/xpqjblno", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });

      fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }).catch((err) => console.error("Backend save failed:", err));

      toast.success("Message sent successfully!");
      form.reset();
      setCaptchaToken(null);
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="servicemainsec-form-right">
      <form className="servicemainsec-form" onSubmit={handleSubmit}>
  <h3>Get In Touch With Royal Ride</h3>
<p className="servicemainsec-form-subtext">
  Our team is available 24/7 to assist you with bookings, inquiries, or custom travel requests.
</p>
        <div className="servicemainsec-form-fields">
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <input type="tel" name="phone" placeholder="Your Phone" />
          <input type="text" name="subject" placeholder="Subject" required />
          <textarea name="message" placeholder="Your Message" rows={4} required></textarea>

          <div style={{ marginBottom: "15px" }}>
            <ReCAPTCHA
              sitekey="6LfYOXQsAAAAAK7P3PDqF-FIN3g7isORPszrZa6f"
              onChange={handleCaptchaChange}
            />
          </div>

          <button type="submit" className="servicemainsec-form-submit">
            Send Message
          </button>
        </div>
      </form>
    </div>
  );
}