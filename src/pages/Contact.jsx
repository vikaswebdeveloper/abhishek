import React from "react";
import "../styles/contact.css";
import contactImage from "../constants/images/IMG-20250123-WA0014.jpg";

const Contact = () => {
  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div>
          <p className="contact-eyebrow">Wholesale / custom / curious</p>
          <h1>Let&apos;s make<br /><em>something useful.</em></h1>
          <p>Tell us what you are looking for and our team will help you find the right tote, finish, quantity or custom direction.</p>
        </div>
        <div className="contact-hero__visual">
          <img src={contactImage} alt="Printed jute tote bag from the collection" />
          <span>Made to<br />be carried</span>
        </div>
      </section>

      <section className="contact-layout">
        <form className="contact-form" action="https://api.web3forms.com/submit" method="POST">
            <input
              type="hidden"
              name="access_key"
              value="168bc543-43ab-4408-b9b8-f2ce57164ad6"
            />
          <p className="contact-form__label">Start a conversation</p>
          <div className="contact-form__fields">
            <label>First name<input name="FirstName" placeholder="Your name" required /></label>
            <label>Email<input type="email" name="Email" placeholder="you@company.com" required /></label>
            <label>Phone number<input name="PhoneNumber" placeholder="Your number" required /></label>
            <label className="contact-form__wide">What do you have in mind?<textarea name="message" placeholder="Tell us about the bag, quantity or custom idea" required minLength={10}></textarea></label>
          </div>
          <button type="submit" className="submit-btn">Send enquiry <span>↗</span></button>
        </form>

        <aside className="contact-details">
          <div><p className="contact-eyebrow">Reach us at</p><h2>Let&apos;s talk bags.</h2></div>
          <div className="contact-details__group"><p>+91-92897-98062</p><p>+91-87963-76681</p><p>+91-97187-30972</p></div>
          <address>AIC BHU, 5th Floor (Office No. 8)<br />Institute of Management Studies, Banaras Hindu University (BHU), Varanasi – 221005, Uttar Pradesh, India.</address>
          <iframe className="map-box" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.983678637229!2d82.97985107545898!3d25.271134477663438!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398e31b7a920b513%3A0x2cb948837eeea5f8!2sAtal%20Incubation%20Centre%2C%20Banaras%20Hindu%20University!5e0!3m2!1sen!2sin!4v1783856418395!5m2!1sen!2sin" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Our location"></iframe>
        </aside>
      </section>
    </main>
  );
};

export default Contact;
