import { Link } from "react-router-dom";

function Navbar() {

  return (

    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">

      <div className="container">

        {/* Logo */}
        <Link className="navbar-brand fw-bold text-success" to="/">
          🌿 Agri Marketplace
        </Link>

        {/* Navigation Links */}
        <ul className="navbar-nav me-auto ms-4">

          <li className="nav-item">
            <Link className="nav-link" to="/">
              Home
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/marketplace">
              Marketplace
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/dashboard">
              Dashboard
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/about">
              About
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/contact">
              Contact
            </Link>
          </li>

        </ul>

        {/* Search */}
        <input
          className="form-control w-25 me-3"
          placeholder="Search crops..."
        />

        {/* Buttons */}
        <button className="btn btn-outline-success me-2">
          Login
        </button>

        <button className="btn btn-success">
          Sign Up
        </button>

      </div>

    </nav>

  );

}

export default Navbar;