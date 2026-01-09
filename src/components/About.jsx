import React from "react";
import { Link } from "react-router-dom";

function About() {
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
      </div>{" "}
      {/* banner */}
      <div className="mil-banner-sm mil-deep-bg">
        <div className="mil-banner-content">
          <div className="container mil-relative">
            <ul className="mil-breadcrumbs mil-mb-30">
              <li>
                <a href="index.html">Home</a>
              </li>
              <li>
                <a href="javascript:void(0);">About us</a>
              </li>
            </ul>
            <h2 className="mil-uppercase">Enterprise</h2>
          </div>
        </div>
      </div>
      {/* banner end */}
      {/* about */}
      <section className="mil-deep-bg mil-p-120-60">
        <div className="mil-deco" style={{ top: 0, right: "15%" }} />
        <div className="container">
          <div className="row justify-content-between align-items-center">
            <div className="col-lg-5 mil-mb-60" style={{ display: "none" }}>
              <div className="mil-circle-illustration">
                <div className="mil-circle-bg" />
                <div className="mil-image-frame">
                  <img src="img/faces/t2.png" alt="img" />
                </div>
              </div>
            </div>
            <div className="col-lg-12">
              <span className="mil-suptitle mil-suptitle-2 mil-mb-30">
                IT Enterprise
              </span>
              <h2 className="mil-mb-50">Our Mission</h2>
              <p className="mil-mb-50">
                Founded in 2021 and We are a Salesforce Consulting Partner since
                then, with an aim to deliver world class solutions to their
                clients by improving their business processes and yield high
                results. We offer services in key areas of customer relationship
                management(CRM), software engineering products(SPE) and other
                varied technologies.
              </p>
              <ul className="mil-simple-list">
                <li>
                  We provide DevOps solutions to optimize software processes for
                  business.
                </li>
                <li>
                  We offer all the possible technological acumen obtained
                  through experience delivering end-to-end cloud solutions.
                </li>
                <li>
                  It is our continuous endeavor and unique industry-based
                  approach that helps our clients envision and help running
                  their business efficiently.
                </li>
                <li>
                  We came into the ecosystem with a purpose to deliver out of
                  the box solutions and provide quality that businesses require.
                </li>
                <li>
                  Our team consists of experts having 13+ years of experience in
                  providing customized solutions to businesses on Salesforce and
                  other technologies.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      {/* about end */}
      {/* features */}
      <section className="mil-deep-bg mil-p-120-60">
        <div className="mil-deco" style={{ top: 0, right: "25%" }} />
        <div className="container">
          <span className="mil-suptitle mil-suptitle-2 mil-mb-30">
            For Enterprise
          </span>
          <h2 className="mil-mb-120">
            We Live by <span className="mil-accent">Powerful</span> Values
          </h2>
          <div className="row">
            <div className="col-md-6 col-xl-4">
              <div className="mil-icon-box-2 mil-mb-60">
                <div className="mil-icon-frame mil-icon-frame-md mil-icon-bg mil-mb-30">
                  <img src="img/icons/md/10.svg" alt="icon" />
                </div>
                <div className="mil-box-text">
                  <h4 className="mil-mb-30">We Are</h4>
                  <p className="mil-box-text">
                    Driven by integrity, collaboration, and a passion for making
                    a difference.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-xl-4">
              <div className="mil-icon-box-2 mil-mb-60">
                <div className="mil-icon-frame mil-icon-frame-md mil-icon-bg mil-mb-30">
                  <img src="img/icons/md/10.svg" alt="icon" />
                </div>
                <div className="mil-box-text">
                  <h4 className="mil-mb-30">We Deep Dive</h4>
                  <p className="mil-box-text">
                    We go beyond the surface, exploring challenges and
                    opportunities with curiosity and rigor.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-xl-4">
              <div className="mil-icon-box-2 mil-mb-60">
                <div className="mil-icon-frame mil-icon-frame-md mil-icon-bg mil-mb-30">
                  <img src="img/icons/md/10.svg" alt="icon" />
                </div>
                <div className="mil-box-text">
                  <h4 className="mil-mb-30">We Take</h4>
                  <p className="mil-box-text">
                    Initiative and responsibility—acting decisively to deliver
                    results and create positive impact.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-xl-4">
              <div className="mil-icon-box-2 mil-mb-60">
                <div className="mil-icon-frame mil-icon-frame-md mil-icon-bg mil-mb-30">
                  <img src="img/icons/md/10.svg" alt="icon" />
                </div>
                <div className="mil-box-text">
                  <h4 className="mil-mb-30">We Value</h4>
                  <p className="mil-box-text">
                    Diversity of thought, continuous learning, and mutual
                    respect in every interaction.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-xl-4">
              <div className="mil-icon-box-2 mil-mb-60">
                <div className="mil-icon-frame mil-icon-frame-md mil-icon-bg mil-mb-30">
                  <img src="img/icons/md/10.svg" alt="icon" />
                </div>
                <div className="mil-box-text">
                  <h4 className="mil-mb-30">We Believe</h4>
                  <p className="mil-box-text">
                    That together, we can solve the toughest problems and
                    achieve extraordinary outcomes.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-xl-4">
              <div className="mil-icon-box-2 mil-mb-60">
                <div className="mil-icon-frame mil-icon-frame-md mil-icon-bg mil-mb-30">
                  <img src="img/icons/md/10.svg" alt="icon" />
                </div>
                <div className="mil-box-text">
                  <h4 className="mil-mb-30">We Say “We”</h4>
                  <p className="mil-box-text">
                    Because our strength comes from unity, shared purpose, and
                    collective success.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* features end */}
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

export default About;
