import React from "react";
import { Link } from "react-router-dom";

function index() {
  return (
    <div className="mil-wrapper">
      <div className="mil-top-position mil-fixed">
        <div className="mil-top-panel mil-top-panel-transparent mil-animated">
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
      <div className="mil-banner mil-top-space-0">
        <div className="swiper-container mil-banner-slideshow">
          <div className="swiper-wrapper">
            <div className="swiper-slide">
              {" "}
              <img
                src="img/photo/2.jpg?v=1"
                className="mil-background-image"
                style={{ objectPosition: "center" }}
                data-swiper-parallax={-100}
                data-swiper-parallax-scale="1.1"
                alt="image"
              />{" "}
            </div>
            <div className="swiper-slide">
              {" "}
              <img
                src="img/photo/1.jpg?v=5"
                className="mil-background-image"
                style={{ objectPosition: "center" }}
                data-swiper-parallax={-100}
                data-swiper-parallax-scale="1.1"
                alt="image"
              />{" "}
            </div>
          </div>
        </div>
        <div className="mil-overlay" />
        <div className="mil-banner-content">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-xl-12">
                <h1 className="mil-mb-60">
                  <span className="mil-uppercase mil-light">
                    We Provide IT Consulting Services <br />
                    and Solutions
                  </span>{" "}
                  <span className="mil-font-3 mil-accent">To Enterprise</span>
                </h1>
              </div>
              <div className="col-xl-4"> </div>
            </div>
          </div>
        </div>
      </div>
      {/* banner end */}
      <div className="container">
        <div className="mil-divider" />
      </div>
      {/* services */}
      <section className="mil-services mil-p-120-90">
        <div className="mil-deco" style={{ top: 0, right: "20%" }} />
        <div className="container">
          <h2 className="mil-mb-30">
            How We Can <span className="mil-accent">Help You</span>
          </h2>
          <div className="row">
            <div className="col-lg-6 col-xl-6">
              <div className="mil-divider mil-divider-left" />
              <div className="mil-service-item">
                <div className="mil-service-icon">
                  <div className="mil-icon-frame mil-icon-frame-md">
                    {" "}
                    <img src="img/icons/md/1.svg" alt="icon" />{" "}
                  </div>
                </div>
                <div className="mil-service-text">
                  <h5 className="mil-mb-30">
                    <span className="mil-accent">01</span> Salesforce
                    Implementation
                  </h5>
                  <p>
                    End-to-end Salesforce setup tailored to your business needs
                    for faster adoption and better efficiency.
                  </p>
                </div>
              </div>
              <div className="mil-divider mil-divider-left" />
              <div className="mil-service-item">
                <div className="mil-service-icon">
                  <div className="mil-icon-frame mil-icon-frame-md">
                    {" "}
                    <img src="img/icons/md/2.svg" alt="icon" />{" "}
                  </div>
                </div>
                <div className="mil-service-text">
                  <h5 className="mil-mb-30">
                    <span className="mil-accent">02</span> Custom Development
                  </h5>
                  <p>
                    Build custom features, workflows, and automation to align
                    Salesforce perfectly with your unique processes.
                  </p>
                </div>
              </div>
              <div className="mil-divider mil-divider-left" />
              <div className="mil-service-item">
                <div className="mil-service-icon">
                  <div className="mil-icon-frame mil-icon-frame-md">
                    {" "}
                    <img src="img/icons/md/3.svg" alt="icon" />{" "}
                  </div>
                </div>
                <div className="mil-service-text">
                  <h5 className="mil-mb-30">
                    <span className="mil-accent">03</span> Data Migration
                  </h5>
                  <p>
                    Seamlessly transfer data from legacy systems to Salesforce
                    while preserving accuracy and data integrity.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-xl-6">
              <div className="mil-divider mil-divider-left" />
              <div className="mil-service-item">
                <div className="mil-service-icon">
                  <div className="mil-icon-frame mil-icon-frame-md">
                    {" "}
                    <img src="img/icons/md/4.svg" alt="icon" />{" "}
                  </div>
                </div>
                <div className="mil-service-text">
                  <h5 className="mil-mb-30">
                    <span className="mil-accent">04</span> System Integration
                  </h5>
                  <p>
                    Connect Salesforce with ERP, marketing, finance, and
                    third-party apps to enable unified data and workflows.
                  </p>
                </div>
              </div>
              <div className="mil-divider mil-divider-left" />
              <div className="mil-service-item">
                <div className="mil-service-icon">
                  <div className="mil-icon-frame mil-icon-frame-md">
                    {" "}
                    <img src="img/icons/md/5.svg" alt="icon" />{" "}
                  </div>
                </div>
                <div className="mil-service-text">
                  <h5 className="mil-mb-30">
                    <span className="mil-accent">05</span> Managed Support
                  </h5>
                  <p>
                    Ongoing support and optimization services to keep your
                    Salesforce environment running at peak performance.
                  </p>
                </div>
              </div>
              <div className="mil-divider mil-divider-left" />
              <div className="mil-service-item">
                <div className="mil-service-icon">
                  <div className="mil-icon-frame mil-icon-frame-md">
                    {" "}
                    <img src="img/icons/md/6.svg" alt="icon" />{" "}
                  </div>
                </div>
                <div className="mil-service-text">
                  <h5 className="mil-mb-30">
                    <span className="mil-accent">06</span> Consulting &amp;
                    Strategy
                  </h5>
                  <p>
                    Get expert advice on how to maximize ROI, improve processes,
                    and scale Salesforce with business growth.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* services end */}
      <div className="container">
        <div className="mil-divider" />
      </div>
      {/* how it works */}
      <section className="mil-how-it-works mil-deep-bg mil-p-120-90">
        <div className="mil-deco" style={{ top: 0, right: "20%" }} />
        <div
          className="mil-deco"
          style={{ bottom: 0, left: "30%", transform: "rotate(180deg)" }}
        />
        <div className="container">
          {" "}
          <span className="mil-suptitle mil-suptitle-2 mil-mb-30">
            Discover Our Company
          </span>
          <h2 className="mil-mb-90">
            How We <span className="mil-accent">Collaborate</span> With You
          </h2>
          <div className="row">
            <div className="col-md-6 col-xl-3">
              <div className="mil-mb-60">
                <div className="mil-icon-box-head mil-mb-30">
                  <div className="mil-icon-frame mil-icon-frame-sm">
                    {" "}
                    <img src="img/icons/sm/1.svg" alt="icon" />{" "}
                  </div>
                  <h5>Thinking Big</h5>
                </div>
                <p>
                  We partner with you to envision bold, scalable digital
                  strategies that align with your goals and deliver lasting
                  business value.
                </p>
              </div>
            </div>
            <div className="col-md-6 col-xl-3">
              <div className="mil-mb-60">
                <div className="mil-icon-box-head mil-mb-30">
                  <div className="mil-icon-frame mil-icon-frame-sm">
                    {" "}
                    <img src="img/icons/sm/2.svg" alt="icon" />{" "}
                  </div>
                  <h5>Starting Small</h5>
                </div>
                <p>
                  We launch with a focused pilot or MVP to validate ideas,
                  reduce risk, and build confidence through early success.
                </p>
              </div>
            </div>
            <div className="col-md-6 col-xl-3">
              <div className="mil-mb-60">
                <div className="mil-icon-box-head mil-mb-30">
                  <div className="mil-icon-frame mil-icon-frame-sm">
                    {" "}
                    <img src="img/icons/sm/3.svg" alt="icon" />{" "}
                  </div>
                  <h5>Creating Fast</h5>
                </div>
                <p>
                  Our agile delivery model accelerates time-to-market, ensuring
                  rapid iteration and continuous value at every stage.
                </p>
              </div>
            </div>
            <div className="col-md-6 col-xl-3">
              <div className="mil-mb-60">
                <div className="mil-icon-box-head mil-mb-30">
                  <div className="mil-icon-frame mil-icon-frame-sm">
                    {" "}
                    <img src="img/icons/sm/4.svg" alt="icon" />{" "}
                  </div>
                  <h5>Innovating Scale</h5>
                </div>
                <p>
                  We expand innovation across teams and platforms, driving
                  sustainable growth through intelligent automation and
                  integration.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* how it works end */}
      <div className="container">
        <div className="mil-divider" />
      </div>
      {/* reviews */}
      <section className="mil-reviews mil-deep-bg mil-p-120-120">
        <div className="mil-deco" style={{ top: 0, right: "30%" }} />
        <div className="container">
          <div className="row align-items-center mil-mb-90">
            <div className="col-md-6 col-xl-6">
              {" "}
              <span className="mil-suptitle mil-suptitle-2 mil-mb-30">
                Testimonial
              </span>
              <h2>
                What Our <span className="mil-accent">Clients</span> Say
              </h2>
            </div>
            <div className="col-md-6 col-xl-6">
              <div className="mil-adaptive-right mil-mt-60-adapt">
                <div className="mil-slider-nav">
                  <div className="mil-slider-btn-prev mil-revi-prev">
                    <i className="fas fa-arrow-left" />
                    <span className="mil-h6">Prev</span>
                  </div>
                  <div className="mil-slider-btn-next mil-revi-next">
                    <span className="mil-h6">Next</span>
                    <i className="fas fa-arrow-right" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="swiper-container mil-revi-slider">
            <div className="swiper-wrapper">
              <div className="swiper-slide">
                <div className="mil-review">
                  <div className="mil-stars mil-mb-30">
                    {" "}
                    <img src="img/icons/sm/11.svg" alt="quote" />
                    <ul>
                      <li>
                        <i className="fas fa-star" />
                      </li>
                      <li>
                        <i className="fas fa-star" />
                      </li>
                      <li>
                        <i className="fas fa-star" />
                      </li>
                      <li>
                        <i className="fas fa-star" />
                      </li>
                      <li>
                        <i className="fas fa-star" />
                      </li>
                    </ul>
                  </div>
                  <p className="mil-mb-30">
                    TriUnity Labs delivered a smooth Salesforce implementation
                    with smart solutions tailored to our business needs. Highly
                    recommended!
                  </p>
                  <div className="mil-author">
                    {" "}
                    <img src="img/faces/1.jpg" alt="Customer" />
                    <div className="mil-name">
                      <h6 className="mil-mb-5">Averon</h6>
                    </div>
                  </div>
                </div>
              </div>
              <div className="swiper-slide">
                <div className="mil-review">
                  <div className="mil-stars mil-mb-30">
                    {" "}
                    <img src="img/icons/sm/11.svg" alt="quote" />
                    <ul>
                      <li>
                        <i className="fas fa-star" />
                      </li>
                      <li>
                        <i className="fas fa-star" />
                      </li>
                      <li>
                        <i className="fas fa-star" />
                      </li>
                      <li>
                        <i className="fas fa-star" />
                      </li>
                      <li>
                        <i className="fas fa-star" />
                      </li>
                    </ul>
                  </div>
                  <p className="mil-mb-30">
                    Impressed by TriUnity Labs' deep Salesforce knowledge and
                    seamless execution. Their proactive team ensured real value
                    and ROI.
                  </p>
                  <div className="mil-author">
                    {" "}
                    <img src="img/faces/2.jpg" alt="Customer" />
                    <div className="mil-name">
                      <h6 className="mil-mb-5">impressico</h6>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* reviews end */}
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

export default index;
