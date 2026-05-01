import { useState } from "react";
import "../styles/contact.css";

function ContactForm() {

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);

    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone");

    const nameRegex = /^[A-Za-z\s]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+?[0-9]{7,15}$/;

    if (!nameRegex.test(name)) {
      setStatus("Please enter a valid name.");
      return;
    }

    if (!emailRegex.test(email)) {
      setStatus("Please enter a valid email address.");
      return;
    }

    if (!phoneRegex.test(phone)) {
      setStatus("Phone number must contain only numbers.");
      return;
    }

    setLoading(true);
    setStatus("");

    try {

      const response = await fetch("https://formsubmit.co/ajax/kmodzuka@gmail.com", {
        method: "POST",
        body: formData
      });

      if (response.ok) {

        setStatus("Message sent successfully. We will contact you shortly.");
        form.reset();

        setTimeout(() => {
          setStatus("");
        }, 4000);

      } else {
        setStatus("Something went wrong. Please try again.");
      }

    } catch {
      setStatus("Failed to send message. Please check your connection.");
    }

    setLoading(false);
  };

  return (

    <form className="contact-form" onSubmit={handleSubmit}>

      <input
        type="text"
        name="name"
        placeholder="Full Name"
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Email Address"
        required
      />

      <input
        type="tel"
        name="phone"
        placeholder="Phone Number"
        required
      />

      <textarea
        name="message"
        placeholder="Your Message"
        required
      ></textarea>

      <button type="submit" disabled={loading}>
        {loading ? "Sending..." : "Send Message"}
      </button>

      {status && <p className="form-status">{status}</p>}

    </form>
  );
}

export default ContactForm;