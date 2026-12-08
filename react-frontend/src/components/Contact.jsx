import { useState } from "react";
import { contact } from "../data";

function Contact() {
  // stores what the user types in the form
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // stop the page from reloading
    console.log("Form data:", form); // later: send this to Strapi
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="grey-bg">
      <div className="container contact-box">
        <div className="contact-left">
          <h4>CONTACT</h4>
          <h2>{contact.heading}</h2>
          <p className="grey-text">{contact.text}</p>

          <p className="contact-item"><i className="fa-regular fa-envelope"></i> {contact.email}</p>
          <p className="contact-item"><i className="fa-solid fa-phone"></i> {contact.phone}</p>
          <p className="contact-item"><i className="fa-solid fa-location-dot"></i> {contact.address}</p>

          <a href="#contact" className="map-link">
            Open Map <i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Your Name" value={form.name} onChange={handleChange} required />
          <input type="email" name="email" placeholder="Your Email" value={form.email} onChange={handleChange} required />
          <input type="text" name="subject" placeholder="Subject" value={form.subject} onChange={handleChange} />
          <textarea rows={6} name="message" placeholder="Message" value={form.message} onChange={handleChange} required></textarea>
          <button type="submit">Submit Message</button>
          {sent && <p className="sent-msg">Thank you! Your message has been sent.</p>}
        </form>
      </div>
    </section>
  );
}

export default Contact;
