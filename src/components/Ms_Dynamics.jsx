import React from "react";
import { Link } from "react-router-dom";

function Ms_Dynamics() {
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
        <div className="mil-banner-content">
          <div className="container mil-relative">
            <ul className="mil-breadcrumbs mil-mb-30">
              <li>
                <a href="index.html">Home</a>
              </li>
              <li>
                <a href="javascript:void(0);">Services</a>
              </li>
            </ul>
            <h2 className="mil-uppercase">MS Dynamics</h2>
          </div>
        </div>
      </div>
      {/* banner end */}
      <div className="container">
        <div className="mil-divider" />
      </div>
      {/* steps */}
      <section className="mil-p-120-90">
        <div
          className="mil-deco"
          style={{ bottom: 0, right: "35%", transform: "rotate(180deg)" }}
        />
        <div className="container">
          <h1 style={{ color: "#2c3e50", marginBottom: 20, fontSize: 24 }}>
            Microsoft Dynamics 365 – Intelligent Business Applications for a
            Connected Enterprise
          </h1>
          <p style={{ marginBottom: 15 }}>
            Microsoft Dynamics 365 is a suite of intelligent, cloud-based
            business applications that unify CRM and ERP capabilities into a
            single, integrated platform. Designed to help organizations
            streamline operations, enhance customer relationships, and make
            data-driven decisions, Dynamics 365 provides tools for sales,
            customer service, finance, operations, marketing, and more.
          </p>
          <p style={{ marginBottom: 15 }}>
            <span style={{ fontWeight: "bold" }}>
              With Microsoft Dynamics, your business can:
            </span>
          </p>
          <ul style={{ marginTop: 0, marginBottom: 20, paddingLeft: 20 }}>
            <li style={{ marginBottom: 10 }}>
              Automate and optimize workflows using AI and machine learning.
            </li>
            <li style={{ marginBottom: 10 }}>
              Gain real-time insights to make informed strategic decisions.
            </li>
            <li style={{ marginBottom: 10 }}>
              Improve customer engagement across all touchpoints.
            </li>
            <li style={{ marginBottom: 10 }}>
              Integrate seamlessly with Microsoft tools like Office 365, Teams,
              and Power Platform.
            </li>
            <li style={{ marginBottom: 10 }}>
              Scale efficiently, whether you're a startup or a large enterprise.
            </li>
          </ul>
          <p style={{ marginBottom: 15 }}>
            At <strong>TriUnity</strong>, we specialize in Dynamics 365
            implementation, customization, and support. Our team of certified
            experts helps businesses leverage the full potential of Dynamics by
            tailoring solutions that align with your industry, processes, and
            goals. Whether you're migrating from a legacy system or enhancing an
            existing setup, TriUnity ensures a smooth, secure, and impactful
            transformation.
          </p>
        </div>
      </section>
      {/* steps end */}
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

export default Ms_Dynamics;
