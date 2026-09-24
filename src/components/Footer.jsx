import React from "react";
import "../styles/footer.css";

const Footer = () => {
  return (
    <>
      <footer className="footer">
        <div className="footer__topline">
          <p>Reusable by design.</p>
          <span>Jute bags / Global production / 2025</span>
        </div>
        <div className="container">
          <div className="row">
            <div className="footer-col">
              <h4>Global Production<br />& Distribution LLP</h4>
              <ul>
                <li>
                  <a href="/">Thoughtful bags for<br />everyday movement.</a>
                </li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Useful links</h4>
              <ul>
                <li>
                  <a href="/">Home</a>
                </li>
                <li>
                  <a href="/t&c">T&C</a>
                </li>
                <li>
                  <a href="/product">Products</a>
                </li>
                <li>
                  <a href="/contact">Contact us</a>
                </li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Let&apos;s connect</h4>
              <div className="social-links">
                <a href="#" aria-label="Instagram">ig</a>
                <a href="#" aria-label="Facebook">fb</a>
                <a href="#" aria-label="LinkedIn">in</a>
              </div>
            </div>
          </div>
        </div>
        <div className="footer__bottom"><span>© 2025 Global Production and Distribution LLP</span><span>Made to be carried.</span></div>
      </footer>
    </>
  );
};

export default Footer;
