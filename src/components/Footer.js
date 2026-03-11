function Footer() {

  return (

    <footer className="bg-dark text-white mt-5">

      <div className="container p-4">

        <div className="row">

          {/* About */}

          <div className="col-md-4">

            <h5>Agri Marketplace</h5>

            <p>
              A digital platform connecting farmers and buyers to sell and
              purchase crops easily.
            </p>

          </div>

          {/* Links */}

          <div className="col-md-4">

            <h5>Quick Links</h5>

            <ul className="list-unstyled">

              <li>Home</li>
              <li>Marketplace</li>
              <li>Dashboard</li>
              <li>Contact</li>

            </ul>

          </div>

          {/* Contact */}

          <div className="col-md-4">

            <h5>Contact</h5>

            <p>Email: support@agrimarketplace.com</p>
            <p>Phone: +91 9876543210</p>

          </div>

        </div>

      </div>

      <div className="text-center p-3 bg-secondary">

        © 2026 Agri Marketplace | All Rights Reserved

      </div>

    </footer>

  );

}

export default Footer;