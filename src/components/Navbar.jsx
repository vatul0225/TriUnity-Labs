import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => (
  <ul>
    <li>
      <Link to="/"></Link>
    </li>
    <li>
      <Link to="/about"></Link>
    </li>
    <li className="mil-has-children">
      <Link to="/"></Link>
      <ul>
        <li>
          <Link to="/salesforce_service"></Link>
        </li>
        <li>
          <Link to="/ms_dynamics"></Link>
        </li>
      </ul>
    </li>
    <li>
      <Link to="/industries"></Link>
    </li>
    <li className="mil-has-children">
      <Link to="/"></Link>
      <ul>
        <li>
          <Link to="/case_study"></Link>
        </li>
        <li>
          <Link to="/blog"></Link>
        </li>
        <li>
          <Link to="/event"></Link>
        </li>
      </ul>
    </li>
    <li>
      <Link to="/contact"></Link>
    </li>
  </ul>
);

export default Navbar;
