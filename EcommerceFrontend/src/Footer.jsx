import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        <div>
          <h3>ShopEasy</h3>

          <p>
            Buy and sell products with ease.
          </p>
        </div>

        <div>
          <h4>Quick Links</h4>

          <p>
            <Link to="/">Home</Link>
          </p>

          <p>
            <Link to="/products">
              Products
            </Link>
          </p>

          <p>
            <Link to="/about">
              About
            </Link>
          </p>
        </div>

        <div>
          <h4>Contact</h4>

          <p>
            Email:
            support@gmail.com
          </p>

          <p>
            Phone:
            +91 9876543210
          </p>
        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 ShopEasy.
        All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;