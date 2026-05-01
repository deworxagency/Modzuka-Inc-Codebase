import ContactForm from "../components/ContactForm";
import hero from "../assets/images/office.jpg";
import "../styles/contact.css";
import { useLayoutEffect } from "react";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function Contact() {
  const location = useLocation();

useLayoutEffect(() => {
  if (location.state?.scrollTo) {
    const el = document.getElementById(location.state.scrollTo);

    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  } else {
    window.scrollTo(0, 0);
  }
}, [location]);

  return (

    <>
    
    <section
    className="contact-hero"
    style={{backgroundImage:`url(${hero})`}}
    >

      <div className="contact-hero-overlay">

        <h1>Contact Us</h1>

        <p>
        If you require legal advice, representation, or would like to
        schedule a consultation, our team is ready to assist you.
        Contact our office and we will guide you through the next
        steps of your legal matter.
        </p>

      </div>

    </section>


    <section className="contact">

      <div className="contact-intro">

        <h2>Get In Touch</h2>

        <p>
        Our firm is committed to providing professional legal services
        and clear guidance to every client. Complete the contact form
        and one of our attorneys will respond to your enquiry shortly.
        </p>

        <p>
        Whether you are seeking legal advice, representation in a dispute,
        or assistance with contracts and compliance matters, we take
        every enquiry seriously and treat every client with the utmost
        professionalism and confidentiality.
        </p>

        <p>
        Please provide as much detail as possible regarding your matter.
        This helps our legal team understand your situation and respond
        with accurate guidance.
        </p>

      </div>

      <ContactForm />

    </section>

    </>

  );
}

export default Contact;