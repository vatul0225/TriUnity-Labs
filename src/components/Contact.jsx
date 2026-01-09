import React from "react";
import { Link } from "react-router-dom";

function Contact() {
  return (
    <div className="mil-wrapper">
      <div className="mil-top-position mil-fixed">
        <div className="mil-top-panel ">
          <div className="container">
            {" "}
            <a href="index.html" className="mil-logo" style={{ width: 140 }} />
            <div className="mil-navigation">
              <nav>
                <ul>
                  <li>
                    <Link to="/">Home</Link>
                  </li>
                  <li>
                    <Link to="/about">About Us</Link>
                  </li>
                  <li className="mil-has-children">
                    {" "}
                    <a href="javascript:void(0);">Services</a>
                    <ul>
                      <li>
                        <Link to="/salesforce_service">Salesforce</Link>
                      </li>
                      <li>
                        <Link to="/ms_dynamics">MS Dynamics</Link>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <Link to="/industries">Industries</Link>
                  </li>
                  <li className="mil-has-children">
                    {" "}
                    <a href="javascript:void(0);">Our Work</a>
                    <ul>
                      <li>
                        <a
                          href="javascript:void(0);"
                          style={{ cursor: "unset" }}
                        >
                          Case Study
                        </a>
                      </li>
                      <li>
                        <a
                          href="javascript:void(0);"
                          style={{ cursor: "unset" }}
                        >
                          Blog
                        </a>
                      </li>
                      <li>
                        <a
                          href="javascript:void(0);"
                          style={{ cursor: "unset" }}
                        >
                          Event
                        </a>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <Link to="/contact">Contact Us</Link>
                  </li>
                </ul>
              </nav>
            </div>
            <div className="mil-menu-btn">
              {" "}
              <span />{" "}
            </div>
          </div>
        </div>
      </div>
      {/* banner */}
      <div className="mil-banner-sm mil-deep-bg">
        <img
          src="img/deco/map.png"
          alt="background"
          className="mil-background-image"
        />
        <div
          className="mil-deco mil-deco-accent"
          style={{ top: "47%", right: "10%", transform: "rotate(90deg)" }}
        />
        <div className="mil-banner-content">
          <div className="container mil-relative">
            <ul className="mil-breadcrumbs mil-mb-30">
              <li>
                <a href="index.html">Home</a>
              </li>
              <li>
                <a href="javascript:void(0)">Contact Us</a>
              </li>
            </ul>
            <h2 className="mil-uppercase">Let’s discuss your opportunity</h2>
          </div>
        </div>
      </div>
      {/* banner end */}
      {/* contact */}
      <section className="mil-contact mil-p-120-0">
        <div className="container">
          <div className="row justify-content-between">
            <div className="col-lg-8 col-xl-8 mil-mb-120">
              <form name="form1" action method="post">
                <h4 className="mil-mb-60">Get in Touch Now </h4>
                <div className="row">
                  <div className="col-lg-6">
                    <div className="mil-input-frame mil-dark-input mil-mb-30">
                      <label className="mil-h6 mil-dark">
                        <span>Name</span>
                        <span style={{ color: "red" }}>*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        placeholder="John"
                        maxLength={100}
                        required="required"
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mil-input-frame mil-dark-input mil-mb-30">
                      <label className="mil-h6">
                        <span>Email Address</span>
                        <span style={{ color: "red" }}>*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        placeholder="doe@mydomain.com"
                        maxLength={100}
                        required="required"
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mil-input-frame mil-dark-input mil-mb-30">
                      <label className="mil-h6">
                        <span>Phone</span>
                        <span style={{ color: "red" }}>*</span>
                      </label>
                      {/* <input type="number" name="phone" placeholder="Enter your phone number" required="required"> */}
                      <input
                        type="tel"
                        name="phone"
                        id="phone"
                        placeholder="Enter your phone number"
                        required
                        maxLength={10}
                        pattern="\d{10}"
                        title="Please enter exactly 10 digits"
                        onkeyup="this.value = this.value.replace(/[^0-9]/g, '');"
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mil-input-frame mil-dark-input mil-mb-30">
                      <label className="mil-h6 mil-dark">
                        <span>Subject</span>
                        <span style={{ color: "red" }}>*</span>
                      </label>
                      <input
                        type="text"
                        name="subject"
                        placeholder="Subject"
                        maxLength={100}
                        required="required"
                      />
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-lg-12">
                    <div className="mil-input-frame mil-dark-input mil-mb-30">
                      <label className="mil-h6">
                        <span>Your Message</span>
                      </label>
                      <textarea
                        name="message"
                        placeholder="Your Message"
                        className="mil-shortened"
                        defaultValue={""}
                      />
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <button className="mil-button mil-border mil-fw">
                      <span>Submit Now</span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
            <div className="col-lg-4 col-xl-3 mil-mb-120">
              <div className="mil-mb-60">
                <h5 className="mil-list-title mil-mb-30">Support Request</h5>
                <p className="mil-mb-20">
                  Our experts are ready to answer your questions.
                </p>
                <a href="contact.html" className="mil-link mil-link-sm">
                  <span>Support Now</span>
                  <i className="fas fa-arrow-right" />
                </a>
              </div>
              <div className="mil-divider mil-mb-60" />
              <div className="mil-mb-60">
                <div className="mil-icon-frame mil-icon-frame-md mil-icon-bg mil-mb-30">
                  <img src="img/icons/md/8.svg" alt="icon" />
                </div>
                <h5 className="mil-list-title mil-mb-30">Need Help?</h5>
                <p>
                  For technical questions or billing questions, please contact
                  Customer Care.
                </p>
              </div>
              <div className="mil-mb-60">
                <div className="mil-icon-frame mil-icon-frame-md mil-icon-bg mil-mb-30">
                  <img src="img/icons/md/9.svg" alt="icon" />
                </div>
                <h5 className="mil-list-title mil-mb-30">Needs More Info?</h5>
                <p>
                  For technical questions or billing questions, please contact
                  Customer Care.
                </p>
              </div>
              <div className="mil-divider mil-mb-60" />
            </div>
          </div>
        </div>
      </section>
      {/* contact end */}
      {/* map */}
      <div style={{ display: "none" }}>
        <div className="mil-map-frame">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d48389.289421122936!2d-74.0577166!3d40.7107384!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c250aee3ee6da7%3A0xe8a316c6c836011f!2sBuddy's%20JC!5e0!3m2!1sen!2sua!4v1682071433844!5m2!1sen!2sua"
            width={600}
            height={450}
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <div className="container" />
      </div>
      {/* map end */}
      <div className="container">
        <div className="mil-divider" />
      </div>
      {/* contact info */}
      <section className="mil-p-120-60">
        <div className="container">
          <div className="row">
            <div className="col-xl-4">
              <div className="mil-mb-60">
                <h4 className="mil-mb-30">India</h4>
                <h5 className="mil-list-title mil-mb-15">Noida</h5>
                <p className="mil-mb-30">
                  {" "}
                  Noida, U.P , India Pincode : 201309
                </p>
                <div className="mil-divider mil-divider-left mil-mb-30" />
                <h6 className="mil-mb-15">
                  <span className="mil-accent">+ 91</span> 9811289394
                </h6>
                <h6>
                  <span className="mil-accent">info</span>@triunitylabs.com
                </h6>
              </div>
            </div>
            <div className="col-xl-4">
              <div className="mil-mb-60">
                <h4 className="mil-mb-30">United States</h4>
                <h5 className="mil-list-title mil-mb-15">Texas</h5>
                <p className="mil-mb-30">
                  5900 Balcones Drive STE 100 Austin TX 78731
                </p>
                <div className="mil-divider mil-divider-left mil-mb-30" />
                <h6 className="mil-mb-15">
                  <span className="mil-accent">+ 1</span> 925-666-6186
                </h6>
                <h6>
                  <span className="mil-accent">sales</span>@triunitylabs.com
                </h6>
              </div>
            </div>
            <div className="col-xl-4"></div>
          </div>
        </div>
      </section>
      {/* contact info end */}
      {/* footer */}
      <footer className="mil-dark-bg">
        <div className="container">
          <div
            className="mil-footer-content mil-p-120-90"
            style={{ display: "none" }}
          >
            <div className="row justify-content-between align-items-center">
              <div className="col-xl-4 mil-mb-30">
                <img
                  src="img/logo/logo-light.png"
                  alt
                  className="mil-logo mil-mb-30"
                  style={{ width: 140 }}
                />
                <p className="mil-light-soft mil-mb-30">
                  TriUnity Labs now an official Salesforce Consulting Partner,
                  always strives to deliver solutions in different areas
                  including customization, configuration, data migration,
                  deployments.
                </p>
              </div>
              <div className="col-xl-7 mil-mt-60-adapt"></div>
            </div>
          </div>
          <div className="mil-divider mil-light" />
          <div className="mil-footer-links">
            <ul className="mil-social mil-light">
              <li className="mil-adapt-links">
                <a href="https://www.linkedin.com/company/80409748">LinkedIn</a>
                <a href="https://www.linkedin.com/company/80409748">IN</a>
              </li>
              <li className="mil-adapt-links">
                <a href="https://twitter.com/TriunityLabs">Twitter</a>
                <a href="https://twitter.com/TriunityLabs">TW</a>
              </li>
              <li className="mil-adapt-links">
                <a href="https://www.instagram.com/triunitylabs/">Instagram</a>
                <a href="https://www.instagram.com/triunitylabs/">IG</a>
              </li>
            </ul>
            <ul
              className="mil-additional-links mil-light"
              style={{ display: "none" }}
            >
              <li>
                <a href="javascript:void(0);">Terms &amp; Condition</a>
              </li>
              <li>
                <a href="javascript:void(0);">Privacy Policy</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mil-footer-bottom">
          <div className="container">
            <p className="mil-text-sm mil-light">© TriUnity Labs 2025.</p>
            <p className="mil-text-sm mil-light">All Rights Reserved.</p>
          </div>
        </div>
      </footer>
      {/* footer end */}
    </div>
  );
}

export default Contact;
