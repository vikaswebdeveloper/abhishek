import React from "react";
import "../styles/contact.css";

const Contact = () => {
  return (
    <>
      <div className="contact_us_6">
        <div className="responsive-container-block container">
          <form
            className="form-box"
            action="https://api.web3forms.com/submit"
            method="POST"
          >
            <input
              type="hidden"
              name="access_key"
              value="168bc543-43ab-4408-b9b8-f2ce57164ad6"
            />
            <div className="container-block form-wrapper">
              <div className="mob-text">
                <p className="text-blk contactus-head">Get in Touch</p>
              </div>
              <div className="responsive-container-block" id="i2cbk">
                <div
                  className="responsive-cell-block wk-tab-12 wk-mobile-12 wk-desk-12 wk-ipadp-12"
                  id="i10mt-3"
                >
                  <p className="text-blk input-title">FIRST NAME</p>
                  <input
                    className="input"
                    id="ijowk-3"
                    name="FirstName"
                    placeholder="Please enter first name..."
                    required
                  />
                </div>
                <div
                  className="responsive-cell-block wk-tab-12 wk-mobile-12 wk-desk-12 wk-ipadp-12"
                  id="ip1yp"
                >
                  <p className="text-blk input-title">EMAIL</p>
                  <input
                    className="input"
                    id="ipmgh-3"
                    name="Email"
                    placeholder="Please enter email..."
                    required
                  />
                </div>
                <div
                  className="responsive-cell-block wk-tab-12 wk-mobile-12 wk-desk-12 wk-ipadp-12"
                  id="ih9wi"
                >
                  <p className="text-blk input-title">PHONE NUMBER</p>
                  <input
                    className="input"
                    id="imgis-3"
                    name="PhoneNumber"
                    placeholder="Please enter phone number..."
                    required
                  />
                </div>
                <div
                  className="responsive-cell-block wk-tab-12 wk-mobile-12 wk-desk-12 wk-ipadp-12"
                  id="i634i-3"
                >
                  <p className="text-blk input-title">
                    WHAT DO YOU HAVE IN MIND ?
                  </p>
                  <textarea
                    className="textinput"
                    id="i5vyy-3"
                    placeholder="Please enter query..."
                    name="message"
                    required
                    minLength={10}
                  ></textarea>
                </div>
              </div>
              <button
                type="submit"
                className="submit-btn"
                id="w-c-s-bgc_p-1-dm-id-2"
              >
                Submit
              </button>
            </div>
          </form>
          <div
            className="responsive-cell-block wk-desk-7 wk-ipadp-12 wk-tab-12 wk-mobile-12"
            id="i772w"
          >
            <div className="map-part">
              <p
                className="text-blk map-contactus-head"
                id="w-c-s-fc_p-1-dm-id"
              >
                Reach us at
              </p>

              <div className="details">
                <div className="phone">
                  <p className="text-blk map-contactus-subhead">
                    <b>Phone 1 :- </b>+91-92897-98062
                  </p>
                  <p className="text-blk map-contactus-subhead">
                    <b>Phone 2 :- </b>+91-87963-76681
                  </p>
                  <p className="text-blk map-contactus-subhead">
                    <b>Phone 3 :-</b> +91-97187-30972
                  </p>
                </div>
                <div className="address">
                  <p className="text-blk map-contactus-subhead">
                    <b>Reg Add :- </b>AIC BHU, 5th Floor (Office No. 8)
                    Institute of Management Studies, Banaras Hindu University
                    (BHU), Varanasi – 221005, Uttar Pradesh, India.
                  </p>
                </div>
              </div>
              <iframe
                className="map-box"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.983678637229!2d82.97985107545898!3d25.271134477663438!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398e31b7a920b513%3A0x2cb948837eeea5f8!2sAtal%20Incubation%20Centre%2C%20Banaras%20Hindu%20University!5e0!3m2!1sen!2sin!4v1783856418395!5m2!1sen!2sin"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{ border: "0" }}
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
