import React from "react";
import { Link } from "react-router-dom";

function Industries() {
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
                <a href="service-1.html">Industries</a>
              </li>
            </ul>
            <h2 className="mil-uppercase">Covered Industries</h2>
          </div>
        </div>
      </div>
      {/* banner end */}
      {/* tech stack */}
      <section className="mil-p-120-90">
        <div className="mil-deco" style={{ top: 0, right: "15%" }} />
        <div className="container">
          <div className="row mil-grid-lines">
            <div className="col-sm-6 col-md-4 col-lg-3">
              <div className="mil-item-card">
                <h6>Life Sciences</h6>
              </div>
            </div>
            <div className="col-sm-6 col-md-4 col-lg-3">
              <div className="mil-item-card">
                <h6>Financial Services Cloud</h6>
              </div>
            </div>
            <div className="col-sm-6 col-md-4 col-lg-3">
              <div className="mil-item-card">
                <h6>Healthcare</h6>
              </div>
            </div>
            <div className="col-sm-6 col-md-4 col-lg-3">
              <div className="mil-item-card">
                <h6>Education</h6>
              </div>
            </div>
            <div className="col-sm-6 col-md-4 col-lg-3">
              <div className="mil-item-card">
                <h6>Investments</h6>
              </div>
            </div>
            <div className="col-sm-6 col-md-4 col-lg-3">
              <div className="mil-item-card">
                <h6>Non-Profits</h6>
              </div>
            </div>
            <div className="col-sm-6 col-md-4 col-lg-3">
              <div className="mil-item-card">
                <h6>Salesforce Industries</h6>
              </div>
            </div>
            <div className="col-sm-6 col-md-4 col-lg-3">
              <div className="mil-item-card">
                <h6>Telecom</h6>
              </div>
            </div>
            <div className="col-sm-6 col-md-4 col-lg-3">
              <div className="mil-item-card">
                <h6>Agriculture</h6>
              </div>
            </div>
            <div className="col-sm-6 col-md-4 col-lg-3">
              <div className="mil-item-card">
                <h6>Retail</h6>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* tech stack end */}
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

export default Industries;
