import logo from "../assets/logo.png";
import React from "react";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-light shadow-sm">
      <div className="container-fluid">
        <a className="navbar-brand d-flex align-items-center" href="#">
  <img 
    src={logo} 
    alt="logo"
    width="40"
    height="40"
    className="me-2"
  />
  Agri Marketplace
</a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="d-flex align-items-center gap-2" id="navbarNav">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <a className="nav-link active" href="#">Home</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">Marketplace</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">Dashboard</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">About</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">Contact</a>
            </li>
            <form className="d-flex ms-3">
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search crops"
                style={{ width: "200px" }}
                />
            </form>

            <button className="btn btn-outline-primary ms-3">
              Login
            </button>

            <button className="btn btn-success ms-2">
              Sign Up
            </button>

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;